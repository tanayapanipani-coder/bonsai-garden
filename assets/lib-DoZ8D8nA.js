var Yw=Object.defineProperty;var Zw=(a,e,i)=>e in a?Yw(a,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[e]=i;var ce=(a,e,i)=>Zw(a,typeof e!="symbol"?e+"":e,i);import{aw as $w}from"./XRGazeInput-fBLQWLuW.js";import{V as Re,M as Ii,Q as ln,E as Sn,P as oo,O as xu,C as Qw,L as nb,B as ib,a as ab,F as rb,G as Ga,b as Kw,c as bi,d as yn,e as du,f as hu,g as Vd,T as lv,S as sb,h as hi,R as ig,i as Jw,j as ob,k as e2,l as t2,m as n2}from"./index-Buq2HThJ.js";function i2(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Bm={exports:{}},zc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VS;function a2(){if(VS)return zc;VS=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:d,ref:l!==void 0?l:null,props:c}}return zc.Fragment=e,zc.jsx=i,zc.jsxs=i,zc}var kS;function r2(){return kS||(kS=1,Bm.exports=a2()),Bm.exports}var U=r2(),Hm={exports:{}},xt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var XS;function s2(){if(XS)return xt;XS=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(H){return H===null||typeof H!="object"?null:(H=S&&H[S]||H["@@iterator"],typeof H=="function"?H:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,M={};function R(H,fe,ee){this.props=H,this.context=fe,this.refs=M,this.updater=ee||C}R.prototype.isReactComponent={},R.prototype.setState=function(H,fe){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,fe,"setState")},R.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function I(){}I.prototype=R.prototype;function N(H,fe,ee){this.props=H,this.context=fe,this.refs=M,this.updater=ee||C}var k=N.prototype=new I;k.constructor=N,y(k,R.prototype),k.isPureReactComponent=!0;var L=Array.isArray;function P(){}var E={H:null,A:null,T:null,S:null},O=Object.prototype.hasOwnProperty;function V(H,fe,ee){var me=ee.ref;return{$$typeof:a,type:H,key:fe,ref:me!==void 0?me:null,props:ee}}function F(H,fe){return V(H.type,fe,H.props)}function Z(H){return typeof H=="object"&&H!==null&&H.$$typeof===a}function te(H){var fe={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(ee){return fe[ee]})}var he=/\/+/g;function q(H,fe){return typeof H=="object"&&H!==null&&H.key!=null?te(""+H.key):fe.toString(36)}function G(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(P,P):(H.status="pending",H.then(function(fe){H.status==="pending"&&(H.status="fulfilled",H.value=fe)},function(fe){H.status==="pending"&&(H.status="rejected",H.reason=fe)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function X(H,fe,ee,me,de){var Ue=typeof H;(Ue==="undefined"||Ue==="boolean")&&(H=null);var Ce=!1;if(H===null)Ce=!0;else switch(Ue){case"bigint":case"string":case"number":Ce=!0;break;case"object":switch(H.$$typeof){case a:case e:Ce=!0;break;case _:return Ce=H._init,X(Ce(H._payload),fe,ee,me,de)}}if(Ce)return de=de(H),Ce=me===""?"."+q(H,0):me,L(de)?(ee="",Ce!=null&&(ee=Ce.replace(he,"$&/")+"/"),X(de,fe,ee,"",function(pt){return pt})):de!=null&&(Z(de)&&(de=F(de,ee+(de.key==null||H&&H.key===de.key?"":(""+de.key).replace(he,"$&/")+"/")+Ce)),fe.push(de)),1;Ce=0;var be=me===""?".":me+":";if(L(H))for(var Xe=0;Xe<H.length;Xe++)me=H[Xe],Ue=be+q(me,Xe),Ce+=X(me,fe,ee,Ue,de);else if(Xe=b(H),typeof Xe=="function")for(H=Xe.call(H),Xe=0;!(me=H.next()).done;)me=me.value,Ue=be+q(me,Xe++),Ce+=X(me,fe,ee,Ue,de);else if(Ue==="object"){if(typeof H.then=="function")return X(G(H),fe,ee,me,de);throw fe=String(H),Error("Objects are not valid as a React child (found: "+(fe==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":fe)+"). If you meant to render a collection of children, use an array instead.")}return Ce}function Q(H,fe,ee){if(H==null)return H;var me=[],de=0;return X(H,me,"","",function(Ue){return fe.call(ee,Ue,de++)}),me}function pe(H){if(H._status===-1){var fe=H._result,ee=fe();ee.then(function(me){(H._status===0||H._status===-1)&&(H._status=1,H._result=me,ee.status===void 0&&(ee.status="fulfilled",ee.value=me))},function(me){(H._status===0||H._status===-1)&&(H._status=2,H._result=me,ee.status===void 0&&(ee.status="rejected",ee.reason=me))}),H._status===-1&&(H._status=0,H._result=ee)}if(H._status===1)return H._result.default;throw H._result}var ge=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var fe=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(fe))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Ee(H){var fe=E.T,ee={};ee.types=fe!==null?fe.types:null,E.T=ee;try{var me=H(),de=E.S;de!==null&&de(ee,me),typeof me=="object"&&me!==null&&typeof me.then=="function"&&me.then(P,ge)}catch(Ue){ge(Ue)}finally{fe!==null&&ee.types!==null&&(fe.types=ee.types),E.T=fe}}function Oe(H){var fe=E.T;if(fe!==null){var ee=fe.types;ee===null?fe.types=[H]:ee.indexOf(H)===-1&&ee.push(H)}else Ee(Oe.bind(null,H))}var ct={map:Q,forEach:function(H,fe,ee){Q(H,function(){fe.apply(this,arguments)},ee)},count:function(H){var fe=0;return Q(H,function(){fe++}),fe},toArray:function(H){return Q(H,function(fe){return fe})||[]},only:function(H){if(!Z(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return xt.Activity=g,xt.Children=ct,xt.Component=R,xt.Fragment=i,xt.Profiler=l,xt.PureComponent=N,xt.StrictMode=s,xt.Suspense=p,xt.ViewTransition=v,xt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,xt.__COMPILER_RUNTIME={__proto__:null,c:function(H){return E.H.useMemoCache(H)}},xt.addTransitionType=Oe,xt.cache=function(H){return function(){return H.apply(null,arguments)}},xt.cacheSignal=function(){return null},xt.cloneElement=function(H,fe,ee){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var me=y({},H.props),de=H.key;if(fe!=null)for(Ue in fe.key!==void 0&&(de=""+fe.key),fe)!O.call(fe,Ue)||Ue==="key"||Ue==="__self"||Ue==="__source"||Ue==="ref"&&fe.ref===void 0||(me[Ue]=fe[Ue]);var Ue=arguments.length-2;if(Ue===1)me.children=ee;else if(1<Ue){for(var Ce=Array(Ue),be=0;be<Ue;be++)Ce[be]=arguments[be+2];me.children=Ce}return V(H.type,de,me)},xt.createContext=function(H){return H={$$typeof:d,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:c,_context:H},H},xt.createElement=function(H,fe,ee){var me,de={},Ue=null;if(fe!=null)for(me in fe.key!==void 0&&(Ue=""+fe.key),fe)O.call(fe,me)&&me!=="key"&&me!=="__self"&&me!=="__source"&&(de[me]=fe[me]);var Ce=arguments.length-2;if(Ce===1)de.children=ee;else if(1<Ce){for(var be=Array(Ce),Xe=0;Xe<Ce;Xe++)be[Xe]=arguments[Xe+2];de.children=be}if(H&&H.defaultProps)for(me in Ce=H.defaultProps,Ce)de[me]===void 0&&(de[me]=Ce[me]);return V(H,Ue,de)},xt.createRef=function(){return{current:null}},xt.forwardRef=function(H){return{$$typeof:h,render:H}},xt.isValidElement=Z,xt.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:pe}},xt.memo=function(H,fe){return{$$typeof:m,type:H,compare:fe===void 0?null:fe}},xt.startTransition=Ee,xt.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},xt.use=function(H){return E.H.use(H)},xt.useActionState=function(H,fe,ee){return E.H.useActionState(H,fe,ee)},xt.useCallback=function(H,fe){return E.H.useCallback(H,fe)},xt.useContext=function(H){return E.H.useContext(H)},xt.useDebugValue=function(){},xt.useDeferredValue=function(H,fe){return E.H.useDeferredValue(H,fe)},xt.useEffect=function(H,fe){return E.H.useEffect(H,fe)},xt.useEffectEvent=function(H){return E.H.useEffectEvent(H)},xt.useId=function(){return E.H.useId()},xt.useImperativeHandle=function(H,fe,ee){return E.H.useImperativeHandle(H,fe,ee)},xt.useInsertionEffect=function(H,fe){return E.H.useInsertionEffect(H,fe)},xt.useLayoutEffect=function(H,fe){return E.H.useLayoutEffect(H,fe)},xt.useMemo=function(H,fe){return E.H.useMemo(H,fe)},xt.useOptimistic=function(H,fe){return E.H.useOptimistic(H,fe)},xt.useReducer=function(H,fe,ee){return E.H.useReducer(H,fe,ee)},xt.useRef=function(H){return E.H.useRef(H)},xt.useState=function(H){return E.H.useState(H)},xt.useSyncExternalStore=function(H,fe,ee){return E.H.useSyncExternalStore(H,fe,ee)},xt.useTransition=function(){return E.H.useTransition()},xt.version="19.3.1",xt}var jS;function cv(){return jS||(jS=1,Hm.exports=s2()),Hm.exports}var yt=cv();const wt=i2(yt);var hn="-ms-",cu="-moz-",Zt="-webkit-",lb="comm",eh="rule",uv="decl",o2="@import",l2="@namespace",cb="@keyframes",c2="@layer",ub=Math.abs,fv=String.fromCharCode,ag=Object.assign;function u2(a,e){return On(a,0)^45?(((e<<2^On(a,0))<<2^On(a,1))<<2^On(a,2))<<2^On(a,3):0}function fb(a){return a.trim()}function pr(a,e){return(a=e.exec(a))?a[0]:a}function Dt(a,e,i){return a.replace(e,i)}function Cd(a,e,i){return a.indexOf(e,i)}function On(a,e){return a.charCodeAt(e)|0}function ao(a,e,i){return a.slice(e,i)}function ma(a){return a.length}function db(a){return a.length}function au(a,e){return e.push(a),a}function f2(a,e){return a.map(e).join("")}function qS(a,e){return a.filter(function(i){return!pr(i,e)})}var th=1,Ul=1,hb=0,ta=0,Nn=0,Bl="";function nh(a,e,i,s,l,c,d,h){return{value:a,root:e,parent:i,type:s,props:l,children:c,line:th,column:Ul,length:d,return:"",siblings:h}}function fs(a,e){return ag(nh("",null,null,"",null,null,0,a.siblings),a,{length:-a.length},e)}function Qo(a){for(;a.root;)a=fs(a.root,{children:[a]});au(a,a.siblings)}function d2(){return Nn}function h2(){return Nn=ta>0?On(Bl,--ta):0,Ul--,Nn===10&&(Ul=1,th--),Nn}function ya(){return Nn=ta<hb?On(Bl,ta++):0,Ul++,Nn===10&&(Ul=1,th++),Nn}function hs(){return On(Bl,ta)}function Dd(){return ta}function ih(a,e){return ao(Bl,a,e)}function pu(a){switch(a){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function p2(a){return th=Ul=1,hb=ma(Bl=a),ta=0,[]}function m2(a){return Bl="",a}function Gm(a){return fb(ih(ta-1,rg(a===91?a+2:a===40?a+1:a)))}function g2(a){for(;(Nn=hs())&&Nn<33;)ya();return pu(a)>2||pu(Nn)>3?"":" "}function v2(a,e){for(;--e&&ya()&&!(Nn<48||Nn>102||Nn>57&&Nn<65||Nn>70&&Nn<97););return ih(a,Dd()+(e<6&&hs()==32&&ya()==32))}function rg(a){for(;ya();)switch(Nn){case a:return ta;case 34:case 39:a!==34&&a!==39&&rg(Nn);break;case 40:a===41&&rg(a);break;case 92:ya();break}return ta}function _2(a,e){for(;ya()&&a+Nn!==57;)if(a+Nn===84&&hs()===47)break;return"/*"+ih(e,ta-1)+"*"+fv(a===47?a:ya())}function x2(a){for(;!pu(hs());)ya();return ih(a,ta)}function y2(a){return m2(Nd("",null,null,null,[""],a=p2(a),0,[0],a))}function Nd(a,e,i,s,l,c,d,h,p){for(var m=0,_=0,g=d,v=0,S=0,b=0,C=1,y=1,M=1,R=0,I="",N=l,k=c,L=s,P=I;y;)switch(b=R,R=ya()){case 40:if(b!=108&&On(P,g-1)==58){Cd(P+=Dt(Gm(R),"&","&\f"),"&\f",ub(m?h[m-1]:0))!=-1&&(M=-1);break}case 34:case 39:case 91:P+=Gm(R);break;case 9:case 10:case 13:case 32:P+=g2(b);break;case 92:P+=v2(Dd()-1,7);continue;case 47:switch(hs()){case 42:case 47:au(S2(_2(ya(),Dd()),e,i,p),p),(pu(b||1)==5||pu(hs()||1)==5)&&ma(P)&&ao(P,-1,void 0)!==" "&&(P+=" ");break;default:P+="/"}break;case 123*C:h[m++]=ma(P)*M;case 125*C:case 59:case 0:switch(R){case 0:case 125:y=0;case 59+_:M==-1&&(P=Dt(P,/\f/g,"")),S>0&&(ma(P)-g||C===0&&b===47)&&au(S>32?YS(P+";",s,i,g-1,p):YS(Dt(P," ","")+";",s,i,g-2,p),p);break;case 59:P+=";";default:if(au(L=WS(P,e,i,m,_,l,h,I,N=[],k=[],g,c),c),R===123)if(_===0)Nd(P,e,L,L,N,c,g,h,k);else{switch(v){case 99:if(On(P,3)===110)break;case 108:if(On(P,2)===97)break;default:_=0;case 100:case 109:case 115:}_?Nd(a,L,L,s&&au(WS(a,L,L,0,0,l,h,I,l,N=[],g,k),k),l,k,g,h,s?N:k):Nd(P,L,L,L,[""],k,0,h,k)}}m=_=S=0,C=M=1,I=P="",g=d;break;case 58:g=1+ma(P),S=b;default:if(C<1){if(R==123)--C;else if(R==125&&C++==0&&h2()==125)continue}switch(P+=fv(R),R*C){case 38:M=_>0?1:(P+="\f",-1);break;case 44:h[m++]=(ma(P)-1)*M,M=1;break;case 64:hs()===45&&(P+=Gm(ya())),v=hs(),_=g=ma(I=P+=x2(Dd())),R++;break;case 45:b===45&&ma(P)==2&&(C=0)}}return c}function WS(a,e,i,s,l,c,d,h,p,m,_,g){for(var v=l-1,S=l===0?c:[""],b=db(S),C=0,y=0,M=0;C<s;++C)for(var R=0,I=ao(a,v+1,v=ub(y=d[C])),N=a;R<b;++R)(N=fb(y>0?S[R]+" "+I:Dt(I,/&\f/g,S[R])))&&(p[M++]=N);return nh(a,e,i,l===0?eh:h,p,m,_,g)}function S2(a,e,i,s){return nh(a,e,i,lb,fv(d2()),ao(a,2,-2),0,s)}function YS(a,e,i,s,l){return nh(a,e,i,uv,ao(a,0,s),ao(a,s+1,-1),s,l)}function pb(a,e,i){switch(u2(a,e)){case 5103:return Zt+"print-"+a+a;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Zt+a+a;case 4855:return Zt+a.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+a;case 4789:return cu+a+a;case 5349:case 4246:case 4810:case 6968:case 2756:return Zt+a+cu+a+hn+a+a;case 5936:switch(On(a,e+11)){case 114:return Zt+a+hn+Dt(a,/[svh]\w+-[tblr]{2}/,"tb")+a;case 108:return Zt+a+hn+Dt(a,/[svh]\w+-[tblr]{2}/,"tb-rl")+a;case 45:return Zt+a+hn+Dt(a,/[svh]\w+-[tblr]{2}/,"lr")+a}case 6828:case 4268:case 2903:return Zt+a+hn+a+a;case 6165:return Zt+a+hn+"flex-"+a+a;case 5187:return Zt+a+Dt(a,/(\w+).+(:[^]+)/,Zt+"box-$1$2"+hn+"flex-$1$2")+a;case 5443:return Zt+a+hn+"flex-item-"+Dt(a,/flex-|-self/g,"")+(pr(a,/flex-|baseline/)?"":hn+"grid-row-"+Dt(a,/flex-|-self/g,""))+a;case 4675:return Zt+a+hn+"flex-line-pack"+Dt(a,/align-content|flex-|-self/g,"")+a;case 5548:return Zt+a+hn+Dt(a,"shrink","negative")+a;case 5292:return Zt+a+hn+Dt(a,"basis","preferred-size")+a;case 6060:return Zt+"box-"+Dt(a,"-grow","")+Zt+a+hn+Dt(a,"grow","positive")+a;case 4554:return Zt+Dt(a,/([^-])(transform)/g,"$1"+Zt+"$2")+a;case 6187:return Dt(Dt(Dt(a,/(zoom-|grab)/,Zt+"$1"),/(image-set)/,Zt+"$1"),a,"")+a;case 5495:case 3959:return Dt(a,/(image-set\([^]*)/,Zt+"$1$`$1");case 4968:return Dt(Dt(a,/(.+:)(flex-)?(.*)/,Zt+"box-pack:$3"+hn+"flex-pack:$3"),/space-between/,"justify")+Zt+a+a;case 4200:if(!pr(a,/flex-|baseline/))return hn+"grid-column-align"+ao(a,e)+a;break;case 2592:case 3360:return hn+Dt(a,"template-","")+a;case 4384:case 3616:return i&&i.some(function(s,l){return e=l,pr(s.props,/grid-\w+-end/)})?~Cd(a+(i=i[e].value),"span",0)?a:hn+Dt(a,"-start","")+a+hn+"grid-row-span:"+(~Cd(i,"span",0)?pr(i,/\d+/):+pr(i,/\d+/)-+pr(a,/\d+/))+";":hn+Dt(a,"-start","")+a;case 4896:case 4128:return i&&i.some(function(s){return pr(s.props,/grid-\w+-start/)})?a:hn+Dt(Dt(a,"-end","-span"),"span ","")+a;case 4095:case 3583:case 4068:case 2532:return Dt(a,/(.+)-inline(.+)/,Zt+"$1$2")+a;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ma(a)-1-e>6)switch(On(a,e+1)){case 109:if(On(a,e+4)!==45)break;case 102:return Dt(a,/(.+:)(.+)-([^]+)/,"$1"+Zt+"$2-$3$1"+cu+(On(a,e+3)==108?"$3":"$2-$3"))+a;case 115:return~Cd(a,"stretch",0)?pb(Dt(a,"stretch","fill-available"),e,i)+a:a}break;case 5152:case 5920:return Dt(a,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(s,l,c,d,h,p,m){return hn+l+":"+c+m+(d?hn+l+"-span:"+(h?p:+p-+c)+m:"")+a});case 4949:if(On(a,e+6)===121)return Dt(a,":",":"+Zt)+a;break;case 6444:switch(On(a,On(a,14)===45?18:11)){case 120:return Dt(a,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Zt+(On(a,14)===45?"inline-":"")+"box$3$1"+Zt+"$2$3$1"+hn+"$2box$3")+a;case 100:return Dt(a,":",":"+hn)+a}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Dt(a,"scroll-","scroll-snap-")+a}return a}function kd(a,e){for(var i="",s=0;s<a.length;s++)i+=e(a[s],s,a,e)||"";return i}function M2(a,e,i,s){switch(a.type){case c2:if(a.children.length)break;case o2:case l2:case uv:return a.return=a.return||a.value;case lb:return"";case cb:return a.return=a.value+"{"+kd(a.children,s)+"}";case eh:if(!ma(a.value=a.props.join(",")))return""}return ma(i=kd(a.children,s))?a.return=a.value+"{"+i+"}":""}function b2(a){var e=db(a);return function(i,s,l,c){for(var d="",h=0;h<e;h++)d+=a[h](i,s,l,c)||"";return d}}function E2(a){return function(e){e.root||(e=e.return)&&a(e)}}function T2(a,e,i,s){if(a.length>-1&&!a.return)switch(a.type){case uv:a.return=pb(a.value,a.length,i);return;case cb:return kd([fs(a,{value:Dt(a.value,"@","@"+Zt)})],s);case eh:if(a.length)return f2(i=a.props,function(l){switch(pr(l,s=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Qo(fs(a,{props:[Dt(l,/:(read-\w+)/,":"+cu+"$1")]})),Qo(fs(a,{props:[l]})),ag(a,{props:qS(i,s)});break;case"::placeholder":Qo(fs(a,{props:[Dt(l,/:(plac\w+)/,":"+Zt+"input-$1")]})),Qo(fs(a,{props:[Dt(l,/:(plac\w+)/,":"+cu+"$1")]})),Qo(fs(a,{props:[Dt(l,/:(plac\w+)/,hn+"input-$1")]})),Qo(fs(a,{props:[l]})),ag(a,{props:qS(i,s)});break}return""})}}var wl={};function Hl(a,...e){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${a} for more information.${e.length>0?` Args: ${e.join(", ")}`:""}`)}var Vm,km;const Ll=typeof process<"u"&&wl!==void 0&&(wl.REACT_APP_SC_ATTR||wl.SC_ATTR)||"data-styled",mb="active",gb="data-styled-version",ah="6.7.0",dv=`/*!sc*/
`,uu=typeof window<"u"&&typeof document<"u";if(!wt.createContext)throw Hl(19);function ZS(a){if(typeof process<"u"&&wl!==void 0){const e=wl[a];if(e!==void 0&&e!=="")return e!=="false"}}const A2=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(km=(Vm=ZS("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Vm!==void 0?Vm:ZS("SC_DISABLE_SPEEDY"))!==null&&km!==void 0?km:typeof process<"u"&&wl!==void 0&&!1),w2="sc-keyframes-";let Ud=new Map,Xd=new Map,Ld=1;const Yf=a=>{if(Ud.has(a))return Ud.get(a);for(;Xd.has(Ld);)Ld++;const e=Ld++;return Ud.set(a,e),Xd.set(e,a),e},R2=a=>Xd.get(a),C2=(a,e)=>{Ld=e+1,Ud.set(a,e),Xd.set(e,a)},hv=Object.freeze([]),Pl=Object.freeze({});function D2(a,e,i=Pl){return a.theme!==i.theme&&a.theme||e||i.theme}const N2=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,U2=/(^-|-$)/g;function vb(a){return a.replace(N2,"-").replace(U2,"")}const L2=/(a)(d)/gi,$S=a=>String.fromCharCode(a+(a>25?39:97));function _b(a){let e,i="";for(e=Math.abs(a);e>52;e=e/52|0)i=$S(e%52)+i;return($S(e%52)+i).replace(L2,"$1-$2")}const sg=5381,no=(a,e)=>{let i=e.length;for(;i;)a=33*a^e.charCodeAt(--i);return a},xb=a=>no(sg,a);function P2(a){return _b(xb(a)>>>0)}function O2(a){return a.displayName||a.name||"Component"}function og(a){return typeof a=="string"&&!0}function z2(a){return og(a)?`styled.${a}`:`Styled(${O2(a)})`}const yb=Symbol.for("react.memo"),I2=Symbol.for("react.forward_ref"),F2={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},B2={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Sb={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},H2={[I2]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[yb]:Sb};function QS(a){return("type"in(e=a)&&e.type.$$typeof)===yb?Sb:"$$typeof"in a?H2[a.$$typeof]:F2;var e}const G2=Object.defineProperty,V2=Object.getOwnPropertyNames,k2=Object.getOwnPropertySymbols,X2=Object.getOwnPropertyDescriptor,j2=Object.getPrototypeOf,q2=Object.prototype;function Mb(a,e,i){if(typeof e!="string"){const s=j2(e);s&&s!==q2&&Mb(a,s,i);const l=V2(e).concat(k2(e)),c=QS(a),d=QS(e);for(let h=0;h<l.length;++h){const p=l[h];if(!(p in B2||i&&i[p]||d&&p in d||c&&p in c)){const m=X2(e,p);try{G2(a,p,m)}catch{}}}}return a}function rh(a){return typeof a=="function"}const W2=Symbol.for("react.forward_ref");function Y2(a){return a!=null&&(typeof a=="object"||typeof a=="function")&&a.$$typeof===W2&&(lg(a)||a.styledComponentId===!0)}function lg(a){const e=a.styledComponentId;return typeof e=="string"&&e.length>0}function ru(a,e){return a&&e?a+" "+e:a||e||""}function KS(a,e){return a.join("")}function mu(a){return a!==null&&typeof a=="object"&&a.constructor.name===Object.name&&!("props"in a&&a.$$typeof)}function cg(a,e,i=!1){if(!i&&!mu(a)&&!Array.isArray(a))return e;if(Array.isArray(e))for(let s=0;s<e.length;s++)a[s]=cg(a[s],e[s]);else if(mu(e))for(const s in e)a[s]=cg(a[s],e[s]);return a}function bb(a,e){Object.defineProperty(a,"toString",{value:e})}const Z2=class{constructor(a){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=a,this._cGroup=0,this._cIndex=0}indexOfGroup(a){if(a===this._cGroup)return this._cIndex;let e=this._cIndex;if(a>this._cGroup)for(let i=this._cGroup;i<a;i++)e+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=a;i--)e-=this.groupSizes[i];return this._cGroup=a,this._cIndex=e,e}insertRules(a,e){if(a>=this.groupSizes.length){const l=this.groupSizes,c=l.length;let d=c;for(;a>=d;)if(d<<=1,d<0)throw Hl(16,`${a}`);this.groupSizes=new Uint32Array(d),this.groupSizes.set(l),this.length=d;for(let h=c;h<d;h++)this.groupSizes[h]=0}let i=this.indexOfGroup(a+1),s=0;for(let l=0,c=e.length;l<c;l++)this.tag.insertRule(i,e[l])&&(this.groupSizes[a]++,i++,s++);s>0&&this._cGroup>a&&(this._cIndex+=s)}clearGroup(a){if(a<this.length){const e=this.groupSizes[a],i=this.indexOfGroup(a),s=i+e;this.groupSizes[a]=0;for(let l=i;l<s;l++)this.tag.deleteRule(i);e>0&&this._cGroup>a&&(this._cIndex-=e)}}getGroup(a){let e="";if(a>=this.length||this.groupSizes[a]===0)return e;const i=this.groupSizes[a],s=this.indexOfGroup(a),l=s+i;for(let c=s;c<l;c++)e+=this.tag.getRule(c)+dv;return e}},$2=`style[${Ll}][${gb}="${ah}"]`,Q2=new RegExp(`^${Ll}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),JS=a=>typeof ShadowRoot<"u"&&a instanceof ShadowRoot||"host"in a&&a.nodeType===11,ug=a=>{if(!a)return document;if(JS(a))return a;if("getRootNode"in a){const e=a.getRootNode();if(JS(e))return e}return document},K2=(a,e,i)=>{const s=i.split(",");let l;for(let c=0,d=s.length;c<d;c++)(l=s[c])&&a.registerName(e,l)},J2=(a,e)=>{var i;const s=((i=e.textContent)!==null&&i!==void 0?i:"").split(dv),l=[];for(let c=0,d=s.length;c<d;c++){const h=s[c].trim();if(!h)continue;const p=h.match(Q2);if(p){const m=0|parseInt(p[1],10),_=p[2];m!==0&&(C2(_,m),K2(a,_,p[3]),a.getTag().insertRules(m,l)),l.length=0}else l.push(h)}},Xm=a=>{const i=ug(a.options.target).querySelectorAll($2);for(let s=0,l=i.length;s<l;s++){const c=i[s];c&&c.getAttribute(Ll)!==mb&&(J2(a,c),c.parentNode&&c.parentNode.removeChild(c))}};let Ic=!1;function e3(){if(Ic!==!1)return Ic;if(typeof document<"u"){const a=document.head.querySelector('meta[property="csp-nonce"]');if(a)return Ic=a.nonce||a.getAttribute("content")||void 0;const e=document.head.querySelector('meta[name="sc-nonce"]');if(e)return Ic=e.getAttribute("content")||void 0}return Ic=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Eb=(a,e)=>{if(typeof document>"u")throw Hl(20);const i=document.head,s=a||i,l=document.createElement("style"),c=(p=>{const m=Array.from(p.querySelectorAll(`style[${Ll}]`));return m[m.length-1]})(s),d=c!==void 0?c.nextSibling:null;l.setAttribute(Ll,mb),l.setAttribute(gb,ah);const h=e||e3();return h&&l.setAttribute("nonce",h),s.insertBefore(l,d),l},t3=class{constructor(a,e){this.element=Eb(a,e),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var s;if(i.sheet)return i.sheet;const l=(s=i.getRootNode().styleSheets)!==null&&s!==void 0?s:document.styleSheets;for(let c=0,d=l.length;c<d;c++){const h=l[c];if(h.ownerNode===i)return h}throw Hl(17)})(this.element),this.length=0}insertRule(a,e){try{return this.sheet.insertRule(e,a),this.length++,!0}catch{return!1}}deleteRule(a){this.sheet.deleteRule(a),this.length--}getRule(a){const e=this.sheet.cssRules[a];return e&&e.cssText?e.cssText:""}},n3=class{constructor(a,e){this.element=Eb(a,e),this.nodes=this.element.childNodes,this.length=0}insertRule(a,e){if(a<=this.length&&a>=0){const i=document.createTextNode(e);return this.element.insertBefore(i,this.nodes[a]||null),this.length++,!0}return!1}deleteRule(a){this.element.removeChild(this.nodes[a]),this.length--}getRule(a){return a<this.length?this.nodes[a].textContent:""}};let e1=uu;const i3={isServer:!uu,useCSSOMInjection:!A2};class sh{static registerId(e){return Yf(e)}constructor(e=Pl,i={},s){this.options=Object.assign(Object.assign({},i3),e),this.gs=i,this.keyframeIds=new Set,this.names=new Map(s),this.server=!!e.isServer,!this.server&&uu&&e1&&(e1=!1,Xm(this)),bb(this,()=>(l=>{const c=l.getTag(),{length:d}=c;let h="";for(let p=0;p<d;p++){const m=R2(p);if(m===void 0)continue;const _=l.names.get(m);if(_===void 0||!_.size)continue;const g=c.getGroup(p);if(g.length===0)continue;const v=Ll+".g"+p+'[id="'+m+'"]';let S="";for(const b of _)b.length>0&&(S+=b+",");h+=g+v+'{content:"'+S+'"}'+dv}return h})(this))}rehydrate(){!this.server&&uu&&Xm(this)}reconstructWithOptions(e,i=!0){const s=new sh(Object.assign(Object.assign({},this.options),e),this.gs,i&&this.names||void 0);return s.keyframeIds=new Set(this.keyframeIds),!this.server&&uu&&e.target!==this.options.target&&ug(this.options.target)!==ug(e.target)&&Xm(s),s}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||(this.tag=(e=(({useCSSOMInjection:i,target:s,nonce:l})=>i?new t3(s,l):new n3(s,l))(this.options),new Z2(e)));var e}hasNameForId(e,i){var s,l;return(l=(s=this.names.get(e))===null||s===void 0?void 0:s.has(i))!==null&&l!==void 0&&l}registerName(e,i){Yf(e),e.startsWith(w2)&&this.keyframeIds.add(e);const s=this.names.get(e);s?s.add(i):this.names.set(e,new Set([i]))}insertRules(e,i,s){this.registerName(e,i),this.getTag().insertRules(Yf(e),s)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Yf(e)),this.clearNames(e)}clearTag(){this.tag=void 0}}const Tb=new WeakSet,a3=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function r3(a,e){return e==null||typeof e=="boolean"||e===""?"":typeof e!="number"||e===0||a3.has(a)||a.startsWith("--")?String(e).trim():e+"px"}const $s=47;function t1(a){if(a.charCodeAt(0)===45&&a.charCodeAt(1)===45)return a;let e="";for(let i=0;i<a.length;i++){const s=a.charCodeAt(i);e+=s>=65&&s<=90?"-"+String.fromCharCode(s+32):a[i]}return e.startsWith("ms-")?"-"+e:e}const s3=Symbol.for("sc-keyframes");function o3(a){return typeof a=="object"&&a!==null&&s3 in a}function Ab(a){return rh(a)&&!(a.prototype&&a.prototype.isReactComponent)}const wb=a=>a==null||a===!1||a==="",l3=Symbol.for("react.client.reference");function n1(a){return a.$$typeof===l3}function Rb(a,e){for(const i in a){const s=a[i];a.hasOwnProperty(i)&&!wb(s)&&(Array.isArray(s)&&Tb.has(s)||rh(s)?e.push(t1(i)+":",s,";"):mu(s)?(e.push(i+" {"),Rb(s,e),e.push("}")):e.push(t1(i)+": "+r3(i,s)+";"))}}function io(a,e,i,s,l=[]){if(wb(a))return l;if(typeof a=="string")return l.push(a),l;if(typeof a=="function"){if(n1(a))return l;if(lg(a))return l.push(`.${a.styledComponentId}`),l;if(Ab(a)&&e){const c=a(e);return io(c,e,i,s,l)}return l.push(a),l}if(Array.isArray(a)){for(let c=0;c<a.length;c++)io(a[c],e,i,s,l);return l}if(typeof a=="object"){if(n1(a))return l;if(lg(a))return l.push(`.${a.styledComponentId}`),l;if(o3(a))return i?(a.inject(i,s),l.push(a.getName(s))):l.push(a),l;if(mu(a))return a.toString!==Object.prototype.toString?(l.push(a.toString()),l):(Rb(a,l),l)}return l.push(a.toString()),l}const c3=xb(ah);class u3{constructor(e,i,s){this.rules=e,this.componentId=i,this.baseHash=no(c3,i),this.baseStyle=s,sh.registerId(i)}generateAndInjectStyles(e,i,s){let l=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,i,s):"";{let c="";for(let d=0;d<this.rules.length;d++){const h=this.rules[d];if(typeof h=="string")c+=h;else if(h)if(Ab(h)){const p=h(e);typeof p=="string"?c+=p:p!=null&&p!==!1&&(c+=KS(io(p,e,i,s)))}else c+=KS(io(h,e,i,s))}if(c){this.dynamicNameCache||(this.dynamicNameCache=new Map);const d=s.hash?s.hash+c:c;let h=this.dynamicNameCache.get(d);if(!h){if(h=_b(no(no(this.baseHash,s.hash),c)>>>0),this.dynamicNameCache.size>=200){const p=this.dynamicNameCache.keys().next().value;p!==void 0&&this.dynamicNameCache.delete(p)}this.dynamicNameCache.set(d,h)}if(!i.hasNameForId(this.componentId,h)){const p=s(c,"."+h,void 0,this.componentId);i.insertRules(this.componentId,h,p)}l=ru(l,h)}}return l}}const f3=/&/g;function Cb(a,e){let i=0;for(;--e>=0&&a.charCodeAt(e)===92;)i++;return!(1&~i)}function jm(a){const e=a.length;let i="",s=0,l=0,c=0,d=!1,h=!1;for(let p=0;p<e;p++){const m=a.charCodeAt(p);if(c!==0||d||m!==$s||a.charCodeAt(p+1)!==42)if(d)m===42&&a.charCodeAt(p+1)===$s&&(d=!1,p++);else if(m!==34&&m!==39||Cb(a,p)){if(c===0)if(m===123)l++;else if(m===125){if(l--,l<0){h=!0;let _=p+1;for(;_<e;){const g=a.charCodeAt(_);if(g===59||g===10)break;_++}_<e&&a.charCodeAt(_)===59&&_++,l=0,p=_-1,s=_;continue}l===0&&(i+=a.substring(s,p+1),s=p+1)}else m===59&&l===0&&(i+=a.substring(s,p+1),s=p+1)}else c===0?c=m:c===m&&(c=0);else d=!0,p++}return h||l!==0||c!==0?(s<e&&l===0&&c===0&&(i+=a.substring(s)),i):a}function Db(a,e){const i=e+" ",s=","+i;for(let l=0;l<a.length;l++){const c=a[l];if(c.type==="rule"){c.value=(i+c.value).replaceAll(",",s);const d=c.props,h=[];for(let p=0;p<d.length;p++)h[p]=i+d[p];c.props=h}Array.isArray(c.children)&&c.type!=="@keyframes"&&Db(c.children,e)}return a}function Nb({options:a=Pl,plugins:e=hv}=Pl){let i,s,l;const c=(v,S,b)=>b.startsWith(s)&&b.endsWith(s)&&b.replaceAll(s,"").length>0?`.${i}`:v,d=e.slice();d.push(v=>{v.type===eh&&v.value.includes("&")&&(l||(l=new RegExp(`\\${s}\\b`,"g")),v.props[0]=v.props[0].replace(f3,s).replace(l,c))}),a.prefix&&d.push(T2),d.push(M2);let h=[];const p=b2(d.concat(E2(v=>h.push(v)))),m=(v,S="",b="",C="&")=>{i=C,s=S,l=void 0;const y=function(R){const I=R.indexOf("//")!==-1,N=R.indexOf("}")!==-1;if(!I&&!N)return R;if(!I)return jm(R);const k=R.length;let L="",P=0,E=0,O=0,V=0,F=0,Z=!1;for(;E<k;){const te=R.charCodeAt(E);if(te!==34&&te!==39||Cb(R,E))if(O===0)if(te===$s&&E+1<k&&R.charCodeAt(E+1)===42){for(E+=2;E+1<k&&(R.charCodeAt(E)!==42||R.charCodeAt(E+1)!==$s);)E++;E+=2}else if(te!==40)if(te!==41)if(V>0)E++;else if(te===42&&E+1<k&&R.charCodeAt(E+1)===$s)L+=R.substring(P,E),E+=2,P=E,Z=!0;else if(te===$s&&E+1<k&&R.charCodeAt(E+1)===$s){for(L+=R.substring(P,E);E<k&&R.charCodeAt(E)!==10;)E++;P=E,Z=!0}else te===123?F++:te===125&&F--,E++;else V>0&&V--,E++;else V++,E++;else E++;else O===0?O=te:O===te&&(O=0),E++}return Z?(P<k&&(L+=R.substring(P)),F===0?L:jm(L)):F===0?R:jm(R)}(v);let M=y2(b||S?b+" "+S+" { "+y+" }":y);return a.namespace&&(M=Db(M,a.namespace)),h=[],kd(M,p),h},_=a;let g=sg;for(let v=0;v<e.length;v++){if(!e[v].name)throw Hl(15);g=no(g,e[v].name)}return _!=null&&_.namespace&&(g=no(g,_.namespace)),_!=null&&_.prefix&&(g=no(g,"p")),m.hash=g!==sg?g.toString():"",m}const d3=new sh,h3=Nb(),pv=wt.createContext({shouldForwardProp:void 0,styleSheet:d3,stylis:h3,stylisPlugins:void 0});pv.Consumer;function Ub(){return wt.useContext(pv)}function Lb(a){var e;const i=Ub(),{styleSheet:s}=i,l=wt.useMemo(()=>{let m=s;return a.sheet?m=a.sheet:a.target?m=m.reconstructWithOptions(a.nonce!==void 0?{target:a.target,nonce:a.nonce}:{target:a.target},!1):a.nonce!==void 0&&(m=m.reconstructWithOptions({nonce:a.nonce})),a.disableCSSOMInjection&&(m=m.reconstructWithOptions({useCSSOMInjection:!1})),m},[a.disableCSSOMInjection,a.nonce,a.sheet,a.target,s]),c=wt.useMemo(()=>{var m;return a.stylisPlugins===void 0&&a.namespace===void 0&&a.enableVendorPrefixes===void 0?i.stylis:Nb({options:{namespace:a.namespace,prefix:a.enableVendorPrefixes},plugins:(m=a.stylisPlugins)!==null&&m!==void 0?m:i.stylisPlugins})},[a.enableVendorPrefixes,a.namespace,a.stylisPlugins,i.stylis,i.stylisPlugins]),d="shouldForwardProp"in a?a.shouldForwardProp:i.shouldForwardProp,h=(e=a.stylisPlugins)!==null&&e!==void 0?e:i.stylisPlugins,p=wt.useMemo(()=>({shouldForwardProp:d,styleSheet:l,stylis:c,stylisPlugins:h}),[d,l,c,h]);return wt.createElement(pv.Provider,{value:p},a.children)}const Pb=wt.createContext(void 0);Pb.Consumer;const qm={};function p3(a,e){const i=typeof a!="string"?"sc":vb(a);qm[i]=(qm[i]||0)+1;const s=i+"-"+P2(ah+i+qm[i]);return e?e+"-"+s:s}function m3(a,e,i){const s=Y2(a),l=a,c=!og(a),{attrs:d=hv,componentId:h=p3(e.displayName,e.parentComponentId),displayName:p=z2(a)}=e,m=e.displayName&&e.componentId?vb(e.displayName)+"-"+e.componentId:e.componentId||h,_=s&&l.attrs?l.attrs.concat(d).filter(Boolean):d;let{shouldForwardProp:g}=e;if(s&&l.shouldForwardProp){const C=l.shouldForwardProp;if(e.shouldForwardProp){const y=e.shouldForwardProp;g=(M,R)=>C(M,R)&&y(M,R)}else g=C}const v=new u3(i,m,s?l.componentStyle:void 0);function S(C,y){return function(M,R,I){const{attrs:N,componentStyle:k,defaultProps:L,foldedComponentIds:P,styledComponentId:E,target:O}=M,V=wt.useContext(Pb),F=Ub(),Z=M.shouldForwardProp||F.shouldForwardProp,te=D2(R,V,L)||Pl,[he,q]=function(Ee,Oe,ct){const H=Object.assign(Object.assign({},Oe),{className:void 0,theme:ct});let fe=null;const ee=Ee.length>1;for(let me=0;me<Ee.length;me++){const de=Ee[me],Ue=rh(de)?de(ee?Object.assign({},H):H):de;for(const Ce in Ue)Ce==="className"?H.className=ru(H.className,Ue[Ce]):Ce==="style"?H.style=Object.assign(Object.assign({},H.style),Ue[Ce]):Ue[Ce]===void 0?Ce in H&&(H[Ce]!==void 0&&(fe||(fe=[])).push(Ce),H[Ce]=void 0):H[Ce]=Ue[Ce]}return"className"in Oe&&typeof Oe.className=="string"&&(H.className=ru(H.className,Oe.className)),[H,fe]}(N,R,te),G=k.generateAndInjectStyles(he,F.styleSheet,F.stylis),X=he.as||O,Q=og(X),pe=function(Ee,Oe,ct,H,fe,ee){const me={};for(const de in Ee)de[0]==="$"||de==="as"||de==="theme"&&Ee.theme===ct||(de==="forwardedAs"?Ee.forwardedAs!==void 0&&(me.as=Ee.forwardedAs):Ee[de]===void 0?de==="className"||fe||ee!==null&&ee.indexOf(de)!==-1||H&&!H(de,Oe)||(me[de]=void 0):H&&!H(de,Oe)||(me[de]=Ee[de]));return me}(he,X,te,Z,Q,q);let ge=ru(P,E);return G&&(ge+=" "+G),he.className&&(ge+=" "+he.className),pe[Q&&X.includes("-")?"class":"className"]=ge,I&&(pe.ref=I),yt.createElement(X,pe)}(b,C,y)}S.displayName=p;let b=wt.forwardRef(S);return b.attrs=_,b.componentStyle=v,b.displayName=p,b.shouldForwardProp=g,b.foldedComponentIds=s?ru(l.foldedComponentIds,l.styledComponentId):"",b.styledComponentId=m,b.target=s?l.target:a,Object.defineProperty(b,"defaultProps",{get(){return this._foldedDefaultProps},set(C){this._foldedDefaultProps=s?function(y,...M){for(const R of M)cg(y,R,!0);return y}({},l.defaultProps,C):C}}),bb(b,()=>`.${b.styledComponentId}`),c&&Mb(b,a,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),b}var g3=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function i1(a,e){const i=[a[0]];for(let s=0,l=e.length;s<l;s+=1)i.push(e[s],a[s+1]);return i}const a1=a=>(Tb.add(a),a);function v3(a,...e){if(rh(a)||mu(a))return a1(io(i1(hv,[a,...e])));const i=a;return e.length===0&&i.length===1&&typeof i[0]=="string"?io(i):a1(io(i1(i,e)))}function fg(a,e,i=Pl){if(!e)throw Hl(1,e);const s=(l,...c)=>a(e,i,v3(l,...c));return s.attrs=l=>fg(a,e,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,l).filter(Boolean)})),s.withConfig=l=>fg(a,e,Object.assign(Object.assign({},i),l)),s}const Ob=a=>fg(m3,a),Ke=Ob;g3.forEach(a=>{Ke[a]=Ob(a)});const Ne={textWhite:"#EDEDED",textGrey:"#9C9C9C",textTertiary:"#6B6B6E",dangerRed:"rgba(243, 151, 143, 1)",dangerRedPressed:"rgba(240, 97, 84,1)",accent:"#2D7FF9",accentGlow:"rgba(45, 127, 249, 0.35)",panelBackground:"rgba(38, 38, 38, 0.72)",panelBorder:"rgba(61, 61, 63, 0.7)",buttonBackground:"rgba(61, 61, 63, 0.6)",buttonPressed:"rgba(61, 61, 63, 1)",gradientGreyTranslucent:"linear-gradient(to bottom, rgba(52, 52, 52, 0.75), rgba(57, 57, 57, 0.75))"},Xn={height:"30px",minWidth:"30px",fontSize:"14px",radiusMiddle:"3px",radiusSolo:"10px",radiusFirst:"10px 3px 3px 10px",radiusLast:"3px 10px 10px 3px",widthLong:"70px",gap:"3px"},r1=Ke.button`
  background: ${Ne.gradientGreyTranslucent};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${Ne.textWhite};
  border: 1px solid transparent;
  border-radius: ${Xn.radiusMiddle};
  font-size: ${Xn.fontSize};
  height: ${Xn.height};
  min-width: ${Xn.minWidth};
  transition: all 0.2s ease-in-out;
  text-transform: none;
  box-shadow: none;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;

  &:first-child {
    border-radius: ${({$reverse:a})=>a?Xn.radiusLast:Xn.radiusFirst};
  }

  &:last-child {
    border-radius: ${({$reverse:a})=>a?Xn.radiusFirst:Xn.radiusLast};
  }

  &:first-child:last-child {
    border-radius: ${Xn.radiusSolo};
  }
`,dg=Ke.div`
  padding: 4px;
  display: flex;
  gap: 2px;
  background-color: ${Ne.panelBackground};
  border: 1px solid ${Ne.panelBorder};
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  box-shadow:
    0 5px 10px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  justify-content: center;
  pointer-events: all;
  border-radius: 14px;
  align-items: center;
`,ti=Ke.button`
  background-color: ${({$active:a,$open:e})=>a?"rgba(45, 127, 249, 0.18)":e?"rgba(255, 255, 255, 0.1)":"transparent"};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({$active:a})=>a?Ne.accent:Ne.textWhite};
  border-radius: 8px;
  height: 28px;
  min-width: 28px;
  padding: 0 6px;
  transition: all 0.15s ease-in-out;
  text-transform: none;
  box-shadow: none;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;

  &:hover:not(:disabled) {
    background-color: ${({$active:a,$open:e})=>a?"rgba(45, 127, 249, 0.24)":e?"rgba(255, 255, 255, 0.14)":"rgba(255, 255, 255, 0.06)"};
  }

  &:active:not(:disabled) {
    background-color: ${({$active:a,$open:e})=>a?"rgba(45, 127, 249, 0.32)":e?"rgba(255, 255, 255, 0.18)":"rgba(255, 255, 255, 0.1)"};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  &:disabled:hover,
  &:disabled:active {
    background-color: transparent;
  }
`,Qs=Ke.div`
  background-color: ${({$pressed:a})=>a?Ne.buttonPressed:Ne.buttonBackground};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${Ne.textWhite};
  border-radius: 8px;
  font-size: 14px;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  height: 30px;
  width: 30px;
  transition: all 0.2s ease-in-out;
`,jd=Ke.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 3px;
  margin-bottom: 3px;

  &:last-child {
    margin-bottom: 0;
  }
`,mv=Ke.div`
  flex: none;
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid ${Ne.panelBorder};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 600;
  color: ${Ne.textGrey};
`;Ke.div`
  display: flex;
  align-items: center;
  height: 30px;
  margin-bottom: 3px;
  justify-content: flex-start;
  flex-direction: ${({$reverse:a})=>a?"row-reverse":"row"};

  &:last-child {
    margin-bottom: 0;
  }
`;Ke.div`
  display: flex;
  flex-direction: ${({$reverse:a})=>a?"row-reverse":"row"};
  height: 100%;
  justify-content: space-between;
  align-items: center;
  margin: ${({$reverse:a})=>a?"0 5px 0 0":"0 0 0 5px"};
  gap: 3px;
`;Ke.button`
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  pointer-events: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  position: relative;
  margin: 0 5px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;Ke.div`
  position: absolute;
  background-color: ${Ne.accent};
  box-shadow: 0 0 8px ${Ne.accentGlow};
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  pointer-events: auto;
`;Ke.input.attrs({type:"range"})`
  -webkit-appearance: none;
  appearance: none;
  background: ${Ne.gradientGreyTranslucent};
  border: none;
  height: 100%;
  width: ${Xn.widthLong};
  cursor: pointer;
  margin: 0;
  transition: all 0.2s ease-in-out;
  border-radius: ${({$reverse:a})=>a?Xn.radiusFirst:Xn.radiusLast};

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 8px;
    height: 30px;
    background-color: ${Ne.accent};
    border-radius: ${Xn.radiusMiddle};
  }

  &::-moz-range-thumb {
    width: 10px;
    height: 30px;
    background-color: ${Ne.accent};
    border-radius: ${Xn.radiusMiddle};
  }

  &::-ms-thumb {
    width: 8px;
    height: 24px;
    background-color: ${Ne.accent};
    border-radius: ${Xn.radiusMiddle};
  }
`;Ke.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$reverse:a})=>a?"flex-start":"flex-end"};
  justify-content: center;
  margin: ${({$reverse:a})=>a?"2px -26px 0 0":"2px 0 0 -26px"};
`;Ke.div`
  display: flex;
  flex-direction: ${({$reverse:a})=>a?"row-reverse":"row"};
  align-items: center;
  justify-content: center;
`;const qe={labelW:"40px",fieldW:"52px",gap:"4px",rowH:"26px",cellRadius:"8px",inset:"rgba(0, 0, 0, 0.25)",accentSoft:"rgba(45, 127, 249, 0.45)",accentTint:"rgba(45, 127, 249, 0.18)"},oh=Ke.span`
  flex: none;
  width: ${qe.labelW};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  color: ${Ne.textGrey};
`,lh=Ke.div`
  position: fixed;
  padding: 5px;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  color: ${Ne.textWhite};
  pointer-events: all;
  background-color: ${Ne.panelBackground};
  border: 1px solid ${Ne.panelBorder};
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  border-radius: 12px;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,ga=Ke.hr`
  width: ${({$horizontal:a=!0})=>a?"unset":"1px"};
  height: ${({$horizontal:a=!0})=>a?"1px":"unset"};
  background-color: ${Ne.panelBorder};
  margin: 5px 3px;
  border: none;
`,ms=Ke.button`
  background-color: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({$isRed:a})=>a?Ne.dangerRed:Ne.textWhite};
  font-size: 12px;
  padding: 3px;
  text-transform: none;
  box-shadow: none;

  &:hover {
    color: ${({$isRed:a})=>a?Ne.dangerRedPressed:"#ffffff"};
  }

  &:active {
    color: ${({$isRed:a})=>a?Ne.dangerRedPressed:"#ffffff"};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
  }
`,_3=Ke.div`
  display: flex;
  flex-direction: row;
  gap: ${qe.gap};
  height: ${qe.rowH};
`,hg=Ke.input.attrs({type:"text"})`
  width: ${qe.fieldW};
  outline: none;
  background: ${qe.inset};
  border: 1px solid ${Ne.panelBorder};
  border-radius: ${qe.cellRadius};
  height: ${qe.rowH};
  color: ${Ne.textWhite};
  padding: 0 10px 0 5px;
  box-sizing: border-box;
  font-size: 10px;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
  }

  &:read-only {
    background: ${qe.inset};
    cursor: default;
  }

  &:invalid {
    background-color: ${Ne.dangerRed};
  }
`,pg=Ke.span`
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${Ne.textGrey};
  font-size: 10px;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
`,x3=a=>(a.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function y3(a,e,i=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:x3(a),size:24,node:e,...i.length>0?{aliases:i}:{}}}const S3=a=>{let e="",i=!1;for(const s of a){if(s==="-"||s==="_"||s<=" "){i=e.length>0;continue}e.length===0?e+=s.toLowerCase():e+=i?s.toUpperCase():s,i=!1}return e},M3=a=>{const e=S3(a);return e.charAt(0).toUpperCase()+e.slice(1)},mg=(...a)=>{const e=new Set;for(const i of a)if(typeof i=="string")for(const s of i.split(/\s+/))s&&e.add(s);return[...e].join(" ")},Ko={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Wm(a){return a!=null}function b3(a,e={}){var v,S;const i=e.attributeNames??{},s=b=>i[b]??b,l=a.size??a.width??Ko.width,c=a.size??a.height??Ko.height,d=((v=a.aliases)==null?void 0:v.filter(b=>typeof b=="string"&&b.trim()!=="").map(b=>`lucide-${b}`))??[],h=[...a.name?[`lucide-${a.name}`]:[],...d],p=((S=e.className)==null?void 0:S.split(" ").filter(Boolean))??[],m=e.includeDefaultClasses===!1?mg(...p):mg("lucide",...h,...p);let _=e.strokeWidth??Ko["stroke-width"];if(e.absoluteStrokeWidth){const b=Number(_)*Number(a.size??a.width??Ko.width)/Number(e.size??e.width??Ko.width);Number.isFinite(b)&&(_=b)}return["svg",{...Object.entries(Ko).reduce((b,[C,y])=>(b[s(C)]=y,b),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&Wm(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&Wm(e.width)&&{[s("width")]:e.width},..."height"in e&&Wm(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:_,...m&&{[s("class")]:m},[s("viewBox")]:`0 0 ${l} ${c}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},a.node.map(b=>{const[C,y,M]=b,R=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...y}:y;return M?[C,R,M]:[C,R]})]}function E3(a,e={}){return b3(a,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const T3=a=>{if(a==null||typeof a!="object")return!1;for(const e in a)if(Object.prototype.hasOwnProperty.call(a,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&a[e]!=null)return!0;return!1},A3=yt.createContext({}),w3=()=>yt.useContext(A3),R3=yt.forwardRef(({color:a,size:e,width:i,height:s,strokeWidth:l,absoluteStrokeWidth:c,nonScalingStroke:d,className:h="",children:p,iconNode:m=[],icon:_={node:m,aliases:[],size:24},...g},v)=>{const{size:S=24,strokeWidth:b=2,absoluteStrokeWidth:C=!1,nonScalingStroke:y=!1,color:M="currentColor",className:R=""}=w3()??{},I=T3(g),[N,k,L=[]]=E3(_,{color:a??M,width:i??e??S,height:s??e??S,strokeWidth:l??b,absoluteStrokeWidth:c??C,nonScalingStroke:d??y,className:mg(R,h),hasA11yProp:I,attributes:g});return yt.createElement(N,{ref:v,...k},[...L.map(([P,E])=>yt.createElement(P,E)),...Array.isArray(p)?p:[p]])});function Lt(a,e=[],i=[]){const s=typeof a=="string"?y3(a,e,i):a,l=yt.forwardRef(({className:c,...d},h)=>yt.createElement(R3,{ref:h,icon:s,className:c,...d}));return s.name&&(l.displayName=M3(s.name)),l}const zb={name:"armchair",size:24,node:[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]]};zb.node;const C3=Lt(zb),Ib={name:"arrow-big-up",size:24,node:[["path",{d:"M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z",key:"106j91"}]]};Ib.node;const D3=Lt(Ib),Fb={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};Fb.node;const N3=Lt(Fb),Bb={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};Bb.node;const U3=Lt(Bb),Hb={name:"arrow-right-to-line",size:24,node:[["path",{d:"M17 12H3",key:"8awo09"}],["path",{d:"m11 18 6-6-6-6",key:"8c2y43"}],["path",{d:"M21 5v14",key:"nzette"}]]};Hb.node;const L3=Lt(Hb),Gb={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};Gb.node;const P3=Lt(Gb),Vb={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};Vb.node;const O3=Lt(Vb),kb={name:"atom",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5",key:"csjd9w"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5",key:"48s74k"}]]};kb.node;const z3=Lt(kb),Xb={name:"ban",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M4.929 4.929 19.07 19.071",key:"196cmz"}]]};Xb.node;const I3=Lt(Xb),jb={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};jb.node;const F3=Lt(jb),qb={name:"bug",size:24,node:[["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",key:"uouzyp"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4",key:"1b0z45"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97",key:"5cxbf6"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4",key:"1fjd4g"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97",key:"1d7oge"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13",key:"1vgav8"}]]};qb.node;const B3=Lt(qb),Wb={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Wb.node;const H3=Lt(Wb),Yb={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Yb.node;const G3=Lt(Yb),Zb={name:"circle-dot",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]};Zb.node;const V3=Lt(Zb),$b={name:"circle-play",size:24,node:[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",key:"kmsa83"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],aliases:["play-circle"]};$b.node;const k3=Lt($b),Qb={name:"circle-x",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],aliases:["x-circle"]};Qb.node;const X3=Lt(Qb),Kb={name:"corner-down-left",size:24,node:[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]]};Kb.node;const j3=Lt(Kb),Jb={name:"delete",size:24,node:[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",key:"1yo7s0"}],["path",{d:"m12 9 6 6",key:"anjzzh"}],["path",{d:"m18 9-6 6",key:"1fp51s"}]]};Jb.node;const q3=Lt(Jb),eE={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};eE.node;const W3=Lt(eE),tE={name:"gamepad-2",size:24,node:[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59q-.008.077-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5",key:"n2n8tk"}]]};tE.node;const Y3=Lt(tE),nE={name:"glasses",size:24,node:[["circle",{cx:"6",cy:"15",r:"4",key:"vux9w4"}],["circle",{cx:"18",cy:"15",r:"4",key:"18o8ve"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"1ag4bs"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2",key:"1hm1gs"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2",key:"1r31ai"}]]};nE.node;const Z3=Lt(nE),iE={name:"hand",size:24,node:[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"9oxfbm"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2",key:"xd57qx"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8",key:"1ej2ej"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]]};iE.node;const $3=Lt(iE),aE={name:"keyboard",size:24,node:[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]};aE.node;const Q3=Lt(aE),rE={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};rE.node;const K3=Lt(rE),sE={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};sE.node;const J3=Lt(sE),oE={name:"mouse-left",size:24,node:[["path",{d:"M12 7.318V10",key:"17s7lh"}],["path",{d:"M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7",key:"imk5ea"}],["circle",{cx:"7",cy:"4",r:"2",key:"ra7k3"}]]};oE.node;const eR=Lt(oE),lE={name:"mouse-right",size:24,node:[["path",{d:"M12 7.318V10",key:"17s7lh"}],["path",{d:"M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7",key:"2es5nn"}],["circle",{cx:"17",cy:"4",r:"2",key:"y5j2s2"}]]};lE.node;const tR=Lt(lE),cE={name:"mouse",size:24,node:[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7",key:"11ol66"}],["path",{d:"M12 6v4",key:"16clxf"}]]};cE.node;const nR=Lt(cE),uE={name:"pin",size:24,node:[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]]};uE.node;const iR=Lt(uE),fE={name:"plug",size:24,node:[["path",{d:"M12 22v-5",key:"1ega77"}],["path",{d:"M15 8V2",key:"18g5xt"}],["path",{d:"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z",key:"1xoxul"}],["path",{d:"M9 8V2",key:"14iosj"}]]};fE.node;const aR=Lt(fE),dE={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};dE.node;const rR=Lt(dE),hE={name:"save",size:24,node:[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]};hE.node;const sR=Lt(hE),pE={name:"scan-eye",size:24,node:[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",key:"11ak4c"}]]};pE.node;const oR=Lt(pE),mE={name:"scan",size:24,node:[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]};mE.node;const lR=Lt(mE),gE={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};gE.node;const cR=Lt(gE),vE={name:"shapes",size:24,node:[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]]};vE.node;const uR=Lt(vE),_E={name:"video",size:24,node:[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]};_E.node;const fR=Lt(_E),xE={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};xE.node;const dR=Lt(xE),hR={"rotate-ccw":rR,"circle-play":k3,"gamepad-2":Y3,hand:$3,eye:W3,keyboard:Q3,armchair:C3,layers:K3,box:F3,shapes:uR,save:sR,scan:lR,"scan-eye":oR,"log-out":J3,atom:z3,bug:B3,x:dR,settings:cR,"circle-x":X3,plug:aR,glasses:Z3,video:fR,pin:iR,"circle-dot":V3,"chevron-left":H3,"chevron-right":G3,ban:I3,mouse:nR,"mouse-left":eR,"mouse-right":tR,"corner-down-left":j3,"arrow-big-up":D3,"arrow-up":O3,"arrow-down":N3,"arrow-left":U3,"arrow-right":P3,"arrow-right-to-line":L3,delete:q3},pR=({size:a,color:e,style:i})=>U.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 14 14",fill:"none",style:i,children:[U.jsx("path",{fill:e,d:"M10.5 8.367a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z"}),U.jsx("path",{fill:e,fillRule:"evenodd",d:"M0 5.8A2.8 2.8 0 0 1 2.8 3h8.4A2.8 2.8 0 0 1 14 5.8v2.8a2.8 2.8 0 0 1-2.8 2.8H9.526c-.619 0-1.184-.35-1.46-.903l-.108-.214a.933.933 0 0 0-.835-.516h-.246c-.354 0-.677.2-.835.516l-.107.214a1.633 1.633 0 0 1-1.461.903H2.8A2.8 2.8 0 0 1 0 8.6V5.8Zm4.9 1.167a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Zm8.367-.768a.268.268 0 0 0 .076-.292 2.942 2.942 0 0 0-.187-.407l-.055-.096a3.012 3.012 0 0 0-.262-.37.27.27 0 0 0-.29-.08l-.66.21a2.279 2.279 0 0 0-.522-.302l-.148-.676a.268.268 0 0 0-.215-.211 3.062 3.062 0 0 0-1.008.001.268.268 0 0 0-.215.21l-.148.677a2.28 2.28 0 0 0-.522.301l-.66-.21a.268.268 0 0 0-.29.081c-.096.116-.184.24-.262.37l-.056.096c-.072.13-.135.265-.187.406a.268.268 0 0 0 .076.292l.513.467a2.293 2.293 0 0 0 0 .603l-.513.467a.268.268 0 0 0-.076.291c.052.141.115.276.187.407l.056.096c.078.13.166.253.262.37a.27.27 0 0 0 .29.08l.66-.211c.158.122.333.224.52.3l.149.677a.268.268 0 0 0 .215.211 3.06 3.06 0 0 0 1.007 0 .268.268 0 0 0 .216-.21l.148-.677a2.28 2.28 0 0 0 .521-.301l.66.21c.105.033.22.004.29-.08.097-.117.184-.24.263-.37l.055-.097c.073-.13.135-.265.188-.406a.268.268 0 0 0-.076-.292l-.513-.466a2.299 2.299 0 0 0 0-.602l.513-.467Z"})]}),rt=({name:a,size:e=16,color:i="currentColor",strokeWidth:s=2,style:l})=>{if(a==="iwer")return U.jsx(pR,{size:e,color:i,style:l});const c=hR[a];return c?U.jsx(c,{size:e,color:i,strokeWidth:s,style:l}):null},Fa={KeyA:"A",KeyB:"B",KeyC:"C",KeyD:"D",KeyE:"E",KeyF:"F",KeyG:"G",KeyH:"H",KeyI:"I",KeyJ:"J",KeyK:"K",KeyL:"L",KeyM:"M",KeyN:"N",KeyO:"O",KeyP:"P",KeyQ:"Q",KeyR:"R",KeyS:"S",KeyT:"T",KeyU:"U",KeyV:"V",KeyW:"W",KeyX:"X",KeyY:"Y",KeyZ:"Z",Digit0:"0",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Tab:U.jsx(rt,{name:"arrow-right-to-line",size:15}),Backspace:U.jsx(rt,{name:"delete",size:15}),Enter:U.jsx(rt,{name:"corner-down-left",size:15}),ShiftLeft:U.jsx(rt,{name:"arrow-big-up",size:15}),ShiftRight:U.jsx(rt,{name:"arrow-big-up",size:15}),Space:" ",ArrowUp:U.jsx(rt,{name:"arrow-up",size:15}),ArrowDown:U.jsx(rt,{name:"arrow-down",size:15}),ArrowLeft:U.jsx(rt,{name:"arrow-left",size:15}),ArrowRight:U.jsx(rt,{name:"arrow-right",size:15}),Semicolon:";",Equal:"=",Comma:",",Minus:"-",Period:".",Slash:"/",Backquote:"`",BracketLeft:"[",Backslash:"\\",BracketRight:"]",Quote:"'",MouseLeft:U.jsx(rt,{name:"mouse-left",size:15}),MouseRight:U.jsx(rt,{name:"mouse-right",size:15})},s1=a=>{let e;const i=new Set,s=(m,_)=>{const g=typeof m=="function"?m(e):m;if(!Object.is(g,e)){const v=e;e=_??(typeof g!="object"||g===null)?g:Object.assign({},e,g),i.forEach(S=>S(e,v))}},l=()=>e,h={setState:s,getState:l,getInitialState:()=>p,subscribe:m=>(i.add(m),()=>i.delete(m))},p=e=a(s,l,h);return h},mR=a=>a?s1(a):s1,gR=a=>a;function vR(a,e=gR){const i=wt.useSyncExternalStore(a.subscribe,wt.useCallback(()=>e(a.getState()),[a,e]),()=>e(a.getInitialState()));return wt.useDebugValue(i),i}const o1=a=>{const e=mR(a),i=s=>vR(e,s);return Object.assign(i,e),i},ch=a=>a?o1(a):o1,_R="iwer-prefs";function mr(a){if(typeof window>"u"||!a)return;const e=window.location.origin==="null"?"*":window.location.origin;window.postMessage({channel:_R,scope:"origin",patch:a},e)}let xR=null;function yR(){return xR}const SR={thumbstick:"Press",trigger:"Trig",squeeze:"Grip","x-button":"X","y-button":"Y","a-button":"A","b-button":"B",thumbrest:"Rest",pose:"Pose",pinch:"Pinch"},MR=a=>{var e;return(e=SR[a])!==null&&e!==void 0?e:a},l1={"thumbstick-up":"arrow-up","thumbstick-down":"arrow-down","thumbstick-left":"arrow-left","thumbstick-right":"arrow-right"},bR=["thumbstick-up","thumbstick-down","thumbstick-left","thumbstick-right","thumbstick"],c1=["trigger","squeeze","a-button","b-button","x-button","y-button","thumbrest","pose","pinch"],u1={left:{"thumbstick-up":"KeyW","thumbstick-down":"KeyS","thumbstick-left":"KeyA","thumbstick-right":"KeyD",thumbstick:"KeyR","x-button":"KeyX","y-button":"KeyZ",trigger:"KeyQ",squeeze:"KeyE",pinch:"MouseLeft",pose:"KeyF"},right:{"thumbstick-up":"ArrowUp","thumbstick-down":"ArrowDown","thumbstick-left":"ArrowLeft","thumbstick-right":"ArrowRight",thumbstick:"Slash","a-button":"Enter","b-button":"ShiftRight",trigger:"MouseLeft",squeeze:"MouseRight",pinch:"MouseRight",pose:"Backslash"}},gv=ch(a=>({keyMap:u1,bindKey:(e,i,s="Unmapped")=>{mr({keymap:{[e]:{[i]:s}}}),a(l=>({keyMap:{...l.keyMap,[e]:{...l.keyMap[e],[i]:s}}}))},resetKeyMap:e=>{const i={...u1[e]};mr({keymap:{[e]:i}}),a(s=>({keyMap:{...s.keyMap,[e]:i}}))}})),ER=Ke.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  background-color: ${qe.inset};
  border-radius: ${qe.cellRadius};
  margin-bottom: ${qe.gap};
  color: ${Ne.textTertiary};
  font-size: 10px;
  line-height: 1.3;
`,f1=Ke.div`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${Ne.textTertiary};
  margin: 4px 0 1px;
`,TR=Ke.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${qe.gap};
  height: ${qe.rowH};
  margin-bottom: ${qe.gap};
`,AR=Ke.div`
  flex: none;
  width: ${qe.labelW};
  height: ${qe.rowH};
  display: flex;
  align-items: center;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  color: ${Ne.textGrey};
`,wR=Ke.button`
  flex: 1 1 auto;
  height: ${qe.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: ${qe.cellRadius};
  border: 1px solid
    ${({$listening:a})=>a?Ne.accent:Ne.panelBorder};
  background-color: ${({$listening:a})=>a?qe.accentTint:Ne.buttonBackground};
  color: ${({$listening:a})=>a?Ne.accent:Ne.textWhite};
  cursor: pointer;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  transition: all 0.12s ease;

  &:hover {
    background-color: ${({$listening:a})=>a?qe.accentTint:Ne.buttonPressed};
  }
  &:focus {
    outline: none;
  }
`,RR=Ke.button`
  flex: none;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  background-color: transparent;
  color: ${Ne.textGrey};
  cursor: pointer;
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
    color: ${Ne.textWhite};
  }
  &:focus {
    outline: none;
  }
`,CR=Ke.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: ${qe.rowH};
  border: none;
  border-radius: ${qe.cellRadius};
  background-color: transparent;
  color: ${Ne.textGrey};
  cursor: pointer;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: 12px;
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
    color: ${Ne.textWhite};
  }
  &:focus {
    outline: none;
  }
`,yE=({handedness:a,actions:e})=>{var i;const{keyMap:s,bindKey:l,resetKeyMap:c}=gv(),[d,h]=yt.useState(null);yt.useEffect(()=>{if(!d)return;const S=y=>{Fa[y.code]&&(l(a,d,y.code),h(null))},b=y=>{const M=y.button===0?"MouseLeft":y.button===2?"MouseRight":null;M&&Fa[M]&&(l(a,d,M),h(null))},C=y=>y.preventDefault();return window.addEventListener("keydown",S),window.addEventListener("mousedown",b),window.addEventListener("contextmenu",C),()=>{window.removeEventListener("keydown",S),window.removeEventListener("mousedown",b),window.removeEventListener("contextmenu",C)}},[d,a,l]);const p=(i=s[a])!==null&&i!==void 0?i:{},m=Object.keys(p).filter(S=>e.includes(S)),_=bR.filter(S=>m.includes(S)),g=m.filter(S=>!S.startsWith("thumbstick")).sort((S,b)=>c1.indexOf(S)-c1.indexOf(b)),v=S=>{const b=Fa[p[S]];return U.jsxs(TR,{children:[U.jsx(AR,{children:l1[S]?U.jsx(rt,{name:l1[S],size:14}):MR(S)}),U.jsx(wR,{type:"button",$listening:d===S,onClick:()=>h(d===S?null:S),onContextMenu:C=>C.preventDefault(),title:"Click, then press a key or mouse button",children:d===S?"press a key…":b??"—"}),U.jsx(RR,{type:"button",onClick:()=>l(a,S),onContextMenu:C=>C.preventDefault(),title:"Clear binding",children:U.jsx(rt,{name:"ban",size:12})})]},S)};return U.jsxs(U.Fragment,{children:[U.jsx(ga,{}),U.jsxs(ER,{children:[U.jsx(rt,{name:"keyboard",size:12}),"Click a binding, then press a key or mouse button"]}),_.length>0&&U.jsx(f1,{children:"Thumbstick"}),_.map(v),g.length>0&&_.length>0&&U.jsx(f1,{children:"Buttons"}),g.map(v),U.jsx(ga,{}),U.jsxs(CR,{type:"button",onClick:()=>c(a),children:[U.jsx(rt,{name:"rotate-ccw",size:12}),"Reset to defaults"]})]})},Fc=16,DR=Ke.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
  margin-bottom: ${qe.gap};
`,NR=Ke.div`
  position: relative;
  flex: none;
  width: ${qe.fieldW};
  height: ${qe.fieldW};
  border-radius: 50%;
  background-color: ${qe.inset};
  box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
`,UR=Ke.div`
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: ${Ne.accent};
  box-shadow: 0 0 8px ${Ne.accentGlow};
  cursor: grab;
  pointer-events: auto;
`,LR=Ke.div`
  display: flex;
  flex-direction: column;
  gap: ${qe.gap};
  flex: 1 1 auto;
  /* Joystick occupies column 1 (= label-width's first field). Offset the X/Y
     stack by one grid gap so the fields land exactly in columns 2 and 3,
     lining up with the Position/Rotation fields above. */
  margin-left: ${qe.gap};
`,d1=Ke.div`
  display: flex;
  gap: ${qe.gap};
  align-items: center;
`,h1=Ke.div`
  position: relative;
  display: inline-block;
  height: ${qe.rowH};
`,PR=Ke.div`
  flex: 1 1 auto;
  height: ${qe.rowH};
  border-radius: ${qe.cellRadius};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  font-size: 11px;
  color: ${Ne.textWhite};
  background-color: ${({$active:a})=>a?qe.accentTint:qe.inset};
  transition: background-color 0.12s ease;
`,p1=Ke.button`
  flex: none;
  width: 22px;
  height: ${qe.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${({$active:a})=>a?qe.accentTint:"transparent"};
  color: ${({$active:a})=>a?Ne.accent:Ne.textGrey};

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
  }
  &:focus {
    outline: none;
  }
`,OR=Ke.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${qe.gap};
  margin-left: ${qe.gap};
`,zR=({xrController:a,pointerLocked:e,buttonId:i,mappedKeyUp:s,mappedKeyDown:l,mappedKeyLeft:c,mappedKeyRight:d,mappedKeyPressed:h})=>{const p=yt.useRef(null),m=yt.useRef({x:0,y:0}),_=yt.useRef(!1),[g,v]=yt.useState({x:0,y:0}),[S,b]=yt.useState(!1),[C,y]=yt.useState(!1),M=yt.useRef(!1);M.current=C;const[R,I]=yt.useState(!1),[N,k]=yt.useState({up:!1,down:!1,left:!1,right:!1,pressed:!1}),L=yt.useRef(N);L.current=N;const P=F=>{const Z=p.current;if(!Z)return;const te=Z.getBoundingClientRect();m.current={x:te.left+te.width/2,y:te.top+te.height/2},_.current=!0,F.preventDefault()};yt.useEffect(()=>{const F=te=>{if(!_.current||!p.current)return;const he=te.clientX-m.current.x,q=te.clientY-m.current.y,G=Math.sqrt(he*he+q*q);let X=he,Q=q;if(G>Fc){const Ee=Math.atan2(q,he);X=Math.cos(Ee)*Fc,Q=Math.sin(Ee)*Fc}p.current.style.transform=`translate(${X}px, ${Q}px)`;const pe=X/Fc,ge=Q/Fc;a.updateAxes(i,pe,ge),v({x:pe,y:ge})},Z=()=>{_.current&&(_.current=!1,p.current&&(p.current.style.transform="translate(0, 0)"),a.updateAxes(i,0,0),v({x:0,y:0}))};return document.addEventListener("mousemove",F),document.addEventListener("mouseup",Z),()=>{document.removeEventListener("mousemove",F),document.removeEventListener("mouseup",Z)}},[i,a]),yt.useEffect(()=>{const F=()=>{S&&!M.current&&(b(!1),a.updateButtonValue(i,0))};return window.addEventListener("mouseup",F),()=>window.removeEventListener("mouseup",F)},[S,i,a]),yt.useEffect(()=>{if(!e)return;const F=Q=>{const pe=(Q.right?1:0)-(Q.left?1:0),ge=(Q.down?1:0)-(Q.up?1:0),Ee=Math.sqrt(pe*pe+ge*ge);Ee===0?a.updateAxes(i,0,0):a.updateAxes(i,pe/Ee,ge/Ee)},Z=(Q,pe)=>{if(!Q)return;const ge={...L.current};let Ee=!1;Q===s&&(ge.up=pe,Ee=!0),Q===l&&(ge.down=pe,Ee=!0),Q===c&&(ge.left=pe,Ee=!0),Q===d&&(ge.right=pe,Ee=!0),Q===h&&(ge.pressed=pe,Ee=!0,a.updateButtonValue(i,pe?1:0)),Ee&&(k(ge),F(ge))},te=Q=>Q.button===0?"MouseLeft":Q.button===2?"MouseRight":null,he=Q=>Z(Q.code,!0),q=Q=>Z(Q.code,!1),G=Q=>Z(te(Q),!0),X=Q=>Z(te(Q),!1);return window.addEventListener("keydown",he),window.addEventListener("keyup",q),window.addEventListener("mousedown",G),window.addEventListener("mouseup",X),()=>{window.removeEventListener("keydown",he),window.removeEventListener("keyup",q),window.removeEventListener("mousedown",G),window.removeEventListener("mouseup",X)}},[e,s,l,c,d,h,i,a]);const E=()=>{C||(b(!0),a.updateButtonValue(i,1))},O=()=>{const F=!C;y(F),b(F),a.updateButtonValue(i,F?1:0)},V=()=>{const F=!R;I(F),a.updateButtonTouch(i,F)};return e?U.jsxs(U.Fragment,{children:[U.jsxs(jd,{children:[U.jsx(mv,{children:"Stick"}),U.jsx(Qs,{$pressed:N.up,children:Fa[s]}),U.jsx(Qs,{$pressed:N.pressed,children:Fa[h]})]}),U.jsxs(jd,{children:[U.jsx(Qs,{$pressed:N.left,children:Fa[c]}),U.jsx(Qs,{$pressed:N.down,children:Fa[l]}),U.jsx(Qs,{$pressed:N.right,children:Fa[d]})]})]}):U.jsxs(DR,{children:[U.jsx(oh,{children:"Stick"}),U.jsx(NR,{children:U.jsx(UR,{ref:p,onMouseDown:P})}),U.jsxs(LR,{children:[U.jsxs(d1,{children:[U.jsxs(h1,{children:[U.jsx(hg,{readOnly:!0,value:g.x.toFixed(2)}),U.jsx(pg,{children:"X"})]}),U.jsxs(h1,{children:[U.jsx(hg,{readOnly:!0,value:g.y.toFixed(2)}),U.jsx(pg,{children:"Y"})]})]}),U.jsxs(d1,{style:{gap:0},children:[U.jsx(PR,{$active:S||C,onMouseDown:E,children:"click"}),U.jsxs(OR,{children:[U.jsx(p1,{$active:C,onClick:O,type:"button",title:"Hold (latch)",children:U.jsx(rt,{name:"pin",size:12})}),U.jsx(p1,{$active:R,onClick:V,type:"button",title:"Toggle touch state",children:U.jsx(rt,{name:"circle-dot",size:12})})]})]})]})]})},IR=Ke.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  height: ${qe.rowH};
  margin-bottom: ${qe.gap};

  &:last-child {
    margin-bottom: 0;
  }
`,FR=Ke.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${qe.gap};
  margin-left: ${qe.gap};
`,BR=Ke.div`
  position: relative;
  flex: 1 1 auto;
  height: ${qe.rowH};
  border-radius: ${qe.cellRadius};
  cursor: pointer;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  user-select: none;
  background-color: ${({$active:a})=>a?qe.accentTint:qe.inset};
  transition: background-color 0.12s ease;
`,HR=Ke.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: ${qe.accentSoft};
  pointer-events: none;
`,GR=Ke.span`
  position: relative;
  z-index: 1;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11px;
  color: ${Ne.textWhite};
  pointer-events: none;
`,m1=Ke.button`
  flex: none;
  width: 22px;
  height: ${qe.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${({$active:a})=>a?qe.accentTint:"transparent"};
  color: ${({$active:a})=>a?Ne.accent:Ne.textGrey};
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
  }
  &:focus {
    outline: none;
  }
`,SE=({label:a,analog:e,supportsTouch:i,mappedKey:s,pointerLocked:l,onValue:c,onTouch:d})=>{const[h,p]=yt.useState(0),[m,_]=yt.useState(!1),[g,v]=yt.useState(!1),[S,b]=yt.useState(!1),C=yt.useRef(null),y=yt.useRef(!1),M=yt.useRef(!1);M.current=m;const R=P=>{const E=Math.min(1,Math.max(0,P));p(E),c(E)};yt.useEffect(()=>{if(!l)return;const P=te=>{c(te?1:0),b(te)},E=te=>s==="MouseLeft"&&te.button===0||s==="MouseRight"&&te.button===2,O=te=>{te.code===s&&P(!0)},V=te=>{te.code===s&&P(!1)},F=te=>{E(te)&&P(!0)},Z=te=>{E(te)&&P(!1)};return window.addEventListener("keydown",O),window.addEventListener("keyup",V),window.addEventListener("mousedown",F),window.addEventListener("mouseup",Z),()=>{window.removeEventListener("keydown",O),window.removeEventListener("keyup",V),window.removeEventListener("mousedown",F),window.removeEventListener("mouseup",Z)}},[s,l,c]),yt.useEffect(()=>{const P=O=>{if(!y.current||!e||!C.current)return;const V=C.current.getBoundingClientRect();R((O.clientX-V.left)/V.width)},E=()=>{y.current&&(y.current=!1,M.current||R(0))};return window.addEventListener("mousemove",P),window.addEventListener("mouseup",E),()=>{window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",E)}},[e]);const I=()=>{m||(y.current=!0,R(1))},N=()=>{const P=!m;_(P),R(P?h>0?h:1:0)},k=()=>{const P=!g;v(P),d==null||d(P)};if(l)return U.jsxs(jd,{children:[U.jsx(mv,{children:a}),U.jsx(Qs,{$pressed:S,children:Fa[s]})]});const L=e?h.toFixed(2):m?"hold":"press";return U.jsxs(IR,{children:[U.jsx(oh,{children:a}),U.jsxs(BR,{ref:C,$active:!e&&h>0,onMouseDown:I,title:"Click to press; drag to set value",children:[e&&U.jsx(HR,{style:{width:`${h*100}%`}}),U.jsx(GR,{children:L})]}),U.jsxs(FR,{children:[U.jsx(m1,{$active:m,onClick:N,title:"Hold (latch)",type:"button",children:U.jsx(rt,{name:"pin",size:12})}),i&&U.jsx(m1,{$active:g,onClick:k,title:"Toggle touch state",type:"button",children:U.jsx(rt,{name:"circle-dot",size:12})})]})]})};function Jo(a,e){const i=Math.pow(10,e);return Math.round(a*i)/i}const VR=Ke.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: ${({$mb:a})=>a??"0"};
`,kR=Ke.div`
  position: relative;
  display: inline-block;
  height: 26px;
`,gu=({vector:a,label:e="",multiplier:i=1,precision:s=2,onValidInput:l=()=>{},marginBottom:c="0"})=>{const[d,h]=yt.useState({x:(a.x/i).toFixed(s),y:(a.y/i).toFixed(s),z:(a.z/i).toFixed(s)}),p=yt.useRef({x:Jo(a.x/i,s),y:Jo(a.y/i,s),z:Jo(a.z/i,s)}),m=yt.useRef(null),_=yt.useRef({x:0,y:0,z:0}),g=()=>{const S=_.current;S.x=Jo(a.x/i,s),S.y=Jo(a.y/i,s),S.z=Jo(a.z/i,s);const{x:b,y:C,z:y}=p.current;(S.x!==b||S.y!==C||S.z!==y)&&(p.current={x:S.x,y:S.y,z:S.z},h({x:S.x.toFixed(s),y:S.y.toFixed(s),z:S.z.toFixed(s)})),m.current=requestAnimationFrame(g)};yt.useEffect(()=>(m.current=requestAnimationFrame(g),()=>{m.current&&cancelAnimationFrame(m.current)}),[a,i,s]);const v=S=>b=>{const C=b.target.value,y=parseFloat(C);h(M=>({...M,[S]:C})),isNaN(y)||(p.current[S]=y,a[S]=y*i,l())};return U.jsxs(VR,{$mb:c,children:[U.jsx(oh,{children:e}),U.jsx(_3,{children:["x","y","z"].map(S=>U.jsxs(kR,{children:[U.jsx(hg,{value:d[S],onChange:v(S),className:parseFloat(d[S])!==p.current[S]?"invalid":void 0}),U.jsx(pg,{children:S.toUpperCase()})]},`${e}-${S}`))})]})},g1={thumbstick:"Stick",trigger:"Trig",squeeze:"Grip","a-button":"A","b-button":"B","x-button":"X","y-button":"Y",thumbrest:"Rest",menu:"Menu"};function XR(a){return g1[a]?g1[a]:a.charAt(0).toUpperCase()+a.slice(1).replace(/-button$/,"")}function jR(a){const e=new Set;for(const s of a.axes)s&&s.id&&e.add(s.id);const i=a.buttons.filter(s=>s!==null).map(s=>({id:s.id,type:s.type,hasAxes:e.has(s.id)}));return i.sort((s,l)=>s.hasAxes&&!l.hasAxes?-1:!s.hasAxes&&l.hasAxes?1:0),i}const qR=({controller:a,handle:e,handedness:i,pointerLocked:s})=>{const{keyMap:l}=gv(),[c,d]=wt.useState(a.connected),[h,p]=wt.useState(!1),m=jR(a.gamepadConfig),_=m.flatMap(g=>g.hasAxes?[`${g.id}-left`,`${g.id}-right`,`${g.id}-up`,`${g.id}-down`,g.id]:g.id);return wt.useEffect(()=>{s&&p(!1)},[s]),U.jsxs(lh,{style:i==="left"?{left:"8px",bottom:"8px"}:{right:"8px",bottom:"8px"},children:[!s&&U.jsxs("div",{style:{display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center"},children:[U.jsxs("div",{style:{fontSize:"14px",fontWeight:600,display:"flex",flexDirection:"row",alignItems:"center",gap:"6px"},children:[U.jsx(rt,{name:"gamepad-2",size:15}),"Controller [",i==="left"?"L":"R","]"]}),U.jsx("div",{style:{display:"flex",flexDirection:"row",gap:"1px"},children:c?U.jsxs(U.Fragment,{children:[U.jsx(ms,{title:`Click to ${h?"close":"change"} key bindings`,onClick:()=>p(!h),children:U.jsx(rt,{name:"settings",size:14})}),U.jsx(ms,{title:`Click to disconnect ${i} controller`,$isRed:!0,onClick:()=>{a.connected=!1,d(!1)},children:U.jsx(rt,{name:"circle-x",size:14})})]}):U.jsx(ms,{title:`Click to reconnect ${i} controller`,onClick:()=>{a.connected=!0,d(!0)},style:{marginLeft:"5px"},children:U.jsx(rt,{name:"plug",size:14})})})]}),c&&!s&&U.jsxs(U.Fragment,{children:[!h&&U.jsxs(U.Fragment,{children:[U.jsx(ga,{}),U.jsx(gu,{vector:e.position,label:"Pos",marginBottom:qe.gap}),U.jsx(gu,{vector:e.rotation,label:"Rot"})]}),U.jsx(ga,{})]}),c&&(h?U.jsx(yE,{handedness:i,actions:_}):m.map(g=>{const v=l[i];return g.hasAxes?U.jsx(zR,{xrController:a,pointerLocked:s,buttonId:g.id,mappedKeyUp:v[`${g.id}-up`],mappedKeyDown:v[`${g.id}-down`],mappedKeyLeft:v[`${g.id}-left`],mappedKeyRight:v[`${g.id}-right`],mappedKeyPressed:v[g.id]},g.id):U.jsx(SE,{label:XR(g.id),analog:g.type==="analog",supportsTouch:!0,mappedKey:v[g.id],pointerLocked:s,onValue:S=>a.updateButtonValue(g.id,S),onTouch:S=>a.updateButtonTouch(g.id,S)},g.id)}))]},i)},WR=["default","point","fist","open","thumbs-up"];function YR(a){const e=WR.filter(i=>a.includes(i));return e.length>0?e:[...a]}function ZR(a,e,i){const s=YR(e),l=s.indexOf(a);return l===-1?i>0?s[0]:s[s.length-1]:s[(l+s.length+i)%s.length]}function $R(a,e){return Object.keys(e).length>0?`${a}*`:a}const QR=Ke.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  height: ${qe.rowH};
  margin-bottom: ${qe.gap};
`,KR=Ke.div`
  flex: 1 1 auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${qe.gap};
  height: ${qe.rowH};
`,v1=Ke.button`
  flex: none;
  width: 22px;
  height: ${qe.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${qe.inset};
  color: ${Ne.textGrey};

  &:hover {
    color: ${Ne.textWhite};
  }
  &:focus {
    outline: none;
  }
`,JR=Ke.div`
  flex: 1 1 auto;
  height: ${qe.rowH};
  border-radius: ${qe.cellRadius};
  background-color: ${qe.inset};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: ${Ne.textWhite};
`,eC=({xrDevice:a,hand:e,pointerLocked:i,mappedKey:s})=>{const l=()=>$R(e.poseId,e.fingerPoses),[c,d]=yt.useState(l),[h,p]=yt.useState(!1);yt.useEffect(()=>{const g=()=>d(l());return g(),a.onStateChange(g)},[a,e]);const m=e.inputSource.handedness,_=g=>{const v=ZR(e.poseId,e.poseIds,g);e.poseId=v,d(l()),mr({handPoses:{[m]:v}})};return yt.useEffect(()=>{const g=y=>s==="MouseLeft"&&y.button===0||s==="MouseRight"&&y.button===2,v=y=>{y.repeat||y.code===s&&(_(1),p(!0))},S=y=>{y.code===s&&p(!1)},b=y=>{g(y)&&(_(1),p(!0))},C=y=>{g(y)&&p(!1)};return i&&(window.addEventListener("keydown",v),window.addEventListener("keyup",S),window.addEventListener("mousedown",b),window.addEventListener("mouseup",C)),()=>{window.removeEventListener("keydown",v),window.removeEventListener("keyup",S),window.removeEventListener("mousedown",b),window.removeEventListener("mouseup",C)}},[s,i,e]),i?U.jsxs(jd,{children:[U.jsx(mv,{children:"Pose"}),U.jsx(Qs,{$pressed:h,children:Fa[s]})]}):U.jsxs(QR,{children:[U.jsx(oh,{children:"Pose"}),U.jsxs(KR,{children:[U.jsx(v1,{type:"button",onClick:()=>_(-1),title:"Previous pose",children:U.jsx(rt,{name:"chevron-left",size:14})}),U.jsx(JR,{children:c}),U.jsx(v1,{type:"button",onClick:()=>_(1),title:"Next pose",children:U.jsx(rt,{name:"chevron-right",size:14})})]})]})},tC=({xrDevice:a,hand:e,handle:i,handedness:s,pointerLocked:l})=>{const{keyMap:c}=gv(),[d,h]=wt.useState(e.connected),[p,m]=wt.useState(!1);return wt.useEffect(()=>{l&&m(!1)},[l]),U.jsxs(lh,{style:s==="left"?{left:"8px",bottom:"8px"}:{right:"8px",bottom:"8px"},children:[!l&&U.jsxs("div",{style:{display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center"},children:[U.jsxs("div",{style:{fontSize:"14px",fontWeight:600,display:"flex",flexDirection:"row",alignItems:"center",gap:"6px"},children:[U.jsx(rt,{name:"hand",size:15}),"Hand [",s==="left"?"L":"R","]"]}),U.jsx("div",{style:{display:"flex",flexDirection:"row",gap:"1px"},children:d?U.jsxs(U.Fragment,{children:[U.jsx(ms,{title:`Click to ${p?"close":"change"} key bindings`,onClick:()=>m(!p),children:U.jsx(rt,{name:"settings",size:14})}),U.jsx(ms,{title:`Click to disconnect ${s} hand`,$isRed:!0,onClick:()=>{e.connected=!1,h(!1)},children:U.jsx(rt,{name:"circle-x",size:14})})]}):U.jsx(ms,{title:`Click to reconnect ${s} hand`,onClick:()=>{e.connected=!0,h(!0)},style:{marginLeft:"5px"},children:U.jsx(rt,{name:"plug",size:14})})})]}),d&&!l&&U.jsxs(U.Fragment,{children:[!p&&U.jsxs(U.Fragment,{children:[U.jsx(ga,{}),U.jsx(gu,{vector:i.position,label:"Pos",marginBottom:qe.gap}),U.jsx(gu,{vector:i.rotation,label:"Rot"})]}),U.jsx(ga,{})]}),d&&(p?U.jsx(yE,{handedness:s,actions:["pose","pinch"]}):U.jsxs(U.Fragment,{children:[U.jsx(eC,{xrDevice:a,hand:e,pointerLocked:l,mappedKey:c[s].pose}),U.jsx(SE,{label:"Pinch",analog:!0,supportsTouch:!1,mappedKey:c[s].pinch,pointerLocked:l,onValue:_=>e.updatePinchValue(_)})]}))]},s)},fu=ch(a=>({inputMode:"controller",setInputMode:e=>a(()=>({inputMode:e}))})),nC=({xrDevice:a,inputLayer:e,pointerLocked:i})=>{const s=fu(l=>l.inputMode);return U.jsx(U.Fragment,{children:s==="controller"?Object.entries(a.controllers).map(([l,c])=>U.jsx(qR,{controller:c,handle:e.transformHandles.get(l),handedness:l,pointerLocked:i},`controller-${l}`)):Object.entries(a.hands).map(([l,c])=>U.jsx(tC,{xrDevice:a,hand:c,handle:e.transformHandles.get(l),handedness:l,pointerLocked:i},`hand-${l}`))})},za=ch(a=>({mode:"off",commitHand:"right",setMode:e=>a({mode:e}),setCommitHand:e=>a({commitHand:e})}));function iC(a,e,i,s,l){if(i.width<=0||i.height<=0)return[0,0,-1];const c=s?i.width/2:i.width,d=a-i.left,p=(s&&d>=c?d-c:d)/c*2-1,m=1-(e-i.top)/i.height*2,_=Math.tan(l/2),g=c/i.height,v=p*g*_,S=m*_,b=-1,C=Math.hypot(v,S,b);return[v/C,S/C,b/C]}const Ym=Ke.td`
  text-align: right;
  color: ${Ne.textWhite};
  padding: 0 8px 0 0;
  font-weight: bold;
`,Zm=Ke.td`
  text-align: left;
  color: ${Ne.textGrey};
  padding: 0;
`,gg=248,Zf=Ke(lh)`
  position: absolute;
  top: calc(100% + 8px);
  left: ${({$left:a})=>`${a}px`};
  width: ${gg}px;
  box-sizing: border-box;
  gap: ${Xn.gap};
  padding: 8px;
  overflow: visible;
  z-index: 10;
`,$m=Ke.div`
  min-height: 26px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 4px;

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
    border-radius: ${qe.cellRadius};
  }
`,_1=Ke.strong`
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
`,Qm=Ke.button`
  width: 100%;
  min-height: 42px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid
    ${({$selected:a})=>a?qe.accentSoft:"rgba(255, 255, 255, 0.04)"};
  border-radius: ${qe.cellRadius};
  background: ${({$selected:a})=>a?qe.accentTint:"transparent"};
  color: ${({$selected:a,$unavailable:e})=>e?Ne.textGrey:a?Ne.accent:Ne.textWhite};
  cursor: ${({$unavailable:a})=>a?"default":"pointer"};
  text-align: left;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  &:hover {
    background: ${({$selected:a,$unavailable:e})=>e?a?qe.accentTint:"transparent":a?"rgba(45, 127, 249, 0.24)":"rgba(255, 255, 255, 0.07)"};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
  }
`,Km=Ke.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
`,Jm=Ke.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 15px;
`,Bs=Ke.span`
  color: ${Ne.textGrey};
  font-size: 10px;
  font-weight: 400;
  line-height: 13px;
`,e0=Ke.div`
  padding: 5px 2px 3px;
  color: ${Ne.textGrey};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,x1=Ke.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 2px;
  padding: 2px;
  border-radius: ${qe.cellRadius};
  background: ${({$unavailable:a})=>a?"rgba(20, 20, 22, 0.42)":qe.inset};
`,y1=Ke.button`
  height: ${qe.rowH};
  min-width: 0;
  padding: 0 6px;
  overflow: hidden;
  border: 1px solid
    ${({$selected:a,$unavailable:e})=>a?e?"rgba(255, 255, 255, 0.08)":qe.accentSoft:"transparent"};
  border-radius: 6px;
  background: ${({$selected:a,$unavailable:e})=>a?e?"rgba(255, 255, 255, 0.04)":qe.accentTint:"transparent"};
  color: ${({$selected:a,$unavailable:e})=>e?Ne.textGrey:a?Ne.accent:Ne.textGrey};
  cursor: ${({$unavailable:a})=>a?"not-allowed":"pointer"};
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;

  &:hover {
    color: ${({$unavailable:a})=>a?Ne.textGrey:Ne.textWhite};
    background: ${({$selected:a,$unavailable:e})=>e?a?"rgba(255, 255, 255, 0.04)":"transparent":a?"rgba(45, 127, 249, 0.24)":"rgba(255, 255, 255, 0.06)"};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${Ne.accent};
    outline-offset: 1px;
  }
`,aC=Ke.div`
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr);
  align-items: start;
  gap: 7px;
  padding: 7px 8px;
  border-radius: ${qe.cellRadius};
  background: ${qe.inset};
  color: ${Ne.textGrey};
  font-size: 10px;
  line-height: 14px;
`,rC=Ke.span`
  width: 6px;
  height: 6px;
  margin-top: 4px;
  border-radius: 50%;
  background: ${({$tone:a})=>a==="active"?Ne.accent:a==="error"?Ne.dangerRed:Ne.textGrey};
  box-shadow: ${({$tone:a})=>a==="active"?`0 0 6px ${Ne.accentGlow}`:"none"};
`,sC=Ke.div`
  display: grid;
  gap: 4px;
  padding: 2px;
`,$f=Ke.div`
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  align-items: center;
  gap: 7px;
  color: ${Ne.textGrey};
  font-size: 10px;
  line-height: 13px;

  > :first-child {
    justify-self: center;
  }
`,oC=Ke.span`
  min-width: 20px;
  box-sizing: border-box;
  padding: 2px 4px;
  border: 1px solid ${Ne.panelBorder};
  border-radius: 5px;
  color: ${Ne.textWhite};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  text-align: center;
`;function S1(a){var e;const i=a.activeSession;return{supported:$w(a.supportedFeatures),sessionActive:i!=null,negotiated:!!(i!=null&&i.enabledFeatures.some(s=>s==="gaze-tracking"||s==="eye-tracking")),connected:!!(!((e=a.gaze)===null||e===void 0)&&e.connected)}}function lC(a){const[e,i]=wt.useState(()=>S1(a));return wt.useEffect(()=>{const s=()=>{const c=S1(a);i(d=>d.supported===c.supported&&d.sessionActive===c.sessionActive&&d.negotiated===c.negotiated&&d.connected===c.connected?d:c)};s();const l=window.setInterval(s,500);return()=>window.clearInterval(l)},[a]),e}function Qf(a,e){const[i,s]=wt.useState(0);return wt.useLayoutEffect(()=>{if(!a)return;const l=()=>{const c=e.current,d=c==null?void 0:c.offsetParent;if(!c||!d)return;const h=c.getBoundingClientRect(),p=d.getBoundingClientRect(),m=Math.max(8,Math.min(h.left+h.width/2-gg/2,window.innerWidth-gg-8));s(m-p.left)};return l(),window.addEventListener("resize",l),()=>window.removeEventListener("resize",l)},[a,e]),i}function Kf(a,e){wt.useEffect(()=>{if(!a)return;const i=window.requestAnimationFrame(()=>{var s;const l=e.current,c=l==null?void 0:l.querySelector('[data-autofocus="true"]'),d=l==null?void 0:l.querySelector("button:not([disabled]), input:not([disabled])");(s=c??d)===null||s===void 0||s.focus()});return()=>window.cancelAnimationFrame(i)},[a,e])}const cC=["meeting_room","living_room","music_room","office_large","office_small"];function uC(a){var e;const i=a.sem,s=(e=i==null?void 0:i.environments)!==null&&e!==void 0?e:cC,l=s.filter(d=>{var h,p;return((p=(h=i==null?void 0:i.environmentInfo)===null||h===void 0?void 0:h.call(i,d))===null||p===void 0?void 0:p.kind)==="legacy-scan"}),c=s.filter(d=>!l.includes(d));return!c.length||!l.length?[{label:void 0,ids:s}]:[{label:void 0,ids:c},{label:"Legacy scans",ids:l}]}const fC=Ke.div`
  color: ${Ne.textGrey};
  font-size: 10px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 8px 10px 2px;
`,dC=ch(a=>({infoPanelOpen:!1,envDropDownOpen:!1,headsetOpen:!1,inputMenuOpen:!1,gazePanelOpen:!1,setInfoPanelOpen:e=>a(()=>({infoPanelOpen:e})),setEnvDropDownOpen:e=>a(()=>({envDropDownOpen:e})),setHeadsetOpen:e=>a(()=>({headsetOpen:e})),setInputMenuOpen:e=>a(()=>({inputMenuOpen:e})),setGazePanelOpen:e=>a(()=>({gazePanelOpen:e}))}));function hC(a){return a.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}const Bc=[{value:"off",label:"Off"},{value:"cursor",label:"Cursor"},{value:"head-locked",label:"Head"}],Hc=[{value:"left",label:"Left"},{value:"right",label:"Right"}],pC=({xrDevice:a,inputLayer:e})=>{var i,s,l;const[c,d]=wt.useState(!!(!((i=a.sem)===null||i===void 0)&&i.planesVisible)),[h,p]=wt.useState(!!(!((s=a.sem)===null||s===void 0)&&s.boundingBoxesVisible)),[m,_]=wt.useState(!!(!((l=a.sem)===null||l===void 0)&&l.meshesVisible)),g=a.visibilityMask!==void 0,[v,S]=wt.useState(a.visibilityMaskEnabled),{inputMode:b,setInputMode:C}=fu(),y=za(z=>z.mode),M=za(z=>z.setMode),R=za(z=>z.commitHand),I=za(z=>z.setCommitHand),N=lC(a),k=wt.useRef(null),L=wt.useRef(null),P=wt.useRef(null),E=wt.useRef(null),O=wt.useRef(null),V=wt.useRef(null),F=wt.useRef(null),Z=wt.useRef(null),te=wt.useRef(null),{infoPanelOpen:he,setInfoPanelOpen:q,envDropDownOpen:G,setEnvDropDownOpen:X,headsetOpen:Q,setHeadsetOpen:pe,inputMenuOpen:ge,setInputMenuOpen:Ee,gazePanelOpen:Oe,setGazePanelOpen:ct}=dC(),H=Qf(ge,L),fe=Qf(Oe,P),ee=Qf(Q,E),me=Qf(G,O);Kf(ge,V),Kf(Oe,F),Kf(Q,Z),Kf(G,te),wt.useEffect(()=>{if(!(ge||Oe||Q||G))return;const mt=()=>{Ee(!1),ct(!1),pe(!1),X(!1)},Qe=Te=>{const Ht=k.current;Ht&&Te.composedPath().includes(Ht)||mt()},ft=Te=>{if(Te.key!=="Escape")return;const Ht=!!(k.current&&Te.composedPath().includes(k.current)),D=ge?L.current:Oe?P.current:Q?E.current:O.current;mt(),Ht&&(D==null||D.focus())};return document.addEventListener("pointerdown",Qe,!0),document.addEventListener("keydown",ft),()=>{document.removeEventListener("pointerdown",Qe,!0),document.removeEventListener("keydown",ft)}},[G,Oe,Q,ge,X,ct,pe,Ee]);const de=y==="off"?b:b==="hand"&&y==="cursor"?"gaze-hands":null,Ce=y!=="off"&&N.sessionActive&&N.negotiated&&N.connected?"active":y!=="off"&&N.sessionActive&&N.negotiated&&!N.connected?"error":"idle",be=N.supported?y==="off"?"Off · the app receives no gaze input":N.sessionActive?N.negotiated?N.connected?"Streaming to the XR session":"Source disconnected · far rays are active":"Session didn't request gaze-tracking":"Ready · enter XR to publish gaze":"No eye tracking on this profile · choose a gaze-capable device",Xe=z=>{e.setGazeMode(z),M(e.currentGazeMode),mr({gazeMode:z})},pt=z=>{e.setGazeCommitHand(z),I(z),mr({gazeCommitHand:z})},zt=(z,mt)=>{const Qe=z==="controller"?"controller":"hand",ft=z==="gaze-hands"?"cursor":"off";C(Qe),a.primaryInputMode=Qe,e.setGazeMode(ft),M(e.currentGazeMode),mr({inputMode:Qe,gazeMode:ft}),Ee(!1),mt&&window.requestAnimationFrame(()=>{var Te;return(Te=L.current)===null||Te===void 0?void 0:Te.focus()})},Bt=z=>{N.supported&&Xe(z)},dt=(z,mt)=>{var Qe,ft;if(!N.supported)return;const Te=z.key==="ArrowRight"?1:z.key==="ArrowLeft"?-1:0;if(Te===0)return;z.preventDefault();const Ht=Bc.findIndex(ne=>ne.value===mt),D=Bc[(Ht+Te+Bc.length)%Bc.length];Bt(D.value);const T=(Qe=z.currentTarget.parentElement)===null||Qe===void 0?void 0:Qe.querySelectorAll('[role="radio"]');(ft=T==null?void 0:T[D.value==="off"?0:D.value==="cursor"?1:2])===null||ft===void 0||ft.focus()},Nt=(z,mt)=>{var Qe,ft;if(y==="off"||!N.supported)return;const Te=z.key==="ArrowRight"?1:z.key==="ArrowLeft"?-1:0;if(Te===0)return;z.preventDefault();const Ht=Hc.findIndex(ne=>ne.value===mt),D=Hc[(Ht+Te+Hc.length)%Hc.length];pt(D.value);const T=(Qe=z.currentTarget.parentElement)===null||Qe===void 0?void 0:Qe.querySelectorAll('[role="radio"]');(ft=T==null?void 0:T[D.value==="left"?0:1])===null||ft===void 0||ft.focus()},ut=z=>z?Ne.accent:Ne.textGrey,cn=z=>U.jsx(ti,{style:{fontSize:"12px",width:"100%",justifyContent:"start",borderRadius:"8px",padding:"6px 10px"},onClick:mt=>{var Qe;const ft=yR();ft?ft(z):z==="none"?a.sem.deleteAll():(Qe=a.sem.loadDefaultEnvironment(z))===null||Qe===void 0||Qe.catch(Te=>console.error(`Could not load environment ${z}`,Te)),mr({environment:z}),X(!1),mt.detail===0&&window.requestAnimationFrame(()=>{var Te;return(Te=O.current)===null||Te===void 0?void 0:Te.focus()})},children:hC(z)},z);return U.jsxs("div",{style:{display:"flex",justifyContent:"center",flexDirection:"row",alignItems:"center",gap:"6px",padding:"8px"},children:[U.jsxs("div",{ref:k,style:{position:"relative"},children:[U.jsxs(dg,{children:[U.jsx(ti,{title:"Reset device transforms",onClick:()=>e.resetDeviceTransforms(),children:U.jsx(rt,{name:"rotate-ccw",size:16})}),U.jsx(ti,{title:y==="cursor"?"Pointer lock is unavailable while cursor gaze is active":"Play mode (lock pointer)",disabled:y==="cursor",onClick:()=>{e.lockPointer(),X(!1),q(!1)},children:U.jsx(rt,{name:"circle-play",size:16})}),U.jsx(ti,{ref:L,title:"Select input mode","aria-expanded":ge,"aria-controls":ge?"iwer-input-mode-menu":void 0,$open:ge,onClick:()=>{Ee(!ge),pe(!1),ct(!1),X(!1),q(!1)},children:U.jsx(rt,{name:b==="hand"&&y==="cursor"?"eye":b==="controller"?"gamepad-2":"hand",size:16})}),U.jsx(ti,{ref:P,title:"Configure gaze emulation","aria-expanded":Oe,"aria-controls":Oe?"iwer-gaze-settings":void 0,$active:y!=="off",$open:Oe,onClick:()=>{ct(!Oe),pe(!1),Ee(!1),X(!1),q(!1)},children:U.jsx(rt,{name:"scan-eye",size:16,color:Ce==="error"?Ne.dangerRed:void 0})}),U.jsx(ti,{ref:E,title:"Headset position","aria-expanded":Q,"aria-controls":Q?"iwer-headset-settings":void 0,$open:Q,onClick:()=>{pe(!Q),Ee(!1),ct(!1),X(!1),q(!1)},children:U.jsx(rt,{name:"glasses",size:16})}),U.jsx(ti,{"aria-label":"Field-of-view mask","aria-pressed":v,disabled:!g,title:g?(v?"Disable":"Enable")+" field-of-view mask":"Field-of-view mask unavailable for this device profile",onClick:()=>{a.visibilityMaskEnabled=!a.visibilityMaskEnabled,S(a.visibilityMaskEnabled),mr({visibilityMaskEnabled:a.visibilityMaskEnabled})},children:U.jsx(rt,{name:"scan",size:16,color:g?v?Ne.accent:Ne.textGrey:Ne.textTertiary})}),a.sem&&U.jsxs(U.Fragment,{children:[U.jsx(ga,{$horizontal:!1}),U.jsx(ti,{ref:O,title:"Select emulated environment","aria-expanded":G,"aria-controls":G?"iwer-environment-menu":void 0,$open:G,onClick:()=>{X(!G),Ee(!1),ct(!1),pe(!1),q(!1)},children:U.jsx(rt,{name:"armchair",size:16})}),U.jsx(ti,{title:"Toggle plane visibility",onClick:()=>{a.sem.planesVisible=!c,d(!c)},children:U.jsx(rt,{name:"layers",size:16,color:ut(c)})}),U.jsx(ti,{title:"Toggle bounding-box visibility",onClick:()=>{a.sem.boundingBoxesVisible=!h,p(!h)},children:U.jsx(rt,{name:"box",size:16,color:ut(h)})}),U.jsx(ti,{title:"Toggle mesh visibility",onClick:()=>{a.sem.meshesVisible=!m,_(!m)},children:U.jsx(rt,{name:"shapes",size:16,color:ut(m)})})]}),U.jsx(ga,{$horizontal:!1}),U.jsx(ti,{title:"Save current device pose as the default for this site",onClick:()=>{const z=e.captureDefaultPose();e.applyDefaultPose(z),mr({defaultPose:z})},children:U.jsx(rt,{name:"save",size:16})}),U.jsx(ga,{$horizontal:!1}),U.jsx(ti,{title:"Exit XR session",onClick:()=>{var z;return(z=a.activeSession)===null||z===void 0?void 0:z.end()},children:U.jsx(rt,{name:"log-out",size:16})})]}),ge&&U.jsxs(Zf,{ref:V,id:"iwer-input-mode-menu",role:"group","aria-label":"Input mode",$left:H,children:[U.jsxs($m,{children:[U.jsx(rt,{name:"gamepad-2",size:15}),U.jsx(_1,{children:"Input setup"})]}),U.jsxs(Qm,{type:"button","aria-pressed":de==="controller","data-autofocus":de==="controller",$selected:de==="controller",onClick:z=>zt("controller",z.detail===0),children:[U.jsx(rt,{name:"gamepad-2",size:15}),U.jsxs(Km,{children:[U.jsx(Jm,{children:"Controllers"}),U.jsx(Bs,{children:"Ray + trigger"})]}),de==="controller"?U.jsx(rt,{name:"circle-dot",size:14,color:Ne.accent}):U.jsx("span",{"aria-hidden":"true"})]}),U.jsxs(Qm,{type:"button","aria-pressed":de==="hand","data-autofocus":de==="hand",$selected:de==="hand",onClick:z=>zt("hand",z.detail===0),children:[U.jsx(rt,{name:"hand",size:15}),U.jsxs(Km,{children:[U.jsx(Jm,{children:"Hands"}),U.jsx(Bs,{children:"Ray, poke + grab"})]}),de==="hand"?U.jsx(rt,{name:"circle-dot",size:14,color:Ne.accent}):U.jsx("span",{"aria-hidden":"true"})]}),U.jsxs(Qm,{type:"button","aria-pressed":de==="gaze-hands","data-autofocus":de==="gaze-hands","aria-disabled":!N.supported,"aria-describedby":N.supported?void 0:"iwer-gaze-preset-hint",$selected:de==="gaze-hands",$unavailable:!N.supported,title:N.supported?"Use cursor gaze with hand pinch":"Select a gaze-capable device profile first",onClick:z=>{N.supported&&zt("gaze-hands",z.detail===0)},children:[U.jsx(rt,{name:"eye",size:15}),U.jsxs(Km,{children:[U.jsx(Jm,{children:"Gaze + Hands"}),U.jsx(Bs,{children:"Look, then pinch"})]}),de==="gaze-hands"?U.jsx(rt,{name:"circle-dot",size:14,color:Ne.accent}):U.jsx("span",{"aria-hidden":"true"})]}),!N.supported&&U.jsx(Bs,{id:"iwer-gaze-preset-hint",style:{padding:"4px"},children:"Needs an eye-tracking profile, such as Meta Quest Pro."}),de==null&&U.jsxs(Bs,{style:{padding:"5px 4px 2px"},children:["Custom · ",b==="controller"?"Controllers":"Hands"," + ",y==="head-locked"?"head gaze":"cursor gaze"]})]}),Oe&&U.jsxs(Zf,{ref:F,id:"iwer-gaze-settings",role:"group","aria-label":"Gaze emulation settings",$left:fe,children:[U.jsxs($m,{children:[U.jsx(rt,{name:"eye",size:15}),U.jsx(_1,{children:"Gaze emulation"}),U.jsx(ms,{title:"Close gaze settings",onClick:z=>{var mt;ct(!1),z.detail===0&&((mt=P.current)===null||mt===void 0||mt.focus())},children:U.jsx(rt,{name:"circle-x",size:14})})]}),U.jsxs(aC,{"aria-live":"polite",children:[U.jsx(rC,{$tone:Ce}),U.jsx("span",{children:be})]}),U.jsx(e0,{id:"iwer-gaze-mode-label",children:"Gaze mode"}),U.jsx(x1,{role:"radiogroup","aria-label":"Gaze mode","aria-labelledby":"iwer-gaze-mode-label","aria-disabled":!N.supported,$unavailable:!N.supported,children:Bc.map(({value:z,label:mt})=>U.jsx(y1,{type:"button",role:"radio","aria-checked":y===z,"aria-disabled":!N.supported,tabIndex:y===z?0:-1,"data-autofocus":y===z,$selected:y===z,$unavailable:!N.supported,onClick:()=>Bt(z),onKeyDown:Qe=>dt(Qe,z),children:mt},z))}),U.jsx(e0,{id:"iwer-gaze-hand-label",children:"Commit hand"}),U.jsx(x1,{role:"radiogroup","aria-label":"Gaze commit hand","aria-labelledby":"iwer-gaze-hand-label","aria-disabled":y==="off"||!N.supported,$unavailable:y==="off"||!N.supported,children:Hc.map(({value:z,label:mt})=>U.jsx(y1,{type:"button",role:"radio","aria-checked":R===z,"aria-disabled":y==="off"||!N.supported,tabIndex:R===z?0:-1,$selected:R===z,$unavailable:y==="off"||!N.supported,onClick:()=>{y!=="off"&&N.supported&&pt(z)},onKeyDown:Qe=>Nt(Qe,z),children:mt},z))}),U.jsxs(Bs,{style:{padding:"3px 2px 1px"},children:[b==="hand"?"Pinch":"Trigger"," confirms the gaze target."]}),y==="cursor"&&N.sessionActive&&N.connected&&U.jsxs(U.Fragment,{children:[U.jsx(ga,{}),U.jsx(e0,{children:"Cursor controls"}),U.jsxs(sC,{children:[U.jsxs($f,{children:[U.jsx(rt,{name:"mouse-left",size:14}),U.jsxs("span",{children:["Aim + commit · drag to move"," ",b==="hand"?"hand":"controller"]})]}),U.jsxs($f,{children:[U.jsx(rt,{name:"mouse-right",size:14}),U.jsx("span",{children:"Drag to look around"})]}),U.jsxs($f,{children:[U.jsx(rt,{name:"mouse",size:14}),U.jsx("span",{children:"While held, wheel to adjust depth"})]}),U.jsxs($f,{children:[U.jsx(oC,{children:"Space"}),U.jsx("span",{children:"Reset commit-hand pose"})]})]}),U.jsx(Bs,{style:{padding:"3px 2px 1px"},children:"Play mode is unavailable while cursor gaze is on."})]})]}),Q&&U.jsxs(Zf,{ref:Z,id:"iwer-headset-settings",role:"group","aria-label":"Headset position",$left:ee,children:[U.jsxs($m,{tabIndex:-1,"data-autofocus":"true",style:{fontSize:"13px",fontWeight:600},children:[U.jsx(rt,{name:"glasses",size:15}),a.name]}),U.jsx(ga,{}),U.jsx(gu,{vector:e.combinedCameraPosition,label:"Pos"})]}),G&&U.jsxs(Zf,{ref:te,id:"iwer-environment-menu",role:"group","aria-label":"Emulated environment",$left:me,children:[uC(a).map(({label:z,ids:mt})=>{const Qe=mt.map(cn);if(!z)return U.jsx(wt.Fragment,{children:Qe},"current");const ft="iwer-environment-group-"+z.replace(/\W+/g,"-");return U.jsxs("div",{role:"group","aria-labelledby":ft,children:[U.jsx(fC,{id:ft,children:z}),Qe]},z)}),cn("none")]})]}),U.jsxs(dg,{children:[U.jsx(ti,{title:"About IWER",onClick:()=>{q(!he),Ee(!1),ct(!1),pe(!1),X(!1)},children:U.jsx(rt,{name:"iwer",size:16})}),U.jsx(ti,{title:"Report issues",onClick:()=>window.open("https://github.com/meta-quest/immersive-web-emulation-runtime/issues","_blank"),children:U.jsx(rt,{name:"bug",size:16})})]}),he&&U.jsxs(lh,{style:{top:"50vh",left:"50vw",transform:"translate(-50%, -50%)",maxWidth:"240px",gap:"4px",padding:"16px"},children:[U.jsx("div",{style:{display:"flex",justifyContent:"end"},children:U.jsx(ms,{$isRed:!0,onClick:()=>q(!1),children:U.jsx(rt,{name:"circle-x",size:14})})}),U.jsx("div",{style:{display:"flex",justifyContent:"center"},children:U.jsx(rt,{name:"iwer",size:72})}),U.jsxs("p",{style:{textAlign:"center",padding:"0 5px",margin:"0"},children:[U.jsx("b",{children:"Immersive Web Emulation Runtime"})," (IWER) is a free, open-source WebXR developer tool created by Meta Platforms, Inc."]}),U.jsx("table",{style:{width:"100%",borderCollapse:"collapse",display:"flex",justifyContent:"center",fontSize:"12px",padding:"8px"},children:U.jsxs("tbody",{children:[U.jsxs("tr",{children:[U.jsx(Ym,{children:"IWER"}),U.jsxs(Zm,{children:["v",a.version]})]}),U.jsxs("tr",{children:[U.jsx(Ym,{children:"DevUI"}),U.jsxs(Zm,{children:["v",a.devui.version]})]}),a.sem&&U.jsxs("tr",{children:[U.jsx(Ym,{children:"SEM"}),U.jsxs(Zm,{children:["v",a.sem.version]})]})]})}),U.jsx(r1,{style:{borderRadius:Xn.radiusSolo},onClick:()=>window.open("https://github.com/meta-quest/immersive-web-emulation-runtime/blob/main/LICENSE","_blank"),children:"MIT License"}),U.jsx(r1,{style:{borderRadius:Xn.radiusSolo},onClick:()=>window.open("https://github.com/meta-quest/immersive-web-emulation-runtime","_blank"),children:"View Source on GitHub"})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vv="184",mC=0,M1=1,gC=2,Pd=1,vC=2,su=3,yr=0,Mi=1,gr=2,_r=0,Rl=1,b1=2,E1=3,T1=4,_C=5,Ks=100,xC=101,yC=102,SC=103,MC=104,bC=200,EC=201,TC=202,AC=203,vg=204,_g=205,wC=206,RC=207,CC=208,DC=209,NC=210,UC=211,LC=212,PC=213,OC=214,xg=0,yg=1,Sg=2,Ol=3,Mg=4,bg=5,Eg=6,Tg=7,ME=0,zC=1,IC=2,Va=0,bE=1,EE=2,TE=3,AE=4,wE=5,RE=6,CE=7,DE=300,ro=301,zl=302,t0=303,n0=304,uh=306,Ag=1e3,vr=1001,wg=1002,Qn=1003,FC=1004,Jf=1005,ni=1006,i0=1007,eo=1008,Ji=1009,NE=1010,UE=1011,vu=1012,_v=1013,ja=1014,Ba=1015,Sr=1016,xv=1017,yv=1018,_u=1020,LE=35902,PE=35899,OE=1021,zE=1022,xa=1023,Mr=1026,to=1027,IE=1028,Sv=1029,so=1030,Mv=1031,bv=1033,Od=33776,zd=33777,Id=33778,Fd=33779,Rg=35840,Cg=35841,Dg=35842,Ng=35843,Ug=36196,Lg=37492,Pg=37496,Og=37488,zg=37489,qd=37490,Ig=37491,Fg=37808,Bg=37809,Hg=37810,Gg=37811,Vg=37812,kg=37813,Xg=37814,jg=37815,qg=37816,Wg=37817,Yg=37818,Zg=37819,$g=37820,Qg=37821,Kg=36492,Jg=36494,ev=36495,tv=36283,nv=36284,Wd=36285,iv=36286,BC=3200,A1=0,HC=1,ds="",Qi="srgb",Yd="srgb-linear",Zd="linear",nn="srgb",el=7680,w1=519,GC=512,VC=513,kC=514,Ev=515,XC=516,jC=517,Tv=518,qC=519,R1=35044,C1="300 es",Ha=2e3,$d=2001;function WC(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Qd(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function YC(){const a=Qd("canvas");return a.style.display="block",a}const D1={};function N1(...a){const e="THREE."+a.shift();console.log(e,...a)}function FE(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=a[1];i&&i.isStackTrace?a[0]+=" "+i.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function _t(...a){a=FE(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...a)}}function qt(...a){a=FE(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...a)}}function av(...a){const e=a.join(" ");e in D1||(D1[e]=!0,_t(...a))}function ZC(a,e,i){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const $C={[xg]:yg,[Sg]:Eg,[Mg]:Tg,[Ol]:bg,[yg]:xg,[Eg]:Sg,[Tg]:Mg,[bg]:Ol};class lo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],a0=Math.PI/180,rv=180/Math.PI;function yu(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Jn[a&255]+Jn[a>>8&255]+Jn[a>>16&255]+Jn[a>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[i&63|128]+Jn[i>>8&255]+"-"+Jn[i>>16&255]+Jn[i>>24&255]+Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]).toLowerCase()}function kt(a,e,i){return Math.max(e,Math.min(i,a))}function QC(a,e){return(a%e+e)%e}function r0(a,e,i){return(1-i)*a+i*e}function Gc(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function yi(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Pv=class Pv{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(kt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pv.prototype.isVector2=!0;let an=Pv;class va{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],v=c[d+0],S=c[d+1],b=c[d+2],C=c[d+3];if(g!==C||p!==v||m!==S||_!==b){let y=p*v+m*S+_*b+g*C;y<0&&(v=-v,S=-S,b=-b,C=-C,y=-y);let M=1-h;if(y<.9995){const R=Math.acos(y),I=Math.sin(R);M=Math.sin(M*R)/I,h=Math.sin(h*R)/I,p=p*M+v*h,m=m*M+S*h,_=_*M+b*h,g=g*M+C*h}else{p=p*M+v*h,m=m*M+S*h,_=_*M+b*h,g=g*M+C*h;const R=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=R,m*=R,_*=R,g*=R}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=c[d],v=c[d+1],S=c[d+2],b=c[d+3];return e[i]=h*b+_*g+p*S-m*v,e[i+1]=p*b+_*v+m*g-h*S,e[i+2]=m*b+_*S+h*v-p*g,e[i+3]=_*b-h*g-p*v-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),_=h(l/2),g=h(c/2),v=p(s/2),S=p(l/2),b=p(c/2);switch(d){case"XYZ":this._x=v*_*g+m*S*b,this._y=m*S*g-v*_*b,this._z=m*_*b+v*S*g,this._w=m*_*g-v*S*b;break;case"YXZ":this._x=v*_*g+m*S*b,this._y=m*S*g-v*_*b,this._z=m*_*b-v*S*g,this._w=m*_*g+v*S*b;break;case"ZXY":this._x=v*_*g-m*S*b,this._y=m*S*g+v*_*b,this._z=m*_*b+v*S*g,this._w=m*_*g-v*S*b;break;case"ZYX":this._x=v*_*g-m*S*b,this._y=m*S*g+v*_*b,this._z=m*_*b-v*S*g,this._w=m*_*g+v*S*b;break;case"YZX":this._x=v*_*g+m*S*b,this._y=m*S*g+v*_*b,this._z=m*_*b-v*S*g,this._w=m*_*g-v*S*b;break;case"XZY":this._x=v*_*g-m*S*b,this._y=m*S*g-v*_*b,this._z=m*_*b+v*S*g,this._w=m*_*g+v*S*b;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=s+h+g;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(_-p)*S,this._y=(c-m)*S,this._z=(d-l)*S}else if(s>h&&s>g){const S=2*Math.sqrt(1+s-h-g);this._w=(_-p)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(c+m)/S}else if(h>g){const S=2*Math.sqrt(1+h-s-g);this._w=(c-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+g-s-h);this._w=(d-l)/S,this._x=(c+m)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+l*m-c*p,this._y=l*_+d*p+c*h-s*m,this._z=c*_+d*m+s*p-l*h,this._w=d*_-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,c=-c,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ov=class Ov{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(U1.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(U1.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),_=2*(h*i-c*l),g=2*(c*s-d*i);return this.x=i+p*m+d*g-h*_,this.y=s+p*_+h*m-c*g,this.z=l+p*g+c*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this.z=kt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this.z=kt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return s0.copy(this).projectOnVector(e),this.sub(s0)}reflect(e){return this.sub(s0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(kt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ov.prototype.isVector3=!0;let ue=Ov;const s0=new ue,U1=new va,zv=class zv{constructor(e,i,s,l,c,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,m)}set(e,i,s,l,c,d,h,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=c,_[5]=p,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],_=s[4],g=s[7],v=s[2],S=s[5],b=s[8],C=l[0],y=l[3],M=l[6],R=l[1],I=l[4],N=l[7],k=l[2],L=l[5],P=l[8];return c[0]=d*C+h*R+p*k,c[3]=d*y+h*I+p*L,c[6]=d*M+h*N+p*P,c[1]=m*C+_*R+g*k,c[4]=m*y+_*I+g*L,c[7]=m*M+_*N+g*P,c[2]=v*C+S*R+b*k,c[5]=v*y+S*I+b*L,c[8]=v*M+S*N+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8];return i*d*_-i*h*m-s*c*_+s*h*p+l*c*m-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8],g=_*d-h*m,v=h*p-_*c,S=m*c-d*p,b=i*g+s*v+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=g*C,e[1]=(l*m-_*s)*C,e[2]=(h*s-l*d)*C,e[3]=v*C,e[4]=(_*i-l*p)*C,e[5]=(l*c-h*i)*C,e[6]=S*C,e[7]=(s*p-m*i)*C,e[8]=(d*i-s*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(o0.makeScale(e,i)),this}rotate(e){return this.premultiply(o0.makeRotation(-e)),this}translate(e,i){return this.premultiply(o0.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zv.prototype.isMatrix3=!0;let Mt=zv;const o0=new Mt,L1=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P1=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function KC(){const a={enabled:!0,workingColorSpace:Yd,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===nn&&(l.r=xr(l.r),l.g=xr(l.g),l.b=xr(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===nn&&(l.r=Cl(l.r),l.g=Cl(l.g),l.b=Cl(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ds?Zd:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return av("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return av("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[Yd]:{primaries:e,whitePoint:s,transfer:Zd,toXYZ:L1,fromXYZ:P1,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Qi},outputColorSpaceConfig:{drawingBufferColorSpace:Qi}},[Qi]:{primaries:e,whitePoint:s,transfer:nn,toXYZ:L1,fromXYZ:P1,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Qi}}}),a}const Vt=KC();function xr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Cl(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let tl;class JC{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{tl===void 0&&(tl=Qd("canvas")),tl.width=e.width,tl.height=e.height;const l=tl.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=tl}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Qd("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=xr(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(xr(i[s]/255)*255):i[s]=xr(i[s]);return{data:i,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eD=0;class Av{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eD++}),this.uuid=yu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(l0(l[d].image)):c.push(l0(l[d]))}else c=l0(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function l0(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?JC.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let tD=0;const c0=new ue;class fi extends lo{constructor(e=fi.DEFAULT_IMAGE,i=fi.DEFAULT_MAPPING,s=vr,l=vr,c=ni,d=eo,h=xa,p=Ji,m=fi.DEFAULT_ANISOTROPY,_=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tD++}),this.uuid=yu(),this.name="",this.source=new Av(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new an(0,0),this.repeat=new an(1,1),this.center=new an(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(c0).x}get height(){return this.source.getSize(c0).y}get depth(){return this.source.getSize(c0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){_t(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){_t(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==DE)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ag:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case wg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ag:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case wg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=DE;fi.DEFAULT_ANISOTROPY=1;const Iv=class Iv{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],_=p[4],g=p[8],v=p[1],S=p[5],b=p[9],C=p[2],y=p[6],M=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-C)<.01&&Math.abs(b-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+C)<.1&&Math.abs(b+y)<.1&&Math.abs(m+S+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(m+1)/2,N=(S+1)/2,k=(M+1)/2,L=(_+v)/4,P=(g+C)/4,E=(b+y)/4;return I>N&&I>k?I<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(I),l=L/s,c=P/s):N>k?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=L/l,c=E/l):k<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(k),s=P/c,l=E/c),this.set(s,l,c,i),this}let R=Math.sqrt((y-b)*(y-b)+(g-C)*(g-C)+(v-_)*(v-_));return Math.abs(R)<.001&&(R=1),this.x=(y-b)/R,this.y=(g-C)/R,this.z=(v-_)/R,this.w=Math.acos((m+S+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this.z=kt(this.z,e.z,i.z),this.w=kt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this.z=kt(this.z,e,i),this.w=kt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iv.prototype.isVector4=!0;let En=Iv;class nD extends lo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new En(0,0,e,i),this.scissorTest=!1,this.viewport=new En(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new fi(l),d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Av(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ka extends nD{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class BE extends fi{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iD extends fi{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jd=class Jd{constructor(e,i,s,l,c,d,h,p,m,_,g,v,S,b,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,m,_,g,v,S,b,C,y)}set(e,i,s,l,c,d,h,p,m,_,g,v,S,b,C,y){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=d,M[9]=h,M[13]=p,M[2]=m,M[6]=_,M[10]=g,M[14]=v,M[3]=S,M[7]=b,M[11]=C,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jd().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,s=e.elements,l=1/nl.setFromMatrixColumn(e,0).length(),c=1/nl.setFromMatrixColumn(e,1).length(),d=1/nl.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const v=d*_,S=d*g,b=h*_,C=h*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=S+b*m,i[5]=v-C*m,i[9]=-h*p,i[2]=C-v*m,i[6]=b+S*m,i[10]=d*p}else if(e.order==="YXZ"){const v=p*_,S=p*g,b=m*_,C=m*g;i[0]=v+C*h,i[4]=b*h-S,i[8]=d*m,i[1]=d*g,i[5]=d*_,i[9]=-h,i[2]=S*h-b,i[6]=C+v*h,i[10]=d*p}else if(e.order==="ZXY"){const v=p*_,S=p*g,b=m*_,C=m*g;i[0]=v-C*h,i[4]=-d*g,i[8]=b+S*h,i[1]=S+b*h,i[5]=d*_,i[9]=C-v*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const v=d*_,S=d*g,b=h*_,C=h*g;i[0]=p*_,i[4]=b*m-S,i[8]=v*m+C,i[1]=p*g,i[5]=C*m+v,i[9]=S*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const v=d*p,S=d*m,b=h*p,C=h*m;i[0]=p*_,i[4]=C-v*g,i[8]=b*g+S,i[1]=g,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=S*g+b,i[10]=v-C*g}else if(e.order==="XZY"){const v=d*p,S=d*m,b=h*p,C=h*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+C,i[5]=d*_,i[9]=S*g-b,i[2]=b*g-S,i[6]=h*_,i[10]=C*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aD,e,rD)}lookAt(e,i,s){const l=this.elements;return Li.subVectors(e,i),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),ns.crossVectors(s,Li),ns.lengthSq()===0&&(Math.abs(s.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),ns.crossVectors(s,Li)),ns.normalize(),ed.crossVectors(Li,ns),l[0]=ns.x,l[4]=ed.x,l[8]=Li.x,l[1]=ns.y,l[5]=ed.y,l[9]=Li.y,l[2]=ns.z,l[6]=ed.z,l[10]=Li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],_=s[1],g=s[5],v=s[9],S=s[13],b=s[2],C=s[6],y=s[10],M=s[14],R=s[3],I=s[7],N=s[11],k=s[15],L=l[0],P=l[4],E=l[8],O=l[12],V=l[1],F=l[5],Z=l[9],te=l[13],he=l[2],q=l[6],G=l[10],X=l[14],Q=l[3],pe=l[7],ge=l[11],Ee=l[15];return c[0]=d*L+h*V+p*he+m*Q,c[4]=d*P+h*F+p*q+m*pe,c[8]=d*E+h*Z+p*G+m*ge,c[12]=d*O+h*te+p*X+m*Ee,c[1]=_*L+g*V+v*he+S*Q,c[5]=_*P+g*F+v*q+S*pe,c[9]=_*E+g*Z+v*G+S*ge,c[13]=_*O+g*te+v*X+S*Ee,c[2]=b*L+C*V+y*he+M*Q,c[6]=b*P+C*F+y*q+M*pe,c[10]=b*E+C*Z+y*G+M*ge,c[14]=b*O+C*te+y*X+M*Ee,c[3]=R*L+I*V+N*he+k*Q,c[7]=R*P+I*F+N*q+k*pe,c[11]=R*E+I*Z+N*G+k*ge,c[15]=R*O+I*te+N*X+k*Ee,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],_=e[2],g=e[6],v=e[10],S=e[14],b=e[3],C=e[7],y=e[11],M=e[15],R=p*S-m*v,I=h*S-m*g,N=h*v-p*g,k=d*S-m*_,L=d*v-p*_,P=d*g-h*_;return i*(C*R-y*I+M*N)-s*(b*R-y*k+M*L)+l*(b*I-C*k+M*P)-c*(b*N-C*L+y*P)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8],g=e[9],v=e[10],S=e[11],b=e[12],C=e[13],y=e[14],M=e[15],R=i*h-s*d,I=i*p-l*d,N=i*m-c*d,k=s*p-l*h,L=s*m-c*h,P=l*m-c*p,E=_*C-g*b,O=_*y-v*b,V=_*M-S*b,F=g*y-v*C,Z=g*M-S*C,te=v*M-S*y,he=R*te-I*Z+N*F+k*V-L*O+P*E;if(he===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/he;return e[0]=(h*te-p*Z+m*F)*q,e[1]=(l*Z-s*te-c*F)*q,e[2]=(C*P-y*L+M*k)*q,e[3]=(v*L-g*P-S*k)*q,e[4]=(p*V-d*te-m*O)*q,e[5]=(i*te-l*V+c*O)*q,e[6]=(y*N-b*P-M*I)*q,e[7]=(_*P-v*N+S*I)*q,e[8]=(d*Z-h*V+m*E)*q,e[9]=(s*V-i*Z-c*E)*q,e[10]=(b*L-C*N+M*R)*q,e[11]=(g*N-_*L-S*R)*q,e[12]=(h*O-d*F-p*E)*q,e[13]=(i*F-s*O+l*E)*q,e[14]=(C*I-b*k-y*R)*q,e[15]=(_*k-g*I+v*R)*q,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,p=e.z,m=c*d,_=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,_*h+s,_*p-l*d,0,m*p-l*h,_*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,_=d+d,g=h+h,v=c*m,S=c*_,b=c*g,C=d*_,y=d*g,M=h*g,R=p*m,I=p*_,N=p*g,k=s.x,L=s.y,P=s.z;return l[0]=(1-(C+M))*k,l[1]=(S+N)*k,l[2]=(b-I)*k,l[3]=0,l[4]=(S-N)*L,l[5]=(1-(v+M))*L,l[6]=(y+R)*L,l[7]=0,l[8]=(b+I)*P,l[9]=(y-R)*P,l[10]=(1-(v+C))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinant();if(c===0)return s.set(1,1,1),i.identity(),this;let d=nl.set(l[0],l[1],l[2]).length();const h=nl.set(l[4],l[5],l[6]).length(),p=nl.set(l[8],l[9],l[10]).length();c<0&&(d=-d),ua.copy(this);const m=1/d,_=1/h,g=1/p;return ua.elements[0]*=m,ua.elements[1]*=m,ua.elements[2]*=m,ua.elements[4]*=_,ua.elements[5]*=_,ua.elements[6]*=_,ua.elements[8]*=g,ua.elements[9]*=g,ua.elements[10]*=g,i.setFromRotationMatrix(ua),s.x=d,s.y=h,s.z=p,this}makePerspective(e,i,s,l,c,d,h=Ha,p=!1){const m=this.elements,_=2*c/(i-e),g=2*c/(s-l),v=(i+e)/(i-e),S=(s+l)/(s-l);let b,C;if(p)b=c/(d-c),C=d*c/(d-c);else if(h===Ha)b=-(d+c)/(d-c),C=-2*d*c/(d-c);else if(h===$d)b=-d/(d-c),C=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=Ha,p=!1){const m=this.elements,_=2/(i-e),g=2/(s-l),v=-(i+e)/(i-e),S=-(s+l)/(s-l);let b,C;if(p)b=1/(d-c),C=d/(d-c);else if(h===Ha)b=-2/(d-c),C=-(d+c)/(d-c);else if(h===$d)b=-1/(d-c),C=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Jd.prototype.isMatrix4=!0;let zn=Jd;const nl=new ue,ua=new zn,aD=new ue(0,0,0),rD=new ue(1,1,1),ns=new ue,ed=new ue,Li=new ue,O1=new zn,z1=new va;class gs{constructor(e=0,i=0,s=0,l=gs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],_=l[9],g=l[2],v=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(kt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-kt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return O1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O1,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z1.setFromEuler(this),this.setFromQuaternion(z1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gs.DEFAULT_ORDER="XYZ";class HE{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sD=0;const I1=new ue,il=new va,lr=new zn,td=new ue,Vc=new ue,oD=new ue,lD=new va,F1=new ue(1,0,0),B1=new ue(0,1,0),H1=new ue(0,0,1),G1={type:"added"},cD={type:"removed"},al={type:"childadded",child:null},u0={type:"childremoved",child:null};class zi extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sD++}),this.uuid=yu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zi.DEFAULT_UP.clone();const e=new ue,i=new gs,s=new va,l=new ue(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new zn},normalMatrix:{value:new Mt}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=zi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new HE,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return il.setFromAxisAngle(e,i),this.quaternion.multiply(il),this}rotateOnWorldAxis(e,i){return il.setFromAxisAngle(e,i),this.quaternion.premultiply(il),this}rotateX(e){return this.rotateOnAxis(F1,e)}rotateY(e){return this.rotateOnAxis(B1,e)}rotateZ(e){return this.rotateOnAxis(H1,e)}translateOnAxis(e,i){return I1.copy(e).applyQuaternion(this.quaternion),this.position.add(I1.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(F1,e)}translateY(e){return this.translateOnAxis(B1,e)}translateZ(e){return this.translateOnAxis(H1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?td.copy(e):td.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Vc,td,this.up):lr.lookAt(td,Vc,this.up),this.quaternion.setFromRotationMatrix(lr),l&&(lr.extractRotation(l.matrixWorld),il.setFromRotationMatrix(lr),this.quaternion.premultiply(il.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(qt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G1),al.child=e,this.dispatchEvent(al),al.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cD),u0.child=e,this.dispatchEvent(u0),u0.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G1),al.child=e,this.dispatchEvent(al),al.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,oD),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,lD,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),_=d(e.images),g=d(e.shapes),v=d(e.skeletons),S=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const m in h){const _=h[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}zi.DEFAULT_UP=new ue(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Al extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uD={type:"move"};class f0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Al,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Al,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Al,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const C of e.hand.values()){const y=i.getJointPose(C,s),M=this._getHandJoint(m,C);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),S=.02,b=.005;m.inputState.pinching&&v>S+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=S-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(uD)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Al;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const GE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},nd={h:0,s:0,l:0};function d0(a,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?a+(e-a)*6*i:i<1/2?e:i<2/3?a+(e-a)*6*(2/3-i):a}class on{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Qi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Vt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Vt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Vt.workingColorSpace){if(e=QC(e,1),i=kt(i,0,1),s=kt(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=d0(d,c,e+1/3),this.g=d0(d,c,e),this.b=d0(d,c,e-1/3)}return Vt.colorSpaceToWorking(this,l),this}setStyle(e,i=Qi){function s(c){c!==void 0&&parseFloat(c)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:_t("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Qi){const s=GE[e.toLowerCase()];return s!==void 0?this.setHex(s,i):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Cl(e.r),this.g=Cl(e.g),this.b=Cl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qi){return Vt.workingToColorSpace(ei.copy(this),e),Math.round(kt(ei.r*255,0,255))*65536+Math.round(kt(ei.g*255,0,255))*256+Math.round(kt(ei.b*255,0,255))}getHexString(e=Qi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Vt.workingColorSpace){Vt.workingToColorSpace(ei.copy(this),i);const s=ei.r,l=ei.g,c=ei.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const _=(h+d)/2;if(h===d)p=0,m=0;else{const g=d-h;switch(m=_<=.5?g/(d+h):g/(2-d-h),d){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Vt.workingColorSpace){return Vt.workingToColorSpace(ei.copy(this),i),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Qi){Vt.workingToColorSpace(ei.copy(this),e);const i=ei.r,s=ei.g,l=ei.b;return e!==Qi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(is),this.setHSL(is.h+e,is.s+i,is.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(is),e.getHSL(nd);const s=r0(is.h,nd.h,i),l=r0(is.s,nd.s,i),c=r0(is.l,nd.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new on;on.NAMES=GE;class fD extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const fa=new ue,cr=new ue,h0=new ue,ur=new ue,rl=new ue,sl=new ue,V1=new ue,p0=new ue,m0=new ue,g0=new ue,v0=new En,_0=new En,x0=new En;class _a{constructor(e=new ue,i=new ue,s=new ue){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),fa.subVectors(e,i),l.cross(fa);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){fa.subVectors(l,i),cr.subVectors(s,i),h0.subVectors(e,i);const d=fa.dot(fa),h=fa.dot(cr),p=fa.dot(h0),m=cr.dot(cr),_=cr.dot(h0),g=d*m-h*h;if(g===0)return c.set(0,0,0),null;const v=1/g,S=(m*p-h*_)*v,b=(d*_-h*p)*v;return c.set(1-S-b,b,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,i,s,l,c,d,h,p){return this.getBarycoord(e,i,s,l,ur)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ur.x),p.addScaledVector(d,ur.y),p.addScaledVector(h,ur.z),p)}static getInterpolatedAttribute(e,i,s,l,c,d){return v0.setScalar(0),_0.setScalar(0),x0.setScalar(0),v0.fromBufferAttribute(e,i),_0.fromBufferAttribute(e,s),x0.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(v0,c.x),d.addScaledVector(_0,c.y),d.addScaledVector(x0,c.z),d}static isFrontFacing(e,i,s,l){return fa.subVectors(s,i),cr.subVectors(e,i),fa.cross(cr).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fa.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),fa.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return _a.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return _a.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return _a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;rl.subVectors(l,s),sl.subVectors(c,s),p0.subVectors(e,s);const p=rl.dot(p0),m=sl.dot(p0);if(p<=0&&m<=0)return i.copy(s);m0.subVectors(e,l);const _=rl.dot(m0),g=sl.dot(m0);if(_>=0&&g<=_)return i.copy(l);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return d=p/(p-_),i.copy(s).addScaledVector(rl,d);g0.subVectors(e,c);const S=rl.dot(g0),b=sl.dot(g0);if(b>=0&&S<=b)return i.copy(c);const C=S*m-p*b;if(C<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(sl,h);const y=_*b-S*g;if(y<=0&&g-_>=0&&S-b>=0)return V1.subVectors(c,l),h=(g-_)/(g-_+(S-b)),i.copy(l).addScaledVector(V1,h);const M=1/(y+C+v);return d=C*M,h=v*M,i.copy(s).addScaledVector(rl,d).addScaledVector(sl,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Su{constructor(e=new ue(1/0,1/0,1/0),i=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(da.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(da.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=da.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,da):da.fromBufferAttribute(c,d),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),id.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),id.copy(s.boundingBox)),id.applyMatrix4(e.matrixWorld),this.union(id)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kc),ad.subVectors(this.max,kc),ol.subVectors(e.a,kc),ll.subVectors(e.b,kc),cl.subVectors(e.c,kc),as.subVectors(ll,ol),rs.subVectors(cl,ll),Hs.subVectors(ol,cl);let i=[0,-as.z,as.y,0,-rs.z,rs.y,0,-Hs.z,Hs.y,as.z,0,-as.x,rs.z,0,-rs.x,Hs.z,0,-Hs.x,-as.y,as.x,0,-rs.y,rs.x,0,-Hs.y,Hs.x,0];return!y0(i,ol,ll,cl,ad)||(i=[1,0,0,0,1,0,0,0,1],!y0(i,ol,ll,cl,ad))?!1:(rd.crossVectors(as,rs),i=[rd.x,rd.y,rd.z],y0(i,ol,ll,cl,ad))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fr=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],da=new ue,id=new Su,ol=new ue,ll=new ue,cl=new ue,as=new ue,rs=new ue,Hs=new ue,kc=new ue,ad=new ue,rd=new ue,Gs=new ue;function y0(a,e,i,s,l){for(let c=0,d=a.length-3;c<=d;c+=3){Gs.fromArray(a,c);const h=l.x*Math.abs(Gs.x)+l.y*Math.abs(Gs.y)+l.z*Math.abs(Gs.z),p=e.dot(Gs),m=i.dot(Gs),_=s.dot(Gs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>h)return!1}return!0}const Dn=new ue,sd=new an;let dD=0;class Xa extends lo{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dD++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=R1,this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)sd.fromBufferAttribute(this,i),sd.applyMatrix3(e),this.setXY(i,sd.x,sd.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.applyMatrix3(e),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.applyMatrix4(e),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.applyNormalMatrix(e),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.transformDirection(e),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Gc(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=yi(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Gc(i,this.array)),i}setX(e,i){return this.normalized&&(i=yi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Gc(i,this.array)),i}setY(e,i){return this.normalized&&(i=yi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Gc(i,this.array)),i}setZ(e,i){return this.normalized&&(i=yi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Gc(i,this.array)),i}setW(e,i){return this.normalized&&(i=yi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=yi(i,this.array),s=yi(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=yi(i,this.array),s=yi(s,this.array),l=yi(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=yi(i,this.array),s=yi(s,this.array),l=yi(l,this.array),c=yi(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R1&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class VE extends Xa{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class kE extends Xa{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ea extends Xa{constructor(e,i,s){super(new Float32Array(e),i,s)}}const hD=new Su,Xc=new ue,S0=new ue;class wv{constructor(e=new ue,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):hD.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xc.subVectors(e,this.center);const i=Xc.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Xc,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(S0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xc.copy(e.center).add(S0)),this.expandByPoint(Xc.copy(e.center).sub(S0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pD=0;const Yi=new zn,M0=new zi,ul=new ue,Pi=new Su,jc=new Su,kn=new ue;class Ya extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pD++}),this.uuid=yu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WC(e)?kE:VE)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Mt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,i,s){return Yi.makeTranslation(e,i,s),this.applyMatrix4(Yi),this}scale(e,i,s){return Yi.makeScale(e,i,s),this.applyMatrix4(Yi),this}lookAt(e){return M0.lookAt(e),M0.updateMatrix(),this.applyMatrix4(M0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ul).negate(),this.translate(ul.x,ul.y,ul.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ea(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Su);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Pi.setFromBufferAttribute(c),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wv);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){const s=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];jc.setFromBufferAttribute(h),this.morphTargetsRelative?(kn.addVectors(Pi.min,jc.min),Pi.expandByPoint(kn),kn.addVectors(Pi.max,jc.max),Pi.expandByPoint(kn)):(Pi.expandByPoint(jc.min),Pi.expandByPoint(jc.max))}Pi.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)kn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(kn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)kn.fromBufferAttribute(h,m),p&&(ul.fromBufferAttribute(e,m),kn.add(ul)),l=Math.max(l,s.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xa(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let E=0;E<s.count;E++)h[E]=new ue,p[E]=new ue;const m=new ue,_=new ue,g=new ue,v=new an,S=new an,b=new an,C=new ue,y=new ue;function M(E,O,V){m.fromBufferAttribute(s,E),_.fromBufferAttribute(s,O),g.fromBufferAttribute(s,V),v.fromBufferAttribute(c,E),S.fromBufferAttribute(c,O),b.fromBufferAttribute(c,V),_.sub(m),g.sub(m),S.sub(v),b.sub(v);const F=1/(S.x*b.y-b.x*S.y);isFinite(F)&&(C.copy(_).multiplyScalar(b.y).addScaledVector(g,-S.y).multiplyScalar(F),y.copy(g).multiplyScalar(S.x).addScaledVector(_,-b.x).multiplyScalar(F),h[E].add(C),h[O].add(C),h[V].add(C),p[E].add(y),p[O].add(y),p[V].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let E=0,O=R.length;E<O;++E){const V=R[E],F=V.start,Z=V.count;for(let te=F,he=F+Z;te<he;te+=3)M(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const I=new ue,N=new ue,k=new ue,L=new ue;function P(E){k.fromBufferAttribute(l,E),L.copy(k);const O=h[E];I.copy(O),I.sub(k.multiplyScalar(k.dot(O))).normalize(),N.crossVectors(L,O);const F=N.dot(p[E])<0?-1:1;d.setXYZW(E,I.x,I.y,I.z,F)}for(let E=0,O=R.length;E<O;++E){const V=R[E],F=V.start,Z=V.count;for(let te=F,he=F+Z;te<he;te+=3)P(e.getX(te+0)),P(e.getX(te+1)),P(e.getX(te+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Xa(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,S=s.count;v<S;v++)s.setXYZ(v,0,0,0);const l=new ue,c=new ue,d=new ue,h=new ue,p=new ue,m=new ue,_=new ue,g=new ue;if(e)for(let v=0,S=e.count;v<S;v+=3){const b=e.getX(v+0),C=e.getX(v+1),y=e.getX(v+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,y),_.subVectors(d,c),g.subVectors(l,c),_.cross(g),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),h.add(_),p.add(_),m.add(_),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,S=i.count;v<S;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),_.subVectors(d,c),g.subVectors(l,c),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)kn.fromBufferAttribute(e,i),kn.normalize(),e.setXYZ(i,kn.x,kn.y,kn.z)}toNonIndexed(){function e(h,p){const m=h.array,_=h.itemSize,g=h.normalized,v=new m.constructor(p.length*_);let S=0,b=0;for(let C=0,y=p.length;C<y;C++){h.isInterleavedBufferAttribute?S=p[C]*h.data.stride+h.offset:S=p[C]*_;for(let M=0;M<_;M++)v[b++]=m[S++]}return new Xa(v,_,g)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ya,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let _=0,g=m.length;_<g;_++){const v=m[_],S=e(v,s);p.push(S)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const S=m[g];_.push(S.toJSON(e.data))}_.length>0&&(l[p]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=e.morphAttributes;for(const m in c){const _=[],g=c[m];for(let v=0,S=g.length;v<S;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const g=d[m];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let mD=0;class fh extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mD++}),this.uuid=yu(),this.name="",this.type="Material",this.blending=Rl,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vg,this.blendDst=_g,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new on(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){_t(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){_t(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Rl&&(s.blending=this.blending),this.side!==yr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==vg&&(s.blendSrc=this.blendSrc),this.blendDst!==_g&&(s.blendDst=this.blendDst),this.blendEquation!==Ks&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ol&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==w1&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==el&&(s.stencilFail=this.stencilFail),this.stencilZFail!==el&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==el&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const dr=new ue,b0=new ue,od=new ue,ss=new ue,E0=new ue,ld=new ue,T0=new ue;class gD{constructor(e=new ue,i=new ue(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=dr.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,i),dr.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){b0.copy(e).add(i).multiplyScalar(.5),od.copy(i).sub(e).normalize(),ss.copy(this.origin).sub(b0);const c=e.distanceTo(i)*.5,d=-this.direction.dot(od),h=ss.dot(this.direction),p=-ss.dot(od),m=ss.lengthSq(),_=Math.abs(1-d*d);let g,v,S,b;if(_>0)if(g=d*p-h,v=d*h-p,b=c*_,g>=0)if(v>=-b)if(v<=b){const C=1/_;g*=C,v*=C,S=g*(g+d*v+2*h)+v*(d*g+v+2*p)+m}else v=c,g=Math.max(0,-(d*v+h)),S=-g*g+v*(v+2*p)+m;else v=-c,g=Math.max(0,-(d*v+h)),S=-g*g+v*(v+2*p)+m;else v<=-b?(g=Math.max(0,-(-d*c+h)),v=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+v*(v+2*p)+m):v<=b?(g=0,v=Math.min(Math.max(-c,-p),c),S=v*(v+2*p)+m):(g=Math.max(0,-(d*c+h)),v=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+v*(v+2*p)+m);else v=d>0?-c:c,g=Math.max(0,-(d*v+h)),S=-g*g+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(b0).addScaledVector(od,v),S}intersectSphere(e,i){dr.subVectors(e.center,this.origin);const s=dr.dot(this.direction),l=dr.dot(dr)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,l=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,l=(e.min.x-v.x)*m),_>=0?(c=(e.min.y-v.y)*_,d=(e.max.y-v.y)*_):(c=(e.max.y-v.y)*_,d=(e.min.y-v.y)*_),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-v.z)*g,p=(e.max.z-v.z)*g):(h=(e.max.z-v.z)*g,p=(e.min.z-v.z)*g),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,i,s,l,c){E0.subVectors(i,e),ld.subVectors(s,e),T0.crossVectors(E0,ld);let d=this.direction.dot(T0),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ss.subVectors(this.origin,e);const p=h*this.direction.dot(ld.crossVectors(ss,ld));if(p<0)return null;const m=h*this.direction.dot(E0.cross(ss));if(m<0||p+m>d)return null;const _=-h*ss.dot(T0);return _<0?null:this.at(_/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rv extends fh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=ME,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const k1=new zn,Vs=new gD,cd=new wv,X1=new ue,ud=new ue,fd=new ue,dd=new ue,A0=new ue,hd=new ue,j1=new ue,pd=new ue;class qa extends zi{constructor(e=new Ya,i=new Rv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){hd.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const _=h[p],g=c[p];_!==0&&(A0.fromBufferAttribute(g,e),d?hd.addScaledVector(A0,_):hd.addScaledVector(A0.sub(i),_))}i.add(hd)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cd.copy(s.boundingSphere),cd.applyMatrix4(c),Vs.copy(e.ray).recast(e.near),!(cd.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(cd,X1)===null||Vs.origin.distanceToSquared(X1)>(e.far-e.near)**2))&&(k1.copy(c).invert(),Vs.copy(e.ray).applyMatrix4(k1),!(s.boundingBox!==null&&Vs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Vs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,v=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,C=v.length;b<C;b++){const y=v[b],M=d[y.materialIndex],R=Math.max(y.start,S.start),I=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let N=R,k=I;N<k;N+=3){const L=h.getX(N),P=h.getX(N+1),E=h.getX(N+2);l=md(this,M,e,s,m,_,g,L,P,E),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),C=Math.min(h.count,S.start+S.count);for(let y=b,M=C;y<M;y+=3){const R=h.getX(y),I=h.getX(y+1),N=h.getX(y+2);l=md(this,d,e,s,m,_,g,R,I,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,C=v.length;b<C;b++){const y=v[b],M=d[y.materialIndex],R=Math.max(y.start,S.start),I=Math.min(p.count,Math.min(y.start+y.count,S.start+S.count));for(let N=R,k=I;N<k;N+=3){const L=N,P=N+1,E=N+2;l=md(this,M,e,s,m,_,g,L,P,E),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),C=Math.min(p.count,S.start+S.count);for(let y=b,M=C;y<M;y+=3){const R=y,I=y+1,N=y+2;l=md(this,d,e,s,m,_,g,R,I,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function vD(a,e,i,s,l,c,d,h){let p;if(e.side===Mi?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,e.side===yr,h),p===null)return null;pd.copy(h),pd.applyMatrix4(a.matrixWorld);const m=i.ray.origin.distanceTo(pd);return m<i.near||m>i.far?null:{distance:m,point:pd.clone(),object:a}}function md(a,e,i,s,l,c,d,h,p,m){a.getVertexPosition(h,ud),a.getVertexPosition(p,fd),a.getVertexPosition(m,dd);const _=vD(a,e,i,s,ud,fd,dd,j1);if(_){const g=new ue;_a.getBarycoord(j1,ud,fd,dd,g),l&&(_.uv=_a.getInterpolatedAttribute(l,h,p,m,g,new an)),c&&(_.uv1=_a.getInterpolatedAttribute(c,h,p,m,g,new an)),d&&(_.normal=_a.getInterpolatedAttribute(d,h,p,m,g,new ue),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new ue,materialIndex:0};_a.getNormal(ud,fd,dd,v.normal),_.face=v,_.barycoord=g}return _}class _D extends fi{constructor(e=null,i=1,s=1,l,c,d,h,p,m=Qn,_=Qn,g,v){super(null,d,h,p,m,_,l,c,g,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const w0=new ue,xD=new ue,yD=new Mt;class Zs{constructor(e=new ue(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=w0.subVectors(s,i).cross(xD.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(w0),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||yD.getNormalMatrix(e),l=this.coplanarPoint(w0).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new wv,SD=new an(.5,.5),gd=new ue;class XE{constructor(e=new Zs,i=new Zs,s=new Zs,l=new Zs,c=new Zs,d=new Zs){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ha,s=!1){const l=this.planes,c=e.elements,d=c[0],h=c[1],p=c[2],m=c[3],_=c[4],g=c[5],v=c[6],S=c[7],b=c[8],C=c[9],y=c[10],M=c[11],R=c[12],I=c[13],N=c[14],k=c[15];if(l[0].setComponents(m-d,S-_,M-b,k-R).normalize(),l[1].setComponents(m+d,S+_,M+b,k+R).normalize(),l[2].setComponents(m+h,S+g,M+C,k+I).normalize(),l[3].setComponents(m-h,S-g,M-C,k-I).normalize(),s)l[4].setComponents(p,v,y,N).normalize(),l[5].setComponents(m-p,S-v,M-y,k-N).normalize();else if(l[4].setComponents(m-p,S-v,M-y,k-N).normalize(),i===Ha)l[5].setComponents(m+p,S+v,M+y,k+N).normalize();else if(i===$d)l[5].setComponents(p,v,y,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);const i=SD.distanceTo(e.center);return ks.radius=.7071067811865476+i,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(gd.x=l.normal.x>0?e.max.x:e.min.x,gd.y=l.normal.y>0?e.max.y:e.min.y,gd.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(gd)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jE extends fi{constructor(e=[],i=ro,s,l,c,d,h,p,m,_){super(e,i,s,l,c,d,h,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Il extends fi{constructor(e,i,s=ja,l,c,d,h=Qn,p=Qn,m,_=Mr,g=1){if(_!==Mr&&_!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:g};super(v,l,c,d,h,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Av(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class MD extends Il{constructor(e,i=ja,s=ro,l,c,d=Qn,h=Qn,p,m=Mr){const _={width:e,height:e,depth:1},g=[_,_,_,_,_,_];super(e,e,i,s,l,c,d,h,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qE extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mu extends Ya{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],_=[],g=[];let v=0,S=0;b("z","y","x",-1,-1,s,i,e,d,c,0),b("z","y","x",1,-1,s,i,-e,d,c,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,c,4),b("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new ea(m,3)),this.setAttribute("normal",new ea(_,3)),this.setAttribute("uv",new ea(g,2));function b(C,y,M,R,I,N,k,L,P,E,O){const V=N/P,F=k/E,Z=N/2,te=k/2,he=L/2,q=P+1,G=E+1;let X=0,Q=0;const pe=new ue;for(let ge=0;ge<G;ge++){const Ee=ge*F-te;for(let Oe=0;Oe<q;Oe++){const ct=Oe*V-Z;pe[C]=ct*R,pe[y]=Ee*I,pe[M]=he,m.push(pe.x,pe.y,pe.z),pe[C]=0,pe[y]=0,pe[M]=L>0?1:-1,_.push(pe.x,pe.y,pe.z),g.push(Oe/P),g.push(1-ge/E),X+=1}}for(let ge=0;ge<E;ge++)for(let Ee=0;Ee<P;Ee++){const Oe=v+Ee+q*ge,ct=v+Ee+q*(ge+1),H=v+(Ee+1)+q*(ge+1),fe=v+(Ee+1)+q*ge;p.push(Oe,ct,fe),p.push(ct,H,fe),Q+=6}h.addGroup(S,Q,O),S+=Q,v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mu(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dh extends Ya{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,_=p+1,g=e/h,v=i/p,S=[],b=[],C=[],y=[];for(let M=0;M<_;M++){const R=M*v-d;for(let I=0;I<m;I++){const N=I*g-c;b.push(N,-R,0),C.push(0,0,1),y.push(I/h),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let R=0;R<h;R++){const I=R+m*M,N=R+m*(M+1),k=R+1+m*(M+1),L=R+1+m*M;S.push(I,N,L),S.push(N,k,L)}this.setIndex(S),this.setAttribute("position",new ea(b,3)),this.setAttribute("normal",new ea(C,3)),this.setAttribute("uv",new ea(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dh(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cv extends Ya{constructor(e=.5,i=1,s=32,l=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:d},s=Math.max(3,s),l=Math.max(1,l);const h=[],p=[],m=[],_=[];let g=e;const v=(i-e)/l,S=new ue,b=new an;for(let C=0;C<=l;C++){for(let y=0;y<=s;y++){const M=c+y/s*d;S.x=g*Math.cos(M),S.y=g*Math.sin(M),p.push(S.x,S.y,S.z),m.push(0,0,1),b.x=(S.x/i+1)/2,b.y=(S.y/i+1)/2,_.push(b.x,b.y)}g+=v}for(let C=0;C<l;C++){const y=C*(s+1);for(let M=0;M<s;M++){const R=M+y,I=R,N=R+s+1,k=R+s+2,L=R+1;h.push(I,N,L),h.push(N,k,L)}}this.setIndex(h),this.setAttribute("position",new ea(p,3)),this.setAttribute("normal",new ea(m,3)),this.setAttribute("uv",new ea(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cv(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function Fl(a){const e={};for(const i in a){e[i]={};for(const s in a[i]){const l=a[i][s];if(q1(l))l.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(q1(l[0])){const c=[];for(let d=0,h=l.length;d<h;d++)c[d]=l[d].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ci(a){const e={};for(let i=0;i<a.length;i++){const s=Fl(a[i]);for(const l in s)e[l]=s[l]}return e}function q1(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function bD(a){const e=[];for(let i=0;i<a.length;i++)e.push(a[i].clone());return e}function WE(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const ED={clone:Fl,merge:ci};var TD=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AD=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wa extends fh{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TD,this.fragmentShader=AD,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fl(e.uniforms),this.uniformsGroups=bD(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class wD extends Wa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class RD extends fh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=BC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class CD extends fh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vd=new ue,_d=new va,La=new ue;class YE extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=Ha,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vd,_d,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,_d,La.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(vd,_d,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,_d,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const os=new ue,W1=new an,Y1=new an;class Ki extends YE{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=rv*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(a0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rv*2*Math.atan(Math.tan(a0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,i){return this.getViewBounds(e,W1,Y1),i.subVectors(Y1,W1)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(a0*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class ZE extends YE{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const fl=-90,dl=1;class DD extends zi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ki(fl,dl,e,i);l.layers=this.layers,this.add(l);const c=new Ki(fl,dl,e,i);c.layers=this.layers,this.add(c);const d=new Ki(fl,dl,e,i);d.layers=this.layers,this.add(d);const h=new Ki(fl,dl,e,i);h.layers=this.layers,this.add(h);const p=new Ki(fl,dl,e,i);p.layers=this.layers,this.add(p);const m=new Ki(fl,dl,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(e===Ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===$d)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,_]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(g,v,S),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class ND extends Ki{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Fv=class Fv{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};Fv.prototype.isMatrix2=!0;let Z1=Fv;function $1(a,e,i,s){const l=UD(s);switch(i){case OE:return a*e;case IE:return a*e/l.components*l.byteLength;case Sv:return a*e/l.components*l.byteLength;case so:return a*e*2/l.components*l.byteLength;case Mv:return a*e*2/l.components*l.byteLength;case zE:return a*e*3/l.components*l.byteLength;case xa:return a*e*4/l.components*l.byteLength;case bv:return a*e*4/l.components*l.byteLength;case Od:case zd:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Id:case Fd:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Cg:case Ng:return Math.max(a,16)*Math.max(e,8)/4;case Rg:case Dg:return Math.max(a,8)*Math.max(e,8)/2;case Ug:case Lg:case Og:case zg:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Pg:case qd:case Ig:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Fg:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bg:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Hg:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Gg:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Vg:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case kg:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Xg:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case jg:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case qg:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Wg:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Yg:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Zg:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case $g:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Qg:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Kg:case Jg:case ev:return Math.ceil(a/4)*Math.ceil(e/4)*16;case tv:case nv:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Wd:case iv:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function UD(a){switch(a){case Ji:case NE:return{byteLength:1,components:1};case vu:case UE:case Sr:return{byteLength:2,components:1};case xv:case yv:return{byteLength:2,components:4};case ja:case _v:case Ba:return{byteLength:4,components:1};case LE:case PE:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vv}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vv);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $E(){let a=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=a.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&a!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){a=c}}}function LD(a){const e=new WeakMap;function i(h,p){const m=h.array,_=h.usage,g=m.byteLength,v=a.createBuffer();a.bindBuffer(p,v),a.bufferData(p,m,_),h.onUploadCallback();let S;if(m instanceof Float32Array)S=a.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=a.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=a.HALF_FLOAT:S=a.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=a.SHORT;else if(m instanceof Uint32Array)S=a.UNSIGNED_INT;else if(m instanceof Int32Array)S=a.INT;else if(m instanceof Int8Array)S=a.BYTE;else if(m instanceof Uint8Array)S=a.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,p,m){const _=p.array,g=p.updateRanges;if(a.bindBuffer(m,h),g.length===0)a.bufferSubData(m,0,_);else{g.sort((S,b)=>S.start-b.start);let v=0;for(let S=1;S<g.length;S++){const b=g[v],C=g[S];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++v,g[v]=C)}g.length=v+1;for(let S=0,b=g.length;S<b;S++){const C=g[S];a.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(a.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}var PD=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OD=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zD=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ID=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BD=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HD=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,GD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VD=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kD=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XD=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qD=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,WD=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,YD=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ZD=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$D=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,iN=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,aN=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rN=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uN="gl_FragColor = linearToOutputTexel( gl_FragColor );",fN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,pN=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_N=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,SN=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,MN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EN=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TN=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,AN=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RN=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DN=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NN=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,UN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,LN=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,PN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ON=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zN=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,IN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,XN=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$N=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,QN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,JN=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iU=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,aU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cU=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,uU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gU=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vU=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_U=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xU=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SU=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,MU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bU=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,EU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wU=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,RU=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,CU=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,DU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,UU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,LU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OU=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IU=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HU=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GU=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VU=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kU=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,XU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qU=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WU=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,YU=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ZU=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$U=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QU=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KU=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,JU=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eL=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tL=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nL=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iL=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aL=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rL=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sL=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oL=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lL=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uL=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fL=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dL=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ct={alphahash_fragment:PD,alphahash_pars_fragment:OD,alphamap_fragment:zD,alphamap_pars_fragment:ID,alphatest_fragment:FD,alphatest_pars_fragment:BD,aomap_fragment:HD,aomap_pars_fragment:GD,batching_pars_vertex:VD,batching_vertex:kD,begin_vertex:XD,beginnormal_vertex:jD,bsdfs:qD,iridescence_fragment:WD,bumpmap_pars_fragment:YD,clipping_planes_fragment:ZD,clipping_planes_pars_fragment:$D,clipping_planes_pars_vertex:QD,clipping_planes_vertex:KD,color_fragment:JD,color_pars_fragment:eN,color_pars_vertex:tN,color_vertex:nN,common:iN,cube_uv_reflection_fragment:aN,defaultnormal_vertex:rN,displacementmap_pars_vertex:sN,displacementmap_vertex:oN,emissivemap_fragment:lN,emissivemap_pars_fragment:cN,colorspace_fragment:uN,colorspace_pars_fragment:fN,envmap_fragment:dN,envmap_common_pars_fragment:hN,envmap_pars_fragment:pN,envmap_pars_vertex:mN,envmap_physical_pars_fragment:AN,envmap_vertex:gN,fog_vertex:vN,fog_pars_vertex:_N,fog_fragment:xN,fog_pars_fragment:yN,gradientmap_pars_fragment:SN,lightmap_pars_fragment:MN,lights_lambert_fragment:bN,lights_lambert_pars_fragment:EN,lights_pars_begin:TN,lights_toon_fragment:wN,lights_toon_pars_fragment:RN,lights_phong_fragment:CN,lights_phong_pars_fragment:DN,lights_physical_fragment:NN,lights_physical_pars_fragment:UN,lights_fragment_begin:LN,lights_fragment_maps:PN,lights_fragment_end:ON,lightprobes_pars_fragment:zN,logdepthbuf_fragment:IN,logdepthbuf_pars_fragment:FN,logdepthbuf_pars_vertex:BN,logdepthbuf_vertex:HN,map_fragment:GN,map_pars_fragment:VN,map_particle_fragment:kN,map_particle_pars_fragment:XN,metalnessmap_fragment:jN,metalnessmap_pars_fragment:qN,morphinstance_vertex:WN,morphcolor_vertex:YN,morphnormal_vertex:ZN,morphtarget_pars_vertex:$N,morphtarget_vertex:QN,normal_fragment_begin:KN,normal_fragment_maps:JN,normal_pars_fragment:eU,normal_pars_vertex:tU,normal_vertex:nU,normalmap_pars_fragment:iU,clearcoat_normal_fragment_begin:aU,clearcoat_normal_fragment_maps:rU,clearcoat_pars_fragment:sU,iridescence_pars_fragment:oU,opaque_fragment:lU,packing:cU,premultiplied_alpha_fragment:uU,project_vertex:fU,dithering_fragment:dU,dithering_pars_fragment:hU,roughnessmap_fragment:pU,roughnessmap_pars_fragment:mU,shadowmap_pars_fragment:gU,shadowmap_pars_vertex:vU,shadowmap_vertex:_U,shadowmask_pars_fragment:xU,skinbase_vertex:yU,skinning_pars_vertex:SU,skinning_vertex:MU,skinnormal_vertex:bU,specularmap_fragment:EU,specularmap_pars_fragment:TU,tonemapping_fragment:AU,tonemapping_pars_fragment:wU,transmission_fragment:RU,transmission_pars_fragment:CU,uv_pars_fragment:DU,uv_pars_vertex:NU,uv_vertex:UU,worldpos_vertex:LU,background_vert:PU,background_frag:OU,backgroundCube_vert:zU,backgroundCube_frag:IU,cube_vert:FU,cube_frag:BU,depth_vert:HU,depth_frag:GU,distance_vert:VU,distance_frag:kU,equirect_vert:XU,equirect_frag:jU,linedashed_vert:qU,linedashed_frag:WU,meshbasic_vert:YU,meshbasic_frag:ZU,meshlambert_vert:$U,meshlambert_frag:QU,meshmatcap_vert:KU,meshmatcap_frag:JU,meshnormal_vert:eL,meshnormal_frag:tL,meshphong_vert:nL,meshphong_frag:iL,meshphysical_vert:aL,meshphysical_frag:rL,meshtoon_vert:sL,meshtoon_frag:oL,points_vert:lL,points_frag:cL,shadow_vert:uL,shadow_frag:fL,sprite_vert:dL,sprite_frag:hL},ke={common:{diffuse:{value:new on(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new an(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new on(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ue},probesMax:{value:new ue},probesResolution:{value:new ue}},points:{diffuse:{value:new on(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new on(16777215)},opacity:{value:1},center:{value:new an(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ia={basic:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new on(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new on(0)},specular:{value:new on(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:ci([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new on(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:ci([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new on(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:ci([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:ci([ke.points,ke.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:ci([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:ci([ke.common,ke.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:ci([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:ci([ke.sprite,ke.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:ci([ke.common,ke.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:ci([ke.lights,ke.fog,{color:{value:new on(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ia.physical={uniforms:ci([Ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new an(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new on(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new an},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new on(0)},specularColor:{value:new on(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new an},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const xd={r:0,b:0,g:0},pL=new zn,QE=new Mt;QE.set(-1,0,0,0,1,0,0,0,1);function mL(a,e,i,s,l,c){const d=new on(0);let h=l===!0?0:1,p,m,_=null,g=0,v=null;function S(R){let I=R.isScene===!0?R.background:null;if(I&&I.isTexture){const N=R.backgroundBlurriness>0;I=e.get(I,N)}return I}function b(R){let I=!1;const N=S(R);N===null?y(d,h):N&&N.isColor&&(y(N,1),I=!0);const k=a.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,c):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(a.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function C(R,I){const N=S(I);N&&(N.isCubeTexture||N.mapping===uh)?(m===void 0&&(m=new qa(new Mu(1,1,1),new Wa({name:"BackgroundCubeMaterial",uniforms:Fl(Ia.backgroundCube.uniforms),vertexShader:Ia.backgroundCube.vertexShader,fragmentShader:Ia.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(k,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=N,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(pL.makeRotationFromEuler(I.backgroundRotation)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(QE),m.material.toneMapped=Vt.getTransfer(N.colorSpace)!==nn,(_!==N||g!==N.version||v!==a.toneMapping)&&(m.material.needsUpdate=!0,_=N,g=N.version,v=a.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new qa(new dh(2,2),new Wa({name:"BackgroundMaterial",uniforms:Fl(Ia.background.uniforms),vertexShader:Ia.background.vertexShader,fragmentShader:Ia.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=Vt.getTransfer(N.colorSpace)!==nn,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||g!==N.version||v!==a.toneMapping)&&(p.material.needsUpdate=!0,_=N,g=N.version,v=a.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function y(R,I){R.getRGB(xd,WE(a)),i.buffers.color.setClear(xd.r,xd.g,xd.b,I,c)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(R,I=1){d.set(R),h=I,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(R){h=R,y(d,h)},render:b,addToRenderList:C,dispose:M}}function gL(a,e){const i=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=v(null);let c=l,d=!1;function h(F,Z,te,he,q){let G=!1;const X=g(F,he,te,Z);c!==X&&(c=X,m(c.object)),G=S(F,he,te,q),G&&b(F,he,te,q),q!==null&&e.update(q,a.ELEMENT_ARRAY_BUFFER),(G||d)&&(d=!1,N(F,Z,te,he),q!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function p(){return a.createVertexArray()}function m(F){return a.bindVertexArray(F)}function _(F){return a.deleteVertexArray(F)}function g(F,Z,te,he){const q=he.wireframe===!0;let G=s[Z.id];G===void 0&&(G={},s[Z.id]=G);const X=F.isInstancedMesh===!0?F.id:0;let Q=G[X];Q===void 0&&(Q={},G[X]=Q);let pe=Q[te.id];pe===void 0&&(pe={},Q[te.id]=pe);let ge=pe[q];return ge===void 0&&(ge=v(p()),pe[q]=ge),ge}function v(F){const Z=[],te=[],he=[];for(let q=0;q<i;q++)Z[q]=0,te[q]=0,he[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:te,attributeDivisors:he,object:F,attributes:{},index:null}}function S(F,Z,te,he){const q=c.attributes,G=Z.attributes;let X=0;const Q=te.getAttributes();for(const pe in Q)if(Q[pe].location>=0){const Ee=q[pe];let Oe=G[pe];if(Oe===void 0&&(pe==="instanceMatrix"&&F.instanceMatrix&&(Oe=F.instanceMatrix),pe==="instanceColor"&&F.instanceColor&&(Oe=F.instanceColor)),Ee===void 0||Ee.attribute!==Oe||Oe&&Ee.data!==Oe.data)return!0;X++}return c.attributesNum!==X||c.index!==he}function b(F,Z,te,he){const q={},G=Z.attributes;let X=0;const Q=te.getAttributes();for(const pe in Q)if(Q[pe].location>=0){let Ee=G[pe];Ee===void 0&&(pe==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),pe==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor));const Oe={};Oe.attribute=Ee,Ee&&Ee.data&&(Oe.data=Ee.data),q[pe]=Oe,X++}c.attributes=q,c.attributesNum=X,c.index=he}function C(){const F=c.newAttributes;for(let Z=0,te=F.length;Z<te;Z++)F[Z]=0}function y(F){M(F,0)}function M(F,Z){const te=c.newAttributes,he=c.enabledAttributes,q=c.attributeDivisors;te[F]=1,he[F]===0&&(a.enableVertexAttribArray(F),he[F]=1),q[F]!==Z&&(a.vertexAttribDivisor(F,Z),q[F]=Z)}function R(){const F=c.newAttributes,Z=c.enabledAttributes;for(let te=0,he=Z.length;te<he;te++)Z[te]!==F[te]&&(a.disableVertexAttribArray(te),Z[te]=0)}function I(F,Z,te,he,q,G,X){X===!0?a.vertexAttribIPointer(F,Z,te,q,G):a.vertexAttribPointer(F,Z,te,he,q,G)}function N(F,Z,te,he){C();const q=he.attributes,G=te.getAttributes(),X=Z.defaultAttributeValues;for(const Q in G){const pe=G[Q];if(pe.location>=0){let ge=q[Q];if(ge===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor)),ge!==void 0){const Ee=ge.normalized,Oe=ge.itemSize,ct=e.get(ge);if(ct===void 0)continue;const H=ct.buffer,fe=ct.type,ee=ct.bytesPerElement,me=fe===a.INT||fe===a.UNSIGNED_INT||ge.gpuType===_v;if(ge.isInterleavedBufferAttribute){const de=ge.data,Ue=de.stride,Ce=ge.offset;if(de.isInstancedInterleavedBuffer){for(let be=0;be<pe.locationSize;be++)M(pe.location+be,de.meshPerAttribute);F.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let be=0;be<pe.locationSize;be++)y(pe.location+be);a.bindBuffer(a.ARRAY_BUFFER,H);for(let be=0;be<pe.locationSize;be++)I(pe.location+be,Oe/pe.locationSize,fe,Ee,Ue*ee,(Ce+Oe/pe.locationSize*be)*ee,me)}else{if(ge.isInstancedBufferAttribute){for(let de=0;de<pe.locationSize;de++)M(pe.location+de,ge.meshPerAttribute);F.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let de=0;de<pe.locationSize;de++)y(pe.location+de);a.bindBuffer(a.ARRAY_BUFFER,H);for(let de=0;de<pe.locationSize;de++)I(pe.location+de,Oe/pe.locationSize,fe,Ee,Oe*ee,Oe/pe.locationSize*de*ee,me)}}else if(X!==void 0){const Ee=X[Q];if(Ee!==void 0)switch(Ee.length){case 2:a.vertexAttrib2fv(pe.location,Ee);break;case 3:a.vertexAttrib3fv(pe.location,Ee);break;case 4:a.vertexAttrib4fv(pe.location,Ee);break;default:a.vertexAttrib1fv(pe.location,Ee)}}}}R()}function k(){O();for(const F in s){const Z=s[F];for(const te in Z){const he=Z[te];for(const q in he){const G=he[q];for(const X in G)_(G[X].object),delete G[X];delete he[q]}}delete s[F]}}function L(F){if(s[F.id]===void 0)return;const Z=s[F.id];for(const te in Z){const he=Z[te];for(const q in he){const G=he[q];for(const X in G)_(G[X].object),delete G[X];delete he[q]}}delete s[F.id]}function P(F){for(const Z in s){const te=s[Z];for(const he in te){const q=te[he];if(q[F.id]===void 0)continue;const G=q[F.id];for(const X in G)_(G[X].object),delete G[X];delete q[F.id]}}}function E(F){for(const Z in s){const te=s[Z],he=F.isInstancedMesh===!0?F.id:0,q=te[he];if(q!==void 0){for(const G in q){const X=q[G];for(const Q in X)_(X[Q].object),delete X[Q];delete q[G]}delete te[he],Object.keys(te).length===0&&delete s[Z]}}}function O(){V(),d=!0,c!==l&&(c=l,m(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:O,resetDefaultState:V,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:y,disableUnusedAttributes:R}}function vL(a,e,i){let s;function l(p){s=p}function c(p,m){a.drawArrays(s,p,m),i.update(m,s,1)}function d(p,m,_){_!==0&&(a.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let v=0;for(let S=0;S<_;S++)v+=m[S];i.update(v,s,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h}function _L(a,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==xa&&s.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const E=P===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ji&&s.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ba&&!E)}function p(P){if(P==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(_t("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&v===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const S=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_TEXTURE_SIZE),y=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),M=a.getParameter(a.MAX_VERTEX_ATTRIBS),R=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),I=a.getParameter(a.MAX_VARYING_VECTORS),N=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),k=a.getParameter(a.MAX_SAMPLES),L=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:R,maxVaryings:I,maxFragmentUniforms:N,maxSamples:k,samples:L}}function xL(a){const e=this;let i=null,s=0,l=!1,c=!1;const d=new Zs,h=new Mt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const S=g.length!==0||v||s!==0||l;return l=v,s=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,S){const b=g.clippingPlanes,C=g.clipIntersection,y=g.clipShadows,M=a.get(g);if(!l||b===null||b.length===0||c&&!y)c?_(null):m();else{const R=c?0:s,I=R*4;let N=M.clippingState||null;p.value=N,N=_(b,v,I,S);for(let k=0;k!==I;++k)N[k]=i[k];M.clippingState=N,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,v,S,b){const C=g!==null?g.length:0;let y=null;if(C!==0){if(y=p.value,b!==!0||y===null){const M=S+C*4,R=v.matrixWorldInverse;h.getNormalMatrix(R),(y===null||y.length<M)&&(y=new Float32Array(M));for(let I=0,N=S;I!==C;++I,N+=4)d.copy(g[I]).applyMatrix4(R,h),d.normal.toArray(y,N),y[N+3]=d.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const ps=4,Q1=[.125,.215,.35,.446,.526,.582],Js=20,yL=256,qc=new ZE,K1=new on;let R0=null,C0=0,D0=0,N0=!1;const SL=new ue;class J1{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=SL}=c;R0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),D0=this._renderer.getActiveMipmapLevel(),N0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(R0,C0,D0),this._renderer.xr.enabled=N0,e.scissorTest=!1,hl(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ro||e.mapping===zl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),R0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),D0=this._renderer.getActiveMipmapLevel(),N0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Sr,format:xa,colorSpace:Yd,depthBuffer:!1},l=eM(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eM(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ML(c)),this._blurMaterial=EL(c,e,i),this._ggxMaterial=bL(c,e,i)}return l}_compileMaterial(e){const i=new qa(new Ya,e);this._renderer.compile(i,qc)}_sceneToCubeUV(e,i,s,l,c){const p=new Ki(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,S=g.toneMapping;g.getClearColor(K1),g.toneMapping=Va,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qa(new Mu,new Rv({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let M=!1;const R=e.background;R?R.isColor&&(y.color.copy(R),e.background=null,M=!0):(y.color.copy(K1),M=!0);for(let I=0;I<6;I++){const N=I%3;N===0?(p.up.set(0,m[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[I],c.y,c.z)):N===1?(p.up.set(0,0,m[I]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[I],c.z)):(p.up.set(0,m[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[I]));const k=this._cubeSize;hl(l,N*k,I>2?k:0,k,k),g.setRenderTarget(l),M&&g.render(C,p),g.render(e,p)}g.toneMapping=S,g.autoClear=v,e.background=R}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ro||e.mapping===zl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=nM()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tM());const c=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=c;const h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;hl(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,qc)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[s];h.material=d;const p=d.uniforms,m=s/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),g=Math.sqrt(m*m-_*_),v=0+m*1.25,S=g*v,{_lodMax:b}=this,C=this._sizeLods[s],y=3*C*(s>b-ps?s-b+ps:0),M=4*(this._cubeSize-C);p.envMap.value=e.texture,p.roughness.value=S,p.mipInt.value=b-i,hl(c,y,M,3*C,2*C),l.setRenderTarget(c),l.render(h,qc),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=b-s,hl(e,y,M,3*C,2*C),l.setRenderTarget(e),l.render(h,qc)}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[l];g.material=m;const v=m.uniforms,S=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Js-1),C=c/b,y=isFinite(c)?1+Math.floor(_*C):Js;y>Js&&_t(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Js}`);const M=[];let R=0;for(let P=0;P<Js;++P){const E=P/C,O=Math.exp(-E*E/2);M.push(O),P===0?R+=O:P<y&&(R+=2*O)}for(let P=0;P<M.length;P++)M[P]=M[P]/R;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=M,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:I}=this;v.dTheta.value=b,v.mipInt.value=I-s;const N=this._sizeLods[l],k=3*N*(l>I-ps?l-I+ps:0),L=4*(this._cubeSize-N);hl(i,k,L,3*N,2*N),p.setRenderTarget(i),p.render(g,qc)}}function ML(a){const e=[],i=[],s=[];let l=a;const c=a-ps+1+Q1.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);e.push(h);let p=1/h;d>a-ps?p=Q1[d-a+ps-1]:d===0&&(p=0),i.push(p);const m=1/(h-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,b=6,C=3,y=2,M=1,R=new Float32Array(C*b*S),I=new Float32Array(y*b*S),N=new Float32Array(M*b*S);for(let L=0;L<S;L++){const P=L%3*2/3-1,E=L>2?0:-1,O=[P,E,0,P+2/3,E,0,P+2/3,E+1,0,P,E,0,P+2/3,E+1,0,P,E+1,0];R.set(O,C*b*L),I.set(v,y*b*L);const V=[L,L,L,L,L,L];N.set(V,M*b*L)}const k=new Ya;k.setAttribute("position",new Xa(R,C)),k.setAttribute("uv",new Xa(I,y)),k.setAttribute("faceIndex",new Xa(N,M)),s.push(new qa(k,null)),l>ps&&l--}return{lodMeshes:s,sizeLods:e,sigmas:i}}function eM(a,e,i){const s=new ka(a,e,i);return s.texture.mapping=uh,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function hl(a,e,i,s,l){a.viewport.set(e,i,s,l),a.scissor.set(e,i,s,l)}function bL(a,e,i){return new Wa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yL,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function EL(a,e,i){const s=new Float32Array(Js),l=new ue(0,1,0);return new Wa({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function tM(){return new Wa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function nM(){return new Wa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function hh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class KE extends ka{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new jE(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Mu(5,5,5),c=new Wa({name:"CubemapFromEquirect",uniforms:Fl(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Mi,blending:_r});c.uniforms.tEquirect.value=i;const d=new qa(l,c),h=i.minFilter;return i.minFilter===eo&&(i.minFilter=ni),new DD(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}function TL(a){let e=new WeakMap,i=new WeakMap,s=null;function l(v,S=!1){return v==null?null:S?d(v):c(v)}function c(v){if(v&&v.isTexture){const S=v.mapping;if(S===t0||S===n0)if(e.has(v)){const b=e.get(v).texture;return h(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const C=new KE(b.height);return C.fromEquirectangularTexture(a,v),e.set(v,C),v.addEventListener("dispose",m),h(C.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture){const S=v.mapping,b=S===t0||S===n0,C=S===ro||S===zl;if(b||C){let y=i.get(v);const M=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return s===null&&(s=new J1(a)),y=b?s.fromEquirectangular(v,y):s.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),y.texture;if(y!==void 0)return y.texture;{const R=v.image;return b&&R&&R.height>0||C&&R&&p(R)?(s===null&&(s=new J1(a)),y=b?s.fromEquirectangular(v):s.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),v.addEventListener("dispose",_),y.texture):null}}}return v}function h(v,S){return S===t0?v.mapping=ro:S===n0&&(v.mapping=zl),v}function p(v){let S=0;const b=6;for(let C=0;C<b;C++)v[C]!==void 0&&S++;return S===b}function m(v){const S=v.target;S.removeEventListener("dispose",m);const b=e.get(S);b!==void 0&&(e.delete(S),b.dispose())}function _(v){const S=v.target;S.removeEventListener("dispose",_);const b=i.get(S);b!==void 0&&(i.delete(S),b.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function AL(a){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=a.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&av("WebGLRenderer: "+s+" extension not supported."),l}}}function wL(a,e,i,s){const l={},c=new WeakMap;function d(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);v.removeEventListener("dispose",d),delete l[v.id];const S=c.get(v);S&&(e.remove(S),c.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(g,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const S in v)e.update(v[S],a.ARRAY_BUFFER)}function m(g){const v=[],S=g.index,b=g.attributes.position;let C=0;if(b===void 0)return;if(S!==null){const R=S.array;C=S.version;for(let I=0,N=R.length;I<N;I+=3){const k=R[I+0],L=R[I+1],P=R[I+2];v.push(k,L,L,P,P,k)}}else{const R=b.array;C=b.version;for(let I=0,N=R.length/3-1;I<N;I+=3){const k=I+0,L=I+1,P=I+2;v.push(k,L,L,P,P,k)}}const y=new(b.count>=65535?kE:VE)(v,1);y.version=C;const M=c.get(g);M&&e.remove(M),c.set(g,y)}function _(g){const v=c.get(g);if(v){const S=g.index;S!==null&&v.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:h,update:p,getWireframeAttribute:_}}function RL(a,e,i){let s;function l(g){s=g}let c,d;function h(g){c=g.type,d=g.bytesPerElement}function p(g,v){a.drawElements(s,v,c,g*d),i.update(v,s,1)}function m(g,v,S){S!==0&&(a.drawElementsInstanced(s,v,c,g*d,S),i.update(v,s,S))}function _(g,v,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,c,g,0,S);let C=0;for(let y=0;y<S;y++)C+=v[y];i.update(C,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function CL(a){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case a.TRIANGLES:i.triangles+=h*(c/3);break;case a.LINES:i.lines+=h*(c/2);break;case a.LINE_STRIP:i.lines+=h*(c-1);break;case a.LINE_LOOP:i.lines+=h*c;break;case a.POINTS:i.points+=h*c;break;default:qt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function DL(a,e,i){const s=new WeakMap,l=new En;function c(d,h,p){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(h);if(v===void 0||v.count!==g){let O=function(){P.dispose(),s.delete(h),h.removeEventListener("dispose",O)};v!==void 0&&v.texture.dispose();const S=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let I=0;S===!0&&(I=1),b===!0&&(I=2),C===!0&&(I=3);let N=h.attributes.position.count*I,k=1;N>e.maxTextureSize&&(k=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const L=new Float32Array(N*k*4*g),P=new BE(L,N,k,g);P.type=Ba,P.needsUpdate=!0;const E=I*4;for(let V=0;V<g;V++){const F=y[V],Z=M[V],te=R[V],he=N*k*4*V;for(let q=0;q<F.count;q++){const G=q*E;S===!0&&(l.fromBufferAttribute(F,q),L[he+G+0]=l.x,L[he+G+1]=l.y,L[he+G+2]=l.z,L[he+G+3]=0),b===!0&&(l.fromBufferAttribute(Z,q),L[he+G+4]=l.x,L[he+G+5]=l.y,L[he+G+6]=l.z,L[he+G+7]=0),C===!0&&(l.fromBufferAttribute(te,q),L[he+G+8]=l.x,L[he+G+9]=l.y,L[he+G+10]=l.z,L[he+G+11]=te.itemSize===4?l.w:1)}}v={count:g,texture:P,size:new an(N,k)},s.set(h,v),h.addEventListener("dispose",O)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",d.morphTexture,i);else{let S=0;for(let C=0;C<m.length;C++)S+=m[C];const b=h.morphTargetsRelative?1:1-S;p.getUniforms().setValue(a,"morphTargetBaseInfluence",b),p.getUniforms().setValue(a,"morphTargetInfluences",m)}p.getUniforms().setValue(a,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(a,"morphTargetsTextureSize",v.size)}return{update:c}}function NL(a,e,i,s,l){let c=new WeakMap;function d(m){const _=l.render.frame,g=m.geometry,v=e.get(m,g);if(c.get(v)!==_&&(e.update(v),c.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==_&&(i.update(m.instanceMatrix,a.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,a.ARRAY_BUFFER),c.set(m,_))),m.isSkinnedMesh){const S=m.skeleton;c.get(S)!==_&&(S.update(),c.set(S,_))}return v}function h(){c=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const UL={[bE]:"LINEAR_TONE_MAPPING",[EE]:"REINHARD_TONE_MAPPING",[TE]:"CINEON_TONE_MAPPING",[AE]:"ACES_FILMIC_TONE_MAPPING",[RE]:"AGX_TONE_MAPPING",[CE]:"NEUTRAL_TONE_MAPPING",[wE]:"CUSTOM_TONE_MAPPING"};function LL(a,e,i,s,l){const c=new ka(e,i,{type:a,depthBuffer:s,stencilBuffer:l,depthTexture:s?new Il(e,i):void 0}),d=new ka(e,i,{type:Sr,depthBuffer:!1,stencilBuffer:!1}),h=new Ya;h.setAttribute("position",new ea([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ea([0,2,0,0,2,0],2));const p=new wD({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new qa(h,p),_=new ZE(-1,1,1,-1,0,1);let g=null,v=null,S=!1,b,C=null,y=[],M=!1;this.setSize=function(R,I){c.setSize(R,I),d.setSize(R,I);for(let N=0;N<y.length;N++){const k=y[N];k.setSize&&k.setSize(R,I)}},this.setEffects=function(R){y=R,M=y.length>0&&y[0].isRenderPass===!0;const I=c.width,N=c.height;for(let k=0;k<y.length;k++){const L=y[k];L.setSize&&L.setSize(I,N)}},this.begin=function(R,I){if(S||R.toneMapping===Va&&y.length===0)return!1;if(C=I,I!==null){const N=I.width,k=I.height;(c.width!==N||c.height!==k)&&this.setSize(N,k)}return M===!1&&R.setRenderTarget(c),b=R.toneMapping,R.toneMapping=Va,!0},this.hasRenderPass=function(){return M},this.end=function(R,I){R.toneMapping=b,S=!0;let N=c,k=d;for(let L=0;L<y.length;L++){const P=y[L];if(P.enabled!==!1&&(P.render(R,k,N,I),P.needsSwap!==!1)){const E=N;N=k,k=E}}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,p.defines={},Vt.getTransfer(g)===nn&&(p.defines.SRGB_TRANSFER="");const L=UL[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,R.setRenderTarget(C),R.render(m,_),C=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),h.dispose(),p.dispose()}}const JE=new fi,sv=new Il(1,1),eT=new BE,tT=new iD,nT=new jE,iM=[],aM=[],rM=new Float32Array(16),sM=new Float32Array(9),oM=new Float32Array(4);function Gl(a,e,i){const s=a[0];if(s<=0||s>0)return a;const l=e*i;let c=iM[l];if(c===void 0&&(c=new Float32Array(l),iM[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,a[d].toArray(c,h)}return c}function In(a,e){if(a.length!==e.length)return!1;for(let i=0,s=a.length;i<s;i++)if(a[i]!==e[i])return!1;return!0}function Fn(a,e){for(let i=0,s=e.length;i<s;i++)a[i]=e[i]}function ph(a,e){let i=aM[e];i===void 0&&(i=new Int32Array(e),aM[e]=i);for(let s=0;s!==e;++s)i[s]=a.allocateTextureUnit();return i}function PL(a,e){const i=this.cache;i[0]!==e&&(a.uniform1f(this.addr,e),i[0]=e)}function OL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(In(i,e))return;a.uniform2fv(this.addr,e),Fn(i,e)}}function zL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(In(i,e))return;a.uniform3fv(this.addr,e),Fn(i,e)}}function IL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(In(i,e))return;a.uniform4fv(this.addr,e),Fn(i,e)}}function FL(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(In(i,e))return;a.uniformMatrix2fv(this.addr,!1,e),Fn(i,e)}else{if(In(i,s))return;oM.set(s),a.uniformMatrix2fv(this.addr,!1,oM),Fn(i,s)}}function BL(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(In(i,e))return;a.uniformMatrix3fv(this.addr,!1,e),Fn(i,e)}else{if(In(i,s))return;sM.set(s),a.uniformMatrix3fv(this.addr,!1,sM),Fn(i,s)}}function HL(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(In(i,e))return;a.uniformMatrix4fv(this.addr,!1,e),Fn(i,e)}else{if(In(i,s))return;rM.set(s),a.uniformMatrix4fv(this.addr,!1,rM),Fn(i,s)}}function GL(a,e){const i=this.cache;i[0]!==e&&(a.uniform1i(this.addr,e),i[0]=e)}function VL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(In(i,e))return;a.uniform2iv(this.addr,e),Fn(i,e)}}function kL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(In(i,e))return;a.uniform3iv(this.addr,e),Fn(i,e)}}function XL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(In(i,e))return;a.uniform4iv(this.addr,e),Fn(i,e)}}function jL(a,e){const i=this.cache;i[0]!==e&&(a.uniform1ui(this.addr,e),i[0]=e)}function qL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(In(i,e))return;a.uniform2uiv(this.addr,e),Fn(i,e)}}function WL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(In(i,e))return;a.uniform3uiv(this.addr,e),Fn(i,e)}}function YL(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(In(i,e))return;a.uniform4uiv(this.addr,e),Fn(i,e)}}function ZL(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(sv.compareFunction=i.isReversedDepthBuffer()?Tv:Ev,c=sv):c=JE,i.setTexture2D(e||c,l)}function $L(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||tT,l)}function QL(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||nT,l)}function KL(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||eT,l)}function JL(a){switch(a){case 5126:return PL;case 35664:return OL;case 35665:return zL;case 35666:return IL;case 35674:return FL;case 35675:return BL;case 35676:return HL;case 5124:case 35670:return GL;case 35667:case 35671:return VL;case 35668:case 35672:return kL;case 35669:case 35673:return XL;case 5125:return jL;case 36294:return qL;case 36295:return WL;case 36296:return YL;case 35678:case 36198:case 36298:case 36306:case 35682:return ZL;case 35679:case 36299:case 36307:return $L;case 35680:case 36300:case 36308:case 36293:return QL;case 36289:case 36303:case 36311:case 36292:return KL}}function eP(a,e){a.uniform1fv(this.addr,e)}function tP(a,e){const i=Gl(e,this.size,2);a.uniform2fv(this.addr,i)}function nP(a,e){const i=Gl(e,this.size,3);a.uniform3fv(this.addr,i)}function iP(a,e){const i=Gl(e,this.size,4);a.uniform4fv(this.addr,i)}function aP(a,e){const i=Gl(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,i)}function rP(a,e){const i=Gl(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,i)}function sP(a,e){const i=Gl(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,i)}function oP(a,e){a.uniform1iv(this.addr,e)}function lP(a,e){a.uniform2iv(this.addr,e)}function cP(a,e){a.uniform3iv(this.addr,e)}function uP(a,e){a.uniform4iv(this.addr,e)}function fP(a,e){a.uniform1uiv(this.addr,e)}function dP(a,e){a.uniform2uiv(this.addr,e)}function hP(a,e){a.uniform3uiv(this.addr,e)}function pP(a,e){a.uniform4uiv(this.addr,e)}function mP(a,e,i){const s=this.cache,l=e.length,c=ph(i,l);In(s,c)||(a.uniform1iv(this.addr,c),Fn(s,c));let d;this.type===a.SAMPLER_2D_SHADOW?d=sv:d=JE;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,c[h])}function gP(a,e,i){const s=this.cache,l=e.length,c=ph(i,l);In(s,c)||(a.uniform1iv(this.addr,c),Fn(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||tT,c[d])}function vP(a,e,i){const s=this.cache,l=e.length,c=ph(i,l);In(s,c)||(a.uniform1iv(this.addr,c),Fn(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||nT,c[d])}function _P(a,e,i){const s=this.cache,l=e.length,c=ph(i,l);In(s,c)||(a.uniform1iv(this.addr,c),Fn(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||eT,c[d])}function xP(a){switch(a){case 5126:return eP;case 35664:return tP;case 35665:return nP;case 35666:return iP;case 35674:return aP;case 35675:return rP;case 35676:return sP;case 5124:case 35670:return oP;case 35667:case 35671:return lP;case 35668:case 35672:return cP;case 35669:case 35673:return uP;case 5125:return fP;case 36294:return dP;case 36295:return hP;case 36296:return pP;case 35678:case 36198:case 36298:case 36306:case 35682:return mP;case 35679:case 36299:case 36307:return gP;case 35680:case 36300:case 36308:case 36293:return vP;case 36289:case 36303:case 36311:case 36292:return _P}}class yP{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=JL(i.type)}}class SP{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=xP(i.type)}}class MP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const U0=/(\w+)(\])?(\[|\.)?/g;function lM(a,e){a.seq.push(e),a.map[e.id]=e}function bP(a,e,i){const s=a.name,l=s.length;for(U0.lastIndex=0;;){const c=U0.exec(s),d=U0.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){lM(i,m===void 0?new yP(h,a,e):new SP(h,a,e));break}else{let g=i.map[h];g===void 0&&(g=new MP(h),lM(i,g)),i=g}}}class Bd{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);bP(h,p,this)}const l=[],c=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function cM(a,e,i){const s=a.createShader(e);return a.shaderSource(s,i),a.compileShader(s),s}const EP=37297;let TP=0;function AP(a,e){const i=a.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const uM=new Mt;function wP(a){Vt._getMatrix(uM,Vt.workingColorSpace,a);const e=`mat3( ${uM.elements.map(i=>i.toFixed(4))} )`;switch(Vt.getTransfer(a)){case Zd:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function fM(a,e,i){const s=a.getShaderParameter(e,a.COMPILE_STATUS),c=(a.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+AP(a.getShaderSource(e),h)}else return c}function RP(a,e){const i=wP(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const CP={[bE]:"Linear",[EE]:"Reinhard",[TE]:"Cineon",[AE]:"ACESFilmic",[RE]:"AgX",[CE]:"Neutral",[wE]:"Custom"};function DP(a,e){const i=CP[e];return i===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yd=new ue;function NP(){Vt.getLuminanceCoefficients(yd);const a=yd.x.toFixed(4),e=yd.y.toFixed(4),i=yd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UP(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ou).join(`
`)}function LP(a){const e=[];for(const i in a){const s=a[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function PP(a,e){const i={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(e,l),d=c.name;let h=1;c.type===a.FLOAT_MAT2&&(h=2),c.type===a.FLOAT_MAT3&&(h=3),c.type===a.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:a.getAttribLocation(e,d),locationSize:h}}return i}function ou(a){return a!==""}function dM(a,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hM(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OP=/^[ \t]*#include +<([\w\d./]+)>/gm;function ov(a){return a.replace(OP,IP)}const zP=new Map;function IP(a,e){let i=Ct[e];if(i===void 0){const s=zP.get(e);if(s!==void 0)i=Ct[s],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return ov(i)}const FP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pM(a){return a.replace(FP,BP)}function BP(a,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function mM(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const HP={[Pd]:"SHADOWMAP_TYPE_PCF",[su]:"SHADOWMAP_TYPE_VSM"};function GP(a){return HP[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const VP={[ro]:"ENVMAP_TYPE_CUBE",[zl]:"ENVMAP_TYPE_CUBE",[uh]:"ENVMAP_TYPE_CUBE_UV"};function kP(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":VP[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const XP={[zl]:"ENVMAP_MODE_REFRACTION"};function jP(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":XP[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qP={[ME]:"ENVMAP_BLENDING_MULTIPLY",[zC]:"ENVMAP_BLENDING_MIX",[IC]:"ENVMAP_BLENDING_ADD"};function WP(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":qP[a.combine]||"ENVMAP_BLENDING_NONE"}function YP(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:s,maxMip:i}}function ZP(a,e,i,s){const l=a.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=GP(i),m=kP(i),_=jP(i),g=WP(i),v=YP(i),S=UP(i),b=LP(c),C=l.createProgram();let y,M,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ou).join(`
`),y.length>0&&(y+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ou).join(`
`),M.length>0&&(M+=`
`)):(y=[mM(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ou).join(`
`),M=[mM(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?Ct.tonemapping_pars_fragment:"",i.toneMapping!==Va?DP("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,RP("linearToOutputTexel",i.outputColorSpace),NP(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ou).join(`
`)),d=ov(d),d=dM(d,i),d=hM(d,i),h=ov(h),h=dM(h,i),h=hM(h,i),d=pM(d),h=pM(h),i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,M=["#define varying in",i.glslVersion===C1?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const I=R+y+d,N=R+M+h,k=cM(l,l.VERTEX_SHADER,I),L=cM(l,l.FRAGMENT_SHADER,N);l.attachShader(C,k),l.attachShader(C,L),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function P(F){if(a.debug.checkShaderErrors){const Z=l.getProgramInfoLog(C)||"",te=l.getShaderInfoLog(k)||"",he=l.getShaderInfoLog(L)||"",q=Z.trim(),G=te.trim(),X=he.trim();let Q=!0,pe=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(Q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,C,k,L);else{const ge=fM(l,k,"vertex"),Ee=fM(l,L,"fragment");qt("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+q+`
`+ge+`
`+Ee)}else q!==""?_t("WebGLProgram: Program Info Log:",q):(G===""||X==="")&&(pe=!1);pe&&(F.diagnostics={runnable:Q,programLog:q,vertexShader:{log:G,prefix:y},fragmentShader:{log:X,prefix:M}})}l.deleteShader(k),l.deleteShader(L),E=new Bd(l,C),O=PP(l,C)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let O;this.getAttributes=function(){return O===void 0&&P(this),O};let V=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=l.getProgramParameter(C,EP)),V},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=TP++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=k,this.fragmentShader=L,this}let $P=0;class QP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new KP(e),i.set(e,s)),s}}class KP{constructor(e){this.id=$P++,this.code=e,this.usedTimes=0}}function JP(a){return a===so||a===qd||a===Wd}function eO(a,e,i,s,l,c){const d=new HE,h=new QP,p=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer;let v=s.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return p.add(E),E===0?"uv":`uv${E}`}function C(E,O,V,F,Z,te){const he=F.fog,q=Z.geometry,G=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,X=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Q=e.get(E.envMap||G,X),pe=Q&&Q.mapping===uh?Q.image.height:null,ge=S[E.type];E.precision!==null&&(v=s.getMaxPrecision(E.precision),v!==E.precision&&_t("WebGLProgram.getParameters:",E.precision,"not supported, using",v,"instead."));const Ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Oe=Ee!==void 0?Ee.length:0;let ct=0;q.morphAttributes.position!==void 0&&(ct=1),q.morphAttributes.normal!==void 0&&(ct=2),q.morphAttributes.color!==void 0&&(ct=3);let H,fe,ee,me;if(ge){const lt=Ia[ge];H=lt.vertexShader,fe=lt.fragmentShader}else H=E.vertexShader,fe=E.fragmentShader,h.update(E),ee=h.getVertexShaderID(E),me=h.getFragmentShaderID(E);const de=a.getRenderTarget(),Ue=a.state.buffers.depth.getReversed(),Ce=Z.isInstancedMesh===!0,be=Z.isBatchedMesh===!0,Xe=!!E.map,pt=!!E.matcap,zt=!!Q,Bt=!!E.aoMap,dt=!!E.lightMap,Nt=!!E.bumpMap,ut=!!E.normalMap,cn=!!E.displacementMap,z=!!E.emissiveMap,mt=!!E.metalnessMap,Qe=!!E.roughnessMap,ft=E.anisotropy>0,Te=E.clearcoat>0,Ht=E.dispersion>0,D=E.iridescence>0,T=E.sheen>0,ne=E.transmission>0,_e=ft&&!!E.anisotropyMap,Ae=Te&&!!E.clearcoatMap,Le=Te&&!!E.clearcoatNormalMap,Fe=Te&&!!E.clearcoatRoughnessMap,ve=D&&!!E.iridescenceMap,Me=D&&!!E.iridescenceThicknessMap,Ge=T&&!!E.sheenColorMap,We=T&&!!E.sheenRoughnessMap,ze=!!E.specularMap,Pe=!!E.specularColorMap,st=!!E.specularIntensityMap,St=ne&&!!E.transmissionMap,Gt=ne&&!!E.thicknessMap,W=!!E.gradientMap,De=!!E.alphaMap,Se=E.alphaTest>0,je=!!E.alphaHash,Ie=!!E.extensions;let we=Va;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(we=a.toneMapping);const et={shaderID:ge,shaderType:E.type,shaderName:E.name,vertexShader:H,fragmentShader:fe,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:v,batching:be,batchingColor:be&&Z._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&Z.instanceColor!==null,instancingMorph:Ce&&Z.morphTexture!==null,outputColorSpace:de===null?a.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Xe,matcap:pt,envMap:zt,envMapMode:zt&&Q.mapping,envMapCubeUVHeight:pe,aoMap:Bt,lightMap:dt,bumpMap:Nt,normalMap:ut,displacementMap:cn,emissiveMap:z,normalMapObjectSpace:ut&&E.normalMapType===HC,normalMapTangentSpace:ut&&E.normalMapType===A1,packedNormalMap:ut&&E.normalMapType===A1&&JP(E.normalMap.format),metalnessMap:mt,roughnessMap:Qe,anisotropy:ft,anisotropyMap:_e,clearcoat:Te,clearcoatMap:Ae,clearcoatNormalMap:Le,clearcoatRoughnessMap:Fe,dispersion:Ht,iridescence:D,iridescenceMap:ve,iridescenceThicknessMap:Me,sheen:T,sheenColorMap:Ge,sheenRoughnessMap:We,specularMap:ze,specularColorMap:Pe,specularIntensityMap:st,transmission:ne,transmissionMap:St,thicknessMap:Gt,gradientMap:W,opaque:E.transparent===!1&&E.blending===Rl&&E.alphaToCoverage===!1,alphaMap:De,alphaTest:Se,alphaHash:je,combine:E.combine,mapUv:Xe&&b(E.map.channel),aoMapUv:Bt&&b(E.aoMap.channel),lightMapUv:dt&&b(E.lightMap.channel),bumpMapUv:Nt&&b(E.bumpMap.channel),normalMapUv:ut&&b(E.normalMap.channel),displacementMapUv:cn&&b(E.displacementMap.channel),emissiveMapUv:z&&b(E.emissiveMap.channel),metalnessMapUv:mt&&b(E.metalnessMap.channel),roughnessMapUv:Qe&&b(E.roughnessMap.channel),anisotropyMapUv:_e&&b(E.anisotropyMap.channel),clearcoatMapUv:Ae&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:Le&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:We&&b(E.sheenRoughnessMap.channel),specularMapUv:ze&&b(E.specularMap.channel),specularColorMapUv:Pe&&b(E.specularColorMap.channel),specularIntensityMapUv:st&&b(E.specularIntensityMap.channel),transmissionMapUv:St&&b(E.transmissionMap.channel),thicknessMapUv:Gt&&b(E.thicknessMap.channel),alphaMapUv:De&&b(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ut||ft),vertexNormals:!!q.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!q.attributes.uv&&(Xe||De),fog:!!he,useFog:E.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||q.attributes.normal===void 0&&ut===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ue,skinning:Z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:ct,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:te.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&V.length>0,shadowMapType:a.shadowMap.type,toneMapping:we,decodeVideoTexture:Xe&&E.map.isVideoTexture===!0&&Vt.getTransfer(E.map.colorSpace)===nn,decodeVideoTextureEmissive:z&&E.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(E.emissiveMap.colorSpace)===nn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===gr,flipSided:E.side===Mi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&E.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return et.vertexUv1s=p.has(1),et.vertexUv2s=p.has(2),et.vertexUv3s=p.has(3),p.clear(),et}function y(E){const O=[];if(E.shaderID?O.push(E.shaderID):(O.push(E.customVertexShaderID),O.push(E.customFragmentShaderID)),E.defines!==void 0)for(const V in E.defines)O.push(V),O.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(M(O,E),R(O,E),O.push(a.outputColorSpace)),O.push(E.customProgramCacheKey),O.join()}function M(E,O){E.push(O.precision),E.push(O.outputColorSpace),E.push(O.envMapMode),E.push(O.envMapCubeUVHeight),E.push(O.mapUv),E.push(O.alphaMapUv),E.push(O.lightMapUv),E.push(O.aoMapUv),E.push(O.bumpMapUv),E.push(O.normalMapUv),E.push(O.displacementMapUv),E.push(O.emissiveMapUv),E.push(O.metalnessMapUv),E.push(O.roughnessMapUv),E.push(O.anisotropyMapUv),E.push(O.clearcoatMapUv),E.push(O.clearcoatNormalMapUv),E.push(O.clearcoatRoughnessMapUv),E.push(O.iridescenceMapUv),E.push(O.iridescenceThicknessMapUv),E.push(O.sheenColorMapUv),E.push(O.sheenRoughnessMapUv),E.push(O.specularMapUv),E.push(O.specularColorMapUv),E.push(O.specularIntensityMapUv),E.push(O.transmissionMapUv),E.push(O.thicknessMapUv),E.push(O.combine),E.push(O.fogExp2),E.push(O.sizeAttenuation),E.push(O.morphTargetsCount),E.push(O.morphAttributeCount),E.push(O.numDirLights),E.push(O.numPointLights),E.push(O.numSpotLights),E.push(O.numSpotLightMaps),E.push(O.numHemiLights),E.push(O.numRectAreaLights),E.push(O.numDirLightShadows),E.push(O.numPointLightShadows),E.push(O.numSpotLightShadows),E.push(O.numSpotLightShadowsWithMaps),E.push(O.numLightProbes),E.push(O.shadowMapType),E.push(O.toneMapping),E.push(O.numClippingPlanes),E.push(O.numClipIntersection),E.push(O.depthPacking)}function R(E,O){d.disableAll(),O.instancing&&d.enable(0),O.instancingColor&&d.enable(1),O.instancingMorph&&d.enable(2),O.matcap&&d.enable(3),O.envMap&&d.enable(4),O.normalMapObjectSpace&&d.enable(5),O.normalMapTangentSpace&&d.enable(6),O.clearcoat&&d.enable(7),O.iridescence&&d.enable(8),O.alphaTest&&d.enable(9),O.vertexColors&&d.enable(10),O.vertexAlphas&&d.enable(11),O.vertexUv1s&&d.enable(12),O.vertexUv2s&&d.enable(13),O.vertexUv3s&&d.enable(14),O.vertexTangents&&d.enable(15),O.anisotropy&&d.enable(16),O.alphaHash&&d.enable(17),O.batching&&d.enable(18),O.dispersion&&d.enable(19),O.batchingColor&&d.enable(20),O.gradientMap&&d.enable(21),O.packedNormalMap&&d.enable(22),O.vertexNormals&&d.enable(23),E.push(d.mask),d.disableAll(),O.fog&&d.enable(0),O.useFog&&d.enable(1),O.flatShading&&d.enable(2),O.logarithmicDepthBuffer&&d.enable(3),O.reversedDepthBuffer&&d.enable(4),O.skinning&&d.enable(5),O.morphTargets&&d.enable(6),O.morphNormals&&d.enable(7),O.morphColors&&d.enable(8),O.premultipliedAlpha&&d.enable(9),O.shadowMapEnabled&&d.enable(10),O.doubleSided&&d.enable(11),O.flipSided&&d.enable(12),O.useDepthPacking&&d.enable(13),O.dithering&&d.enable(14),O.transmission&&d.enable(15),O.sheen&&d.enable(16),O.opaque&&d.enable(17),O.pointsUvs&&d.enable(18),O.decodeVideoTexture&&d.enable(19),O.decodeVideoTextureEmissive&&d.enable(20),O.alphaToCoverage&&d.enable(21),O.numLightProbeGrids>0&&d.enable(22),E.push(d.mask)}function I(E){const O=S[E.type];let V;if(O){const F=Ia[O];V=ED.clone(F.uniforms)}else V=E.uniforms;return V}function N(E,O){let V=_.get(O);return V!==void 0?++V.usedTimes:(V=new ZP(a,O,E,l),m.push(V),_.set(O,V)),V}function k(E){if(--E.usedTimes===0){const O=m.indexOf(E);m[O]=m[m.length-1],m.pop(),_.delete(E.cacheKey),E.destroy()}}function L(E){h.remove(E)}function P(){h.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:I,acquireProgram:N,releaseProgram:k,releaseShaderCache:L,programs:m,dispose:P}}function tO(){let a=new WeakMap;function e(d){return a.has(d)}function i(d){let h=a.get(d);return h===void 0&&(h={},a.set(d,h)),h}function s(d){a.delete(d)}function l(d,h,p){a.get(d)[h]=p}function c(){a=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function nO(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function gM(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function vM(){const a=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(v){let S=0;return v.isInstancedMesh&&(S+=2),v.isSkinnedMesh&&(S+=1),S}function h(v,S,b,C,y,M){let R=a[e];return R===void 0?(R={id:v.id,object:v,geometry:S,material:b,materialVariant:d(v),groupOrder:C,renderOrder:v.renderOrder,z:y,group:M},a[e]=R):(R.id=v.id,R.object=v,R.geometry=S,R.material=b,R.materialVariant=d(v),R.groupOrder=C,R.renderOrder=v.renderOrder,R.z=y,R.group=M),e++,R}function p(v,S,b,C,y,M){const R=h(v,S,b,C,y,M);b.transmission>0?s.push(R):b.transparent===!0?l.push(R):i.push(R)}function m(v,S,b,C,y,M){const R=h(v,S,b,C,y,M);b.transmission>0?s.unshift(R):b.transparent===!0?l.unshift(R):i.unshift(R)}function _(v,S){i.length>1&&i.sort(v||nO),s.length>1&&s.sort(S||gM),l.length>1&&l.sort(S||gM)}function g(){for(let v=e,S=a.length;v<S;v++){const b=a[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:g,sort:_}}function iO(){let a=new WeakMap;function e(s,l){const c=a.get(s);let d;return c===void 0?(d=new vM,a.set(s,[d])):l>=c.length?(d=new vM,c.push(d)):d=c[l],d}function i(){a=new WeakMap}return{get:e,dispose:i}}function aO(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ue,color:new on};break;case"SpotLight":i={position:new ue,direction:new ue,color:new on,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ue,color:new on,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ue,skyColor:new on,groundColor:new on};break;case"RectAreaLight":i={color:new on,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return a[e.id]=i,i}}}function rO(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new an};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new an};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new an,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=i,i}}}let sO=0;function oO(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function lO(a){const e=new aO,i=rO(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ue);const l=new ue,c=new zn,d=new zn;function h(m){let _=0,g=0,v=0;for(let O=0;O<9;O++)s.probe[O].set(0,0,0);let S=0,b=0,C=0,y=0,M=0,R=0,I=0,N=0,k=0,L=0,P=0;m.sort(oO);for(let O=0,V=m.length;O<V;O++){const F=m[O],Z=F.color,te=F.intensity,he=F.distance;let q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===so?q=F.shadow.map.texture:q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)_+=Z.r*te,g+=Z.g*te,v+=Z.b*te;else if(F.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(F.sh.coefficients[G],te);P++}else if(F.isDirectionalLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const X=F.shadow,Q=i.get(F);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,s.directionalShadow[S]=Q,s.directionalShadowMap[S]=q,s.directionalShadowMatrix[S]=F.shadow.matrix,R++}s.directional[S]=G,S++}else if(F.isSpotLight){const G=e.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(Z).multiplyScalar(te),G.distance=he,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,s.spot[C]=G;const X=F.shadow;if(F.map&&(s.spotLightMap[k]=F.map,k++,X.updateMatrices(F),F.castShadow&&L++),s.spotLightMatrix[C]=X.matrix,F.castShadow){const Q=i.get(F);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,s.spotShadow[C]=Q,s.spotShadowMap[C]=q,N++}C++}else if(F.isRectAreaLight){const G=e.get(F);G.color.copy(Z).multiplyScalar(te),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=G,y++}else if(F.isPointLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){const X=F.shadow,Q=i.get(F);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=q,s.pointShadowMatrix[b]=F.shadow.matrix,I++}s.point[b]=G,b++}else if(F.isHemisphereLight){const G=e.get(F);G.skyColor.copy(F.color).multiplyScalar(te),G.groundColor.copy(F.groundColor).multiplyScalar(te),s.hemi[M]=G,M++}}y>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const E=s.hash;(E.directionalLength!==S||E.pointLength!==b||E.spotLength!==C||E.rectAreaLength!==y||E.hemiLength!==M||E.numDirectionalShadows!==R||E.numPointShadows!==I||E.numSpotShadows!==N||E.numSpotMaps!==k||E.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=C,s.rectArea.length=y,s.point.length=b,s.hemi.length=M,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=N+k-L,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=P,E.directionalLength=S,E.pointLength=b,E.spotLength=C,E.rectAreaLength=y,E.hemiLength=M,E.numDirectionalShadows=R,E.numPointShadows=I,E.numSpotShadows=N,E.numSpotMaps=k,E.numLightProbes=P,s.version=sO++)}function p(m,_){let g=0,v=0,S=0,b=0,C=0;const y=_.matrixWorldInverse;for(let M=0,R=m.length;M<R;M++){const I=m[M];if(I.isDirectionalLight){const N=s.directional[g];N.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),g++}else if(I.isSpotLight){const N=s.spot[S];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),S++}else if(I.isRectAreaLight){const N=s.rectArea[b];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(y),d.identity(),c.copy(I.matrixWorld),c.premultiply(y),d.extractRotation(c),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),b++}else if(I.isPointLight){const N=s.point[v];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(y),v++}else if(I.isHemisphereLight){const N=s.hemi[C];N.direction.setFromMatrixPosition(I.matrixWorld),N.direction.transformDirection(y),C++}}}return{setup:h,setupView:p,state:s}}function _M(a){const e=new lO(a),i=[],s=[],l=[];function c(v){g.camera=v,i.length=0,s.length=0,l.length=0}function d(v){i.push(v)}function h(v){s.push(v)}function p(v){l.push(v)}function m(){e.setup(i)}function _(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:g,setupLights:m,setupLightsView:_,pushLight:d,pushShadow:h,pushLightProbeGrid:p}}function cO(a){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new _M(a),e.set(l,[h])):c>=d.length?(h=new _M(a),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const uO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fO=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dO=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],hO=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],xM=new zn,Wc=new ue,L0=new ue;function pO(a,e,i){let s=new XE;const l=new an,c=new an,d=new En,h=new RD,p=new CD,m={},_=i.maxTextureSize,g={[yr]:Mi,[Mi]:yr,[gr]:gr},v=new Wa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new an},radius:{value:4}},vertexShader:uO,fragmentShader:fO}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const b=new Ya;b.setAttribute("position",new Xa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new qa(b,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let M=this.type;this.render=function(L,P,E){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;this.type===vC&&(_t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Pd);const O=a.getRenderTarget(),V=a.getActiveCubeFace(),F=a.getActiveMipmapLevel(),Z=a.state;Z.setBlending(_r),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const te=M!==this.type;te&&P.traverse(function(he){he.material&&(Array.isArray(he.material)?he.material.forEach(q=>q.needsUpdate=!0):he.material.needsUpdate=!0)});for(let he=0,q=L.length;he<q;he++){const G=L[he],X=G.shadow;if(X===void 0){_t("WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const Q=X.getFrameExtents();l.multiply(Q),c.copy(X.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/Q.x),l.x=c.x*Q.x,X.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/Q.y),l.y=c.y*Q.y,X.mapSize.y=c.y));const pe=a.state.buffers.depth.getReversed();if(X.camera._reversedDepth=pe,X.map===null||te===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===su){if(G.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ka(l.x,l.y,{format:so,type:Sr,minFilter:ni,magFilter:ni,generateMipmaps:!1}),X.map.texture.name=G.name+".shadowMap",X.map.depthTexture=new Il(l.x,l.y,Ba),X.map.depthTexture.name=G.name+".shadowMapDepth",X.map.depthTexture.format=Mr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn}else G.isPointLight?(X.map=new KE(l.x),X.map.depthTexture=new MD(l.x,ja)):(X.map=new ka(l.x,l.y),X.map.depthTexture=new Il(l.x,l.y,ja)),X.map.depthTexture.name=G.name+".shadowMap",X.map.depthTexture.format=Mr,this.type===Pd?(X.map.depthTexture.compareFunction=pe?Tv:Ev,X.map.depthTexture.minFilter=ni,X.map.depthTexture.magFilter=ni):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn);X.camera.updateProjectionMatrix()}const ge=X.map.isWebGLCubeRenderTarget?6:1;for(let Ee=0;Ee<ge;Ee++){if(X.map.isWebGLCubeRenderTarget)a.setRenderTarget(X.map,Ee),a.clear();else{Ee===0&&(a.setRenderTarget(X.map),a.clear());const Oe=X.getViewport(Ee);d.set(c.x*Oe.x,c.y*Oe.y,c.x*Oe.z,c.y*Oe.w),Z.viewport(d)}if(G.isPointLight){const Oe=X.camera,ct=X.matrix,H=G.distance||Oe.far;H!==Oe.far&&(Oe.far=H,Oe.updateProjectionMatrix()),Wc.setFromMatrixPosition(G.matrixWorld),Oe.position.copy(Wc),L0.copy(Oe.position),L0.add(dO[Ee]),Oe.up.copy(hO[Ee]),Oe.lookAt(L0),Oe.updateMatrixWorld(),ct.makeTranslation(-Wc.x,-Wc.y,-Wc.z),xM.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(xM,Oe.coordinateSystem,Oe.reversedDepth)}else X.updateMatrices(G);s=X.getFrustum(),N(P,E,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===su&&R(X,E),X.needsUpdate=!1}M=this.type,y.needsUpdate=!1,a.setRenderTarget(O,V,F)};function R(L,P){const E=e.update(C);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ka(l.x,l.y,{format:so,type:Sr})),v.uniforms.shadow_pass.value=L.map.depthTexture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,a.setRenderTarget(L.mapPass),a.clear(),a.renderBufferDirect(P,null,E,v,C,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,a.setRenderTarget(L.map),a.clear(),a.renderBufferDirect(P,null,E,S,C,null)}function I(L,P,E,O){let V=null;const F=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)V=F;else if(V=E.isPointLight===!0?p:h,a.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const Z=V.uuid,te=P.uuid;let he=m[Z];he===void 0&&(he={},m[Z]=he);let q=he[te];q===void 0&&(q=V.clone(),he[te]=q,P.addEventListener("dispose",k)),V=q}if(V.visible=P.visible,V.wireframe=P.wireframe,O===su?V.side=P.shadowSide!==null?P.shadowSide:P.side:V.side=P.shadowSide!==null?P.shadowSide:g[P.side],V.alphaMap=P.alphaMap,V.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,V.map=P.map,V.clipShadows=P.clipShadows,V.clippingPlanes=P.clippingPlanes,V.clipIntersection=P.clipIntersection,V.displacementMap=P.displacementMap,V.displacementScale=P.displacementScale,V.displacementBias=P.displacementBias,V.wireframeLinewidth=P.wireframeLinewidth,V.linewidth=P.linewidth,E.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const Z=a.properties.get(V);Z.light=E}return V}function N(L,P,E,O,V){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&V===su)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);const te=e.update(L),he=L.material;if(Array.isArray(he)){const q=te.groups;for(let G=0,X=q.length;G<X;G++){const Q=q[G],pe=he[Q.materialIndex];if(pe&&pe.visible){const ge=I(L,pe,O,V);L.onBeforeShadow(a,L,P,E,te,ge,Q),a.renderBufferDirect(E,null,te,ge,L,Q),L.onAfterShadow(a,L,P,E,te,ge,Q)}}}else if(he.visible){const q=I(L,he,O,V);L.onBeforeShadow(a,L,P,E,te,q,null),a.renderBufferDirect(E,null,te,q,L,null),L.onAfterShadow(a,L,P,E,te,q,null)}}const Z=L.children;for(let te=0,he=Z.length;te<he;te++)N(Z[te],P,E,O,V)}function k(L){L.target.removeEventListener("dispose",k);for(const E in m){const O=m[E],V=L.target.uuid;V in O&&(O[V].dispose(),delete O[V])}}}function mO(a,e){function i(){let W=!1;const De=new En;let Se=null;const je=new En(0,0,0,0);return{setMask:function(Ie){Se!==Ie&&!W&&(a.colorMask(Ie,Ie,Ie,Ie),Se=Ie)},setLocked:function(Ie){W=Ie},setClear:function(Ie,we,et,lt,$t){$t===!0&&(Ie*=lt,we*=lt,et*=lt),De.set(Ie,we,et,lt),je.equals(De)===!1&&(a.clearColor(Ie,we,et,lt),je.copy(De))},reset:function(){W=!1,Se=null,je.set(-1,0,0,0)}}}function s(){let W=!1,De=!1,Se=null,je=null,Ie=null;return{setReversed:function(we){if(De!==we){const et=e.get("EXT_clip_control");we?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),De=we;const lt=Ie;Ie=null,this.setClear(lt)}},getReversed:function(){return De},setTest:function(we){we?de(a.DEPTH_TEST):Ue(a.DEPTH_TEST)},setMask:function(we){Se!==we&&!W&&(a.depthMask(we),Se=we)},setFunc:function(we){if(De&&(we=$C[we]),je!==we){switch(we){case xg:a.depthFunc(a.NEVER);break;case yg:a.depthFunc(a.ALWAYS);break;case Sg:a.depthFunc(a.LESS);break;case Ol:a.depthFunc(a.LEQUAL);break;case Mg:a.depthFunc(a.EQUAL);break;case bg:a.depthFunc(a.GEQUAL);break;case Eg:a.depthFunc(a.GREATER);break;case Tg:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}je=we}},setLocked:function(we){W=we},setClear:function(we){Ie!==we&&(Ie=we,De&&(we=1-we),a.clearDepth(we))},reset:function(){W=!1,Se=null,je=null,Ie=null,De=!1}}}function l(){let W=!1,De=null,Se=null,je=null,Ie=null,we=null,et=null,lt=null,$t=null;return{setTest:function(bt){W||(bt?de(a.STENCIL_TEST):Ue(a.STENCIL_TEST))},setMask:function(bt){De!==bt&&!W&&(a.stencilMask(bt),De=bt)},setFunc:function(bt,na,Fi){(Se!==bt||je!==na||Ie!==Fi)&&(a.stencilFunc(bt,na,Fi),Se=bt,je=na,Ie=Fi)},setOp:function(bt,na,Fi){(we!==bt||et!==na||lt!==Fi)&&(a.stencilOp(bt,na,Fi),we=bt,et=na,lt=Fi)},setLocked:function(bt){W=bt},setClear:function(bt){$t!==bt&&(a.clearStencil(bt),$t=bt)},reset:function(){W=!1,De=null,Se=null,je=null,Ie=null,we=null,et=null,lt=null,$t=null}}}const c=new i,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let _={},g={},v={},S=new WeakMap,b=[],C=null,y=!1,M=null,R=null,I=null,N=null,k=null,L=null,P=null,E=new on(0,0,0),O=0,V=!1,F=null,Z=null,te=null,he=null,q=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const pe=a.getParameter(a.VERSION);pe.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(pe)[1]),X=Q>=1):pe.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),X=Q>=2);let ge=null,Ee={};const Oe=a.getParameter(a.SCISSOR_BOX),ct=a.getParameter(a.VIEWPORT),H=new En().fromArray(Oe),fe=new En().fromArray(ct);function ee(W,De,Se,je){const Ie=new Uint8Array(4),we=a.createTexture();a.bindTexture(W,we),a.texParameteri(W,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(W,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let et=0;et<Se;et++)W===a.TEXTURE_3D||W===a.TEXTURE_2D_ARRAY?a.texImage3D(De,0,a.RGBA,1,1,je,0,a.RGBA,a.UNSIGNED_BYTE,Ie):a.texImage2D(De+et,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ie);return we}const me={};me[a.TEXTURE_2D]=ee(a.TEXTURE_2D,a.TEXTURE_2D,1),me[a.TEXTURE_CUBE_MAP]=ee(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[a.TEXTURE_2D_ARRAY]=ee(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),me[a.TEXTURE_3D]=ee(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),de(a.DEPTH_TEST),d.setFunc(Ol),Nt(!1),ut(M1),de(a.CULL_FACE),Bt(_r);function de(W){_[W]!==!0&&(a.enable(W),_[W]=!0)}function Ue(W){_[W]!==!1&&(a.disable(W),_[W]=!1)}function Ce(W,De){return v[W]!==De?(a.bindFramebuffer(W,De),v[W]=De,W===a.DRAW_FRAMEBUFFER&&(v[a.FRAMEBUFFER]=De),W===a.FRAMEBUFFER&&(v[a.DRAW_FRAMEBUFFER]=De),!0):!1}function be(W,De){let Se=b,je=!1;if(W){Se=S.get(De),Se===void 0&&(Se=[],S.set(De,Se));const Ie=W.textures;if(Se.length!==Ie.length||Se[0]!==a.COLOR_ATTACHMENT0){for(let we=0,et=Ie.length;we<et;we++)Se[we]=a.COLOR_ATTACHMENT0+we;Se.length=Ie.length,je=!0}}else Se[0]!==a.BACK&&(Se[0]=a.BACK,je=!0);je&&a.drawBuffers(Se)}function Xe(W){return C!==W?(a.useProgram(W),C=W,!0):!1}const pt={[Ks]:a.FUNC_ADD,[xC]:a.FUNC_SUBTRACT,[yC]:a.FUNC_REVERSE_SUBTRACT};pt[SC]=a.MIN,pt[MC]=a.MAX;const zt={[bC]:a.ZERO,[EC]:a.ONE,[TC]:a.SRC_COLOR,[vg]:a.SRC_ALPHA,[NC]:a.SRC_ALPHA_SATURATE,[CC]:a.DST_COLOR,[wC]:a.DST_ALPHA,[AC]:a.ONE_MINUS_SRC_COLOR,[_g]:a.ONE_MINUS_SRC_ALPHA,[DC]:a.ONE_MINUS_DST_COLOR,[RC]:a.ONE_MINUS_DST_ALPHA,[UC]:a.CONSTANT_COLOR,[LC]:a.ONE_MINUS_CONSTANT_COLOR,[PC]:a.CONSTANT_ALPHA,[OC]:a.ONE_MINUS_CONSTANT_ALPHA};function Bt(W,De,Se,je,Ie,we,et,lt,$t,bt){if(W===_r){y===!0&&(Ue(a.BLEND),y=!1);return}if(y===!1&&(de(a.BLEND),y=!0),W!==_C){if(W!==M||bt!==V){if((R!==Ks||k!==Ks)&&(a.blendEquation(a.FUNC_ADD),R=Ks,k=Ks),bt)switch(W){case Rl:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case b1:a.blendFunc(a.ONE,a.ONE);break;case E1:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case T1:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:qt("WebGLState: Invalid blending: ",W);break}else switch(W){case Rl:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case b1:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case E1:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T1:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",W);break}I=null,N=null,L=null,P=null,E.set(0,0,0),O=0,M=W,V=bt}return}Ie=Ie||De,we=we||Se,et=et||je,(De!==R||Ie!==k)&&(a.blendEquationSeparate(pt[De],pt[Ie]),R=De,k=Ie),(Se!==I||je!==N||we!==L||et!==P)&&(a.blendFuncSeparate(zt[Se],zt[je],zt[we],zt[et]),I=Se,N=je,L=we,P=et),(lt.equals(E)===!1||$t!==O)&&(a.blendColor(lt.r,lt.g,lt.b,$t),E.copy(lt),O=$t),M=W,V=!1}function dt(W,De){W.side===gr?Ue(a.CULL_FACE):de(a.CULL_FACE);let Se=W.side===Mi;De&&(Se=!Se),Nt(Se),W.blending===Rl&&W.transparent===!1?Bt(_r):Bt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),c.setMask(W.colorWrite);const je=W.stencilWrite;h.setTest(je),je&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),z(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?de(a.SAMPLE_ALPHA_TO_COVERAGE):Ue(a.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(W){F!==W&&(W?a.frontFace(a.CW):a.frontFace(a.CCW),F=W)}function ut(W){W!==mC?(de(a.CULL_FACE),W!==Z&&(W===M1?a.cullFace(a.BACK):W===gC?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ue(a.CULL_FACE),Z=W}function cn(W){W!==te&&(X&&a.lineWidth(W),te=W)}function z(W,De,Se){W?(de(a.POLYGON_OFFSET_FILL),(he!==De||q!==Se)&&(he=De,q=Se,d.getReversed()&&(De=-De),a.polygonOffset(De,Se))):Ue(a.POLYGON_OFFSET_FILL)}function mt(W){W?de(a.SCISSOR_TEST):Ue(a.SCISSOR_TEST)}function Qe(W){W===void 0&&(W=a.TEXTURE0+G-1),ge!==W&&(a.activeTexture(W),ge=W)}function ft(W,De,Se){Se===void 0&&(ge===null?Se=a.TEXTURE0+G-1:Se=ge);let je=Ee[Se];je===void 0&&(je={type:void 0,texture:void 0},Ee[Se]=je),(je.type!==W||je.texture!==De)&&(ge!==Se&&(a.activeTexture(Se),ge=Se),a.bindTexture(W,De||me[W]),je.type=W,je.texture=De)}function Te(){const W=Ee[ge];W!==void 0&&W.type!==void 0&&(a.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ht(){try{a.compressedTexImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function D(){try{a.compressedTexImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function T(){try{a.texSubImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function ne(){try{a.texSubImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function _e(){try{a.compressedTexSubImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function Ae(){try{a.compressedTexSubImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function Le(){try{a.texStorage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function Fe(){try{a.texStorage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function ve(){try{a.texImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function Me(){try{a.texImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function Ge(W){return g[W]!==void 0?g[W]:a.getParameter(W)}function We(W,De){g[W]!==De&&(a.pixelStorei(W,De),g[W]=De)}function ze(W){H.equals(W)===!1&&(a.scissor(W.x,W.y,W.z,W.w),H.copy(W))}function Pe(W){fe.equals(W)===!1&&(a.viewport(W.x,W.y,W.z,W.w),fe.copy(W))}function st(W,De){let Se=m.get(De);Se===void 0&&(Se=new WeakMap,m.set(De,Se));let je=Se.get(W);je===void 0&&(je=a.getUniformBlockIndex(De,W.name),Se.set(W,je))}function St(W,De){const je=m.get(De).get(W);p.get(De)!==je&&(a.uniformBlockBinding(De,je,W.__bindingPointIndex),p.set(De,je))}function Gt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),_={},g={},ge=null,Ee={},v={},S=new WeakMap,b=[],C=null,y=!1,M=null,R=null,I=null,N=null,k=null,L=null,P=null,E=new on(0,0,0),O=0,V=!1,F=null,Z=null,te=null,he=null,q=null,H.set(0,0,a.canvas.width,a.canvas.height),fe.set(0,0,a.canvas.width,a.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:de,disable:Ue,bindFramebuffer:Ce,drawBuffers:be,useProgram:Xe,setBlending:Bt,setMaterial:dt,setFlipSided:Nt,setCullFace:ut,setLineWidth:cn,setPolygonOffset:z,setScissorTest:mt,activeTexture:Qe,bindTexture:ft,unbindTexture:Te,compressedTexImage2D:Ht,compressedTexImage3D:D,texImage2D:ve,texImage3D:Me,pixelStorei:We,getParameter:Ge,updateUBOMapping:st,uniformBlockBinding:St,texStorage2D:Le,texStorage3D:Fe,texSubImage2D:T,texSubImage3D:ne,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ae,scissor:ze,viewport:Pe,reset:Gt}}function gO(a,e,i,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new an,_=new WeakMap,g=new Set;let v;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(D,T){return b?new OffscreenCanvas(D,T):Qd("canvas")}function y(D,T,ne){let _e=1;const Ae=Ht(D);if((Ae.width>ne||Ae.height>ne)&&(_e=ne/Math.max(Ae.width,Ae.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Le=Math.floor(_e*Ae.width),Fe=Math.floor(_e*Ae.height);v===void 0&&(v=C(Le,Fe));const ve=T?C(Le,Fe):v;return ve.width=Le,ve.height=Fe,ve.getContext("2d").drawImage(D,0,0,Le,Fe),_t("WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+Le+"x"+Fe+")."),ve}else return"data"in D&&_t("WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),D;return D}function M(D){return D.generateMipmaps}function R(D){a.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?a.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function N(D,T,ne,_e,Ae,Le=!1){if(D!==null){if(a[D]!==void 0)return a[D];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Fe;_e&&(Fe=e.get("EXT_texture_norm16"),Fe||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=T;if(T===a.RED&&(ne===a.FLOAT&&(ve=a.R32F),ne===a.HALF_FLOAT&&(ve=a.R16F),ne===a.UNSIGNED_BYTE&&(ve=a.R8),ne===a.UNSIGNED_SHORT&&Fe&&(ve=Fe.R16_EXT),ne===a.SHORT&&Fe&&(ve=Fe.R16_SNORM_EXT)),T===a.RED_INTEGER&&(ne===a.UNSIGNED_BYTE&&(ve=a.R8UI),ne===a.UNSIGNED_SHORT&&(ve=a.R16UI),ne===a.UNSIGNED_INT&&(ve=a.R32UI),ne===a.BYTE&&(ve=a.R8I),ne===a.SHORT&&(ve=a.R16I),ne===a.INT&&(ve=a.R32I)),T===a.RG&&(ne===a.FLOAT&&(ve=a.RG32F),ne===a.HALF_FLOAT&&(ve=a.RG16F),ne===a.UNSIGNED_BYTE&&(ve=a.RG8),ne===a.UNSIGNED_SHORT&&Fe&&(ve=Fe.RG16_EXT),ne===a.SHORT&&Fe&&(ve=Fe.RG16_SNORM_EXT)),T===a.RG_INTEGER&&(ne===a.UNSIGNED_BYTE&&(ve=a.RG8UI),ne===a.UNSIGNED_SHORT&&(ve=a.RG16UI),ne===a.UNSIGNED_INT&&(ve=a.RG32UI),ne===a.BYTE&&(ve=a.RG8I),ne===a.SHORT&&(ve=a.RG16I),ne===a.INT&&(ve=a.RG32I)),T===a.RGB_INTEGER&&(ne===a.UNSIGNED_BYTE&&(ve=a.RGB8UI),ne===a.UNSIGNED_SHORT&&(ve=a.RGB16UI),ne===a.UNSIGNED_INT&&(ve=a.RGB32UI),ne===a.BYTE&&(ve=a.RGB8I),ne===a.SHORT&&(ve=a.RGB16I),ne===a.INT&&(ve=a.RGB32I)),T===a.RGBA_INTEGER&&(ne===a.UNSIGNED_BYTE&&(ve=a.RGBA8UI),ne===a.UNSIGNED_SHORT&&(ve=a.RGBA16UI),ne===a.UNSIGNED_INT&&(ve=a.RGBA32UI),ne===a.BYTE&&(ve=a.RGBA8I),ne===a.SHORT&&(ve=a.RGBA16I),ne===a.INT&&(ve=a.RGBA32I)),T===a.RGB&&(ne===a.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGB16_EXT),ne===a.SHORT&&Fe&&(ve=Fe.RGB16_SNORM_EXT),ne===a.UNSIGNED_INT_5_9_9_9_REV&&(ve=a.RGB9_E5),ne===a.UNSIGNED_INT_10F_11F_11F_REV&&(ve=a.R11F_G11F_B10F)),T===a.RGBA){const Me=Le?Zd:Vt.getTransfer(Ae);ne===a.FLOAT&&(ve=a.RGBA32F),ne===a.HALF_FLOAT&&(ve=a.RGBA16F),ne===a.UNSIGNED_BYTE&&(ve=Me===nn?a.SRGB8_ALPHA8:a.RGBA8),ne===a.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGBA16_EXT),ne===a.SHORT&&Fe&&(ve=Fe.RGBA16_SNORM_EXT),ne===a.UNSIGNED_SHORT_4_4_4_4&&(ve=a.RGBA4),ne===a.UNSIGNED_SHORT_5_5_5_1&&(ve=a.RGB5_A1)}return(ve===a.R16F||ve===a.R32F||ve===a.RG16F||ve===a.RG32F||ve===a.RGBA16F||ve===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function k(D,T){let ne;return D?T===null||T===ja||T===_u?ne=a.DEPTH24_STENCIL8:T===Ba?ne=a.DEPTH32F_STENCIL8:T===vu&&(ne=a.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ja||T===_u?ne=a.DEPTH_COMPONENT24:T===Ba?ne=a.DEPTH_COMPONENT32F:T===vu&&(ne=a.DEPTH_COMPONENT16),ne}function L(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qn&&D.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){const T=D.target;T.removeEventListener("dispose",P),O(T),T.isVideoTexture&&_.delete(T),T.isHTMLTexture&&g.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),F(T)}function O(D){const T=s.get(D);if(T.__webglInit===void 0)return;const ne=D.source,_e=S.get(ne);if(_e){const Ae=_e[T.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&V(D),Object.keys(_e).length===0&&S.delete(ne)}s.remove(D)}function V(D){const T=s.get(D);a.deleteTexture(T.__webglTexture);const ne=D.source,_e=S.get(ne);delete _e[T.__cacheKey],d.memory.textures--}function F(D){const T=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let Ae=0;Ae<T.__webglFramebuffer[_e].length;Ae++)a.deleteFramebuffer(T.__webglFramebuffer[_e][Ae]);else a.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)a.deleteFramebuffer(T.__webglFramebuffer[_e]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ne=D.textures;for(let _e=0,Ae=ne.length;_e<Ae;_e++){const Le=s.get(ne[_e]);Le.__webglTexture&&(a.deleteTexture(Le.__webglTexture),d.memory.textures--),s.remove(ne[_e])}s.remove(D)}let Z=0;function te(){Z=0}function he(){return Z}function q(D){Z=D}function G(){const D=Z;return D>=l.maxTextures&&_t("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),Z+=1,D}function X(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Q(D,T){const ne=s.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ne.__version!==D.version){const _e=D.image;if(_e===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(ne,D,T);return}}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(a.TEXTURE_2D,ne.__webglTexture,a.TEXTURE0+T)}function pe(D,T){const ne=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){Ue(ne,D,T);return}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(a.TEXTURE_2D_ARRAY,ne.__webglTexture,a.TEXTURE0+T)}function ge(D,T){const ne=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){Ue(ne,D,T);return}i.bindTexture(a.TEXTURE_3D,ne.__webglTexture,a.TEXTURE0+T)}function Ee(D,T){const ne=s.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&ne.__version!==D.version){Ce(ne,D,T);return}i.bindTexture(a.TEXTURE_CUBE_MAP,ne.__webglTexture,a.TEXTURE0+T)}const Oe={[Ag]:a.REPEAT,[vr]:a.CLAMP_TO_EDGE,[wg]:a.MIRRORED_REPEAT},ct={[Qn]:a.NEAREST,[FC]:a.NEAREST_MIPMAP_NEAREST,[Jf]:a.NEAREST_MIPMAP_LINEAR,[ni]:a.LINEAR,[i0]:a.LINEAR_MIPMAP_NEAREST,[eo]:a.LINEAR_MIPMAP_LINEAR},H={[GC]:a.NEVER,[qC]:a.ALWAYS,[VC]:a.LESS,[Ev]:a.LEQUAL,[kC]:a.EQUAL,[Tv]:a.GEQUAL,[XC]:a.GREATER,[jC]:a.NOTEQUAL};function fe(D,T){if(T.type===Ba&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ni||T.magFilter===i0||T.magFilter===Jf||T.magFilter===eo||T.minFilter===ni||T.minFilter===i0||T.minFilter===Jf||T.minFilter===eo)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(D,a.TEXTURE_WRAP_S,Oe[T.wrapS]),a.texParameteri(D,a.TEXTURE_WRAP_T,Oe[T.wrapT]),(D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY)&&a.texParameteri(D,a.TEXTURE_WRAP_R,Oe[T.wrapR]),a.texParameteri(D,a.TEXTURE_MAG_FILTER,ct[T.magFilter]),a.texParameteri(D,a.TEXTURE_MIN_FILTER,ct[T.minFilter]),T.compareFunction&&(a.texParameteri(D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(D,a.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qn||T.minFilter!==Jf&&T.minFilter!==eo||T.type===Ba&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");a.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ee(D,T){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P));const _e=T.source;let Ae=S.get(_e);Ae===void 0&&(Ae={},S.set(_e,Ae));const Le=X(T);if(Le!==D.__cacheKey){Ae[Le]===void 0&&(Ae[Le]={texture:a.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),Ae[Le].usedTimes++;const Fe=Ae[D.__cacheKey];Fe!==void 0&&(Ae[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&V(T)),D.__cacheKey=Le,D.__webglTexture=Ae[Le].texture}return ne}function me(D,T,ne){return Math.floor(Math.floor(D/ne)/T)}function de(D,T,ne,_e){const Le=D.updateRanges;if(Le.length===0)i.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,ne,_e,T.data);else{Le.sort((We,ze)=>We.start-ze.start);let Fe=0;for(let We=1;We<Le.length;We++){const ze=Le[Fe],Pe=Le[We],st=ze.start+ze.count,St=me(Pe.start,T.width,4),Gt=me(ze.start,T.width,4);Pe.start<=st+1&&St===Gt&&me(Pe.start+Pe.count-1,T.width,4)===St?ze.count=Math.max(ze.count,Pe.start+Pe.count-ze.start):(++Fe,Le[Fe]=Pe)}Le.length=Fe+1;const ve=i.getParameter(a.UNPACK_ROW_LENGTH),Me=i.getParameter(a.UNPACK_SKIP_PIXELS),Ge=i.getParameter(a.UNPACK_SKIP_ROWS);i.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let We=0,ze=Le.length;We<ze;We++){const Pe=Le[We],st=Math.floor(Pe.start/4),St=Math.ceil(Pe.count/4),Gt=st%T.width,W=Math.floor(st/T.width),De=St,Se=1;i.pixelStorei(a.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(a.UNPACK_SKIP_ROWS,W),i.texSubImage2D(a.TEXTURE_2D,0,Gt,W,De,Se,ne,_e,T.data)}D.clearUpdateRanges(),i.pixelStorei(a.UNPACK_ROW_LENGTH,ve),i.pixelStorei(a.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(a.UNPACK_SKIP_ROWS,Ge)}}function Ue(D,T,ne){let _e=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=a.TEXTURE_3D);const Ae=ee(D,T),Le=T.source;i.bindTexture(_e,D.__webglTexture,a.TEXTURE0+ne);const Fe=s.get(Le);if(Le.version!==Fe.__version||Ae===!0){if(i.activeTexture(a.TEXTURE0+ne),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Se=Vt.getPrimaries(Vt.workingColorSpace),je=T.colorSpace===ds?null:Vt.getPrimaries(T.colorSpace),Ie=T.colorSpace===ds||Se===je?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let Me=y(T.image,!1,l.maxTextureSize);Me=Te(T,Me);const Ge=c.convert(T.format,T.colorSpace),We=c.convert(T.type);let ze=N(T.internalFormat,Ge,We,T.normalized,T.colorSpace,T.isVideoTexture);fe(_e,T);let Pe;const st=T.mipmaps,St=T.isVideoTexture!==!0,Gt=Fe.__version===void 0||Ae===!0,W=Le.dataReady,De=L(T,Me);if(T.isDepthTexture)ze=k(T.format===to,T.type),Gt&&(St?i.texStorage2D(a.TEXTURE_2D,1,ze,Me.width,Me.height):i.texImage2D(a.TEXTURE_2D,0,ze,Me.width,Me.height,0,Ge,We,null));else if(T.isDataTexture)if(st.length>0){St&&Gt&&i.texStorage2D(a.TEXTURE_2D,De,ze,st[0].width,st[0].height);for(let Se=0,je=st.length;Se<je;Se++)Pe=st[Se],St?W&&i.texSubImage2D(a.TEXTURE_2D,Se,0,0,Pe.width,Pe.height,Ge,We,Pe.data):i.texImage2D(a.TEXTURE_2D,Se,ze,Pe.width,Pe.height,0,Ge,We,Pe.data);T.generateMipmaps=!1}else St?(Gt&&i.texStorage2D(a.TEXTURE_2D,De,ze,Me.width,Me.height),W&&de(T,Me,Ge,We)):i.texImage2D(a.TEXTURE_2D,0,ze,Me.width,Me.height,0,Ge,We,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){St&&Gt&&i.texStorage3D(a.TEXTURE_2D_ARRAY,De,ze,st[0].width,st[0].height,Me.depth);for(let Se=0,je=st.length;Se<je;Se++)if(Pe=st[Se],T.format!==xa)if(Ge!==null)if(St){if(W)if(T.layerUpdates.size>0){const Ie=$1(Pe.width,Pe.height,T.format,T.type);for(const we of T.layerUpdates){const et=Pe.data.subarray(we*Ie/Pe.data.BYTES_PER_ELEMENT,(we+1)*Ie/Pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,we,Pe.width,Pe.height,1,Ge,et)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,Pe.width,Pe.height,Me.depth,Ge,Pe.data)}else i.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Se,ze,Pe.width,Pe.height,Me.depth,0,Pe.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?W&&i.texSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,Pe.width,Pe.height,Me.depth,Ge,We,Pe.data):i.texImage3D(a.TEXTURE_2D_ARRAY,Se,ze,Pe.width,Pe.height,Me.depth,0,Ge,We,Pe.data)}else{St&&Gt&&i.texStorage2D(a.TEXTURE_2D,De,ze,st[0].width,st[0].height);for(let Se=0,je=st.length;Se<je;Se++)Pe=st[Se],T.format!==xa?Ge!==null?St?W&&i.compressedTexSubImage2D(a.TEXTURE_2D,Se,0,0,Pe.width,Pe.height,Ge,Pe.data):i.compressedTexImage2D(a.TEXTURE_2D,Se,ze,Pe.width,Pe.height,0,Pe.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?W&&i.texSubImage2D(a.TEXTURE_2D,Se,0,0,Pe.width,Pe.height,Ge,We,Pe.data):i.texImage2D(a.TEXTURE_2D,Se,ze,Pe.width,Pe.height,0,Ge,We,Pe.data)}else if(T.isDataArrayTexture)if(St){if(Gt&&i.texStorage3D(a.TEXTURE_2D_ARRAY,De,ze,Me.width,Me.height,Me.depth),W)if(T.layerUpdates.size>0){const Se=$1(Me.width,Me.height,T.format,T.type);for(const je of T.layerUpdates){const Ie=Me.data.subarray(je*Se/Me.data.BYTES_PER_ELEMENT,(je+1)*Se/Me.data.BYTES_PER_ELEMENT);i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,je,Me.width,Me.height,1,Ge,We,Ie)}T.clearLayerUpdates()}else i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ge,We,Me.data)}else i.texImage3D(a.TEXTURE_2D_ARRAY,0,ze,Me.width,Me.height,Me.depth,0,Ge,We,Me.data);else if(T.isData3DTexture)St?(Gt&&i.texStorage3D(a.TEXTURE_3D,De,ze,Me.width,Me.height,Me.depth),W&&i.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ge,We,Me.data)):i.texImage3D(a.TEXTURE_3D,0,ze,Me.width,Me.height,Me.depth,0,Ge,We,Me.data);else if(T.isFramebufferTexture){if(Gt)if(St)i.texStorage2D(a.TEXTURE_2D,De,ze,Me.width,Me.height);else{let Se=Me.width,je=Me.height;for(let Ie=0;Ie<De;Ie++)i.texImage2D(a.TEXTURE_2D,Ie,ze,Se,je,0,Ge,We,null),Se>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in a){const Se=a.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Me.parentNode!==Se){Se.appendChild(Me),g.add(T),Se.onpaint=lt=>{const $t=lt.changedElements;for(const bt of g)$t.includes(bt.image)&&(bt.needsUpdate=!0)},Se.requestPaint();return}const je=0,Ie=a.RGBA,we=a.RGBA,et=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,je,Ie,we,et,Me),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(st.length>0){if(St&&Gt){const Se=Ht(st[0]);i.texStorage2D(a.TEXTURE_2D,De,ze,Se.width,Se.height)}for(let Se=0,je=st.length;Se<je;Se++)Pe=st[Se],St?W&&i.texSubImage2D(a.TEXTURE_2D,Se,0,0,Ge,We,Pe):i.texImage2D(a.TEXTURE_2D,Se,ze,Ge,We,Pe);T.generateMipmaps=!1}else if(St){if(Gt){const Se=Ht(Me);i.texStorage2D(a.TEXTURE_2D,De,ze,Se.width,Se.height)}W&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,Ge,We,Me)}else i.texImage2D(a.TEXTURE_2D,0,ze,Ge,We,Me);M(T)&&R(_e),Fe.__version=Le.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ce(D,T,ne){if(T.image.length!==6)return;const _e=ee(D,T),Ae=T.source;i.bindTexture(a.TEXTURE_CUBE_MAP,D.__webglTexture,a.TEXTURE0+ne);const Le=s.get(Ae);if(Ae.version!==Le.__version||_e===!0){i.activeTexture(a.TEXTURE0+ne);const Fe=Vt.getPrimaries(Vt.workingColorSpace),ve=T.colorSpace===ds?null:Vt.getPrimaries(T.colorSpace),Me=T.colorSpace===ds||Fe===ve?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ge=T.isCompressedTexture||T.image[0].isCompressedTexture,We=T.image[0]&&T.image[0].isDataTexture,ze=[];for(let we=0;we<6;we++)!Ge&&!We?ze[we]=y(T.image[we],!0,l.maxCubemapSize):ze[we]=We?T.image[we].image:T.image[we],ze[we]=Te(T,ze[we]);const Pe=ze[0],st=c.convert(T.format,T.colorSpace),St=c.convert(T.type),Gt=N(T.internalFormat,st,St,T.normalized,T.colorSpace),W=T.isVideoTexture!==!0,De=Le.__version===void 0||_e===!0,Se=Ae.dataReady;let je=L(T,Pe);fe(a.TEXTURE_CUBE_MAP,T);let Ie;if(Ge){W&&De&&i.texStorage2D(a.TEXTURE_CUBE_MAP,je,Gt,Pe.width,Pe.height);for(let we=0;we<6;we++){Ie=ze[we].mipmaps;for(let et=0;et<Ie.length;et++){const lt=Ie[et];T.format!==xa?st!==null?W?Se&&i.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,lt.width,lt.height,st,lt.data):i.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,Gt,lt.width,lt.height,0,lt.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Se&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,lt.width,lt.height,st,St,lt.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,Gt,lt.width,lt.height,0,st,St,lt.data)}}}else{if(Ie=T.mipmaps,W&&De){Ie.length>0&&je++;const we=Ht(ze[0]);i.texStorage2D(a.TEXTURE_CUBE_MAP,je,Gt,we.width,we.height)}for(let we=0;we<6;we++)if(We){W?Se&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ze[we].width,ze[we].height,st,St,ze[we].data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Gt,ze[we].width,ze[we].height,0,st,St,ze[we].data);for(let et=0;et<Ie.length;et++){const $t=Ie[et].image[we].image;W?Se&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,$t.width,$t.height,st,St,$t.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,Gt,$t.width,$t.height,0,st,St,$t.data)}}else{W?Se&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,st,St,ze[we]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Gt,st,St,ze[we]);for(let et=0;et<Ie.length;et++){const lt=Ie[et];W?Se&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,st,St,lt.image[we]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,Gt,st,St,lt.image[we])}}}M(T)&&R(a.TEXTURE_CUBE_MAP),Le.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function be(D,T,ne,_e,Ae,Le){const Fe=c.convert(ne.format,ne.colorSpace),ve=c.convert(ne.type),Me=N(ne.internalFormat,Fe,ve,ne.normalized,ne.colorSpace),Ge=s.get(T),We=s.get(ne);if(We.__renderTarget=T,!Ge.__hasExternalTextures){const ze=Math.max(1,T.width>>Le),Pe=Math.max(1,T.height>>Le);Ae===a.TEXTURE_3D||Ae===a.TEXTURE_2D_ARRAY?i.texImage3D(Ae,Le,Me,ze,Pe,T.depth,0,Fe,ve,null):i.texImage2D(Ae,Le,Me,ze,Pe,0,Fe,ve,null)}i.bindFramebuffer(a.FRAMEBUFFER,D),Qe(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,_e,Ae,We.__webglTexture,0,mt(T)):(Ae===a.TEXTURE_2D||Ae>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,_e,Ae,We.__webglTexture,Le),i.bindFramebuffer(a.FRAMEBUFFER,null)}function Xe(D,T,ne){if(a.bindRenderbuffer(a.RENDERBUFFER,D),T.depthBuffer){const _e=T.depthTexture,Ae=_e&&_e.isDepthTexture?_e.type:null,Le=k(T.stencilBuffer,Ae),Fe=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Qe(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,mt(T),Le,T.width,T.height):ne?a.renderbufferStorageMultisample(a.RENDERBUFFER,mt(T),Le,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Le,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Fe,a.RENDERBUFFER,D)}else{const _e=T.textures;for(let Ae=0;Ae<_e.length;Ae++){const Le=_e[Ae],Fe=c.convert(Le.format,Le.colorSpace),ve=c.convert(Le.type),Me=N(Le.internalFormat,Fe,ve,Le.normalized,Le.colorSpace);Qe(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,mt(T),Me,T.width,T.height):ne?a.renderbufferStorageMultisample(a.RENDERBUFFER,mt(T),Me,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Me,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function pt(D,T,ne){const _e=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(a.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Ae=s.get(T.depthTexture);if(Ae.__renderTarget=T,(!Ae.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),_e){if(Ae.__webglInit===void 0&&(Ae.__webglInit=!0,T.depthTexture.addEventListener("dispose",P)),Ae.__webglTexture===void 0){Ae.__webglTexture=a.createTexture(),i.bindTexture(a.TEXTURE_CUBE_MAP,Ae.__webglTexture),fe(a.TEXTURE_CUBE_MAP,T.depthTexture);const Ge=c.convert(T.depthTexture.format),We=c.convert(T.depthTexture.type);let ze;T.depthTexture.format===Mr?ze=a.DEPTH_COMPONENT24:T.depthTexture.format===to&&(ze=a.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ze,T.width,T.height,0,Ge,We,null)}}else Q(T.depthTexture,0);const Le=Ae.__webglTexture,Fe=mt(T),ve=_e?a.TEXTURE_CUBE_MAP_POSITIVE_X+ne:a.TEXTURE_2D,Me=T.depthTexture.format===to?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mr)Qe(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Me,ve,Le,0,Fe):a.framebufferTexture2D(a.FRAMEBUFFER,Me,ve,Le,0);else if(T.depthTexture.format===to)Qe(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Me,ve,Le,0,Fe):a.framebufferTexture2D(a.FRAMEBUFFER,Me,ve,Le,0);else throw new Error("Unknown depthTexture format")}function zt(D){const T=s.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const _e=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){const Ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",Ae)};_e.addEventListener("dispose",Ae),T.__depthDisposeCallback=Ae}T.__boundDepthTexture=_e}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)pt(T.__webglFramebuffer[_e],D,_e);else{const _e=D.texture.mipmaps;_e&&_e.length>0?pt(T.__webglFramebuffer[0],D,0):pt(T.__webglFramebuffer,D,0)}else if(ne){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=a.createRenderbuffer(),Xe(T.__webglDepthbuffer[_e],D,!1);else{const Ae=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer[_e];a.bindRenderbuffer(a.RENDERBUFFER,Le),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ae,a.RENDERBUFFER,Le)}}else{const _e=D.texture.mipmaps;if(_e&&_e.length>0?i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),Xe(T.__webglDepthbuffer,D,!1);else{const Ae=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Le),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ae,a.RENDERBUFFER,Le)}}i.bindFramebuffer(a.FRAMEBUFFER,null)}function Bt(D,T,ne){const _e=s.get(D);T!==void 0&&be(_e.__webglFramebuffer,D,D.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ne!==void 0&&zt(D)}function dt(D){const T=D.texture,ne=s.get(D),_e=s.get(T);D.addEventListener("dispose",E);const Ae=D.textures,Le=D.isWebGLCubeRenderTarget===!0,Fe=Ae.length>1;if(Fe||(_e.__webglTexture===void 0&&(_e.__webglTexture=a.createTexture()),_e.__version=T.version,d.memory.textures++),Le){ne.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){ne.__webglFramebuffer[ve]=[];for(let Me=0;Me<T.mipmaps.length;Me++)ne.__webglFramebuffer[ve][Me]=a.createFramebuffer()}else ne.__webglFramebuffer[ve]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)ne.__webglFramebuffer[ve]=a.createFramebuffer()}else ne.__webglFramebuffer=a.createFramebuffer();if(Fe)for(let ve=0,Me=Ae.length;ve<Me;ve++){const Ge=s.get(Ae[ve]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=a.createTexture(),d.memory.textures++)}if(D.samples>0&&Qe(D)===!1){ne.__webglMultisampledFramebuffer=a.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(a.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ve=0;ve<Ae.length;ve++){const Me=Ae[ve];ne.__webglColorRenderbuffer[ve]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ne.__webglColorRenderbuffer[ve]);const Ge=c.convert(Me.format,Me.colorSpace),We=c.convert(Me.type),ze=N(Me.internalFormat,Ge,We,Me.normalized,Me.colorSpace,D.isXRRenderTarget===!0),Pe=mt(D);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pe,ze,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,ne.__webglColorRenderbuffer[ve])}a.bindRenderbuffer(a.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=a.createRenderbuffer(),Xe(ne.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Le){i.bindTexture(a.TEXTURE_CUBE_MAP,_e.__webglTexture),fe(a.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)be(ne.__webglFramebuffer[ve][Me],D,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Me);else be(ne.__webglFramebuffer[ve],D,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);M(T)&&R(a.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Fe){for(let ve=0,Me=Ae.length;ve<Me;ve++){const Ge=Ae[ve],We=s.get(Ge);let ze=a.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ze=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(ze,We.__webglTexture),fe(ze,Ge),be(ne.__webglFramebuffer,D,Ge,a.COLOR_ATTACHMENT0+ve,ze,0),M(Ge)&&R(ze)}i.unbindTexture()}else{let ve=a.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(ve,_e.__webglTexture),fe(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)be(ne.__webglFramebuffer[Me],D,T,a.COLOR_ATTACHMENT0,ve,Me);else be(ne.__webglFramebuffer,D,T,a.COLOR_ATTACHMENT0,ve,0);M(T)&&R(ve),i.unbindTexture()}D.depthBuffer&&zt(D)}function Nt(D){const T=D.textures;for(let ne=0,_e=T.length;ne<_e;ne++){const Ae=T[ne];if(M(Ae)){const Le=I(D),Fe=s.get(Ae).__webglTexture;i.bindTexture(Le,Fe),R(Le),i.unbindTexture()}}}const ut=[],cn=[];function z(D){if(D.samples>0){if(Qe(D)===!1){const T=D.textures,ne=D.width,_e=D.height;let Ae=a.COLOR_BUFFER_BIT;const Le=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Fe=s.get(D),ve=T.length>1;if(ve)for(let Ge=0;Ge<T.length;Ge++)i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.RENDERBUFFER,null),i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.TEXTURE_2D,null,0);i.bindFramebuffer(a.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Me=D.texture.mipmaps;Me&&Me.length>0?i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ge=0;Ge<T.length;Ge++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ae|=a.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ae|=a.STENCIL_BUFFER_BIT)),ve){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ge]);const We=s.get(T[Ge]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,We,0)}a.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,Ae,a.NEAREST),p===!0&&(ut.length=0,cn.length=0,ut.push(a.COLOR_ATTACHMENT0+Ge),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ut.push(Le),cn.push(Le),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,cn)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ut))}if(i.bindFramebuffer(a.READ_FRAMEBUFFER,null),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ve)for(let Ge=0;Ge<T.length;Ge++){i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ge]);const We=s.get(T[Ge]).__webglTexture;i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.TEXTURE_2D,We,0)}i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const T=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function mt(D){return Math.min(l.maxSamples,D.samples)}function Qe(D){const T=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(D){const T=d.render.frame;_.get(D)!==T&&(_.set(D,T),D.update())}function Te(D,T){const ne=D.colorSpace,_e=D.format,Ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==Yd&&ne!==ds&&(Vt.getTransfer(ne)===nn?(_e!==xa||Ae!==Ji)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",ne)),T}function Ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=G,this.resetTextureUnits=te,this.getTextureUnits=he,this.setTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=pe,this.setTexture3D=ge,this.setTextureCube=Ee,this.rebindTextures=Bt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Qe,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function vO(a,e){function i(s,l=ds){let c;const d=Vt.getTransfer(l);if(s===Ji)return a.UNSIGNED_BYTE;if(s===xv)return a.UNSIGNED_SHORT_4_4_4_4;if(s===yv)return a.UNSIGNED_SHORT_5_5_5_1;if(s===LE)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===PE)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===NE)return a.BYTE;if(s===UE)return a.SHORT;if(s===vu)return a.UNSIGNED_SHORT;if(s===_v)return a.INT;if(s===ja)return a.UNSIGNED_INT;if(s===Ba)return a.FLOAT;if(s===Sr)return a.HALF_FLOAT;if(s===OE)return a.ALPHA;if(s===zE)return a.RGB;if(s===xa)return a.RGBA;if(s===Mr)return a.DEPTH_COMPONENT;if(s===to)return a.DEPTH_STENCIL;if(s===IE)return a.RED;if(s===Sv)return a.RED_INTEGER;if(s===so)return a.RG;if(s===Mv)return a.RG_INTEGER;if(s===bv)return a.RGBA_INTEGER;if(s===Od||s===zd||s===Id||s===Fd)if(d===nn)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Od)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zd)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Id)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fd)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Od)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zd)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Id)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fd)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Rg||s===Cg||s===Dg||s===Ng)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Rg)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Cg)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Dg)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ng)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ug||s===Lg||s===Pg||s===Og||s===zg||s===qd||s===Ig)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Ug||s===Lg)return d===nn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Pg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Og)return c.COMPRESSED_R11_EAC;if(s===zg)return c.COMPRESSED_SIGNED_R11_EAC;if(s===qd)return c.COMPRESSED_RG11_EAC;if(s===Ig)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Fg||s===Bg||s===Hg||s===Gg||s===Vg||s===kg||s===Xg||s===jg||s===qg||s===Wg||s===Yg||s===Zg||s===$g||s===Qg)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Fg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Bg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===kg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Xg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===jg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Wg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Yg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Zg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$g)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qg)return d===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Kg||s===Jg||s===ev)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Kg)return d===nn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jg)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ev)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===tv||s===nv||s===Wd||s===iv)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===tv)return c.COMPRESSED_RED_RGTC1_EXT;if(s===nv)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Wd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===iv)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===_u?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:i}}const _O=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xO=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yO{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new qE(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Wa({vertexShader:_O,fragmentShader:xO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new qa(new dh(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SO extends lo{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,_=null,g=null,v=null,S=null,b=null;const C=typeof XRWebGLBinding<"u",y=new yO,M={},R=i.getContextAttributes();let I=null,N=null;const k=[],L=[],P=new an;let E=null;const O=new Ki;O.viewport=new En;const V=new Ki;V.viewport=new En;const F=[O,V],Z=new ND;let te=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=k[ee];return me===void 0&&(me=new f0,k[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=k[ee];return me===void 0&&(me=new f0,k[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=k[ee];return me===void 0&&(me=new f0,k[ee]=me),me.getHandSpace()};function q(ee){const me=L.indexOf(ee.inputSource);if(me===-1)return;const de=k[me];de!==void 0&&(de.update(ee.inputSource,ee.frame,m||d),de.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",X);for(let ee=0;ee<k.length;ee++){const me=L[ee];me!==null&&(L[ee]=null,k[ee].disconnect(me))}te=null,he=null,y.reset();for(const ee in M)delete M[ee];e.setRenderTarget(I),S=null,v=null,g=null,l=null,N=null,fe.stop(),s.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){c=ee,s.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){h=ee,s.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(ee){if(l=ee,l!==null){if(I=e.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",G),l.addEventListener("inputsourceschange",X),R.xrCompatible!==!0&&await i.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ue=null,Ce=null;R.depth&&(Ce=R.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,de=R.stencil?to:Mr,Ue=R.stencil?_u:ja);const be={colorFormat:i.RGBA8,depthFormat:Ce,scaleFactor:c};g=this.getBinding(),v=g.createProjectionLayer(be),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),N=new ka(v.textureWidth,v.textureHeight,{format:xa,type:Ji,depthTexture:new Il(v.textureWidth,v.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const de={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,de),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new ka(S.framebufferWidth,S.framebufferHeight,{format:xa,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),fe.setContext(l),fe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(ee){for(let me=0;me<ee.removed.length;me++){const de=ee.removed[me],Ue=L.indexOf(de);Ue>=0&&(L[Ue]=null,k[Ue].disconnect(de))}for(let me=0;me<ee.added.length;me++){const de=ee.added[me];let Ue=L.indexOf(de);if(Ue===-1){for(let be=0;be<k.length;be++)if(be>=L.length){L.push(de),Ue=be;break}else if(L[be]===null){L[be]=de,Ue=be;break}if(Ue===-1)break}const Ce=k[Ue];Ce&&Ce.connect(de)}}const Q=new ue,pe=new ue;function ge(ee,me,de){Q.setFromMatrixPosition(me.matrixWorld),pe.setFromMatrixPosition(de.matrixWorld);const Ue=Q.distanceTo(pe),Ce=me.projectionMatrix.elements,be=de.projectionMatrix.elements,Xe=Ce[14]/(Ce[10]-1),pt=Ce[14]/(Ce[10]+1),zt=(Ce[9]+1)/Ce[5],Bt=(Ce[9]-1)/Ce[5],dt=(Ce[8]-1)/Ce[0],Nt=(be[8]+1)/be[0],ut=Xe*dt,cn=Xe*Nt,z=Ue/(-dt+Nt),mt=z*-dt;if(me.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(mt),ee.translateZ(z),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ce[10]===-1)ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Qe=Xe+z,ft=pt+z,Te=ut-mt,Ht=cn+(Ue-mt),D=zt*pt/ft*Qe,T=Bt*pt/ft*Qe;ee.projectionMatrix.makePerspective(Te,Ht,D,T,Qe,ft),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Ee(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(l===null)return;let me=ee.near,de=ee.far;y.texture!==null&&(y.depthNear>0&&(me=y.depthNear),y.depthFar>0&&(de=y.depthFar)),Z.near=V.near=O.near=me,Z.far=V.far=O.far=de,(te!==Z.near||he!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),te=Z.near,he=Z.far),Z.layers.mask=ee.layers.mask|6,O.layers.mask=Z.layers.mask&-5,V.layers.mask=Z.layers.mask&-3;const Ue=ee.parent,Ce=Z.cameras;Ee(Z,Ue);for(let be=0;be<Ce.length;be++)Ee(Ce[be],Ue);Ce.length===2?ge(Z,O,V):Z.projectionMatrix.copy(O.projectionMatrix),Oe(ee,Z,Ue)};function Oe(ee,me,de){de===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(de.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=rv*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(ee){p=ee,v!==null&&(v.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(ee){return M[ee]};let ct=null;function H(ee,me){if(_=me.getViewerPose(m||d),b=me,_!==null){const de=_.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let Ue=!1;de.length!==Z.cameras.length&&(Z.cameras.length=0,Ue=!0);for(let pt=0;pt<de.length;pt++){const zt=de[pt];let Bt=null;if(S!==null)Bt=S.getViewport(zt);else{const Nt=g.getViewSubImage(v,zt);Bt=Nt.viewport,pt===0&&(e.setRenderTargetTextures(N,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(N))}let dt=F[pt];dt===void 0&&(dt=new Ki,dt.layers.enable(pt),dt.viewport=new En,F[pt]=dt),dt.matrix.fromArray(zt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(zt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),pt===0&&(Z.matrix.copy(dt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ue===!0&&Z.cameras.push(dt)}const Ce=l.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const pt=g.getDepthInformation(de[0]);pt&&pt.isValid&&pt.texture&&y.init(pt,l.renderState)}if(Ce&&Ce.includes("camera-access")&&C){e.state.unbindTexture(),g=s.getBinding();for(let pt=0;pt<de.length;pt++){const zt=de[pt].camera;if(zt){let Bt=M[zt];Bt||(Bt=new qE,M[zt]=Bt);const dt=g.getCameraImage(zt);Bt.sourceTexture=dt}}}}for(let de=0;de<k.length;de++){const Ue=L[de],Ce=k[de];Ue!==null&&Ce!==void 0&&Ce.update(Ue,me,m||d)}ct&&ct(ee,me),me.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:me}),b=null}const fe=new $E;fe.setAnimationLoop(H),this.setAnimationLoop=function(ee){ct=ee},this.dispose=function(){}}}const MO=new zn,iT=new Mt;iT.set(-1,0,0,0,1,0,0,0,1);function bO(a,e){function i(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function s(y,M){M.color.getRGB(y.fogColor.value,WE(a)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function l(y,M,R,I,N){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(y,M):M.isMeshLambertMaterial?(c(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(y,M),g(y,M)):M.isMeshPhongMaterial?(c(y,M),_(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(y,M),v(y,M),M.isMeshPhysicalMaterial&&S(y,M,N)):M.isMeshMatcapMaterial?(c(y,M),b(y,M)):M.isMeshDepthMaterial?c(y,M):M.isMeshDistanceMaterial?(c(y,M),C(y,M)):M.isMeshNormalMaterial?c(y,M):M.isLineBasicMaterial?(d(y,M),M.isLineDashedMaterial&&h(y,M)):M.isPointsMaterial?p(y,M,R,I):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,i(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===Mi&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,i(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===Mi&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,i(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,i(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const R=e.get(M),I=R.envMap,N=R.envMapRotation;I&&(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(MO.makeRotationFromEuler(N)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(iT),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,y.aoMapTransform))}function d(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform))}function h(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,R,I){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*R,y.scale.value=I*.5,M.map&&(y.map.value=M.map,i(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function _(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function v(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function S(y,M,R){y.ior.value=M.ior,M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Mi&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,M){M.matcap&&(y.matcap.value=M.matcap)}function C(y,M){const R=e.get(M).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function EO(a,e,i,s){let l={},c={},d=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,I){const N=I.program;s.uniformBlockBinding(R,N)}function m(R,I){let N=l[R.id];N===void 0&&(b(R),N=_(R),l[R.id]=N,R.addEventListener("dispose",y));const k=I.program;s.updateUBOMapping(R,k);const L=e.render.frame;c[R.id]!==L&&(v(R),c[R.id]=L)}function _(R){const I=g();R.__bindingPointIndex=I;const N=a.createBuffer(),k=R.__size,L=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,N),a.bufferData(a.UNIFORM_BUFFER,k,L),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,I,N),N}function g(){for(let R=0;R<h;R++)if(d.indexOf(R)===-1)return d.push(R),R;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(R){const I=l[R.id],N=R.uniforms,k=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,I);for(let L=0,P=N.length;L<P;L++){const E=Array.isArray(N[L])?N[L]:[N[L]];for(let O=0,V=E.length;O<V;O++){const F=E[O];if(S(F,L,O,k)===!0){const Z=F.__offset,te=Array.isArray(F.value)?F.value:[F.value];let he=0;for(let q=0;q<te.length;q++){const G=te[q],X=C(G);typeof G=="number"||typeof G=="boolean"?(F.__data[0]=G,a.bufferSubData(a.UNIFORM_BUFFER,Z+he,F.__data)):G.isMatrix3?(F.__data[0]=G.elements[0],F.__data[1]=G.elements[1],F.__data[2]=G.elements[2],F.__data[3]=0,F.__data[4]=G.elements[3],F.__data[5]=G.elements[4],F.__data[6]=G.elements[5],F.__data[7]=0,F.__data[8]=G.elements[6],F.__data[9]=G.elements[7],F.__data[10]=G.elements[8],F.__data[11]=0):ArrayBuffer.isView(G)?F.__data.set(new G.constructor(G.buffer,G.byteOffset,F.__data.length)):(G.toArray(F.__data,he),he+=X.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,Z,F.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function S(R,I,N,k){const L=R.value,P=I+"_"+N;if(k[P]===void 0)return typeof L=="number"||typeof L=="boolean"?k[P]=L:ArrayBuffer.isView(L)?k[P]=L.slice():k[P]=L.clone(),!0;{const E=k[P];if(typeof L=="number"||typeof L=="boolean"){if(E!==L)return k[P]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(E.equals(L)===!1)return E.copy(L),!0}}return!1}function b(R){const I=R.uniforms;let N=0;const k=16;for(let P=0,E=I.length;P<E;P++){const O=Array.isArray(I[P])?I[P]:[I[P]];for(let V=0,F=O.length;V<F;V++){const Z=O[V],te=Array.isArray(Z.value)?Z.value:[Z.value];for(let he=0,q=te.length;he<q;he++){const G=te[he],X=C(G),Q=N%k,pe=Q%X.boundary,ge=Q+pe;N+=pe,ge!==0&&k-ge<X.storage&&(N+=k-ge),Z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=N,N+=X.storage}}}const L=N%k;return L>0&&(N+=k-L),R.__size=N,R.__cache={},this}function C(R){const I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(I.boundary=16,I.storage=R.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",R),I}function y(R){const I=R.target;I.removeEventListener("dispose",y);const N=d.indexOf(I.__bindingPointIndex);d.splice(N,1),a.deleteBuffer(l[I.id]),delete l[I.id],delete c[I.id]}function M(){for(const R in l)a.deleteBuffer(l[R]);d=[],l={},c={}}return{bind:p,update:m,dispose:M}}const TO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pa=null;function AO(){return Pa===null&&(Pa=new _D(TO,16,16,so,Sr),Pa.name="DFG_LUT",Pa.minFilter=ni,Pa.magFilter=ni,Pa.wrapS=vr,Pa.wrapT=vr,Pa.generateMipmaps=!1,Pa.needsUpdate=!0),Pa}class wO{constructor(e={}){const{canvas:i=YC(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:S=Ji}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const C=S,y=new Set([bv,Mv,Sv]),M=new Set([Ji,ja,vu,_u,xv,yv]),R=new Uint32Array(4),I=new Int32Array(4),N=new ue;let k=null,L=null;const P=[],E=[];let O=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let F=!1,Z=null;this._outputColorSpace=Qi;let te=0,he=0,q=null,G=-1,X=null;const Q=new En,pe=new En;let ge=null;const Ee=new on(0);let Oe=0,ct=i.width,H=i.height,fe=1,ee=null,me=null;const de=new En(0,0,ct,H),Ue=new En(0,0,ct,H);let Ce=!1;const be=new XE;let Xe=!1,pt=!1;const zt=new zn,Bt=new ue,dt=new En,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function cn(){return q===null?fe:1}let z=s;function mt(w,Y){return i.getContext(w,Y)}try{const w={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${vv}`),i.addEventListener("webglcontextlost",we,!1),i.addEventListener("webglcontextrestored",et,!1),i.addEventListener("webglcontextcreationerror",lt,!1),z===null){const Y="webgl2";if(z=mt(Y,w),z===null)throw mt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw qt("WebGLRenderer: "+w.message),w}let Qe,ft,Te,Ht,D,T,ne,_e,Ae,Le,Fe,ve,Me,Ge,We,ze,Pe,st,St,Gt,W,De,Se;function je(){Qe=new AL(z),Qe.init(),W=new vO(z,Qe),ft=new _L(z,Qe,e,W),Te=new mO(z,Qe),ft.reversedDepthBuffer&&v&&Te.buffers.depth.setReversed(!0),Ht=new CL(z),D=new tO,T=new gO(z,Qe,Te,D,ft,W,Ht),ne=new TL(V),_e=new LD(z),De=new gL(z,_e),Ae=new wL(z,_e,Ht,De),Le=new NL(z,Ae,_e,De,Ht),st=new DL(z,ft,T),We=new xL(D),Fe=new eO(V,ne,Qe,ft,De,We),ve=new bO(V,D),Me=new iO,Ge=new cO(Qe),Pe=new mL(V,ne,Te,Le,b,p),ze=new pO(V,Le,ft),Se=new EO(z,Ht,ft,Te),St=new vL(z,Qe,Ht),Gt=new RL(z,Qe,Ht),Ht.programs=Fe.programs,V.capabilities=ft,V.extensions=Qe,V.properties=D,V.renderLists=Me,V.shadowMap=ze,V.state=Te,V.info=Ht}je(),C!==Ji&&(O=new LL(C,i.width,i.height,l,c));const Ie=new SO(V,z);this.xr=Ie,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w!==void 0&&(fe=w,this.setSize(ct,H,!1))},this.getSize=function(w){return w.set(ct,H)},this.setSize=function(w,Y,se=!0){if(Ie.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=w,H=Y,i.width=Math.floor(w*fe),i.height=Math.floor(Y*fe),se===!0&&(i.style.width=w+"px",i.style.height=Y+"px"),O!==null&&O.setSize(i.width,i.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(ct*fe,H*fe).floor()},this.setDrawingBufferSize=function(w,Y,se){ct=w,H=Y,fe=se,i.width=Math.floor(w*se),i.height=Math.floor(Y*se),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(C===Ji){qt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){_t("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,Y,se,ae){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,Y,se,ae),Te.viewport(Q.copy(de).multiplyScalar(fe).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,Y,se,ae){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,Y,se,ae),Te.scissor(pe.copy(Ue).multiplyScalar(fe).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(w){Te.setScissorTest(Ce=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,se=!0){let ae=0;if(w){let oe=!1;if(q!==null){const Ve=q.texture.format;oe=y.has(Ve)}if(oe){const Ve=q.texture.type,Ze=M.has(Ve),He=Pe.getClearColor(),Je=Pe.getClearAlpha(),it=He.r,gt=He.g,vt=He.b;Ze?(R[0]=it,R[1]=gt,R[2]=vt,R[3]=Je,z.clearBufferuiv(z.COLOR,0,R)):(I[0]=it,I[1]=gt,I[2]=vt,I[3]=Je,z.clearBufferiv(z.COLOR,0,I))}else ae|=z.COLOR_BUFFER_BIT}Y&&(ae|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ae|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Z=w},this.dispose=function(){i.removeEventListener("webglcontextlost",we,!1),i.removeEventListener("webglcontextrestored",et,!1),i.removeEventListener("webglcontextcreationerror",lt,!1),Pe.dispose(),Me.dispose(),Ge.dispose(),D.dispose(),ne.dispose(),Le.dispose(),De.dispose(),Se.dispose(),Fe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",vs),Ie.removeEventListener("sessionend",_s),ii.stop()};function we(w){w.preventDefault(),N1("WebGLRenderer: Context Lost."),F=!0}function et(){N1("WebGLRenderer: Context Restored."),F=!1;const w=Ht.autoReset,Y=ze.enabled,se=ze.autoUpdate,ae=ze.needsUpdate,oe=ze.type;je(),Ht.autoReset=w,ze.enabled=Y,ze.autoUpdate=se,ze.needsUpdate=ae,ze.type=oe}function lt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){const Y=w.target;Y.removeEventListener("dispose",$t),bt(Y)}function bt(w){na(w),D.remove(w)}function na(w){const Y=D.get(w).programs;Y!==void 0&&(Y.forEach(function(se){Fe.releaseProgram(se)}),w.isShaderMaterial&&Fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,se,ae,oe,Ve){Y===null&&(Y=Nt);const Ze=oe.isMesh&&oe.matrixWorld.determinant()<0,He=Tu(w,Y,se,ae,oe);Te.setMaterial(ae,Ze);let Je=se.index,it=1;if(ae.wireframe===!0){if(Je=Ae.getWireframeAttribute(se),Je===void 0)return;it=2}const gt=se.drawRange,vt=se.attributes.position;let nt=gt.start*it,Xt=(gt.start+gt.count)*it;Ve!==null&&(nt=Math.max(nt,Ve.start*it),Xt=Math.min(Xt,(Ve.start+Ve.count)*it)),Je!==null?(nt=Math.max(nt,0),Xt=Math.min(Xt,Je.count)):vt!=null&&(nt=Math.max(nt,0),Xt=Math.min(Xt,vt.count));const rn=Xt-nt;if(rn<0||rn===1/0)return;De.setup(oe,ae,He,se,Je);let At,Qt=St;if(Je!==null&&(At=_e.get(Je),Qt=Gt,Qt.setIndex(At)),oe.isMesh)ae.wireframe===!0?(Te.setLineWidth(ae.wireframeLinewidth*cn()),Qt.setMode(z.LINES)):Qt.setMode(z.TRIANGLES);else if(oe.isLine){let Un=ae.linewidth;Un===void 0&&(Un=1),Te.setLineWidth(Un*cn()),oe.isLineSegments?Qt.setMode(z.LINES):oe.isLineLoop?Qt.setMode(z.LINE_LOOP):Qt.setMode(z.LINE_STRIP)}else oe.isPoints?Qt.setMode(z.POINTS):oe.isSprite&&Qt.setMode(z.TRIANGLES);if(oe.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Qt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const Un=oe._multiDrawStarts,Ye=oe._multiDrawCounts,Mn=oe._multiDrawCount,Rt=Je?_e.get(Je).bytesPerElement:1,pi=D.get(ae).currentProgram.getUniforms();for(let Ei=0;Ei<Mn;Ei++)pi.setValue(z,"_gl_DrawID",Ei),Qt.render(Un[Ei]/Rt,Ye[Ei])}else if(oe.isInstancedMesh)Qt.renderInstances(nt,rn,oe.count);else if(se.isInstancedBufferGeometry){const Un=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ye=Math.min(se.instanceCount,Un);Qt.renderInstances(nt,rn,Ye)}else Qt.render(nt,rn)};function Fi(w,Y,se){w.transparent===!0&&w.side===gr&&w.forceSinglePass===!1?(w.side=Mi,w.needsUpdate=!0,wr(w,Y,se),w.side=yr,w.needsUpdate=!0,wr(w,Y,se),w.side=gr):wr(w,Y,se)}this.compile=function(w,Y,se=null){se===null&&(se=w),L=Ge.get(se),L.init(Y),E.push(L),se.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(L.pushLight(oe),oe.castShadow&&L.pushShadow(oe))}),w!==se&&w.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(L.pushLight(oe),oe.castShadow&&L.pushShadow(oe))}),L.setupLights();const ae=new Set;return w.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ve=oe.material;if(Ve)if(Array.isArray(Ve))for(let Ze=0;Ze<Ve.length;Ze++){const He=Ve[Ze];Fi(He,se,oe),ae.add(He)}else Fi(Ve,se,oe),ae.add(Ve)}),L=E.pop(),ae},this.compileAsync=function(w,Y,se=null){const ae=this.compile(w,Y,se);return new Promise(oe=>{function Ve(){if(ae.forEach(function(Ze){D.get(Ze).currentProgram.isReady()&&ae.delete(Ze)}),ae.size===0){oe(w);return}setTimeout(Ve,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Vl=null;function co(w){Vl&&Vl(w)}function vs(){ii.stop()}function _s(){ii.start()}const ii=new $E;ii.setAnimationLoop(co),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){Vl=w,Ie.setAnimationLoop(w),w===null?ii.stop():ii.start()},Ie.addEventListener("sessionstart",vs),Ie.addEventListener("sessionend",_s),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Z!==null&&Z.renderStart(w,Y);const se=Ie.enabled===!0&&Ie.isPresenting===!0,ae=O!==null&&(q===null||se)&&O.begin(V,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(Y),Y=Ie.getCamera()),w.isScene===!0&&w.onBeforeRender(V,w,Y,q),L=Ge.get(w,E.length),L.init(Y),L.state.textureUnits=T.getTextureUnits(),E.push(L),zt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),be.setFromProjectionMatrix(zt,Ha,Y.reversedDepth),pt=this.localClippingEnabled,Xe=We.init(this.clippingPlanes,pt),k=Me.get(w,P.length),k.init(),P.push(k),Ie.enabled===!0&&Ie.isPresenting===!0){const Ze=V.xr.getDepthSensingMesh();Ze!==null&&Tr(Ze,Y,-1/0,V.sortObjects)}Tr(w,Y,0,V.sortObjects),k.finish(),V.sortObjects===!0&&k.sort(ee,me),ut=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,ut&&Pe.addToRenderList(k,w),this.info.render.frame++,Xe===!0&&We.beginShadows();const oe=L.state.shadowsArray;if(ze.render(oe,w,Y),Xe===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ae&&O.hasRenderPass())===!1){const Ze=k.opaque,He=k.transmissive;if(L.setupLights(),Y.isArrayCamera){const Je=Y.cameras;if(He.length>0)for(let it=0,gt=Je.length;it<gt;it++){const vt=Je[it];kl(Ze,He,w,vt)}ut&&Pe.render(w);for(let it=0,gt=Je.length;it<gt;it++){const vt=Je[it];Ar(k,w,vt,vt.viewport)}}else He.length>0&&kl(Ze,He,w,Y),ut&&Pe.render(w),Ar(k,w,Y)}q!==null&&he===0&&(T.updateMultisampleRenderTarget(q),T.updateRenderTargetMipmap(q)),ae&&O.end(V),w.isScene===!0&&w.onAfterRender(V,w,Y),De.resetDefaultState(),G=-1,X=null,E.pop(),E.length>0?(L=E[E.length-1],T.setTextureUnits(L.state.textureUnits),Xe===!0&&We.setGlobalState(V.clippingPlanes,L.state.camera)):L=null,P.pop(),P.length>0?k=P[P.length-1]:k=null,Z!==null&&Z.renderEnd()};function Tr(w,Y,se,ae){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLightProbeGrid)L.pushLightProbeGrid(w);else if(w.isLight)L.pushLight(w),w.castShadow&&L.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||be.intersectsSprite(w)){ae&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);const Ze=Le.update(w),He=w.material;He.visible&&k.push(w,Ze,He,se,dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||be.intersectsObject(w))){const Ze=Le.update(w),He=w.material;if(ae&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),dt.copy(Ze.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(He)){const Je=Ze.groups;for(let it=0,gt=Je.length;it<gt;it++){const vt=Je[it],nt=He[vt.materialIndex];nt&&nt.visible&&k.push(w,Ze,nt,se,dt.z,vt)}}else He.visible&&k.push(w,Ze,He,se,dt.z,null)}}const Ve=w.children;for(let Ze=0,He=Ve.length;Ze<He;Ze++)Tr(Ve[Ze],Y,se,ae)}function Ar(w,Y,se,ae){const{opaque:oe,transmissive:Ve,transparent:Ze}=w;L.setupLightsView(se),Xe===!0&&We.setGlobalState(V.clippingPlanes,se),ae&&Te.viewport(Q.copy(ae)),oe.length>0&&uo(oe,Y,se),Ve.length>0&&uo(Ve,Y,se),Ze.length>0&&uo(Ze,Y,se),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function kl(w,Y,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ae.id]===void 0){const nt=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ae.id]=new ka(1,1,{generateMipmaps:!0,type:nt?Sr:Ji,minFilter:eo,samples:Math.max(4,ft.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}const Ve=L.state.transmissionRenderTarget[ae.id],Ze=ae.viewport||Q;Ve.setSize(Ze.z*V.transmissionResolutionScale,Ze.w*V.transmissionResolutionScale);const He=V.getRenderTarget(),Je=V.getActiveCubeFace(),it=V.getActiveMipmapLevel();V.setRenderTarget(Ve),V.getClearColor(Ee),Oe=V.getClearAlpha(),Oe<1&&V.setClearColor(16777215,.5),V.clear(),ut&&Pe.render(se);const gt=V.toneMapping;V.toneMapping=Va;const vt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),L.setupLightsView(ae),Xe===!0&&We.setGlobalState(V.clippingPlanes,ae),uo(w,se,ae),T.updateMultisampleRenderTarget(Ve),T.updateRenderTargetMipmap(Ve),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Xt=0,rn=Y.length;Xt<rn;Xt++){const At=Y[Xt],{object:Qt,geometry:Un,material:Ye,group:Mn}=At;if(Ye.side===gr&&Qt.layers.test(ae.layers)){const Rt=Ye.side;Ye.side=Mi,Ye.needsUpdate=!0,Xl(Qt,se,ae,Un,Ye,Mn),Ye.side=Rt,Ye.needsUpdate=!0,nt=!0}}nt===!0&&(T.updateMultisampleRenderTarget(Ve),T.updateRenderTargetMipmap(Ve))}V.setRenderTarget(He,Je,it),V.setClearColor(Ee,Oe),vt!==void 0&&(ae.viewport=vt),V.toneMapping=gt}function uo(w,Y,se){const ae=Y.isScene===!0?Y.overrideMaterial:null;for(let oe=0,Ve=w.length;oe<Ve;oe++){const Ze=w[oe],{object:He,geometry:Je,group:it}=Ze;let gt=Ze.material;gt.allowOverride===!0&&ae!==null&&(gt=ae),He.layers.test(se.layers)&&Xl(He,Y,se,Je,gt,it)}}function Xl(w,Y,se,ae,oe,Ve){w.onBeforeRender(V,Y,se,ae,oe,Ve),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),oe.onBeforeRender(V,Y,se,ae,w,Ve),oe.transparent===!0&&oe.side===gr&&oe.forceSinglePass===!1?(oe.side=Mi,oe.needsUpdate=!0,V.renderBufferDirect(se,Y,ae,oe,w,Ve),oe.side=yr,oe.needsUpdate=!0,V.renderBufferDirect(se,Y,ae,oe,w,Ve),oe.side=gr):V.renderBufferDirect(se,Y,ae,oe,w,Ve),w.onAfterRender(V,Y,se,ae,oe,Ve)}function wr(w,Y,se){Y.isScene!==!0&&(Y=Nt);const ae=D.get(w),oe=L.state.lights,Ve=L.state.shadowsArray,Ze=oe.state.version,He=Fe.getParameters(w,oe.state,Ve,Y,se,L.state.lightProbeGridArray),Je=Fe.getProgramCacheKey(He);let it=ae.programs;ae.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,ae.fog=Y.fog;const gt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ae.envMap=ne.get(w.envMap||ae.environment,gt),ae.envMapRotation=ae.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,it===void 0&&(w.addEventListener("dispose",$t),it=new Map,ae.programs=it);let vt=it.get(Je);if(vt!==void 0){if(ae.currentProgram===vt&&ae.lightsStateVersion===Ze)return bu(w,He),vt}else He.uniforms=Fe.getUniforms(w),Z!==null&&w.isNodeMaterial&&Z.build(w,se,He),w.onBeforeCompile(He,V),vt=Fe.acquireProgram(He,Je),it.set(Je,vt),ae.uniforms=He.uniforms;const nt=ae.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(nt.clippingPlanes=We.uniform),bu(w,He),ae.needsLights=jl(w),ae.lightsStateVersion=Ze,ae.needsLights&&(nt.ambientLightColor.value=oe.state.ambient,nt.lightProbe.value=oe.state.probe,nt.directionalLights.value=oe.state.directional,nt.directionalLightShadows.value=oe.state.directionalShadow,nt.spotLights.value=oe.state.spot,nt.spotLightShadows.value=oe.state.spotShadow,nt.rectAreaLights.value=oe.state.rectArea,nt.ltc_1.value=oe.state.rectAreaLTC1,nt.ltc_2.value=oe.state.rectAreaLTC2,nt.pointLights.value=oe.state.point,nt.pointLightShadows.value=oe.state.pointShadow,nt.hemisphereLights.value=oe.state.hemi,nt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,nt.spotLightMatrix.value=oe.state.spotLightMatrix,nt.spotLightMap.value=oe.state.spotLightMap,nt.pointShadowMatrix.value=oe.state.pointShadowMatrix),ae.lightProbeGrid=L.state.lightProbeGridArray.length>0,ae.currentProgram=vt,ae.uniformsList=null,vt}function Rr(w){if(w.uniformsList===null){const Y=w.currentProgram.getUniforms();w.uniformsList=Bd.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function bu(w,Y){const se=D.get(w);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Eu(w,Y){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;N.setFromMatrixPosition(Y.matrixWorld);for(let se=0,ae=w.length;se<ae;se++){const oe=w[se];if(oe.texture!==null&&oe.boundingBox.containsPoint(N))return oe}return null}function Tu(w,Y,se,ae,oe){Y.isScene!==!0&&(Y=Nt),T.resetTextureUnits();const Ve=Y.fog,Ze=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Y.environment:null,He=q===null?V.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Vt.workingColorSpace,Je=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,it=ne.get(ae.envMap||Ze,Je),gt=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,vt=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),nt=!!se.morphAttributes.position,Xt=!!se.morphAttributes.normal,rn=!!se.morphAttributes.color;let At=Va;ae.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(At=V.toneMapping);const Qt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Un=Qt!==void 0?Qt.length:0,Ye=D.get(ae),Mn=L.state.lights;if(Xe===!0&&(pt===!0||w!==X)){const Wt=w===X&&ae.id===G;We.setState(ae,w,Wt)}let Rt=!1;ae.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Mn.state.version||Ye.outputColorSpace!==He||oe.isBatchedMesh&&Ye.batching===!1||!oe.isBatchedMesh&&Ye.batching===!0||oe.isBatchedMesh&&Ye.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&Ye.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&Ye.instancing===!1||!oe.isInstancedMesh&&Ye.instancing===!0||oe.isSkinnedMesh&&Ye.skinning===!1||!oe.isSkinnedMesh&&Ye.skinning===!0||oe.isInstancedMesh&&Ye.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ye.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ye.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ye.instancingMorph===!1&&oe.morphTexture!==null||Ye.envMap!==it||ae.fog===!0&&Ye.fog!==Ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==We.numPlanes||Ye.numIntersection!==We.numIntersection)||Ye.vertexAlphas!==gt||Ye.vertexTangents!==vt||Ye.morphTargets!==nt||Ye.morphNormals!==Xt||Ye.morphColors!==rn||Ye.toneMapping!==At||Ye.morphTargetsCount!==Un||!!Ye.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Rt=!0):(Rt=!0,Ye.__version=ae.version);let pi=Ye.currentProgram;Rt===!0&&(pi=wr(ae,Y,oe),Z&&ae.isNodeMaterial&&Z.onUpdateProgram(ae,pi,Ye));let Ei=!1,ia=!1,Cr=!1;const at=pi.getUniforms(),pn=Ye.uniforms;if(Te.useProgram(pi.program)&&(Ei=!0,ia=!0,Cr=!0),ae.id!==G&&(G=ae.id,ia=!0),Ye.needsLights){const Wt=Eu(L.state.lightProbeGridArray,oe);Ye.lightProbeGrid!==Wt&&(Ye.lightProbeGrid=Wt,ia=!0)}if(Ei||X!==w){Te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",w.projectionMatrix),at.setValue(z,"viewMatrix",w.matrixWorldInverse);const Bn=at.map.cameraPosition;Bn!==void 0&&Bn.setValue(z,Bt.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&at.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,ia=!0,Cr=!0)}if(Ye.needsLights&&(Mn.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",Mn.state.directionalShadowMap,T),Mn.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",Mn.state.spotShadowMap,T),Mn.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",Mn.state.pointShadowMap,T)),oe.isSkinnedMesh){at.setOptional(z,oe,"bindMatrix"),at.setOptional(z,oe,"bindMatrixInverse");const Wt=oe.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),at.setValue(z,"boneTexture",Wt.boneTexture,T))}oe.isBatchedMesh&&(at.setOptional(z,oe,"batchingTexture"),at.setValue(z,"batchingTexture",oe._matricesTexture,T),at.setOptional(z,oe,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",oe._indirectTexture,T),at.setOptional(z,oe,"batchingColorTexture"),oe._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",oe._colorsTexture,T));const Ti=se.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&st.update(oe,se,pi),(ia||Ye.receiveShadow!==oe.receiveShadow)&&(Ye.receiveShadow=oe.receiveShadow,at.setValue(z,"receiveShadow",oe.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Y.environment!==null&&(pn.envMapIntensity.value=Y.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=AO()),ia){if(at.setValue(z,"toneMappingExposure",V.toneMappingExposure),Ye.needsLights&&Au(pn,Cr),Ve&&ae.fog===!0&&ve.refreshFogUniforms(pn,Ve),ve.refreshMaterialUniforms(pn,ae,fe,H,L.state.transmissionRenderTarget[w.id]),Ye.needsLights&&Ye.lightProbeGrid){const Wt=Ye.lightProbeGrid;pn.probesSH.value=Wt.texture,pn.probesMin.value.copy(Wt.boundingBox.min),pn.probesMax.value.copy(Wt.boundingBox.max),pn.probesResolution.value.copy(Wt.resolution)}Bd.upload(z,Rr(Ye),pn,T)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Bd.upload(z,Rr(Ye),pn,T),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&at.setValue(z,"center",oe.center),at.setValue(z,"modelViewMatrix",oe.modelViewMatrix),at.setValue(z,"normalMatrix",oe.normalMatrix),at.setValue(z,"modelMatrix",oe.matrixWorld),ae.uniformsGroups!==void 0){const Wt=ae.uniformsGroups;for(let Bn=0,Tn=Wt.length;Bn<Tn;Bn++){const Wl=Wt[Bn];Se.update(Wl,pi),Se.bind(Wl,pi)}}return pi}function Au(w,Y){w.ambientLightColor.needsUpdate=Y,w.lightProbe.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function jl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,Y,se){const ae=D.get(w);ae.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),D.get(w.texture).__webglTexture=Y,D.get(w.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){const se=D.get(w);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0};const ql=z.createFramebuffer();this.setRenderTarget=function(w,Y=0,se=0){q=w,te=Y,he=se;let ae=null,oe=!1,Ve=!1;if(w){const He=D.get(w);if(He.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(z.FRAMEBUFFER,He.__webglFramebuffer),Q.copy(w.viewport),pe.copy(w.scissor),ge=w.scissorTest,Te.viewport(Q),Te.scissor(pe),Te.setScissorTest(ge),G=-1;return}else if(He.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(He.__hasExternalTextures)T.rebindTextures(w,D.get(w.texture).__webglTexture,D.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const gt=w.depthTexture;if(He.__boundDepthTexture!==gt){if(gt!==null&&D.has(gt)&&(w.width!==gt.image.width||w.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Je=w.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ve=!0);const it=D.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?ae=it[Y][se]:ae=it[Y],oe=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?ae=D.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?ae=it[se]:ae=it,Q.copy(w.viewport),pe.copy(w.scissor),ge=w.scissorTest}else Q.copy(de).multiplyScalar(fe).floor(),pe.copy(Ue).multiplyScalar(fe).floor(),ge=Ce;if(se!==0&&(ae=ql),Te.bindFramebuffer(z.FRAMEBUFFER,ae)&&Te.drawBuffers(w,ae),Te.viewport(Q),Te.scissor(pe),Te.setScissorTest(ge),oe){const He=D.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,se)}else if(Ve){const He=Y;for(let Je=0;Je<w.textures.length;Je++){const it=D.get(w.textures[Je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Je,it.__webglTexture,se,He)}}else if(w!==null&&se!==0){const He=D.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,se)}G=-1},this.readRenderTargetPixels=function(w,Y,se,ae,oe,Ve,Ze,He=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=D.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(Je=Je[Ze]),Je){Te.bindFramebuffer(z.FRAMEBUFFER,Je);try{const it=w.textures[He],gt=it.format,vt=it.type;if(w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),!ft.textureFormatReadable(gt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(vt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-ae&&se>=0&&se<=w.height-oe&&z.readPixels(Y,se,ae,oe,W.convert(gt),W.convert(vt),Ve)}finally{const it=q!==null?D.get(q).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(w,Y,se,ae,oe,Ve,Ze,He=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=D.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(Je=Je[Ze]),Je)if(Y>=0&&Y<=w.width-ae&&se>=0&&se<=w.height-oe){Te.bindFramebuffer(z.FRAMEBUFFER,Je);const it=w.textures[He],gt=it.format,vt=it.type;if(w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),!ft.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,Ve.byteLength,z.STREAM_READ),z.readPixels(Y,se,ae,oe,W.convert(gt),W.convert(vt),0);const Xt=q!==null?D.get(q).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Xt);const rn=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ZC(z,rn,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ve),z.deleteBuffer(nt),z.deleteSync(rn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,se=0){const ae=Math.pow(2,-se),oe=Math.floor(w.image.width*ae),Ve=Math.floor(w.image.height*ae),Ze=Y!==null?Y.x:0,He=Y!==null?Y.y:0;T.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,se,0,0,Ze,He,oe,Ve),Te.unbindTexture()};const wu=z.createFramebuffer(),Ru=z.createFramebuffer();this.copyTextureToTexture=function(w,Y,se=null,ae=null,oe=0,Ve=0){let Ze,He,Je,it,gt,vt,nt,Xt,rn;const At=w.isCompressedTexture?w.mipmaps[Ve]:w.image;if(se!==null)Ze=se.max.x-se.min.x,He=se.max.y-se.min.y,Je=se.isBox3?se.max.z-se.min.z:1,it=se.min.x,gt=se.min.y,vt=se.isBox3?se.min.z:0;else{const pn=Math.pow(2,-oe);Ze=Math.floor(At.width*pn),He=Math.floor(At.height*pn),w.isDataArrayTexture?Je=At.depth:w.isData3DTexture?Je=Math.floor(At.depth*pn):Je=1,it=0,gt=0,vt=0}ae!==null?(nt=ae.x,Xt=ae.y,rn=ae.z):(nt=0,Xt=0,rn=0);const Qt=W.convert(Y.format),Un=W.convert(Y.type);let Ye;Y.isData3DTexture?(T.setTexture3D(Y,0),Ye=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(T.setTexture2DArray(Y,0),Ye=z.TEXTURE_2D_ARRAY):(T.setTexture2D(Y,0),Ye=z.TEXTURE_2D),Te.activeTexture(z.TEXTURE0),Te.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Te.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Te.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const Mn=Te.getParameter(z.UNPACK_ROW_LENGTH),Rt=Te.getParameter(z.UNPACK_IMAGE_HEIGHT),pi=Te.getParameter(z.UNPACK_SKIP_PIXELS),Ei=Te.getParameter(z.UNPACK_SKIP_ROWS),ia=Te.getParameter(z.UNPACK_SKIP_IMAGES);Te.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,it),Te.pixelStorei(z.UNPACK_SKIP_ROWS,gt),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,vt);const Cr=w.isDataArrayTexture||w.isData3DTexture,at=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){const pn=D.get(w),Ti=D.get(Y),Wt=D.get(pn.__renderTarget),Bn=D.get(Ti.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Tn=0;Tn<Je;Tn++)Cr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,D.get(w).__webglTexture,oe,vt+Tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,D.get(Y).__webglTexture,Ve,rn+Tn)),z.blitFramebuffer(it,gt,Ze,He,nt,Xt,Ze,He,z.DEPTH_BUFFER_BIT,z.NEAREST);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(oe!==0||w.isRenderTargetTexture||D.has(w)){const pn=D.get(w),Ti=D.get(Y);Te.bindFramebuffer(z.READ_FRAMEBUFFER,wu),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ru);for(let Wt=0;Wt<Je;Wt++)Cr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,oe,vt+Wt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,oe),at?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ti.__webglTexture,Ve,rn+Wt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ti.__webglTexture,Ve),oe!==0?z.blitFramebuffer(it,gt,Ze,He,nt,Xt,Ze,He,z.COLOR_BUFFER_BIT,z.NEAREST):at?z.copyTexSubImage3D(Ye,Ve,nt,Xt,rn+Wt,it,gt,Ze,He):z.copyTexSubImage2D(Ye,Ve,nt,Xt,it,gt,Ze,He);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else at?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ye,Ve,nt,Xt,rn,Ze,He,Je,Qt,Un,At.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Ye,Ve,nt,Xt,rn,Ze,He,Je,Qt,At.data):z.texSubImage3D(Ye,Ve,nt,Xt,rn,Ze,He,Je,Qt,Un,At):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ve,nt,Xt,Ze,He,Qt,Un,At.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ve,nt,Xt,At.width,At.height,Qt,At.data):z.texSubImage2D(z.TEXTURE_2D,Ve,nt,Xt,Ze,He,Qt,Un,At);Te.pixelStorei(z.UNPACK_ROW_LENGTH,Mn),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,pi),Te.pixelStorei(z.UNPACK_SKIP_ROWS,Ei),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,ia),Ve===0&&Y.generateMipmaps&&z.generateMipmap(Ye),Te.unbindTexture()},this.initRenderTarget=function(w){D.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){te=0,he=0,q=null,Te.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Vt._getUnpackColorSpace()}}function aT(a,e,i){return Math.max(e,Math.min(i,a))}const P0=new Ii,RO=new Ii,CO={x:"XYZ",y:"YXZ",z:"ZXY"};function Dv(a,e,i,s,l,c){P0.copy(i),l!=null&&P0.premultiply(RO.copy(l).invert());const d=new Re,h=new ln,p=new Re;P0.decompose(d,h,p),MM(d,s.initialTargetPosition,c.translate??!0);let m;const _=c.rotate??!0;if(_===!1)h.copy(s.initialTargetQuaternion),m=s.initialTargetRotation.clone();else if(Array.isArray(_)||_===!0||typeof _!="string"&&!Array.isArray(_)&&_.x===!0&&_.y===!0&&_.z===!0)m=new Sn().setFromQuaternion(h,s.initialTargetRotation.order);else if(typeof _=="string"){const g=CO[_];m=new Sn().setFromQuaternion(h,g);for(const v of g){const S=v.toLowerCase();S!==_&&(m[S]=0)}m.order=s.initialTargetRotation.order,h.setFromEuler(m)}else m=LO(h,s.initialTargetRotation,_);return typeof c.scale!="object"||!c.scale.uniform?MM(p,s.initialTargetScale,c.scale??!0):zO(p,s.initialTargetScale,c.scale),{pointerAmount:e,position:d,quaternion:h,rotation:m,scale:p,time:a}}const pl=new oo,ml=new Re,gl=new Re,DO=new Re,NO=new ln;function yM(a,e,i){return pl.normal.copy(a),pl.constant=0,UO(ml,pl.normal),gl.copy(ml),gl.applyQuaternion(NO.copy(e).invert().premultiply(i)),pl.projectPoint(ml,ml).normalize(),pl.projectPoint(gl,gl).normalize(),(DO.crossVectors(ml,pl.normal).dot(gl)<0?1:-1)*ml.angleTo(gl)}function UO(a,e){if(e.x===0){a.set(1,0,0);return}if(e.y===0){a.set(0,1,0);return}if(e.z===0){a.set(0,0,1);return}a.set(-e.y,e.x,0)}function LO(a,e,i){let s="",l="";for(const h of e.order)i[h.toLowerCase()]===!1?l+=h:s+=h;const c=s+l,d=new Sn().setFromQuaternion(a,c);for(const h of c){const p=h.toLowerCase();d[p]=Hd(p,d[p],e[p],i)}return a.setFromEuler(d),d}const O0=new Re,SM=new oo,PO=new Re,OO=new Re;function MM(a,e,i){if(Array.isArray(i)){switch(i.length){case 0:a.copy(e);return;case 1:a.sub(e),rT(a,i[0]instanceof Re?i[0]:O0.fromArray(i[0])),a.add(e);return;case 2:O0.crossVectors(i[0]instanceof Re?i[0]:PO.fromArray(i[0]),i[1]instanceof Re?i[1]:OO.fromArray(i[1])),SM.setFromNormalAndCoplanarPoint(O0,e),SM.projectPoint(a,a);return}return}a.x=Hd("x",a.x,e.x,i),a.y=Hd("y",a.y,e.y,i),a.z=Hd("z",a.z,e.z,i)}function zO(a,e,i){if(Array.isArray(i))return;let s=-1/0,l=1/0;for(const d of["x","y","z"]){const h=i[d],p=e[d];if(!Array.isArray(h)||p===0)continue;const m=h[0]/p,_=h[1]/p;s=Math.max(s,Math.min(m,_)),l=Math.min(l,Math.max(m,_))}if(s===-1/0&&l===1/0)return;const c=a.length()/e.length();a.copy(e).multiplyScalar(aT(c,s,l))}function Hd(a,e,i,s){if(typeof s=="boolean")return s?e:i;if(typeof s=="string")return s===a?e:i;const l=s[a];return l===!1?i:Array.isArray(l)?aT(e,...l):e}function Dl(a=!0,e,i,s,l,c){if(a){switch(e.length){case 0:case 3:return;case 1:FO(i,...e,s,l,c);return;case 2:IO(...e,i,s,l,c);return}throw new Error(`space cannot be ${e.length}D but received (${e.map(d=>d.toArray().join("/")).join("; ")})`)}}const Gd={x:new Re(1,0,0),y:new Re(0,1,0),z:new Re(0,0,1)};function Nl(a,e,i,s,l){if(s!==!1){if(s===!0){a[0]=Gd.x,a[1]=Gd.y,a[2]=Gd.z;return}if(typeof s=="string"){Yc(a,e,i,s,l);return}if(Array.isArray(s)){for(const c of s)Yc(a,e,i,c,l);return}s.x!==!1&&Yc(a,e,i,"x",l),s.y!==!1&&Yc(a,e,i,"y",l),s.z!==!1&&Yc(a,e,i,"z",l)}}const Xs=new ln,Sd=new Sn,ha=new Re,vl=new Re,js=new Re;function Yc(a,e,i,s,l){if(Array.isArray(s)?ha.set(...s):s instanceof Re?ha.copy(s):ha.copy(Gd[s]),l==="translate"){ha.applyQuaternion(e),Md(a,ha);return}if(l==="scale"){Array.isArray(s)?Xs.identity():Xs.setFromEuler(i),Xs.premultiply(e),ha.applyQuaternion(Xs),Md(a,ha);return}if(Array.isArray(s))Sd.set(0,0,0);else{Sd.copy(i);for(let c=2;c>=0;c--){const d=i.order[c].toLowerCase();if(Sd[d]=0,d===s)break}}Xs.setFromEuler(Sd).premultiply(e),ha.normalize(),vl.set(0,1,0),ha.dot(vl)>.99&&vl.set(0,0,1),js.crossVectors(ha,vl).normalize(),vl.copy(js),js.applyQuaternion(Xs),Md(a,js),js.crossVectors(ha,vl).normalize(),js.applyQuaternion(Xs),Md(a,js)}const bM=new Re;function Md(a,e){if(a.length!==3){if(a.length===0){a.push(e.clone());return}if(a.length===1){Math.abs(a[0].dot(e))<.999&&a.push(e.clone());return}bM.crossVectors(a[0],a[1]),!(Math.abs(bM.dot(e))<.001)&&a.push(e.clone())}}const Zc=new oo,z0=new Re,lu=new Re;function IO(a,e,i,s,l,c){z0.crossVectors(a,e).normalize(),Zc.setFromNormalAndCoplanarPoint(z0,i);const d=c==null?0:Math.abs(z0.dot(c));if(c==null||d<.01){Zc.projectPoint(l,l);return}const p=-Zc.distanceToPoint(s)/c.dot(Zc.normal);if(p<0){Zc.projectPoint(l,l);return}lu.copy(l),l.copy(s).addScaledVector(c,p)}function FO(a,e,i,s,l){const c=l==null?0:1-Math.abs(e.dot(l));if(l==null||c<.001){EM(s,a,e);return}lu.subVectors(i,a);const d=e.dot(l),h=e.dot(lu),p=l.dot(lu),m=1-d*d,_=(h-d*p)/m;if((d*h-p)/m<0){EM(s,a,e);return}lu.copy(s),s.copy(a).addScaledVector(e,_)}function EM(a,e,i){a.sub(e),rT(a,i),a.add(e)}function rT(a,e){const i=a.dot(e);a.copy(e).multiplyScalar(i)}const I0=new Ii,bd=new Ii,Ed=new Re,BO=new Re,qs=new ln,HO=new Re(1,1,1),F0=[];function GO(a,e,i,s,l){return s==null?qs.identity():s.decompose(Ed,qs,BO),F0.length=0,Nl(F0,qs,i.initialTargetRotation,l.translate??!0,"translate"),bd.makeRotationFromQuaternion(qs.copy(e.initialPointerWorldQuaternion).invert()).multiply(I0.makeTranslation(Ed.copy(e.initialPointerWorldPoint).negate())),i.initialTargetParentWorldMatrix!=null&&bd.multiply(i.initialTargetParentWorldMatrix),Dl(l.projectRays,F0,e.initialPointerWorldPoint,e.pointerWorldOrigin,Ed.copy(e.pointerWorldPoint),e.pointerWorldDirection),qs.copy(e.pointerWorldQuaternion),(l.rotate??!0)===!1&&qs.copy(e.initialPointerWorldQuaternion),I0.compose(Ed,qs,HO).multiply(bd).multiply(bd.compose(i.initialTargetPosition,i.initialTargetQuaternion,i.initialTargetScale)),Dv(a,1,I0,i,s,l)}const _l=new Re,$c=new Re,Pn=new Re,ls=new Re,VO=new Re,TM=new Re,xl=new Re,AM=new Ii,Qc=new Ii,Td=new Ii,Oa=new ln,Kc=new ln,yl=[];function kO(a,e,i,s,l,c){l==null?Oa.identity():l.decompose(Pn,Oa,ls),yl.length=0,Nl(yl,Oa,s.initialTargetRotation,c.translate??!0,"translate"),Nl(yl,Oa,s.initialTargetRotation,c.rotate??!0,"rotate"),Nl(yl,Oa,s.initialTargetRotation,c.scale??!0,"scale"),Dl(c.projectRays,yl,e.initialPointerWorldPoint,e.pointerWorldOrigin,Pn.copy(e.pointerWorldPoint),e.pointerWorldDirection),Dl(c.projectRays,yl,i.initialPointerWorldPoint,i.pointerWorldOrigin,ls.copy(i.pointerWorldPoint),i.pointerWorldDirection),_l.copy(i.initialPointerWorldPoint).sub(e.initialPointerWorldPoint),$c.copy(ls).sub(Pn),Pn.copy(_l),s.prevTwoPointerDeltaRotation!=null&&Pn.applyQuaternion(s.prevTwoPointerDeltaRotation),Pn.normalize(),ls.copy($c).normalize(),Oa.setFromUnitVectors(Pn,ls),s.prevTwoPointerDeltaRotation==null?s.prevTwoPointerDeltaRotation=new ln:Oa.multiply(s.prevTwoPointerDeltaRotation),s.prevTwoPointerDeltaRotation.copy(Oa);const d=(yM(ls,e.prevPointerWorldQuaternion,e.pointerWorldQuaternion)+yM(ls,i.prevPointerWorldQuaternion,i.pointerWorldQuaternion))*.5+(s.prevAngle??0);if(s.prevAngle=d,Oa.premultiply(Kc.setFromAxisAngle(ls,d)),Td.compose(s.initialTargetPosition,s.initialTargetQuaternion,s.initialTargetScale),s.initialTargetParentWorldMatrix!=null&&Td.premultiply(s.initialTargetParentWorldMatrix),typeof c.scale=="object"&&(c.scale.uniform??!1))xl.setScalar($c.length()/_l.length());else{Td.decompose(VO,Kc,TM),Pn.copy(_l).applyQuaternion(Kc.invert()).divide(TM),Pn.x=Math.abs(Pn.x),Pn.y=Math.abs(Pn.y),Pn.z=Math.abs(Pn.z);const h=Math.max(...Pn.toArray());Pn.divideScalar(h),xl.set(1,1,1),xl.addScaledVector(Pn,$c.length()/_l.length()-1)}return AM.makeTranslation(Pn.copy($c).multiplyScalar(.5).add(e.pointerWorldPoint)).multiply(Qc.makeRotationFromQuaternion(Oa)).multiply(Qc.makeRotationFromQuaternion(Kc.invert())).multiply(Qc.makeScale(xl.x,xl.y,xl.z)).multiply(Qc.makeRotationFromQuaternion(Kc.invert())).multiply(Qc.makeTranslation(Pn.copy(_l).multiplyScalar(.5).add(e.initialPointerWorldPoint).negate())).multiply(Td),Dv(a,2,AM,s,l,c)}const vn=new Re,Zi=new Re,B0=new Re,cs=new Re,Ws=new Re,$i=new ln,Oi=new ln,us=new Ii,hr=new Re,Sl=[];function XO(a,e,i,s,l,c){if(l==null?$i.identity():l.decompose(vn,$i,Zi),Sl.length=0,c.translate==="as-scale"&&Nl(Sl,$i,i.initialTargetRotation,c.scale??!0,"scale"),c.translate!="as-scale"&&Nl(Sl,$i,i.initialTargetRotation,c.rotate??!0,"rotate"),us.makeTranslation(i.initialTargetPosition),i.initialTargetParentWorldMatrix!=null&&us.premultiply(i.initialTargetParentWorldMatrix),cs.setFromMatrixPosition(us),Dl(c.projectRays,Sl,e.initialPointerWorldPoint,e.pointerWorldOrigin,cs,void 0),cs.negate().add(e.initialPointerWorldPoint),Ws.setFromMatrixPosition(s),Dl(c.projectRays,Sl,e.initialPointerWorldPoint,e.pointerWorldOrigin,Ws,void 0),Dl(c.projectRays,Sl,e.initialPointerWorldPoint,e.pointerWorldOrigin,Zi.copy(e.pointerWorldPoint),e.pointerWorldDirection),Ws.negate().add(Zi),c.translate==="as-scale"?$i.copy(i.initialTargetQuaternion):(vn.copy(cs),i.prevTranslateAsDeltaRotation!=null&&vn.applyQuaternion(i.prevTranslateAsDeltaRotation),vn.normalize(),Zi.copy(Ws).normalize(),$i.setFromUnitVectors(vn,Zi),i.prevTranslateAsDeltaRotation==null?i.prevTranslateAsDeltaRotation=new ln:$i.multiply(i.prevTranslateAsDeltaRotation),i.prevTranslateAsDeltaRotation.copy($i),i.initialTargetParentWorldMatrix!=null&&(Oi.setFromRotationMatrix(i.initialTargetParentWorldMatrix),$i.multiply(Oi.normalize()),$i.premultiply(Oi.invert())),$i.multiply(i.initialTargetQuaternion)),c.translate==="as-rotate")hr.set(1,1,1);else if(typeof c.scale=="object"&&(c.scale.uniform??!1))hr.setScalar(Ws.length()/cs.length());else if(c.translate==="as-rotate-and-scale"){us.compose(i.initialTargetPosition,i.initialTargetQuaternion,i.initialTargetScale),i.initialTargetParentWorldMatrix!=null&&us.premultiply(i.initialTargetParentWorldMatrix),us.decompose(Zi,Oi,B0),vn.copy(cs).applyQuaternion(Oi.invert()).divide(B0),vn.x=Math.abs(vn.x),vn.y=Math.abs(vn.y),vn.z=Math.abs(vn.z);const d=Math.max(...vn.toArray());vn.divideScalar(d),hr.set(1,1,1),hr.addScaledVector(vn,Ws.length()/cs.length()-1)}else i.initialTargetParentWorldMatrix!=null?(i.initialTargetParentWorldMatrix.decompose(vn,Oi,Zi),Oi.multiply(i.initialTargetQuaternion)):Oi.copy(i.initialTargetQuaternion),vn.copy(cs).applyQuaternion(Oi.invert()),l!=null?(l.decompose(Zi,Oi,B0),Oi.multiply(i.initialTargetQuaternion)):Oi.copy(i.initialTargetQuaternion),Zi.copy(Ws).applyQuaternion(Oi.invert()),hr.x=Math.abs(vn.x)<.001?1:Math.abs(Zi.x/vn.x),hr.y=Math.abs(vn.y)<.001?1:Math.abs(Zi.y/vn.y),hr.z=Math.abs(vn.z)<.001?1:Math.abs(Zi.z/vn.z);return hr.multiply(i.initialTargetScale),us.compose(i.initialTargetPosition,$i,hr),Dv(a,1,us,i,void 0,c)}class wM{constructor(e,i){ce(this,"t1");ce(this,"t2");ce(this,"_position");ce(this,"_quaternion");ce(this,"_rotation");ce(this,"_scale");this.t1=e,this.t2=i}get time(){return this.t1.time-this.t2.time}get position(){return this._position??(this._position=this.t1.position.clone().sub(this.t2.position))}get quaternion(){return this._quaternion??(this._quaternion=this.t2.quaternion.clone().invert().premultiply(this.t1.quaternion))}get rotation(){return this._rotation??(this._rotation=new Sn().setFromQuaternion(this.quaternion))}get scale(){return this._scale??(this._scale=this.t1.scale.clone().sub(this.t2.scale))}}class jO{constructor(e){ce(this,"cancel");ce(this,"previous");ce(this,"memo");ce(this,"event");ce(this,"initial");ce(this,"current");ce(this,"first");ce(this,"last");ce(this,"_delta");ce(this,"_offset");this.cancel=e}start(e,i){this.event=e,this.previous=void 0,this.current=i,this.initial=i,this.first=!0,this.last=!1,this.memo=void 0,this._delta=void 0,this._offset=void 0}update(e,i){this.event=e,this.previous=this.current,this.current=i,this.first=!1,this.last=!1,this._delta=void 0,this._offset=void 0}end(e){this.event=e,this.first=!1,this.last=!0,this._delta=void 0,this._offset=void 0}get delta(){if(this.previous!=null)return this._delta??(this._delta=new wM(this.current,this.previous))}get offset(){return this._offset??(this._offset=new wM(this.current,this.initial))}}function RM(a,e){if(a.details.type==="sphere")return!1;if(a.details.type==="lines"){const{line:i}=a.details;return e.copy(i.end).sub(i.start).normalize(),!0}return a.details.type==="screen-ray"?(e.copy(a.details.direction),!0):(e.set(0,0,-1).applyQuaternion(a.pointerQuaternion),!0)}const CM=new Re;class qO{constructor(e,i=()=>({})){ce(this,"target");ce(this,"getOptions");ce(this,"outputState");ce(this,"latestMoveEvent");ce(this,"inputState",new Map);ce(this,"capturedObjects",new Map);ce(this,"initialTargetPosition",new Re);ce(this,"initialTargetQuaternion",new ln);ce(this,"initialTargetRotation",new Sn);ce(this,"initialTargetScale",new Re);ce(this,"initialTargetParentWorldMatrix");ce(this,"prevTwoPointerDeltaRotation");ce(this,"prevTranslateAsDeltaRotation");ce(this,"prevAngle");ce(this,"handlers",{onPointerDown:this.onPointerDown.bind(this),onPointerMove:this.onPointerMove.bind(this),onPointerEnd:this.onPointerEnd.bind(this)});this.target=e,this.getOptions=i,this.outputState=new jO(this.cancel.bind(this))}firstOnPointer(e){const i=this.getTarget();if(i==null)return;const s=RM(e,CM)?CM.clone():void 0;e.intersection.details.type,this.inputState.set(e.pointerId,{pointerWorldDirection:s,pointerWorldPoint:e.point,pointerWorldOrigin:e.pointerPosition,pointerWorldQuaternion:e.pointerQuaternion,initialPointerWorldPoint:e.point.clone(),initialPointerWorldDirection:s==null?void 0:s.clone(),initialPointerWorldQuaternion:e.pointerQuaternion.clone(),prevPointerWorldQuaternion:e.pointerQuaternion}),this.save(),this.inputState.size===1&&this.outputState.start(e,{pointerAmount:1,time:e.timeStamp,position:this.initialTargetPosition.clone(),quaternion:this.initialTargetQuaternion.clone(),rotation:this.initialTargetRotation.clone(),scale:this.initialTargetScale.clone()}),this.outputState.memo=this.apply(i)}onPointerDown(e){var i,s;((s=(i=this.getOptions()).filter)==null?void 0:s.call(i,e))!==!1&&(this.stopPropagation(e),this.capturePointer(e.pointerId,e.object)&&this.firstOnPointer(e))}onPointerMove(e){if(!this.capturedObjects.has(e.pointerId))return;this.stopPropagation(e);const i=this.inputState.get(e.pointerId);if(i==null){this.firstOnPointer(e);return}this.latestMoveEvent=e,i.pointerWorldPoint=e.point,i.prevPointerWorldQuaternion=i.pointerWorldQuaternion,i.pointerWorldQuaternion=e.pointerQuaternion,i.pointerWorldOrigin=e.pointerPosition,i.pointerWorldDirection!=null&&RM(e,i.pointerWorldDirection)}cancel(){if(this.capturedObjects.size===0)return;for(const[i,s]of this.capturedObjects)s.releasePointerCapture(i);this.capturedObjects.clear(),this.inputState.clear(),this.outputState.end(void 0);const e=this.getTarget();e!=null&&this.apply(e)}onPointerEnd(e){const i=this.capturedObjects.get(e.pointerId);i!=null&&(this.stopPropagation(e),this.releasePointer(e.pointerId,i,e))}update(e){var c,d,h;const i=this.getTarget();if(i==null||this.inputState.size===0||this.latestMoveEvent==null&&(this.getOptions().alwaysUpdate??!1)===!1)return;const s=this.getOptions();let l;if(s.translate==="as-rotate"||s.translate==="as-rotate-and-scale"||s.translate==="as-scale"){s.translate,this.prevTwoPointerDeltaRotation=void 0,this.prevAngle=void 0;const[p]=this.inputState.values(),m=i.matrixWorld,_=(c=i.parent)==null?void 0:c.matrixWorld;l=XO(e,p,this,m,_,s)}else if(this.inputState.size===1){this.prevTwoPointerDeltaRotation=void 0,this.prevAngle=void 0,this.prevTranslateAsDeltaRotation=void 0;const[p]=this.inputState.values();l=GO(e,p,this,(d=i.parent)==null?void 0:d.matrixWorld,s)}else{this.prevTranslateAsDeltaRotation=void 0;const[p,m]=this.inputState.values();l=kO(e,p,m,this,(h=i.parent)==null?void 0:h.matrixWorld,s)}this.outputState.update(this.latestMoveEvent,l),this.outputState.memo=this.apply(i),this.latestMoveEvent=void 0}getTarget(){var e;return this.target instanceof xu?this.target:(e=this.target)==null?void 0:e.current}capturePointer(e,i){if(this.capturedObjects.has(e))return!1;const{multitouch:s,translate:l}=this.getOptions();return((s??!0)===!1||typeof l=="string")&&this.capturedObjects.size===1?!1:(this.capturedObjects.set(e,i),i.setPointerCapture(e),!0)}releasePointer(e,i,s){const l=this.getTarget();if(!(l==null||!this.capturedObjects.delete(e))){if(this.inputState.delete(e),i.releasePointerCapture(e),this.inputState.size>0){this.save();return}this.outputState.end(s),this.apply(l)}}stopPropagation(e){var i;e==null||!(((i=this.getOptions())==null?void 0:i.stopPropagation)??!0)||e.stopPropagation()}apply(e){return(this.getOptions().apply??sT)(this.outputState,e)}getState(){return this.inputState.size===0?void 0:this.outputState}save(){var i,s;const e=this.getTarget();if(e!=null){e.updateWorldMatrix(!0,!1),this.prevAngle=void 0,this.prevTwoPointerDeltaRotation=void 0,this.prevTranslateAsDeltaRotation=void 0,this.initialTargetParentWorldMatrix=(i=e.parent)==null?void 0:i.matrixWorld.clone(),e.matrixAutoUpdate?(this.initialTargetPosition.copy(e.position),this.initialTargetQuaternion.copy(e.quaternion),this.initialTargetRotation.copy(e.rotation),this.initialTargetScale.copy(e.scale)):(e.matrix.decompose(this.initialTargetPosition,this.initialTargetQuaternion,this.initialTargetScale),this.initialTargetRotation.setFromQuaternion(this.initialTargetQuaternion,e.rotation.order));for(const l of this.inputState.values())l.pointerWorldDirection!=null&&((s=l.initialPointerWorldDirection)==null||s.copy(l.pointerWorldDirection)),l.initialPointerWorldPoint.copy(l.pointerWorldPoint),l.initialPointerWorldQuaternion.copy(l.pointerWorldQuaternion)}}bind(e){const{onPointerDown:i,onPointerMove:s,onPointerEnd:l}=this.handlers;return e.addEventListener("pointerdown",i),e.addEventListener("pointermove",s),e.addEventListener("pointercancel",l),e.addEventListener("pointerup",l),()=>{e.removeEventListener("pointerdown",i),e.removeEventListener("pointermove",s),e.removeEventListener("pointercancel",l),e.removeEventListener("pointerup",l),this.cancel()}}capture(e,i){return this.capturePointer(e,i)?()=>this.releasePointer(e,i,void 0):WO}}function WO(){}function sT(a,e){e.position.copy(a.current.position),e.rotation.order=a.current.rotation.order,e.quaternion.copy(a.current.quaternion),e.scale.copy(a.current.scale)}class YO{constructor(e,i){ce(this,"target");ce(this,"getOptions");ce(this,"handles",[]);ce(this,"hoveredTagMap",new Map);ce(this,"hoverSubscriptions",[]);ce(this,"applySubscriptions",[]);ce(this,"space");this.target=e,this.getOptions=i}getSpace(){return this.space??"world"}getTarget(){return this.target instanceof xu?this.target:this.target.current}getHandleOptions(e,i){var c;const s=(c=this.getOptions)==null?void 0:c.call(this),l=i==null?void 0:i();return{...s,...l,apply:(d,h)=>{var p;return this.onApply(e,d,h),(p=(l==null?void 0:l.apply)??(s==null?void 0:s.apply)??sT)==null?void 0:p(d,h)}}}registerHandle(e,i,s){const l={object:i,store:e,tag:s};this.handles.push(l);const c=e.bind(i),d=this.onPointerEnter.bind(this,s),h=this.onPointerLeave.bind(this);return i.addEventListener("pointerenter",d),i.addEventListener("pointerleave",h),()=>{const p=this.handles.indexOf(l);p!=-1&&this.handles.splice(p,1),c(),e.cancel()}}subscribeHover(e){return this.hoverSubscriptions.push(e),e(Array.from(this.hoveredTagMap.values())),()=>{const i=this.hoverSubscriptions.indexOf(e);i!==-1&&this.hoverSubscriptions.splice(i,1)}}subscribeApply(e){return this.applySubscriptions.push(e),()=>{const i=this.applySubscriptions.indexOf(e);i!==-1&&this.applySubscriptions.splice(i,1)}}update(e){for(const{store:i}of this.handles)i.update(e)}onPointerEnter(e,i){this.hoveredTagMap.set(i.pointerId,e),this.updateHover()}onPointerLeave(e){this.hoveredTagMap.delete(e.pointerId),this.updateHover()}updateHover(){const e=Array.from(this.hoveredTagMap.values());for(const i of this.hoverSubscriptions)i(e)}onApply(e,i,s){for(const l of this.applySubscriptions)l(e,i,s)}}const di={depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0};function Sa(a,e,i,{color:s,hoverColor:l,hoverOpacity:c,opacity:d,disabled:h=!1}){if(l==null&&c==null||h){e.color.set(s),e.opacity=d??1,h&&(e.opacity*=.5,e.color.lerp(new Qw(1,1,1),.5));return}return l??(l=s),a.subscribeHover(p=>{const m=p.some(_=>_.includes(i));e.color.set(m?l:s),e.opacity=(m?c:d)??1})}const Ad=new ln,oT=new ib;oT.setAttribute("position",new rb([-1e3,0,0,1e3,0,0],3));class H0 extends nb{constructor(i,s){super(oT);ce(this,"context");ce(this,"rotationOffset");this.context=i,this.rotationOffset=s,this.renderOrder=1/0}update(){this.quaternion.setFromEuler(this.rotationOffset);const i=this.context.getTarget();this.context.getSpace()==="world"&&i!=null&&(i.getWorldQuaternion(Ad).invert(),this.quaternion.premultiply(Ad))}bind(i){this.material=new ab({...di,color:this.material.color??"white",opacity:this.material.opacity??1});const s=this.context.subscribeHover(c=>{const d=c.some(h=>h.includes(i));this.visible=d}),l=this.context.subscribeApply((c,d)=>{if(d.last){this.position.set(0,0,0);return}this.position.copy(d.initial.position).sub(d.current.position);const h=this.context.getTarget();h!=null&&(Ad.copy(h.quaternion).invert(),this.position.applyQuaternion(Ad))});return()=>{this.material.dispose(),s(),l()}}}class br extends Ga{constructor(i,s,l,c){super();ce(this,"context");ce(this,"axis");ce(this,"store");ce(this,"options");ce(this,"tag");this.context=i,this.axis=s,this.tag=(l??"")+s,this.store=new qO(i.target,()=>i.getHandleOptions(this.tag,c))}}function Er(a,e=!0){if(e===!1)return{options:!1,disabled:!0};if(e===!0){const l={x:!1,y:!1,z:!1,e:!1};for(const c of a)l[c]=!0;return{options:l,disabled:!1}}if(e==="disabled")return{options:{x:!0,y:!0,z:!0,e:!0},disabled:!0};if(typeof e=="string")return{options:e===a?{x:!1,y:!1,z:!1,e:!1,[a]:!0}:!1,disabled:!1};const i={x:!1,y:!1,z:!1,e:!1};let s=!1;for(const l of a){let c=e[l]??!0;if(c===!1)return{options:!1,disabled:!0};c==="disabled"&&(s=!0,c=!0),i[l]=c}return{options:i,disabled:s}}const DM=new Re,NM=new Re;function Nv(a,e,i,s){if(!i)return s;let l;return e instanceof Kw?l=(e.top-e.bottom)/e.zoom:(e.getWorldPosition(DM),a.getWorldPosition(NM),l=DM.distanceTo(NM)*Math.min(1.9*Math.tan(Math.PI*e.fov/360)/e.zoom,7)),l*s/4}const lT=new du(0,.04,.1,12);lT.translate(0,.05,0);const cT=new du(.0075,.0075,.5,3);cT.translate(0,.25,0);const ZO=new Sn(0,0,-Math.PI/2),$O=new Sn(0,0,Math.PI/2);class Ml extends br{constructor(i,s,l="",c,d=!1,h=!0){super(i,s,l,()=>({scale:!1,rotate:!1,translate:c!=null?[c]:this.options,multitouch:!1}));ce(this,"invert");ce(this,"showArrowBody");this.invert=d,this.showArrowBody=h}bind(i,s,l){const{options:c,disabled:d}=Er(this.axis,l);if(c===!1)return;this.options=c;const h=this.invert?$O:ZO,p=new bi(di),m=Sa(this.context,p,this.tag,{color:i,hoverColor:s,disabled:d}),_=new yn(lT,p);_.renderOrder=1/0,_.position.x=this.invert?-.5:.5,_.rotation.copy(h),this.add(_);let g,v;if(this.showArrowBody){const C=new bi(di);g=Sa(this.context,C,this.tag,{color:i,hoverColor:16777024,disabled:d}),v=new yn(cT,C),v.renderOrder=1/0,v.rotation.copy(h),this.add(v)}const S=new yn(new du(.13,0,.6,4));S.pointerEventsOrder=1/0,S.position.x=this.invert?-.3:.3,S.rotation.copy(h),S.visible=!1,this.add(S);const b=d?void 0:this.context.registerHandle(this.store,S,this.tag);return()=>{p.dispose(),b==null||b(),m==null||m(),g==null||g(),this.remove(_),v!=null&&this.remove(v),this.remove(S)}}}class G0 extends br{constructor(e,i,s="",l){super(e,i,s,()=>({translate:l??this.options,scale:!1,rotate:!1,multitouch:!1}))}bind(e,i,s){const{options:l,disabled:c}=Er(this.axis,s);if(l===!1)return;this.options=l;const d=new bi(di),h=Sa(this.context,d,this.tag,{opacity:.5,hoverOpacity:1,color:e,hoverColor:i,disabled:c}),p=new yn(new hu(.2,.2,.01),d);p.renderOrder=1/0,p.pointerEventsOrder=1/0,p.position.set(.15,.15,0);const m=c?void 0:this.context.registerHandle(this.store,p,this.tag);return this.add(p),()=>{d.dispose(),p.geometry.dispose(),m==null||m(),h==null||h(),this.remove(p)}}}new Re;const UM=new ln;function QO(a,e){const i=new yn(new Vd(.01,2),new bi(di));i.renderOrder=1/0,i.visible=!1,a.add(i);const s=new yn(new Vd(.01,2),new bi(di));s.renderOrder=1/0,s.visible=!1,a.add(s);const l=new ib;l.setAttribute("position",new rb([0,0,0,1,1,1],3));const c=new nb(l,new ab(di));c.renderOrder=1/0,c.visible=!1,a.add(c);const d=e.subscribeApply((h,p)=>{s.position.set(0,0,0),i.position.copy(p.initial.position).sub(p.current.position);const m=e.getTarget();m!=null&&(UM.copy(m.quaternion).invert(),i.position.applyQuaternion(UM)),c.position.set(0,0,0),c.scale.copy(i.position),i.visible=!p.last,c.visible=!p.last,s.visible=!p.last});return()=>{i.geometry.dispose(),i.material.dispose(),s.geometry.dispose(),s.material.dispose(),c.geometry.dispose(),c.material.dispose(),a.remove(i),a.remove(s),a.remove(c),d()}}class KO extends br{constructor(e){super(e,"xyz","",()=>({translate:this.options,scale:!1,rotate:!1,multitouch:!1}))}bind(e){const{options:i,disabled:s}=Er(this.axis,e);if(i===!1)return;this.options=i;const l=new bi(di),c=Sa(this.context,l,this.tag,{color:16777215,hoverColor:16776960,opacity:.25,hoverOpacity:1,disabled:s}),d=new yn(new Vd(.1,0),l);d.renderOrder=1/0,this.add(d);const h=new yn(new Vd(.2,0));h.pointerEventsOrder=1/0,h.visible=!1,this.add(h);const p=s?void 0:this.context.registerHandle(this.store,h,this.tag);return()=>{l.dispose(),d.geometry.dispose(),h.geometry.dispose(),p==null||p(),c==null||c(),this.remove(d),this.remove(h)}}}const LM=new Re,li=new ln,PM=new ln,OM=new ln().setFromEuler(new Sn(0,0,Math.PI/2)),zM=new ln().setFromEuler(new Sn(0,-Math.PI/2,0)),JO=new ln,ez=new ln().setFromEuler(new Sn(0,-Math.PI/2,0)),tz=new ln().setFromEuler(new Sn(Math.PI/2,0,0));class nz extends Ga{constructor(i,s,l){super();ce(this,"context");ce(this,"size");ce(this,"fixed");ce(this,"free");ce(this,"translationX");ce(this,"translationY");ce(this,"translationZ");ce(this,"translationNegX");ce(this,"translationNegY");ce(this,"translationNegZ");ce(this,"translationXY");ce(this,"translationYZ");ce(this,"translationXZ");ce(this,"scaleGroup",new Ga);ce(this,"xAxis",new Re);ce(this,"yAxis",new Re);ce(this,"zAxis",new Re);ce(this,"negXAxis",new Re);ce(this,"negYAxis",new Re);ce(this,"negZAxis",new Re);this.context=i,this.size=s,this.fixed=l,this.add(this.scaleGroup),this.free=new KO(this.context),this.scaleGroup.add(this.free),this.translationX=new Ml(this.context,"x",void 0,this.xAxis),this.scaleGroup.add(this.translationX),this.translationY=new Ml(this.context,"y",void 0,this.yAxis),this.scaleGroup.add(this.translationY),this.translationZ=new Ml(this.context,"z",void 0,this.zAxis),this.scaleGroup.add(this.translationZ),this.translationNegX=new Ml(this.context,"x",void 0,this.negXAxis,!0,!1),this.scaleGroup.add(this.translationNegX),this.translationNegY=new Ml(this.context,"y",void 0,this.negYAxis,!0,!1),this.scaleGroup.add(this.translationNegY),this.translationNegZ=new Ml(this.context,"z",void 0,this.negZAxis,!0,!1),this.scaleGroup.add(this.translationNegZ),this.translationXY=new G0(this.context,"xy",void 0,[this.xAxis,this.yAxis]),this.scaleGroup.add(this.translationXY),this.translationXZ=new G0(this.context,"xz",void 0,[this.xAxis,this.zAxis]),this.scaleGroup.add(this.translationXZ),this.translationYZ=new G0(this.context,"yz",void 0,[this.yAxis,this.zAxis]),this.scaleGroup.add(this.translationYZ)}update(i){this.updateWorldMatrix(!0,!1),this.xAxis.set(1,0,0),this.yAxis.set(0,1,0),this.zAxis.set(0,0,1),this.free.quaternion.identity(),this.translationX.quaternion.copy(PM),this.translationY.quaternion.copy(OM),this.translationZ.quaternion.copy(zM),this.translationNegX.quaternion.copy(PM),this.translationNegY.quaternion.copy(OM),this.translationNegZ.quaternion.copy(zM),this.translationXY.quaternion.copy(JO),this.translationYZ.quaternion.copy(ez),this.translationXZ.quaternion.copy(tz);const s=this.context.getSpace(),l=this.context.getTarget();s=="world"&&l!=null?(l.getWorldQuaternion(li).invert(),this.free.quaternion.premultiply(li),this.translationX.quaternion.premultiply(li),this.translationY.quaternion.premultiply(li),this.translationZ.quaternion.premultiply(li),this.translationNegX.quaternion.premultiply(li),this.translationNegY.quaternion.premultiply(li),this.translationNegZ.quaternion.premultiply(li),this.translationXY.quaternion.premultiply(li),this.translationYZ.quaternion.premultiply(li),this.translationXZ.quaternion.premultiply(li),l.parent!=null&&(l.parent.getWorldQuaternion(li).invert(),this.xAxis.applyQuaternion(li),this.yAxis.applyQuaternion(li),this.zAxis.applyQuaternion(li))):l!=null&&(this.xAxis.applyQuaternion(l.quaternion),this.yAxis.applyQuaternion(l.quaternion),this.zAxis.applyQuaternion(l.quaternion)),this.negXAxis.copy(this.xAxis).negate(),this.negYAxis.copy(this.yAxis).negate(),this.negZAxis.copy(this.zAxis).negate(),this.scaleGroup.scale.setScalar(1),l!=null&&(l.getWorldScale(LM),this.scaleGroup.scale.divide(LM)),this.scaleGroup.scale.multiplyScalar(Nv(this,i,this.fixed??!0,this.size??1))}bind(i){const s=QO(this,this.context),l=this.translationX.bind(16711680,16776960,i),c=this.translationY.bind(65280,16776960,i),d=this.translationZ.bind(255,16776960,i),h=this.translationNegX.bind(16711680,16776960,i),p=this.translationNegY.bind(65280,16776960,i),m=this.translationNegZ.bind(255,16776960,i),_=this.translationXY.bind(255,16776960,i),g=this.translationYZ.bind(16711680,16776960,i),v=this.translationXZ.bind(65280,16776960,i),S=this.free.bind(i);return()=>{s(),l==null||l(),c==null||c(),d==null||d(),h==null||h(),p==null||p(),m==null||m(),_==null||_(),g==null||g(),v==null||v(),S==null||S()}}}const iz=new Sn(0,0,-Math.PI/2),az=new Sn(0,0,Math.PI/2);class bl extends br{constructor(i,s,l="",c=!1,d=!0){super(i,s,l,()=>({scale:this.options,rotate:!1,translate:"as-scale",multitouch:!1}));ce(this,"invert");ce(this,"showHandleLine");this.invert=c,this.showHandleLine=d}bind(i,s,l){const{options:c,disabled:d}=Er(this.axis,l);if(c===!1)return;this.options=c;const h=this.invert?az:iz,p=new Ga;p.position.x=this.invert?-.5:.5,p.rotation.copy(h),this.add(p);const m=new bi(di),_=Sa(this.context,m,this.tag,{color:i,hoverColor:s,disabled:d}),g=new yn(new hu(.08,.08,.08),m);g.renderOrder=1/0,g.rotation.copy(h),p.add(g);let v,S,b;if(this.showHandleLine){b=new Ga,b.rotation.copy(h),this.add(b);const R=new bi(di);v=Sa(this.context,R,this.tag,{color:i,hoverColor:s,disabled:d}),S=new yn(new du(.0075,.0075,.5,3),R),S.renderOrder=1/0,S.position.y=.25,b.add(S)}const C=new Ga;C.visible=!1,C.rotation.copy(h),C.position.x=this.invert?-.3:.3,this.add(C);const y=new yn(new du(.2,0,.5,4));y.pointerEventsOrder=1/0,y.position.y=.04,C.add(y);const M=d?void 0:this.context.registerHandle(this.store,y,this.tag);return()=>{m.dispose(),y.geometry.dispose(),g.geometry.dispose(),S==null||S.geometry.dispose(),M==null||M(),_==null||_(),v==null||v(),b!=null&&this.remove(b),this.remove(C),this.remove(p)}}}class V0 extends br{constructor(e,i,s=""){super(e,i,s,()=>({translate:"as-scale",scale:this.options,rotate:!1,multitouch:!1}))}bind(e,i,s){const{options:l,disabled:c}=Er(this.axis,s);if(l===!1)return;this.options=l;const d=new bi(di),h=Sa(this.context,d,this.tag,{opacity:.5,hoverOpacity:1,color:e,hoverColor:i,disabled:c}),p=new yn(new hu(.2,.2,.01),d);p.renderOrder=1/0,p.pointerEventsOrder=1/0,p.position.set(.15,.15,0);const m=c?void 0:this.context.registerHandle(this.store,p,this.tag);return this.add(p),()=>{d.dispose(),p.geometry.dispose(),m==null||m(),h==null||h(),this.remove(p)}}}const rz=new Sn(0,0,-Math.PI/2),sz=new Sn(0,0,Math.PI/2);class El extends br{constructor(i,s="",l,c=!1){super(i,"xyz",s,()=>({scale:{uniform:!0,...this.options},rotate:!1,translate:"as-scale",multitouch:!1}));ce(this,"actualAxis");ce(this,"invert");this.actualAxis=l,this.invert=c}bind(i,s,l){const{options:c,disabled:d}=Er(this.actualAxis,l);if(c===!1)return;this.options=c;const h=this.invert?sz:rz,p=new Ga;p.position.x=this.invert?-.7:.7,p.rotation.copy(h),this.add(p);const m=new bi(di),_=Sa(this.context,m,this.tag,{color:i,hoverColor:s,opacity:.5,hoverOpacity:1,disabled:d}),g=new yn(new hu(.08,.08,.08),m);g.renderOrder=1/0,g.rotation.copy(h),p.add(g);const v=new yn(new hu(.15,.15,.15),m);v.visible=!1,v.pointerEventsOrder=1/0,v.rotation.copy(h),p.add(v);const S=d?void 0:this.context.registerHandle(this.store,v,this.tag);return()=>{m.dispose(),g.geometry.dispose(),S==null||S(),_==null||_(),this.remove(p)}}}const IM=new Re;class oz extends Ga{constructor(i,s,l){super();ce(this,"context");ce(this,"size");ce(this,"fixed");ce(this,"scaleX");ce(this,"scaleY");ce(this,"scaleZ");ce(this,"scaleNegX");ce(this,"scaleNegY");ce(this,"scaleNegZ");ce(this,"translationX");ce(this,"translationY");ce(this,"translationZ");ce(this,"translationNegX");ce(this,"translationNegY");ce(this,"translationNegZ");ce(this,"translationXY");ce(this,"translationYZ");ce(this,"translationXZ");this.context=i,this.size=s,this.fixed=l,this.scaleX=new El(this.context,void 0,"x"),this.add(this.scaleX),this.scaleY=new El(this.context,void 0,"y"),this.scaleY.rotation.z=Math.PI/2,this.add(this.scaleY),this.scaleZ=new El(this.context,void 0,"z"),this.scaleZ.rotation.y=-Math.PI/2,this.add(this.scaleZ),this.scaleNegX=new El(this.context,void 0,"x",!0),this.add(this.scaleNegX),this.scaleNegY=new El(this.context,void 0,"y",!0),this.scaleNegY.rotation.z=Math.PI/2,this.add(this.scaleNegY),this.scaleNegZ=new El(this.context,void 0,"z",!0),this.scaleNegZ.rotation.y=-Math.PI/2,this.add(this.scaleNegZ),this.translationX=new bl(this.context,"x"),this.add(this.translationX),this.translationY=new bl(this.context,"y"),this.translationY.rotation.z=Math.PI/2,this.add(this.translationY),this.translationZ=new bl(this.context,"z"),this.translationZ.rotation.y=-Math.PI/2,this.add(this.translationZ),this.translationNegX=new bl(this.context,"x",void 0,!0,!1),this.add(this.translationNegX),this.translationNegY=new bl(this.context,"y",void 0,!0,!1),this.translationNegY.rotation.z=Math.PI/2,this.add(this.translationNegY),this.translationNegZ=new bl(this.context,"z",void 0,!0,!1),this.translationNegZ.rotation.y=-Math.PI/2,this.add(this.translationNegZ),this.translationXY=new V0(this.context,"xy"),this.add(this.translationXY),this.translationXZ=new V0(this.context,"xz"),this.translationXZ.rotation.x=Math.PI/2,this.add(this.translationXZ),this.translationYZ=new V0(this.context,"yz"),this.translationYZ.rotation.y=-Math.PI/2,this.add(this.translationYZ)}update(i){this.updateWorldMatrix(!0,!1),this.scale.setScalar(1);const s=this.context.getTarget();s!=null&&(s.getWorldScale(IM),this.scale.divide(IM)),this.scale.multiplyScalar(Nv(this,i,this.fixed??!0,this.size??1))}bind(i){const s=this.scaleX.bind(16777215,16776960,i),l=this.scaleY.bind(16777215,16776960,i),c=this.scaleZ.bind(16777215,16776960,i),d=this.scaleNegX.bind(16777215,16776960,i),h=this.scaleNegY.bind(16777215,16776960,i),p=this.scaleNegZ.bind(16777215,16776960,i),m=this.translationX.bind(16711680,16776960,i),_=this.translationY.bind(65280,16776960,i),g=this.translationZ.bind(255,16776960,i),v=this.translationNegX.bind(16711680,16776960,i),S=this.translationNegY.bind(65280,16776960,i),b=this.translationNegZ.bind(255,16776960,i),C=this.translationXY.bind(255,16776960,i),y=this.translationYZ.bind(16711680,16776960,i),M=this.translationXZ.bind(65280,16776960,i);return()=>{m==null||m(),_==null||_(),g==null||g(),v==null||v(),S==null||S(),b==null||b(),C==null||C(),y==null||y(),M==null||M(),s==null||s(),l==null||l(),c==null||c(),d==null||d(),h==null||h(),p==null||p()}}}const FM={x:{vector1:new Re(0,0,-1),vector2:new Re(0,-1,0),rotationOffset:new ln,axis:[1,0,0]},y:{vector1:new Re(0,0,-1),vector2:new Re(-1,0,-1),rotationOffset:new ln().setFromEuler(new Sn(0,0,Math.PI/2)),axis:[0,1,0]},z:{vector1:new Re(-1,0,0),vector2:new Re(0,-1,0),rotationOffset:new ln().setFromEuler(new Sn(0,Math.PI/2,0)),axis:[0,0,1]}},k0=new Re,Jc=new Re,wd=new Re,Ys=new Re,pa=new ln;class X0 extends br{constructor(i,s,l=""){super(i,s,l,()=>({scale:!1,translate:"as-rotate",rotate:[this.direction],multitouch:!1}));ce(this,"direction",new Re(1,0,0))}update(i){const{rotationOffset:s,vector1:l,vector2:c}=FM[this.axis];i.getWorldPosition(k0),this.getWorldPosition(Jc).sub(k0),wd.copy(l),Ys.copy(c);const d=this.context.getTarget(),h=this.context.getSpace();h==="local"&&d!=null&&(d.getWorldQuaternion(pa),wd.applyQuaternion(pa),Ys.applyQuaternion(pa)),Ys.crossVectors(wd,Ys);const p=Jc.dot(Ys);Ys.multiplyScalar(p),Jc.sub(Ys),this.quaternion.setFromUnitVectors(wd,Jc.normalize()),h==="local"&&d!=null&&(d.getWorldQuaternion(pa),this.quaternion.multiply(pa)),this.quaternion.multiply(s),(d==null?void 0:d.parent)!=null?(d.parent.matrixWorld.decompose(k0,pa,Jc),pa.invert(),this.quaternion.premultiply(pa)):pa.identity(),this.store.getState()==null&&(this.direction.fromArray(FM[this.axis].axis),this.direction.applyQuaternion(h==="local"&&d!=null?d==null?void 0:d.quaternion:pa)),d!=null&&this.quaternion.premultiply(pa.copy(d.quaternion).invert())}bind(i,s){const{options:l,disabled:c}=Er(this.axis,s);if(l===!1)return;this.options=l;const d=new bi(di),h=Sa(this.context,d,this.tag,{color:i,hoverColor:16776960,disabled:c}),p=new yn(Uv(.5,.5),d);p.renderOrder=1/0,this.add(p);const m=new yn(new lv(.5,.1,4,24));m.visible=!1,m.pointerEventsOrder=1/0,m.rotation.set(0,-Math.PI/2,-Math.PI/2),this.add(m);const _=c?void 0:this.context.registerHandle(this.store,m,this.tag);return()=>{d.dispose(),m.geometry.dispose(),p.geometry.dispose(),_==null||_(),h==null||h(),this.remove(m),this.remove(p)}}}const j0=new Re,q0=new Re,lz=new Re(1,0,0),eu=new ln;class cz extends br{constructor(e,i=""){super(e,"xyz",i,()=>({scale:!1,translate:"as-rotate",rotate:this.options,multitouch:!1}))}update(e){e.getWorldPosition(j0),this.getWorldPosition(q0).sub(j0),this.quaternion.setFromUnitVectors(lz,q0.normalize());const i=this.context.getTarget();(i==null?void 0:i.parent)!=null&&(i.parent.matrixWorld.decompose(j0,eu,q0),eu.invert(),this.quaternion.premultiply(eu)),i!=null&&(eu.copy(i.quaternion).invert(),this.quaternion.premultiply(eu))}bind(e){const{options:i,disabled:s}=Er(this.axis,e);if(i===!1)return;this.options=i;const l=new bi(di),c=Sa(this.context,l,this.tag,{color:16777215,hoverColor:16776960,opacity:.25,disabled:s}),d=new yn(Uv(.5,1),l);d.renderOrder=1/0,this.add(d);const h=new yn(new sb(.25,10,8));h.visible=!1,h.pointerEventsOrder=1/0,this.add(h);const p=s?void 0:this.context.registerHandle(this.store,h,this.tag);return()=>{this.pointerEvents="none",l.dispose(),h.geometry.dispose(),d.geometry.dispose(),p==null||p(),c==null||c(),this.remove(h),this.remove(d)}}}const W0=new Re,uz=new Re,fz=new Re(1,0,0),Tl=new ln;class dz extends br{constructor(i,s=""){super(i,"e",s,()=>({scale:!1,translate:"as-rotate",rotate:[this.direction],multitouch:!1}));ce(this,"direction",new Re(1,0,0))}update(i){i.getWorldPosition(W0),this.getWorldPosition(this.direction).sub(W0).normalize(),this.quaternion.setFromUnitVectors(fz,this.direction);const s=this.context.getTarget();(s==null?void 0:s.parent)!=null&&(s.parent.matrixWorld.decompose(W0,Tl,uz),Tl.invert(),this.quaternion.premultiply(Tl),this.direction.applyQuaternion(Tl)),s!=null&&(Tl.copy(s.quaternion).invert(),this.quaternion.premultiply(Tl)),this.direction.negate()}bind(i){const{options:s,disabled:l}=Er(this.axis,i);if(s===!1)return;this.options=s;const c=new bi(di),d=Sa(this.context,c,this.tag,{color:16776960,hoverColor:16776960,opacity:.5,disabled:l}),h=new yn(Uv(.75,1),c);h.renderOrder=1/0,this.add(h);const p=new yn(new lv(.75,.1,2,24),new bi({color:"white"}));p.visible=!1,p.rotation.y=Math.PI/2,p.pointerEventsOrder=1/0,this.add(p);const m=l?void 0:this.context.registerHandle(this.store,p,this.tag);return()=>{c.dispose(),p.geometry.dispose(),h.geometry.dispose(),m==null||m(),d==null||d(),this.remove(p),this.remove(h)}}}function Uv(a,e){const i=new lv(a,.0075,3,64,e*Math.PI*2);return i.rotateY(Math.PI/2),i.rotateX(Math.PI/2),i}const BM=new Re;class hz extends Ga{constructor(i,s,l){super();ce(this,"context");ce(this,"fixed");ce(this,"size");ce(this,"rotationX");ce(this,"rotationY");ce(this,"rotationZ");ce(this,"free");ce(this,"screen");this.context=i,this.fixed=s,this.size=l,this.rotationX=new X0(this.context,"x"),this.add(this.rotationX),this.rotationY=new X0(this.context,"y"),this.add(this.rotationY),this.rotationZ=new X0(this.context,"z"),this.add(this.rotationZ),this.free=new cz(this.context),this.add(this.free),this.screen=new dz(this.context),this.add(this.screen)}update(i){this.updateWorldMatrix(!0,!1),this.rotationX.update(i),this.rotationY.update(i),this.rotationZ.update(i),this.free.update(i),this.screen.update(i),this.scale.setScalar(1);const s=this.context.getTarget();s!=null&&(s.getWorldScale(BM),this.scale.divide(BM)),this.scale.multiplyScalar(Nv(this,i,this.fixed??!0,this.size??1))}bind(i){const s=this.rotationX.bind(16711680,i),l=this.rotationY.bind(65280,i),c=this.rotationZ.bind(255,i),d=this.screen.bind(i),h=this.free.bind(i);return()=>{s==null||s(),l==null||l(),c==null||c(),d==null||d(),h==null||h()}}}const pz=new Sn,mz=new Sn(0,0,Math.PI/2),gz=new Sn(0,-Math.PI/2,0);class vz extends Ga{constructor(i){super();ce(this,"xAxisHighlight");ce(this,"yAxisHighlight");ce(this,"zAxisHighlight");ce(this,"handles");ce(this,"context");this.context=new YO(this,i),this.xAxisHighlight=new H0(this.context,pz),this.add(this.xAxisHighlight),this.yAxisHighlight=new H0(this.context,mz),this.add(this.yAxisHighlight),this.zAxisHighlight=new H0(this.context,gz),this.add(this.zAxisHighlight)}set space(i){this.context.space=i}get space(){return this.context.space}update(i,s){var l;this.context.update(i),this.xAxisHighlight.update(),this.yAxisHighlight.update(),this.zAxisHighlight.update(),(l=this.handles)==null||l.update(s)}bind(i,s){const l=this.xAxisHighlight.bind("x"),c=this.yAxisHighlight.bind("y"),d=this.zAxisHighlight.bind("z");switch(i){case"rotate":this.handles=new hz(this.context);break;case"scale":this.handles=new oz(this.context);break;case"translate":this.handles=new nz(this.context);break}this.add(this.handles);const h=this.handles.bind(s);return()=>{this.handles!=null&&this.remove(this.handles),this.handles=void 0,h(),l(),c(),d()}}}new Re(0,0,1);new Re(0,1,0);new Re;new Re;new Sn;new Re;class _z{constructor(e){ce(this,"nativeEvent");ce(this,"NONE",0);ce(this,"CAPTURING_PHASE",1);ce(this,"AT_TARGET",2);ce(this,"BUBBLING_PHASE",3);ce(this,"relatedTarget",null);this.nativeEvent=e}get altKey(){return this.getFromNative("altKey",!1)}get button(){return this.getFromNative("button",0)}get buttons(){return this.getFromNative("buttons",0)}get clientX(){return this.getFromNative("clientX",0)}get clientY(){return this.getFromNative("clientY",0)}get ctrlKey(){return this.getFromNative("ctrlKey",!1)}get layerX(){return this.getFromNative("layerX",0)}get layerY(){return this.getFromNative("layerY",0)}get metaKey(){return this.getFromNative("metaKey",!1)}get movementX(){return this.getFromNative("movementX",0)}get movementY(){return this.getFromNative("movementY",0)}get offsetX(){return this.getFromNative("offsetX",0)}get offsetY(){return this.getFromNative("offsetY",0)}get pageX(){return this.getFromNative("pageX",0)}get pageY(){return this.getFromNative("pageY",0)}get screenX(){return this.getFromNative("screenX",0)}get screenY(){return this.getFromNative("screenY",0)}get shiftKey(){return this.getFromNative("shiftKey",!1)}get x(){return this.getFromNative("x",0)}get y(){return this.getFromNative("y",0)}get detail(){return this.getFromNative("detail",0)}get view(){return this.getFromNative("view",null)}get which(){return this.getFromNative("which",0)}get cancelBubble(){return this.getFromNative("cancelBubble",!1)}get composed(){return this.getFromNative("composed",!1)}get eventPhase(){return this.getFromNative("eventPhase",0)}get isTrusted(){return this.getFromNative("isTrusted",!1)}get returnValue(){return this.getFromNative("returnValue",!1)}get timeStamp(){return this.getFromNative("timeStamp",0)}get cancelable(){return this.getFromNative("cancelable",!1)}get defaultPrevented(){return this.getFromNative("defaultPrevented",!1)}getFromNative(e,i){return e in this.nativeEvent?this.nativeEvent[e]:i}}const Y0=new Re;class ui extends _z{constructor(i,s,l,c,d,h,p=d.object,m=p,_={stopped:!s,stoppedImmediate:!1}){super(l);ce(this,"type");ce(this,"bubbles");ce(this,"internalPointer");ce(this,"intersection");ce(this,"camera");ce(this,"currentObject");ce(this,"object");ce(this,"propagationState");ce(this,"_pointer");ce(this,"_ray");ce(this,"_intersections",[]);ce(this,"_unprojectedPoint");this.type=i,this.bubbles=s,this.internalPointer=c,this.intersection=d,this.camera=h,this.currentObject=p,this.object=m,this.propagationState=_}get pointerId(){return this.internalPointer.id}get pointerType(){return this.internalPointer.type}get pointerState(){return this.internalPointer.state}get distance(){return this.intersection.distance}get distanceToRay(){return this.intersection.distanceToRay}get point(){return this.intersection.point}get index(){return this.intersection.index}get face(){return this.intersection.face}get faceIndex(){return this.intersection.faceIndex}get uv(){return this.intersection.uv}get uv1(){return this.intersection.uv1}get normal(){return this.intersection.normal}get instanceId(){return this.intersection.instanceId}get pointOnLine(){return this.intersection.pointOnLine}get batchId(){return this.intersection.batchId}get pointerPosition(){return this.intersection.pointerPosition}get pointerQuaternion(){return this.intersection.pointerQuaternion}get pointOnFace(){return this.intersection.pointOnFace}get localPoint(){return this.intersection.localPoint}get details(){return this.intersection.details}get target(){return this.object}get currentTarget(){return this.currentObject}get eventObject(){return this.currentObject}get srcElement(){return this.currentObject}get pointer(){return this._pointer==null&&(Y0.copy(this.intersection.point).project(this.camera),this._pointer=new hi(Y0.x,Y0.y)),this._pointer}get ray(){if(this._ray!=null)return this._ray;switch(this.intersection.details.type){case"screen-ray":case"ray":case"sphere":return this._ray=new ig(this.intersection.pointerPosition,new Re(0,0,-1).applyQuaternion(this.intersection.pointerQuaternion));case"lines":return this._ray=new ig(this.intersection.details.line.start,this.intersection.details.line.end.clone().sub(this.intersection.details.line.start).normalize())}}get intersections(){return this._intersections==null&&(this._intersections=[{...this.intersection,eventObject:this.currentObject}]),this._intersections}get unprojectedPoint(){if(this._unprojectedPoint==null){const i=this.pointer;this._unprojectedPoint=new Re(i.x,i.y,0).unproject(this.camera)}return this._unprojectedPoint}get stopped(){return this.propagationState.stoppedImmediate||this.propagationState.stopped}get stoppedImmediate(){return this.propagationState.stoppedImmediate}get delta(){throw new Error("not supported")}stopPropagation(){this.propagationState.stopped=!0}stopImmediatePropagation(){this.propagationState.stoppedImmediate=!0}retarget(i){return new ui(this.type,this.bubbles,this.nativeEvent,this.internalPointer,this.intersection,this.camera,i,this.target,this.propagationState)}}class Kd extends ui{get deltaX(){return this.nativeEvent.deltaX}get deltaY(){return this.nativeEvent.deltaY}get deltaZ(){return this.nativeEvent.deltaZ}constructor(e,i,s,l,c,d){super("wheel",!0,e,i,s,l,c,d)}retarget(e){return new Kd(this.nativeEvent,this.internalPointer,this.intersection,this.camera,e,this.target)}}function Si(a){uT(a,a.currentObject)}function uT(a,e){if(e==null)return;const i=yz(e,a.type);if(i!=null&&i.length>0){const s=a.retarget(e),l=i.length;for(let c=0;c<l&&!s.stoppedImmediate;c++)i[c](s)}a.stopped||uT(a,e.parent)}const fT={click:"onClick",contextmenu:"onContextMenu",dblclick:"onDoubleClick",pointercancel:"onPointerCancel",pointerdown:"onPointerDown",pointerenter:"onPointerEnter",pointerleave:"onPointerLeave",pointermove:"onPointerMove",pointerout:"onPointerOut",pointerover:"onPointerOver",pointerup:"onPointerUp",wheel:"onWheel"},xz=Object.keys(fT);function yz(a,e){var s;if(a._listeners!=null&&e in a._listeners)return a._listeners[e];let i;if(a.isVoidObject&&e==="click"&&((s=a.parent)==null?void 0:s.__r3f)!=null&&(i=a.parent.__r3f.root.getState().onPointerMissed),a.__r3f!=null&&(i=a.__r3f.handlers[fT[e]]),i!=null)return[i]}const Sz=1e10,Mz=new sb(Sz),HM=new Map;function bz(a){let e=HM.get(a);return e==null&&(e=new yn(Mz),e.isVoidObject=!0,e.parent=a,e.pointerEventsOrder=-1/0,HM.set(a,e)),e}function Ez(a,e,i){var l;const s=e.normal??((l=e.face)==null?void 0:l.normal);return s==null?!1:(a.setFromNormalAndCoplanarPoint(s,e.localPoint),a.applyMatrix4(i),!0)}function Tz(a,e,i){if(e==="none"||e==="listener"&&!a)return!1;if(i==="all")return!0;if(typeof i=="function")return({id:c,type:d,state:h})=>i(c,d,h);let s,l;return"deny"in i?(l=!0,s=i.deny):(l=!1,s=i.allow),Array.isArray(s)?c=>GM(s.includes(c.type),l):c=>GM(s===c.type,l)}function GM(a,e){return e?!a:a}function dT(a,e,i,s=!1,l,c,d){const h=s||Az(a,e),p=e.pointerEvents??l,m=p??e.defaultPointerEvents??"listener",_=e.pointerEventsType??c??"all",g=e.pointerEventsOrder??d??0,v=Tz(h,m,_),S=i.length;if(S===1)(v===!0||typeof v=="function"&&v(i[0]))&&Z0(i[0],e,m,_,g);else if(v===!0)for(let y=0;y<S;y++)Z0(i[y],e,m,_,g);else if(typeof v=="function")for(let y=0;y<S;y++){const M=i[y];v(M)&&Z0(M,e,m,_,g)}if(e.children.length===0||e.intersectChildren===!1)return;const b=e.interactableDescendants??e.children,C=b.length;for(let y=0;y<C;y++)dT(a,b[y],i,h,p,_,g)}function Az(a,e){var l;if(e.ancestorsHaveListeners||a==="pointer"&&e.ancestorsHavePointerListeners||a==="wheel"&&e.ancestorsHaveWheelListeners||e.__r3f!=null&&((l=e.__r3f)==null?void 0:l.eventCount)>0&&(a==="wheel"&&e.__r3f.handlers.onWheel!=null||a==="pointer"&&Object.keys(e.__r3f.handlers).some(c=>c!="onWheel")))return!0;if(e._listeners==null)return!1;if(a==="wheel"){const c=e._listeners.wheel;return c!=null&&c.length>0}const i=Object.entries(e._listeners),s=i.length;for(let c=0;c<s;c++){const d=i[c];if(d[0]!=="wheel"&&xz.includes(d[0])&&d[1]!=null&&d[1].length>0)return!0}return!1}function Z0({intersector:a,options:e},i,s,l,c){var d;((d=e.filter)==null?void 0:d.call(e,i,s,l,c))!==!1&&a.executeIntersection(i,c)}function wz(a,e,{customSort:i=Rz}={},s){let l,c,d;const h=a.length;for(let p=0;p<h;p++){const m=a[p],_=e==null?void 0:e[p];(l==null||i(m,_,l,c)<0)&&(d=p,l=m,c=_)}return d}function Rz(a,e=0,i,s=0){return e!=s?s-e:a.distance-i.distance}const VM=1e7;function Cz(a,e,i,s,l,c=0){const d=e.direction.clone().multiplyScalar(VM),h=VM;return{distance:h+c,object:bz(a),point:d,normal:e.origin.clone().sub(d).normalize(),details:i(d,h),pointerPosition:s,pointerQuaternion:l,pointOnFace:d,localPoint:d}}function Dz(a,e,i){for(;i>0;)a.push(e),--i}const tu=Symbol("buttonsDownTime"),$0=Symbol("buttonsClickTime");globalThis.pointerEventspointerMap??(globalThis.pointerEventspointerMap=new Map);xu.prototype.setPointerCapture=function(a){var e;(e=Lv(a))==null||e.setCapture(this)};xu.prototype.releasePointerCapture=function(a){const e=Lv(a);e==null||!e.hasCaptured(this)||e.setCapture(void 0)};xu.prototype.hasPointerCapture=function(a){var e;return((e=Lv(a))==null?void 0:e.hasCaptured(this))??!1};function Lv(a){var e;return(e=globalThis.pointerEventspointerMap)==null?void 0:e.get(a)}class Nz{constructor(e,i,s,l,c,d,h,p,m={}){ce(this,"id");ce(this,"type");ce(this,"state");ce(this,"intersector");ce(this,"getCamera");ce(this,"onMoveCommited");ce(this,"parentSetPointerCapture");ce(this,"parentReleasePointerCapture");ce(this,"options");ce(this,"prevIntersection");ce(this,"intersection");ce(this,"prevEnabled",!0);ce(this,"enabled",!0);ce(this,"wheelIntersection");ce(this,"pointerEntered",[]);ce(this,"pointerEnteredHelper",[]);ce(this,"pointerCapture");ce(this,"buttonsDownTime",new Map);ce(this,"buttonsDown",new Set);ce(this,"wasMoved",!1);ce(this,"onFirstMove",[]);var _;this.id=e,this.type=i,this.state=s,this.intersector=l,this.getCamera=c,this.onMoveCommited=d,this.parentSetPointerCapture=h,this.parentReleasePointerCapture=p,this.options=m,(_=globalThis.pointerEventspointerMap)==null||_.set(e,this)}getPointerCapture(){return this.pointerCapture}hasCaptured(e){var i;return((i=this.pointerCapture)==null?void 0:i.object)===e}setCapture(e){var i,s;((i=this.pointerCapture)==null?void 0:i.object)!==e&&(this.clearPointerCapture(),e!=null&&this.intersection!=null&&(this.pointerCapture={object:e,intersection:this.intersection},(s=this.parentSetPointerCapture)==null||s.call(this)))}getButtonsDown(){return this.buttonsDown}getIntersection(){return this.intersection}getEnabled(){return this.enabled}setEnabled(e,i,s=!0){this.enabled!==e&&(!e&&this.pointerCapture!=null&&this.clearPointerCapture(),this.enabled=e,s&&this.commit(i,!1))}computeIntersection(e,i,s){return this.pointerCapture!=null?this.intersector.intersectPointerCapture(this.pointerCapture,s):(this.intersector.startIntersection(s),dT(e,i,[this]),this.intersector.finalizeIntersection(i))}setIntersection(e){this.intersection=e}commit(e,i){var p;const s=this.getCamera(),l=this.prevEnabled?this.prevIntersection:void 0,c=this.enabled?this.intersection:void 0;l!=null&&l.object!=(c==null?void 0:c.object)&&Si(new ui("pointerout",!0,e,this,l,s));const d=this.pointerEntered;this.pointerEntered=[],this.pointerEnteredHelper.length=0,hT(c==null?void 0:c.object,this.pointerEntered,d,this.pointerEnteredHelper);const h=d.length;for(let m=0;m<h;m++){const _=d[m];Si(new ui("pointerleave",!1,e,this,l,s,_))}c!=null&&(l==null?void 0:l.object)!=c.object&&Si(new ui("pointerover",!0,e,this,c,s));for(let m=this.pointerEnteredHelper.length-1;m>=0;m--){const _=this.pointerEnteredHelper[m];Si(new ui("pointerenter",!1,e,this,c,s,_))}if(i&&c!=null&&Si(new ui("pointermove",!0,e,this,c,s)),this.prevIntersection=this.intersection,this.prevEnabled=this.enabled,!this.wasMoved&&this.intersector.isReady()){this.wasMoved=!0;const m=this.onFirstMove.length;for(let _=0;_<m;_++)this.onFirstMove[_](s);this.onFirstMove.length=0}(p=this.onMoveCommited)==null||p.call(this,this)}move(e,i){this.intersection=this.computeIntersection("pointer",e,i),this.commit(i,!0)}over(e,i){this.wasMoved||(this.intersection=this.computeIntersection("pointer",e,i),this.commit(i,!1))}emitMove(e){this.intersection!=null&&Si(new ui("pointermove",!0,e,this,this.intersection,this.getCamera()))}down(e){if(this.buttonsDown.add(e.button),!this.enabled)return;if(!this.wasMoved){this.onFirstMove.push(this.down.bind(this,e));return}if(this.intersection==null)return;Si(new ui("pointerdown",!0,e,this,this.intersection,this.getCamera()));const{object:i}=this.intersection;i[tu]??(i[tu]=new Map),i[tu].set(e.button,e.timeStamp),this.buttonsDownTime.set(e.button,e.timeStamp)}up(e){if(this.buttonsDown.delete(e.button),!this.enabled)return;if(!this.wasMoved){this.onFirstMove.push(this.up.bind(this,e));return}if(this.intersection==null)return;const{clickThesholdMs:i,contextMenuButton:s=2,dblClickThresholdMs:l=500,clickThresholdMs:c=i??300}=this.options;this.clearPointerCapture();const d=Uz(this.buttonsDownTime,this.intersection.object[tu],e.button,e.timeStamp,c),h=this.getCamera();if(d&&e.button===s&&Si(new ui("contextmenu",!0,e,this,this.intersection,h)),Si(new ui("pointerup",!0,e,this,this.intersection,h)),!d||e.button===s)return;Si(new ui("click",!0,e,this,this.intersection,h));const{object:p}=this.intersection,m=p[$0]??(p[$0]=new Map),_=m.get(e.button);if(_==null||e.timeStamp-_>l){m.set(e.button,e.timeStamp);return}Si(new ui("dblclick",!0,e,this,this.intersection,h)),m.delete(e.button)}cancel(e){this.buttonsDown.clear(),this.buttonsDownTime.clear(),this.clearPointerCapture(),this.onFirstMove.length=0,!(!this.enabled||!this.wasMoved||this.intersection==null)&&Si(new ui("pointercancel",!0,e,this,this.intersection,this.getCamera()))}wheel(e,i,s=!1){if(!this.enabled)return;if(!this.wasMoved&&s){this.onFirstMove.push(this.wheel.bind(this,e,i,s));return}s||(this.wheelIntersection=this.computeIntersection("wheel",e,i));const l=s?this.intersection:this.wheelIntersection;l!=null&&Si(new Kd(i,this,l,this.getCamera()))}emitWheel(e,i=!1){if(!this.enabled)return;if(!this.wasMoved&&i){this.onFirstMove.push(this.emitWheel.bind(this,e,i));return}const s=i?this.intersection:this.wheelIntersection;s!=null&&Si(new Kd(e,this,s,this.getCamera()))}exit(e){(this.buttonsDown.size>0||this.pointerCapture!=null)&&this.cancel(e),this.wasMoved&&(this.intersection=void 0,this.commit(e,!1)),this.onFirstMove.length=0,this.wasMoved=!1}clearPointerCapture(){var e;this.pointerCapture!=null&&((e=this.parentReleasePointerCapture)==null||e.call(this),this.pointerCapture=void 0)}}function hT(a,e,i,s){if(a==null)return;const l=i.indexOf(a);l!=-1?i.splice(l,1):s.push(a),e.push(a),hT(a.parent,e,i,s)}function Uz(a,e,i,s,l){if(e==null)return!1;const c=e.get(i);return!(c==null||s-c>l||c!=a.get(i))}const nu=new ob,Q0=new ob,kM=new hi,XM=new hi,jM=new hi,K0=new Re,Lz=new Ii,Rd=new Re;function Pz(a,e,i){Rd.copy(e).applyMatrix4(Lz.copy(i.matrixWorld).invert());const s=i.geometry.attributes.uv;if(s==null||!(s instanceof Jw))return!1;let l;return Oz(i,(c,d,h)=>{i.getVertexPosition(c,nu.a),i.getVertexPosition(d,nu.b),i.getVertexPosition(h,nu.c);const p=nu.closestPointToPoint(Rd,K0).distanceTo(Rd);l!=null&&p>=l||(l=p,Q0.copy(nu),kM.fromBufferAttribute(s,c),XM.fromBufferAttribute(s,d),jM.fromBufferAttribute(s,h))}),l==null?!1:(Q0.closestPointToPoint(Rd,K0),Q0.getInterpolation(K0,kM,XM,jM,a),!0)}function Oz(a,e){const i=a.geometry.drawRange;if(a.geometry.index!=null){const d=a.geometry.index,h=Math.max(0,i.start),p=Math.min(d.count,i.start+i.count);for(let m=h;m<p;m+=3)e(d.getX(m),d.getX(m+1),d.getX(m+2));return}const s=a.geometry.attributes.position;if(s==null)return;const l=Math.max(0,i.start),c=Math.min(s.count,i.start+i.count);for(let d=l;d<c;d+=3)e(d,d+1,d+2)}new Ii;new e2;new Re;new oo;new ig;new hi;new Re(0,0,0),new Re(0,0,1);const qM=new Ii,zz=new Re;new Re(0,0,-1);new oo;const WM=new hi,Iz=new Re;class Fz{constructor(e,i){ce(this,"prepareTransformation");ce(this,"options");ce(this,"raycaster",new t2);ce(this,"cameraQuaternion",new ln);ce(this,"fromPosition",new Re);ce(this,"fromQuaternion",new ln);ce(this,"coords",new hi);ce(this,"viewPlane",new oo);ce(this,"intersects",[]);ce(this,"pointerEventsOrders",[]);this.prepareTransformation=e,this.options=i}isReady(){return!0}intersectPointerCapture({intersection:e,object:i},s){const l=e.details;if(l.type!="screen-ray")throw new Error(`unable to process a pointer capture of type "${e.details.type}" with a camera ray intersector`);if(!this.startIntersection(s))return e;this.viewPlane.constant-=l.distanceViewPlane;const c=this.raycaster.ray.intersectPlane(this.viewPlane,new Re);if(c==null)return e;e.object.updateWorldMatrix(!0,!1),Ez(this.viewPlane,e,e.object.matrixWorld);let d=e.uv;return e.object instanceof yn&&Pz(WM,c,e.object)&&(d=WM.clone()),{...e,details:{...l,direction:this.raycaster.ray.direction.clone(),screenPoint:this.coords.clone()},uv:d,object:i,point:c,pointOnFace:c,pointerPosition:this.raycaster.ray.origin.clone(),pointerQuaternion:this.cameraQuaternion.clone()}}startIntersection(e){const i=this.prepareTransformation(e,this.coords);return i==null?!1:(i.updateWorldMatrix(!0,!1),i.matrixWorld.decompose(this.fromPosition,this.fromQuaternion,zz),this.raycaster.setFromCamera(this.coords,i),this.viewPlane.setFromNormalAndCoplanarPoint(i.getWorldDirection(Iz),this.raycaster.ray.origin),!0)}executeIntersection(e,i){const s=this.intersects.length;e.raycast(this.raycaster,this.intersects),Dz(this.pointerEventsOrders,i,this.intersects.length-s)}finalizeIntersection(e){const i=this.fromPosition.clone(),s=this.cameraQuaternion.clone(),l=this.raycaster.ray.direction.clone(),c=wz(this.intersects,this.pointerEventsOrders,this.options),d=c==null?void 0:this.intersects[c];return this.intersects.length=0,this.pointerEventsOrders.length=0,d==null?Cz(e,this.raycaster.ray,(h,p)=>({type:"screen-ray",distanceViewPlane:p,screenPoint:this.coords.clone(),direction:l}),i,s):(d.object.updateWorldMatrix(!0,!1),qM.copy(d.object.matrixWorld).invert(),Object.assign(d,{details:{type:"screen-ray",distanceViewPlane:this.viewPlane.distanceToPoint(d.point),screenPoint:this.coords.clone(),direction:l},pointOnFace:d.point,pointerPosition:i,pointerQuaternion:s,localPoint:d.point.clone().applyMatrix4(qM)}))}}new Re;new hi;new Ii;new Re;new oo;new n2;new Re;new Re;new Re;new Re(1e-4,1e-4,1e-4);new Ii;let Bz=23412;function Hz(){return Bz++}function Gz(a,e,i){if(!(e instanceof globalThis.MouseEvent))return i.set(0,0);const{width:s,height:l,top:c,left:d}=a.getBoundingClientRect(),h=e.clientX-d,p=e.clientY-c;return i.set(h/s*2-1,-(p/l)*2+1)}function Vz(a,e,i,s){return kz(a,typeof e=="function"?e:()=>e,i,Gz.bind(null,a),l=>{try{a.setPointerCapture(l)}catch(c){if(!(c instanceof DOMException&&c.name==="NotFoundError"))throw c}},l=>{a.hasPointerCapture(l)&&a.releasePointerCapture(l)},{pointerTypePrefix:"screen-",...s})}function kz(a,e,i,s,l,c,d={}){const h=(d==null?void 0:d.forwardPointerCapture)??!0,p=new Map,m=d.pointerTypePrefix??"forward-",_=(E,O)=>{let V=p.get(E.pointerId);return V!=null||(V=new Nz(Hz(),`${m}${E.pointerType}`,E.pointerState,new Fz((F,Z)=>(s(F,Z),e()),d),e,void 0,h?l.bind(null,E.pointerId):void 0,h?c.bind(null,E.pointerId):void 0,d),O!="move"&&O!="wheel"&&(V.setIntersection(V.computeIntersection("pointer",i,E)),V.commit(E,!1)),p.set(E.pointerId,V)),V},g=new Map,v=new Map,S=[],b=[],C=(E,O,V)=>{switch(E){case"move":V.move(i,O);return;case"over":V.move(i,O);return;case"wheel":V.wheel(i,O);return;case"cancel":V.cancel(O);return;case"down":if(!YM(O))return;V.down(O);return;case"up":if(!YM(O))return;V.up(O);return;case"exit":v.delete(V),g.delete(V),V.exit(O);return}},y=(E,O)=>{const V=_(O,E);E==="move"&&v.set(V,O),E==="wheel"&&g.set(V,O),d.batchEvents??!0?b.push({type:E,event:O}):C(E,O,V)},M=y.bind(null,"move"),R=y.bind(null,"over"),I=y.bind(null,"cancel"),N=y.bind(null,"down"),k=y.bind(null,"up"),L=y.bind(null,"wheel"),P=y.bind(null,"exit");return a.addEventListener("pointermove",M),a.addEventListener("pointerover",R),a.addEventListener("pointercancel",I),a.addEventListener("pointerdown",N),a.addEventListener("pointerup",k),a.addEventListener("wheel",L),a.addEventListener("pointerleave",P),{destroy(){a.removeEventListener("pointermove",M),a.removeEventListener("pointerover",R),a.removeEventListener("pointercancel",I),a.removeEventListener("pointerdown",N),a.removeEventListener("pointerup",k),a.removeEventListener("wheel",L),a.removeEventListener("pointerleave",P),v.clear(),g.clear()},update(){const E=b.length;for(let O=0;O<E;O++){const{type:V,event:F}=b[O],Z=_(F,V);if(V==="move"&&(S.push(Z),v.get(Z)!=F)){Z.emitMove(F);continue}if(V==="wheel"&&g.get(Z)!=F){Z.emitWheel(F);continue}C(V,F,Z)}if(b.length=0,d.intersectEveryFrame??!1)for(const[O,V]of v.entries())S.includes(O)||O.move(i,V);S.length=0}}}function YM(a){return a.button!=null}new hi;new Re;new Re;new Re;new hi;new hi;new Re;new Re;new hi;new hi;new hi;new hi;new Re;new Re;const Xz=2;class jz{constructor(e){var i;this.xrDevice=e,this.combinedCameraPosition=new ue,this.isPointerLocked=!1,this.vec3=new ue,this.quat=new va,this.quatB=new va,this.quatInv=new va,this.quatMouse=new va,this.euler=new gs,this.keyState={ShiftLeft:!1,KeyW:!1,KeyA:!1,KeyS:!1,KeyD:!1,ArrowUp:!1,ArrowDown:!1},this.lastTime=0,this.preferredConnectedGazeMode="head-locked",this.gazeCommitHand="right",this.gazePointerId=null,this.gazeHeadsetDragActive=!1,this.gazeLastPointer={x:0,y:0},this.gazeForward=new ue(0,0,-1),this.gazeDirection=new ue,this.gazeQuaternion=new va,this.isInProgrammaticMode=!1,this.interactionsEnabled=!0,this.scene=new fD,this.gazeMode=!((i=e.gaze)===null||i===void 0)&&i.connected?"head-locked":"off",this.camera=new Ki(50,window.innerWidth/window.innerHeight,.1,40),this.playerRig=new Al,this.cameraRig=new Al,this.scene.add(this.playerRig),this.playerRig.add(this.cameraRig),this.cameraRig.position.fromArray(e.position.vec3),this.cameraRig.quaternion.fromArray(e.quaternion.quat),this.cameraRig.add(this.camera),this.camera.position.x-=e.ipd/2;const s=new qa(new Cv(.25,.27,32),new Rv({color:16777215,side:yr}));s.rotateX(-Math.PI/2),this.scene.add(s),this.renderer=new wO({alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.renderer.domElement.style.position="fixed",this.renderer.domElement.style.top="50vh",this.renderer.domElement.style.left="50vw",this.renderer.domElement.style.transform="translate(-50%, -50%)",this.transformHandles=new Map,["left","right"].forEach(l=>{const c=new vz;c.scale.setScalar(.1),c.position.fromArray(e.controllers[l].position.vec3),c.quaternion.fromArray(e.controllers[l].quaternion.quat),this.cameraRig.attach(c),c.userData={defaultPosition:c.position.toArray(),defaultQuaternion:c.quaternion.toArray()},c.userData.setMode=d=>{var h,p;(p=(h=c.userData).modeCleanup)===null||p===void 0||p.call(h),c.userData.modeCleanup=c.bind(d),c.userData.mode=d},c.userData.setMode("translate"),c.space="local",this.transformHandles.set(l,c),c.addEventListener("click",()=>{c.userData.mode==="translate"?c.userData.setMode("rotate"):c.userData.setMode("translate")})}),window.transformHandles=this.transformHandles,this.mouseMoveHandler=l=>{if(!this.isPointerLocked||this.isInProgrammaticMode)return;const c=l.movementX||l.mozMovementX||l.webkitMovementX||0,d=l.movementY||l.mozMovementY||l.webkitMovementY||0;this.playerRig.rotation.y-=c*.002,this.cameraRig.rotation.x-=d*.002,e.quaternion.copy(this.cameraRig.getWorldQuaternion(this.quatMouse))},this.cameraRig.getWorldPosition(this.combinedCameraPosition),this.headsetDefaultPosition=this.cameraRig.position.clone(),this.headsetDefaultQuaternion=this.cameraRig.quaternion.clone(),this.forwardHtmlEvents=Vz(this.renderer.domElement,()=>this.camera,this.scene).update,this.pointerLockChangeHandlerBound=this.pointerLockChangeHandler.bind(this),this.gazePointerDownHandlerBound=this.gazePointerDownHandler.bind(this),this.gazePointerMoveHandlerBound=this.gazePointerMoveHandler.bind(this),this.gazePointerUpHandlerBound=this.gazePointerUpHandler.bind(this),this.gazeWheelHandlerBound=this.gazeWheelHandler.bind(this),this.gazeContextMenuHandlerBound=this.gazeContextMenuHandler.bind(this),this.windowBlurHandlerBound=()=>{this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1},this.documentVisibilityHandlerBound=()=>{document.visibilityState!=="visible"&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1)},this.keyDownHandlerBound=this.keyDownHandler.bind(this),this.keyUpHandlerBound=this.keyUpHandler.bind(this),document.addEventListener("pointerlockchange",this.pointerLockChangeHandlerBound,!1),document.addEventListener("mozpointerlockchange",this.pointerLockChangeHandlerBound,!1),document.addEventListener("webkitpointerlockchange",this.pointerLockChangeHandlerBound,!1),document.addEventListener("keydown",this.keyDownHandlerBound,!1),document.addEventListener("keyup",this.keyUpHandlerBound,!1),this.renderer.domElement.addEventListener("pointerdown",this.gazePointerDownHandlerBound),this.renderer.domElement.addEventListener("pointermove",this.gazePointerMoveHandlerBound),this.renderer.domElement.addEventListener("pointerup",this.gazePointerUpHandlerBound),this.renderer.domElement.addEventListener("pointercancel",this.gazePointerUpHandlerBound),this.renderer.domElement.addEventListener("wheel",this.gazeWheelHandlerBound,{passive:!1}),this.renderer.domElement.addEventListener("contextmenu",this.gazeContextMenuHandlerBound),window.addEventListener("blur",this.windowBlurHandlerBound),document.addEventListener("visibilitychange",this.documentVisibilityHandlerBound)}lockPointer(){this.isInProgrammaticMode||!this.interactionsEnabled||this.gazeMode==="cursor"||(this.renderer.domElement.requestPointerLock=this.renderer.domElement.requestPointerLock||this.renderer.domElement.mozRequestPointerLock||this.renderer.domElement.webkitRequestPointerLock,this.renderer.domElement.requestPointerLock())}pointerLockChangeHandler(){this.isPointerLocked=document.pointerLockElement===this.renderer.domElement||document.mozPointerLockElement===this.renderer.domElement||document.webkitPointerLockElement===this.renderer.domElement,this.isPointerLocked?document.addEventListener("mousemove",this.mouseMoveHandler,!1):document.removeEventListener("mousemove",this.mouseMoveHandler,!1)}get currentGazeMode(){return this.gazeMode}get currentGazeCommitHand(){return this.gazeCommitHand}applyGazeModePresentation(e){var i;this.gazeMode=e,e==="cursor"&&this.isPointerLocked&&((i=document.exitPointerLock)===null||i===void 0||i.call(document));const s=e==="cursor";this.renderer.domElement.style.cursor=s?"crosshair":"",this.renderer.domElement.style.touchAction=s?"none":"",this.setTransformHandleRoutingSuppressed(s)}setGazeMode(e){this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1;const i=this.xrDevice.gaze;if(!i){this.applyGazeModePresentation("off");return}e!=="off"&&(this.preferredConnectedGazeMode=e),i.connected=e!=="off",e==="head-locked"&&i.quaternion.set(0,0,0,1),this.applyGazeModePresentation(e)}setProgrammaticMode(e){const i=this.isInProgrammaticMode;if(this.isInProgrammaticMode=e,!i||e)return;this.syncFromDevice();const s=this.xrDevice.gaze,l=s!=null&&s.connected?this.preferredConnectedGazeMode:"off";l!==this.gazeMode&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.applyGazeModePresentation(l))}setGazeCommitHand(e){e!==this.gazeCommitHand&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.gazeCommitHand=e)}onSessionEnd(){this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1}setTransformHandleRoutingSuppressed(e){this.transformHandles.forEach(i=>{var s,l;e&&!i.userData.gazeSuppressed?((l=(s=i.userData).modeCleanup)===null||l===void 0||l.call(s),i.userData.modeCleanup=void 0,i.userData.gazeSuppressed=!0):!e&&i.userData.gazeSuppressed&&(i.userData.gazeSuppressed=!1,i.userData.setMode(i.userData.mode))})}gazeInteractionEnabled(){var e;return this.gazeMode==="cursor"&&!!(!((e=this.xrDevice.gaze)===null||e===void 0)&&e.connected)&&this.xrDevice.visibilityState==="visible"&&this.interactionsEnabled&&!this.isInProgrammaticMode&&!!this.xrDevice.activeSession}updateGazeFromPointer(e,i){if(!this.gazeInteractionEnabled()||this.gazeCommitActive)return;const s=this.renderer.domElement.getBoundingClientRect(),l=iC(e,i,s,this.xrDevice.stereoEnabled,this.xrDevice.fovy);this.gazeDirection.fromArray(l),this.gazeQuaternion.setFromUnitVectors(this.gazeForward,this.gazeDirection),this.xrDevice.gaze.quaternion.copy(this.gazeQuaternion)}beginGazeCommit(){if(this.gazeCommitActive||this.gazeCommitPendingRelease)return;const e=this.xrDevice.primaryInputMode,i=this.gazeCommitHand,s=e==="hand"?this.xrDevice.hands[i]:this.xrDevice.controllers[i];s!=null&&s.connected&&(this.writeGazeCommitValue({mode:e,handedness:i},1,!1),this.gazeCommitActive={mode:e,handedness:i})}writeGazeCommitValue(e,i,s){if(e.mode==="hand"){const l=this.xrDevice.hands[e.handedness];s?l==null||l.setPinchValueImmediate(i):l==null||l.updatePinchValue(i)}else{const l=this.xrDevice.controllers[e.handedness];s?l==null||l.setButtonValueImmediate("trigger",i):l==null||l.updateButtonValue("trigger",i)}}releaseGazeCommit(e){var i,s,l,c,d,h;const p=this.gazeCommitActive,m=(i=this.gazeCommitPendingRelease)===null||i===void 0?void 0:i.source,_=this.gazePointerId;if(this.gazePointerId=null,_!==null&&(!((l=(s=this.renderer.domElement).hasPointerCapture)===null||l===void 0)&&l.call(s,_))&&((d=(c=this.renderer.domElement).releasePointerCapture)===null||d===void 0||d.call(c,_)),e){const g=(h=this.gazeCommitPendingRelease)===null||h===void 0?void 0:h.queuedForFrame;this.gazeCommitPendingRelease=void 0,m&&!g&&this.writeGazeCommitValue(m,0,!1),p&&p!==m&&this.writeGazeCommitValue(p,0,!0),this.gazeCommitActive=void 0;return}p&&(this.gazeCommitPendingRelease={source:p,queuedForFrame:!1},this.gazeCommitActive=void 0)}schedulePendingGazeRelease(){const e=this.gazeCommitPendingRelease;e&&queueMicrotask(()=>{this.gazeCommitPendingRelease===e&&(e.queuedForFrame?this.gazeCommitPendingRelease=void 0:(this.writeGazeCommitValue(e.source,0,!1),e.queuedForFrame=!0))})}gazeCommitSourceIsActive(){const e=this.gazeCommitActive;if(!e||this.xrDevice.primaryInputMode!==e.mode)return!1;const i=e.mode==="hand"?this.xrDevice.hands[e.handedness]:this.xrDevice.controllers[e.handedness];return!!(i!=null&&i.connected)}moveCommitInput(e,i){const s=this.gazeCommitActive;if(!s)return;const l=this.transformHandles.get(s.handedness);if(!l)return;const c=this.renderer.domElement.getBoundingClientRect(),d=Math.max(.25,Math.abs(l.position.z)),h=2*Math.tan(this.xrDevice.fovy/2)*d/Math.max(c.height,1);l.position.x+=e*h,l.position.y-=i*h,this.syncDeviceTransforms()}moveCommitInputDepth(e){const i=this.gazeCommitActive;if(!i)return;const s=this.transformHandles.get(i.handedness);if(!s)return;const l=this.renderer.domElement.getBoundingClientRect(),c=Math.max(.25,Math.abs(s.position.z)),d=2*Math.tan(this.xrDevice.fovy/2)*c/Math.max(l.height,1);s.position.z-=e*d*.5,this.syncDeviceTransforms()}gazePointerDownHandler(e){var i,s;this.gazePointerId===null&&this.gazeInteractionEnabled()&&(e.button!==0&&e.button!==2||(e.preventDefault(),e.stopPropagation(),this.gazePointerId=e.pointerId,this.gazeLastPointer={x:e.clientX,y:e.clientY},(s=(i=this.renderer.domElement).setPointerCapture)===null||s===void 0||s.call(i,e.pointerId),e.button===0?(this.updateGazeFromPointer(e.clientX,e.clientY),this.beginGazeCommit()):this.gazeHeadsetDragActive=!0))}gazePointerMoveHandler(e){if(this.gazePointerId!==null&&this.gazePointerId!==e.pointerId)return;const i=e.clientX-this.gazeLastPointer.x,s=e.clientY-this.gazeLastPointer.y;if(this.gazeLastPointer={x:e.clientX,y:e.clientY},!!this.gazeInteractionEnabled()){if(this.gazeCommitActive){e.preventDefault(),this.moveCommitInput(i,s);return}if(this.gazeHeadsetDragActive){e.preventDefault(),this.playerRig.rotation.y-=i*.002,this.cameraRig.rotation.x-=s*.002,this.xrDevice.quaternion.copy(this.cameraRig.getWorldQuaternion(this.quatMouse));return}this.updateGazeFromPointer(e.clientX,e.clientY)}}gazePointerUpHandler(e){var i,s,l,c;this.gazePointerId===e.pointerId&&(this.gazeCommitActive&&this.releaseGazeCommit(!1),this.gazeHeadsetDragActive=!1,this.gazePointerId=null,!((s=(i=this.renderer.domElement).hasPointerCapture)===null||s===void 0)&&s.call(i,e.pointerId)&&((c=(l=this.renderer.domElement).releasePointerCapture)===null||c===void 0||c.call(l,e.pointerId)))}gazeWheelHandler(e){!this.gazeInteractionEnabled()||!this.gazeCommitActive||(e.preventDefault(),e.stopPropagation(),this.moveCommitInputDepth(e.deltaY))}gazeContextMenuHandler(e){this.gazeMode==="cursor"&&e.preventDefault()}resetInputTransform(e){const i=this.transformHandles.get(e);i&&(i.position.fromArray(i.userData.defaultPosition),i.quaternion.fromArray(i.userData.defaultQuaternion),this.syncDeviceTransforms())}keyDownHandler(e){const{keyState:i}=this;if(e.code in i&&(i[e.code]=!0),!this.isInProgrammaticMode){if(this.gazeMode==="cursor"&&e.code==="Space"){if(e.composedPath().some(l=>{if(typeof l!="object"||l===null)return!1;const c=l;return c.isContentEditable===!0||typeof c.tagName=="string"&&["A","BUTTON","INPUT","SELECT","TEXTAREA"].includes(c.tagName)}))return;e.preventDefault(),this.resetInputTransform(this.gazeCommitHand);return}i.ShiftLeft&&i.ArrowUp&&(this.cameraRig.position.y+=.05),i.ShiftLeft&&i.ArrowDown&&(this.cameraRig.position.y-=.05)}}keyUpHandler(e){const{keyState:i}=this;e.code in i&&(i[e.code]=!1)}movePlayerRig(e){const{playerRig:i,keyState:s,vec3:l}=this;l.set((s.KeyD?1:0)-(s.KeyA?1:0),0,(s.KeyS?1:0)-(s.KeyW?1:0)),l.lengthSq()>0&&s.ShiftLeft&&(l.normalize().multiplyScalar(Xz*e).applyQuaternion(i.quaternion),i.position.add(l))}resetDeviceTransforms(){const{playerRig:e,cameraRig:i,transformHandles:s}=this;i.position.copy(this.headsetDefaultPosition),i.quaternion.copy(this.headsetDefaultQuaternion),e.position.set(0,0,0),e.quaternion.set(0,0,0,1),s.forEach(l=>{l.position.fromArray(l.userData.defaultPosition),l.quaternion.fromArray(l.userData.defaultQuaternion)})}captureDefaultPose(){const e=this.cameraRig.getWorldPosition(this.vec3).toArray(),i=this.cameraRig.getWorldQuaternion(this.quat).toArray(),s={},l={};return this.transformHandles.forEach((c,d)=>{const h=c.getWorldPosition(this.vec3).toArray(),p=c.getWorldQuaternion(this.quat).toArray(),m={position:h,quaternion:p};s[d]=m,l[d]={position:[...h],quaternion:[...p]}}),{headset:{position:e,quaternion:i},controllers:s,hands:l}}applyDefaultPose(e){const{headset:i,controllers:s,hands:l}=e;this.headsetDefaultPosition.fromArray(i.position),this.headsetDefaultQuaternion.fromArray(i.quaternion),this.quatInv.copy(this.headsetDefaultQuaternion).invert(),this.transformHandles.forEach((c,d)=>{var h;const p=(h=s==null?void 0:s[d])!==null&&h!==void 0?h:l==null?void 0:l[d];p&&(this.vec3.fromArray(p.position).sub(this.headsetDefaultPosition).applyQuaternion(this.quatInv),this.quat.fromArray(p.quaternion).premultiply(this.quatInv),c.userData.defaultPosition=this.vec3.toArray(),c.userData.defaultQuaternion=this.quat.toArray())}),this.resetDeviceTransforms(),this.combinedCameraPosition.copy(this.headsetDefaultPosition)}syncDeviceTransforms(){const{xrDevice:e,cameraRig:i,transformHandles:s}=this;e.position.copy(i.getWorldPosition(this.vec3)),e.quaternion.copy(i.getWorldQuaternion(this.quat)),s.forEach((l,c)=>{const d=e.primaryInputMode==="controller"?e.controllers[c]:e.hands[c];d.position.copy(l.getWorldPosition(this.vec3)),d.quaternion.copy(l.getWorldQuaternion(this.quat))})}syncFromDevice(){const{xrDevice:e,playerRig:i,cameraRig:s,transformHandles:l}=this;this.syncGazeModeFromDevice();const c=e.position,d=e.quaternion;this.combinedCameraPosition.set(c.x,c.y,c.z),this.quatB.set(d.x,d.y,d.z,d.w),this.euler.setFromQuaternion(this.quatB,"YXZ"),i.position.set(c.x,0,c.z),i.rotation.set(0,this.euler.y,0),s.position.set(0,c.y,0),this.quat.setFromEuler(this.euler.set(0,this.euler.y,0,"YXZ")),s.quaternion.multiplyQuaternions(this.quat.invert(),this.quatB),i.updateMatrixWorld(!0),s.getWorldQuaternion(this.quatInv).invert(),l.forEach((h,p)=>{const m=e.primaryInputMode==="controller"?e.controllers[p]:e.hands[p],_=this.vec3.set(m.position.x,m.position.y,m.position.z);s.worldToLocal(_),h.position.copy(_),this.quatB.set(m.quaternion.x,m.quaternion.y,m.quaternion.z,m.quaternion.w),this.quatB.premultiply(this.quatInv),h.quaternion.copy(this.quatB)})}syncGazeModeFromDevice(){var e;const i=!((e=this.xrDevice.gaze)===null||e===void 0)&&e.connected?"head-locked":"off";i!==this.gazeMode&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.applyGazeModePresentation(i))}setInteractionsEnabled(e){this.interactionsEnabled=e,e||(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1),!e&&this.isPointerLocked&&document.exitPointerLock()}renderScene(e){this.gazeCommitActive&&(!this.gazeInteractionEnabled()||!this.gazeCommitSourceIsActive())&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1),this.schedulePendingGazeRelease();const i=this.xrDevice.fovy/Math.PI*180;let s=!1;this.camera.fov!==i&&(this.camera.fov=i,s=!0);const l=this.xrDevice.canvasDimensions;if(l){const d=this.renderer.domElement;(d.width!==l.width||d.height!==l.height)&&(this.camera.aspect=l.width/l.height,this.renderer.setSize(l.width,l.height),s=!0)}s&&this.camera.updateProjectionMatrix(),this.isInProgrammaticMode||(this.isPointerLocked?this.cameraRig.getWorldPosition(this.combinedCameraPosition):(this.cameraRig.position.y=this.combinedCameraPosition.y,this.playerRig.position.x=this.combinedCameraPosition.x,this.playerRig.position.z=this.combinedCameraPosition.z)),this.gazeMode!=="cursor"&&this.forwardHtmlEvents(),this.transformHandles.forEach((d,h)=>{const p=this.xrDevice.primaryInputMode==="controller"?this.xrDevice.controllers[h]:this.xrDevice.hands[h],m=!!(p!=null&&p.connected);d.visible=m&&!this.isPointerLocked&&!this.isInProgrammaticMode&&this.gazeMode!=="cursor",m&&d.update(e,this.camera)});const c=Math.min((e-this.lastTime)/1e3,.1);this.isInProgrammaticMode||(this.movePlayerRig(c),this.syncDeviceTransforms()),this.renderer.render(this.scene,this.camera),this.lastTime=e}get domElement(){return this.renderer.domElement}dispose(){this.releaseGazeCommit(!0),this.setTransformHandleRoutingSuppressed(!1),this.renderer.dispose(),document.removeEventListener("pointerlockchange",this.pointerLockChangeHandlerBound,!1),document.removeEventListener("mozpointerlockchange",this.pointerLockChangeHandlerBound,!1),document.removeEventListener("webkitpointerlockchange",this.pointerLockChangeHandlerBound,!1),document.removeEventListener("mousemove",this.mouseMoveHandler,!1),document.removeEventListener("keydown",this.keyDownHandlerBound,!1),document.removeEventListener("keyup",this.keyUpHandlerBound,!1),this.renderer.domElement.removeEventListener("pointerdown",this.gazePointerDownHandlerBound),this.renderer.domElement.removeEventListener("pointermove",this.gazePointerMoveHandlerBound),this.renderer.domElement.removeEventListener("pointerup",this.gazePointerUpHandlerBound),this.renderer.domElement.removeEventListener("pointercancel",this.gazePointerUpHandlerBound),this.renderer.domElement.removeEventListener("wheel",this.gazeWheelHandlerBound),this.renderer.domElement.removeEventListener("contextmenu",this.gazeContextMenuHandlerBound),window.removeEventListener("blur",this.windowBlurHandlerBound),document.removeEventListener("visibilitychange",this.documentVisibilityHandlerBound)}}const qz="2.8.0";var J0={exports:{}},iu={},eg={exports:{}},tg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ZM;function Wz(){return ZM||(ZM=1,function(a){function e(G,X){var Q=G.length;G.push(X);e:for(;0<Q;){var pe=Q-1>>>1,ge=G[pe];if(0<l(ge,X))G[pe]=X,G[Q]=ge,Q=pe;else break e}}function i(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var X=G[0],Q=G.pop();if(Q!==X){G[0]=Q;e:for(var pe=0,ge=G.length,Ee=ge>>>1;pe<Ee;){var Oe=2*(pe+1)-1,ct=G[Oe],H=Oe+1,fe=G[H];if(0>l(ct,Q))H<ge&&0>l(fe,ct)?(G[pe]=fe,G[H]=Q,pe=H):(G[pe]=ct,G[Oe]=Q,pe=Oe);else if(H<ge&&0>l(fe,Q))G[pe]=fe,G[H]=Q,pe=H;else break e}}return X}function l(G,X){var Q=G.sortIndex-X.sortIndex;return Q!==0?Q:G.id-X.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();a.unstable_now=function(){return d.now()-h}}var p=[],m=[],_=1,g=null,v=3,S=!1,b=!1,C=!1,y=!1,M=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function N(G){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=G)s(m),X.sortIndex=X.expirationTime,e(p,X);else break;X=i(m)}}function k(G){if(C=!1,N(G),!b)if(i(p)!==null)b=!0,L||(L=!0,Z());else{var X=i(m);X!==null&&q(k,X.startTime-G)}}var L=!1,P=-1,E=5,O=-1;function V(){return y?!0:!(a.unstable_now()-O<E)}function F(){if(y=!1,L){var G=a.unstable_now();O=G;var X=!0;try{e:{b=!1,C&&(C=!1,R(P),P=-1),S=!0;var Q=v;try{t:{for(N(G),g=i(p);g!==null&&!(g.expirationTime>G&&V());){var pe=g.callback;if(typeof pe=="function"){g.callback=null,v=g.priorityLevel;var ge=pe(g.expirationTime<=G);if(G=a.unstable_now(),typeof ge=="function"){g.callback=ge,N(G),X=!0;break t}g===i(p)&&s(p),N(G)}else s(p);g=i(p)}if(g!==null)X=!0;else{var Ee=i(m);Ee!==null&&q(k,Ee.startTime-G),X=!1}}break e}finally{g=null,v=Q,S=!1}X=void 0}}finally{X?Z():L=!1}}}var Z;if(typeof I=="function")Z=function(){I(F)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,he=te.port2;te.port1.onmessage=F,Z=function(){he.postMessage(null)}}else Z=function(){M(F,0)};function q(G,X){P=M(function(){G(a.unstable_now())},X)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(G){G.callback=null},a.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<G?Math.floor(1e3/G):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_next=function(G){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var Q=v;v=X;try{return G()}finally{v=Q}},a.unstable_requestPaint=function(){y=!0},a.unstable_runWithPriority=function(G,X){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var Q=v;v=G;try{return X()}finally{v=Q}},a.unstable_scheduleCallback=function(G,X,Q){var pe=a.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?pe+Q:pe):Q=pe,G){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=Q+ge,G={id:_++,callback:X,priorityLevel:G,startTime:Q,expirationTime:ge,sortIndex:-1},Q>pe?(G.sortIndex=Q,e(m,G),i(p)===null&&G===i(m)&&(C?(R(P),P=-1):C=!0,q(k,Q-pe))):(G.sortIndex=ge,e(p,G),b||S||(b=!0,L||(L=!0,Z()))),G},a.unstable_shouldYield=V,a.unstable_wrapCallback=function(G){var X=v;return function(){var Q=v;v=X;try{return G.apply(this,arguments)}finally{v=Q}}}}(tg)),tg}var $M;function Yz(){return $M||($M=1,eg.exports=Wz()),eg.exports}var ng={exports:{}},$n={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var QM;function Zz(){if(QM)return $n;QM=1;var a=cv();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,g,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:_,containerInfo:g,implementation:v}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return $n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,$n.browser=function(_){return{$$typeof:c,_reason:_}},$n.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(_,g,null,v)},$n.flushSync=function(_){var g=p.T,v=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=v,s.d.f()}},$n.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},$n.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},$n.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,S=m(v,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:S,integrity:b,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},$n.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},$n.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,S=m(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},$n.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},$n.requestFormReset=function(_){s.d.r(_)},$n.unstable_batchedUpdates=function(_,g){return _(g)},$n.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},$n.useFormStatus=function(){return p.H.useHostTransitionStatus()},$n.version="19.3.1",$n}var KM;function $z(){if(KM)return ng.exports;KM=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),ng.exports=Zz(),ng.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var JM;function Qz(){if(JM)return iu;JM=1;var a=Yz(),e=cv(),i=$z();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,r=n;r&&!r.alternate;)n=r,n.flags&4098&&(t=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var r=t,o=n;;){var u=r.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===r)return p(u),t;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=f;else{for(var x=!1,A=u.child;A;){if(A===r){x=!0,r=u,o=f;break}if(A===o){x=!0,o=u,r=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===r){x=!0,r=f,o=u;break}if(A===o){x=!0,o=f,r=u;break}A=A.sibling}if(!x)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,r,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,r,o,u,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],r=v(t);return r===null||C(n,t,r.child,{foundSelf:!1}),n}function C(t,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&C(t,n,r.child,o))return!0;r=r.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,R=null;function I(t,n,r){return t===r?!0:t===n?(M=t,!0):!1}function N(t,n,r){return t===r?(R=t,!1):t===n?(R!==null&&(M=t),!0):!1}function k(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var f=n;f;f=r(f))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)n=r(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=r(t),n=r(n)}return null}var P=Object.assign,E=Symbol.for("react.element"),O=Symbol.for("react.transitional.element"),V=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),te=Symbol.for("react.profiler"),he=Symbol.for("react.consumer"),q=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),Ee=Symbol.for("react.activity"),Oe=Symbol.for("react.legacy_hidden"),ct=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),fe=Symbol.for("react.recoverable"),ee=Symbol.iterator;function me(t){return t===null||typeof t!="object"?null:(t=ee&&t[ee]||t["@@iterator"],typeof t=="function"?t:null)}var de=Symbol.for("react.client.reference");function Ue(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===de?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case te:return"Profiler";case Z:return"StrictMode";case X:return"Suspense";case Q:return"SuspenseList";case Ee:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case V:return"Portal";case q:return t.displayName||"Context";case he:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return n=t.displayName||null,n!==null?n:Ue(t.type)||"Memo";case ge:n=t._payload,t=t._init;try{return Ue(t(n))}catch{}}return null}var Ce=Array.isArray,be=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pt={pending:!1,data:null,method:null,action:null},zt=[],Bt=-1;function dt(t){return{current:t}}function Nt(t){0>Bt||(t.current=zt[Bt],zt[Bt]=null,Bt--)}function ut(t,n){Bt++,zt[Bt]=t.current,t.current=n}var cn=dt(null),z=dt(null),mt=dt(null),Qe=dt(null);function ft(t,n){switch(ut(mt,n),ut(z,t),ut(cn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Qy(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Qy(n),t=Ky(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(cn),ut(cn,t)}function Te(){Nt(cn),Nt(z),Nt(mt)}function Ht(t){var n=t.memoizedState;n!==null&&(Yo._currentValue=n.memoizedState,ut(Qe,t)),n=cn.current;var r=Ky(n,t.type);n!==r&&(ut(z,t),ut(cn,r))}function D(t){z.current===t&&(Nt(cn),Nt(z)),Qe.current===t&&(Nt(Qe),Yo._currentValue=pt)}var T,ne;function _e(t){if(T===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);T=n&&n[1]||"",ne=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+T+t+ne}var Ae=!1;function Le(t,n){if(!t||Ae)return"";Ae=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ye=function(){throw Error()};if(Object.defineProperty(ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ye,[])}catch(Be){var $=Be}Reflect.construct(t,[],ye)}else{try{ye.call()}catch(Be){$=Be}ye=!1;try{var re=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ye=!0,new t}finally{ye&&(re!==void 0?Object.defineProperty(t.prototype,"props",re):delete t.prototype.props)}}}else{try{throw Error()}catch(Be){$=Be}(ye=t())&&typeof ye.catch=="function"&&ye.catch(function(){})}}catch(Be){if(Be&&$&&typeof Be.stack=="string")return[Be.stack,$.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var B=x.split(`
`),J=A.split(`
`);for(u=o=0;o<B.length&&!B[o].includes("DetermineComponentFrameRoot");)o++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(o===B.length||u===J.length)for(o=B.length-1,u=J.length-1;1<=o&&0<=u&&B[o]!==J[u];)u--;for(;1<=o&&0<=u;o--,u--)if(B[o]!==J[u]){if(o!==1||u!==1)do if(o--,u--,0>u||B[o]!==J[u]){var le=`
`+B[o].replace(" at new "," at ");return t.displayName&&le.includes("<anonymous>")&&(le=le.replace("<anonymous>",t.displayName)),le}while(1<=o&&0<=u);break}}}finally{Ae=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?_e(r):""}function Fe(t,n){switch(t.tag){case 26:case 27:case 5:return _e(t.type);case 16:return _e("Lazy");case 13:return t.child!==n&&n!==null?_e("Suspense Fallback"):_e("Suspense");case 19:return _e("SuspenseList");case 0:case 15:return Le(t.type,!1);case 11:return Le(t.type.render,!1);case 1:return Le(t.type,!0);case 31:return _e("Activity");case 30:return _e("ViewTransition");default:return""}}function ve(t){try{var n="",r=null;do n+=Fe(t,r),r=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Me=Object.prototype.hasOwnProperty,Ge=a.unstable_scheduleCallback,We=a.unstable_cancelCallback,ze=a.unstable_shouldYield,Pe=a.unstable_requestPaint,st=a.unstable_now,St=a.unstable_getCurrentPriorityLevel,Gt=a.unstable_ImmediatePriority,W=a.unstable_UserBlockingPriority,De=a.unstable_NormalPriority,Se=a.unstable_LowPriority,je=a.unstable_IdlePriority,Ie=a.log,we=a.unstable_setDisableYieldValue,et=null,lt=null;function $t(t){if(typeof Ie=="function"&&we(t),lt&&typeof lt.setStrictMode=="function")try{lt.setStrictMode(et,t)}catch{}}var bt=Math.clz32?Math.clz32:Vl,na=Math.log,Fi=Math.LN2;function Vl(t){return t>>>=0,t===0?32:31-(na(t)/Fi|0)|0}var co=256,vs=262144,_s=4194304;function ii(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Tr(t,n,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~f,o!==0?u=ii(o):(x&=A,x!==0?u=ii(x):r||(r=A&~t,r!==0&&(u=ii(r))))):(A=o&~f,A!==0?u=ii(A):x!==0?u=ii(x):r||(r=o&~t,r!==0&&(u=ii(r)))),u===0?0:n!==0&&n!==u&&!(n&f)&&(f=u&-u,r=n&-n,f>=r||f===32&&(r&4194048)!==0)?n:u}function Ar(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function kl(t,n){n&8&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var o=31-bt(r),u=1<<o;n|=t[o],r&=~u}return n}function uo(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xl(){var t=_s;return _s<<=1,!(_s&62914560)&&(_s=4194304),t}function wr(t){for(var n=[],r=0;31>r;r++)n.push(t);return n}function Rr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function bu(t,n,r,o,u,f){var x=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var A=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(r=x&~r;0<r;){var le=31-bt(r),ye=1<<le;A[le]=0,B[le]=-1;var $=J[le];if($!==null)for(J[le]=null,le=0;le<$.length;le++){var re=$[le];re!==null&&(re.lane&=-536870913)}r&=~ye}o!==0&&Eu(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Eu(t,n,r){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-bt(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function Tu(t,n){var r=t.entangledLanes|=n;for(t=t.entanglements;r;){var o=31-bt(r),u=1<<o;u&n|t[o]&n&&(t[o]|=n),r&=~u}}function Au(t,n){var r=n&-n;return r=r&42?1:jl(r),r&(t.suspendedLanes|n)?0:r}function jl(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ql(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function wu(){var t=Xe.p;return t!==0?t:(t=window.event,t===void 0?32:OS(t.type))}function Ru(t,n){var r=Xe.p;try{return Xe.p=t,n()}finally{Xe.p=r}}var w=Math.random().toString(36).slice(2),Y="__reactFiber$"+w,se="__reactProps$"+w,ae="__reactContainer$"+w,oe="__reactEvents$"+w,Ve="__reactListeners$"+w,Ze="__reactHandles$"+w,He="__reactResources$"+w,Je="__reactMarker$"+w,it="__reactLoad$"+w;function gt(t){delete t[Y],delete t[se],delete t[Ve],delete t[Ze]}function vt(t){var n;if(n=t[Y])return n;for(var r=t.parentNode;r;){if(n=r[ae]||r[Y]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(t=mS(t);t!==null;){if(r=t[Y])return r;t=mS(t)}return n}t=r,r=t.parentNode}return null}function nt(t){if(t=t[Y]||t[ae]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Xt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function rn(t){var n=t[He];return n||(n=t[He]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function At(t){t[Je]=!0}function Qt(t){t[it]=void 0}var Un=new Set,Ye={};function Mn(t,n){Rt(t,n),Rt(t+"Capture",n)}function Rt(t,n){for(Ye[t]=n,t=0;t<n.length;t++)Un.add(n[t])}var pi=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ei={},ia={};function Cr(t){return Me.call(ia,t)?!0:Me.call(Ei,t)?!1:pi.test(t)?ia[t]=!0:(Ei[t]=!0,!1)}var at=!1;function pn(){var t=at;return at=!1,t}function Ti(t,n,r){if(Cr(n))if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,r)}}function Wt(t,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,r)}}function Bn(t,n,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(n,r,o)}}function Tn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Wl(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pT(t,n,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){r=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(x){r=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function mh(t){if(!t._valueTracker){var n=Wl(t)?"checked":"value";t._valueTracker=pT(t,n,""+t[n])}}function Bv(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return t&&(o=Wl(t)?t.checked?"true":"false":t.value),t=o,t!==r?(n.setValue(t),!0):!1}var mT=/[\n"\\]/g;function Bi(t){return t.replace(mT,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gh(t,n,r,o,u,f,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Tn(n)):t.value!==""+Tn(n)&&(t.value=""+Tn(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?vh(t,Tn(t.value)):vh(t,Tn(n)):r!=null?vh(t,Tn(r)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Tn(A):t.removeAttribute("name")}function Hv(t,n,r,o,u,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||r!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){mh(t);return}r=r!=null?""+Tn(r):"",n=n!=null?""+Tn(n):r,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),mh(t)}function vh(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function fo(t,n,r,o){if(t=t.options,n){n={};for(var u=0;u<r.length;u++)n["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=n.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+Tn(r),n=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Gv(t,n,r){if(n!=null&&(n=""+Tn(n),n!==t.value&&(t.value=n),r==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=r!=null?""+Tn(r):""}function Vv(t,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(s(92));if(Ce(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=Tn(n),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),mh(t)}function ho(t,n){if(n){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=n;return}}t.textContent=n}var gT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function kv(t,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,r):typeof r!="number"||r===0||gT.has(n)?n==="float"?t.cssFloat=r:t[n]=(""+r).trim():t[n]=r+"px"}function Xv(t,n,r){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",at=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&r[u]!==o&&(kv(t,u,o),at=!0)}else for(var f in n)n.hasOwnProperty(f)&&kv(t,f,n[f])}function _h(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_T=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cu(t){return _T.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ma(){}var xh=null;function yh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var po=null,mo=null;function jv(t){var n=nt(t);if(n&&(t=n.stateNode)){var r=t[se]||null;e:switch(t=n.stateNode,n.type){case"input":if(gh(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Bi(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==t&&o.form===t.form){var u=o[se]||null;if(!u)throw Error(s(90));gh(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===t.form&&Bv(o)}break e;case"textarea":Gv(t,r.value,r.defaultValue);break e;case"select":n=r.value,n!=null&&fo(t,!!r.multiple,n,!1)}}}var Sh=!1;function qv(t,n,r){if(Sh)return t(n,r);Sh=!0;try{var o=t(n);return o}finally{if(Sh=!1,(po!==null||mo!==null)&&(Df(),po&&(n=po,t=mo,mo=po=null,jv(n),t)))for(n=0;n<t.length;n++)jv(t[n])}}function Yl(t,n){var r=t.stateNode;if(r===null)return null;var o=r[se]||null;if(o===null)return null;r=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(s(231,n,typeof r));return r}var Za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mh=!1;if(Za)try{var Zl={};Object.defineProperty(Zl,"passive",{get:function(){Mh=!0}}),window.addEventListener("test",Zl,Zl),window.removeEventListener("test",Zl,Zl)}catch{Mh=!1}var Dr=null,bh=null,Du=null;function Wv(){if(Du)return Du;var t,n=bh,r=n.length,o,u="value"in Dr?Dr.value:Dr.textContent,f=u.length;for(t=0;t<r&&n[t]===u[t];t++);var x=r-t;for(o=1;o<=x&&n[r-o]===u[f-o];o++);return Du=u.slice(t,1<o?1-o:void 0)}function Nu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Uu(){return!0}function Yv(){return!1}function ai(t){function n(r,o,u,f,x){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(r=t[A],this[A]=r?r(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Uu:Yv,this.isPropagationStopped=Yv,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),n}var Nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lu=ai(Nr),$l=P({},Nr,{view:0,detail:0}),xT=ai($l),Eh,Th,Ql,Pu=P({},$l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ql&&(Ql&&t.type==="mousemove"?(Eh=t.screenX-Ql.screenX,Th=t.screenY-Ql.screenY):Th=Eh=0,Ql=t),Eh)},movementY:function(t){return"movementY"in t?t.movementY:Th}}),Zv=ai(Pu),yT=P({},Pu,{dataTransfer:0}),ST=ai(yT),MT=P({},$l,{relatedTarget:0}),Ah=ai(MT),bT=P({},Nr,{animationName:0,elapsedTime:0,pseudoElement:0}),ET=ai(bT),TT=P({},Nr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),AT=ai(TT),wT=P({},Nr,{data:0}),$v=ai(wT),RT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},CT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function NT(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=DT[t])?!!n[t]:!1}function wh(){return NT}var UT=P({},$l,{key:function(t){if(t.key){var n=RT[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?CT[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wh,charCode:function(t){return t.type==="keypress"?Nu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),LT=ai(UT),PT=P({},Pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qv=ai(PT),OT=P({},Nr,{submitter:0}),zT=ai(OT),IT=P({},$l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wh}),FT=ai(IT),BT=P({},Nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),HT=ai(BT),GT=P({},Pu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),VT=ai(GT),kT=P({},Nr,{newState:0,oldState:0,source:0}),XT=ai(kT),jT=[9,13,27,32],Rh=Za&&"CompositionEvent"in window,Kl=null;Za&&"documentMode"in document&&(Kl=document.documentMode);var qT=Za&&"TextEvent"in window&&!Kl,Kv=Za&&(!Rh||Kl&&8<Kl&&11>=Kl),Jv=" ",e_=!1;function t_(t,n){switch(t){case"keyup":return jT.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var go=!1;function WT(t,n){switch(t){case"compositionend":return n_(n);case"keypress":return n.which!==32?null:(e_=!0,Jv);case"textInput":return t=n.data,t===Jv&&e_?null:t;default:return null}}function YT(t,n){if(go)return t==="compositionend"||!Rh&&t_(t,n)?(t=Wv(),Du=bh=Dr=null,go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kv&&n.locale!=="ko"?null:n.data;default:return null}}var ZT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function i_(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ZT[t.type]:n==="textarea"}function a_(t,n,r,o){po?mo?mo.push(o):mo=[o]:po=o,n=zf(n,"onChange"),0<n.length&&(r=new Lu("onChange","change",null,r,o),t.push({event:r,listeners:n}))}var Jl=null,ec=null;function $T(t){jy(t,0)}function Ou(t){var n=Xt(t);if(Bv(n))return t}function r_(t,n){if(t==="change")return n}var s_=!1;if(Za){var Ch;if(Za){var Dh="oninput"in document;if(!Dh){var o_=document.createElement("div");o_.setAttribute("oninput","return;"),Dh=typeof o_.oninput=="function"}Ch=Dh}else Ch=!1;s_=Ch&&(!document.documentMode||9<document.documentMode)}function l_(){Jl&&(Jl.detachEvent("onpropertychange",c_),ec=Jl=null)}function c_(t){if(t.propertyName==="value"&&Ou(ec)){var n=[];a_(n,ec,t,yh(t)),qv($T,n)}}function QT(t,n,r){t==="focusin"?(l_(),Jl=n,ec=r,Jl.attachEvent("onpropertychange",c_)):t==="focusout"&&l_()}function KT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ou(ec)}function JT(t,n){if(t==="click")return Ou(n)}function eA(t,n){if(t==="input"||t==="change")return Ou(n)}function tA(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Ai=typeof Object.is=="function"?Object.is:tA;function tc(t,n){if(Ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var r=Object.keys(t),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!Me.call(n,u)||!Ai(t[u],n[u]))return!1}return!0}function Nh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function u_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function f_(t,n){var r=u_(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=n&&o>=n)return{node:r,offset:n-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=u_(r)}}function d_(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?d_(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function h_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Nh(t.document);n instanceof t.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)t=n.contentWindow;else break;n=Nh(t.document)}return n}function Uh(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var nA=Za&&"documentMode"in document&&11>=document.documentMode,vo=null,Lh=null,nc=null,Ph=!1;function p_(t,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Ph||vo==null||vo!==Nh(o)||(o=vo,"selectionStart"in o&&Uh(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),nc&&tc(nc,o)||(nc=o,o=zf(Lh,"onSelect"),0<o.length&&(n=new Lu("onSelect","select",null,n,r),t.push({event:n,listeners:o}),n.target=vo)))}function xs(t,n){var r={};return r[t.toLowerCase()]=n.toLowerCase(),r["Webkit"+t]="webkit"+n,r["Moz"+t]="moz"+n,r}var _o={animationend:xs("Animation","AnimationEnd"),animationiteration:xs("Animation","AnimationIteration"),animationstart:xs("Animation","AnimationStart"),transitionrun:xs("Transition","TransitionRun"),transitionstart:xs("Transition","TransitionStart"),transitioncancel:xs("Transition","TransitionCancel"),transitionend:xs("Transition","TransitionEnd")},Oh={},m_={};Za&&(m_=document.createElement("div").style,"AnimationEvent"in window||(delete _o.animationend.animation,delete _o.animationiteration.animation,delete _o.animationstart.animation),"TransitionEvent"in window||delete _o.transitionend.transition);function ys(t){if(Oh[t])return Oh[t];if(!_o[t])return t;var n=_o[t],r;for(r in n)if(n.hasOwnProperty(r)&&r in m_)return Oh[t]=n[r];return t}var g_=ys("animationend"),v_=ys("animationiteration"),__=ys("animationstart"),iA=ys("transitionrun"),aA=ys("transitionstart"),rA=ys("transitioncancel"),x_=ys("transitionend"),y_=new Map,zh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zh.push("scrollEnd");function aa(t,n){y_.set(t,n),Mn(n,[t])}var sA=0;function $a(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=la.identifierPrefix;var r=sA++;return t="_"+t+"t_"+r.toString(32)+"_",n.autoName=t}function S_(t){if(t==null||typeof t=="string")return t;var n=null,r=Fo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Qa(t,n){return t=S_(t),n=S_(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var zu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Hi=[],xo=0,Ih=0;function Iu(){for(var t=xo,n=Ih=xo=0;n<t;){var r=Hi[n];Hi[n++]=null;var o=Hi[n];Hi[n++]=null;var u=Hi[n];Hi[n++]=null;var f=Hi[n];if(Hi[n++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&M_(r,u,f)}}function Fu(t,n,r,o){Hi[xo++]=t,Hi[xo++]=n,Hi[xo++]=r,Hi[xo++]=o,Ih|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Fh(t,n,r,o){return Fu(t,n,r,o),Bu(t)}function Ss(t,n){return Fu(t,null,null,n),Bu(t)}function M_(t,n,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,f=t.return;f!==null;)f.childLanes|=r,o=f.alternate,o!==null&&(o.childLanes|=r),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-bt(r),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=r|536870912),f):null}function Bu(t){if(50<Ec)throw Ec=0,Cf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var yo={};function oA(t,n,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(t,n,r,o){return new oA(t,n,r,o)}function Bh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ka(t,n){var r=t.alternate;return r===null?(r=mi(t.tag,n,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=n,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,n=t.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function b_(t,n){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,n=r.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Hu(t,n,r,o,u,f){var x=0;if(o=t,typeof o=="function")Bh(o)&&(x=1);else if(typeof o=="string")x=Ow(t,r,cn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case Ee:return t=mi(31,r,n,u),t.elementType=Ee,t.lanes=f,t;case F:return Ms(r.children,u,f,n);case Z:x=8,u|=24;break;case te:return t=mi(12,r,n,u|2),t.elementType=te,t.lanes=f,t;case X:return t=mi(13,r,n,u),t.elementType=X,t.lanes=f,t;case Q:return t=mi(19,r,n,u),t.elementType=Q,t.lanes=f,t;case Oe:case H:return t=u|32,t=mi(30,r,n,t),t.elementType=H,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case q:x=10;break e;case he:x=9;break e;case G:x=11;break e;case pe:x=14;break e;case ge:x=16,o=null;break e}x=29,r=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=mi(x,r,n,u),n.elementType=t,n.type=o,n.lanes=f,n}function Ms(t,n,r,o){return t=mi(7,t,o,n),t.lanes=r,t}function Hh(t,n,r){return t=mi(6,t,null,n),t.lanes=r,t}function E_(t){var n=mi(18,null,null,0);return n.stateNode=t,n}function Gh(t,n,r){return n=mi(4,t.children!==null?t.children:[],t.key,n),n.lanes=r,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var T_=new WeakMap;function Gi(t,n){if(typeof t=="object"&&t!==null){var r=T_.get(t);return r!==void 0?r:(n={value:t,source:n,stack:ve(n)},T_.set(t,n),n)}return{value:t,source:n,stack:ve(n)}}var So=[],Mo=0,Gu=null,ic=0,Vi=[],ki=0,Ur=null,ba=1,Ea="";function Ja(t,n){So[Mo++]=ic,So[Mo++]=Gu,Gu=t,ic=n}function A_(t,n,r){Vi[ki++]=ba,Vi[ki++]=Ea,Vi[ki++]=Ur,Ur=t;var o=ba;t=Ea;var u=32-bt(o)-1;o&=~(1<<u),r+=1;var f=32-bt(n)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,ba=1<<32-bt(n)+u|r<<u|o,Ea=f+t}else ba=1<<f|r<<u|o,Ea=t}function Vu(t){t.return!==null&&(Ja(t,1),A_(t,1,0))}function Vh(t){for(;t===Gu;)Gu=So[--Mo],So[Mo]=null,ic=So[--Mo],So[Mo]=null;for(;t===Ur;)Ur=Vi[--ki],Vi[ki]=null,Ea=Vi[--ki],Vi[ki]=null,ba=Vi[--ki],Vi[ki]=null}function w_(t,n){Vi[ki++]=ba,Vi[ki++]=Ea,Vi[ki++]=Ur,ba=n.id,Ea=n.overflow,Ur=t}var Hn=null,fn=null,Ut=!1,Lr=null,Xi=!1,kh=Error(s(519));function Pr(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ac(Gi(n,t)),kh}function R_(t){var n=t.stateNode,r=t.type,o=t.memoizedProps;switch(n[Y]=t,n[se]=o,r){case"dialog":Ot("cancel",n),Ot("close",n);break;case"iframe":case"object":case"embed":Ot("load",n);break;case"video":case"audio":for(r=0;r<Ac.length;r++)Ot(Ac[r],n);break;case"source":Ot("error",n);break;case"img":case"image":case"link":Ot("error",n),Ot("load",n);break;case"details":Ot("toggle",n);break;case"input":Ot("invalid",n),Hv(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Ot("invalid",n);break;case"textarea":Ot("invalid",n),Vv(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||Zy(n.textContent,r)?(o.popover!=null&&(Ot("beforetoggle",n),Ot("toggle",n)),o.onScroll!=null&&Ot("scroll",n),o.onScrollEnd!=null&&Ot("scrollend",n),o.onClick!=null&&(n.onclick=Ma),n=!0):n=!1,n||Pr(t,!0)}function ku(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:Xi=!1;return;case 27:case 3:Xi=!0;return;default:Hn=Hn.return}}function bo(t){if(t!==Hn)return!1;if(!Ut)return ku(t),Ut=!0,!1;var n=t.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||xm(t.type,t.memoizedProps)),r=!r),r&&fn&&Pr(t),ku(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=pS(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=pS(t)}else n===27?(n=fn,$r(t.type)?(t=Rm,Rm=null,fn=t):fn=n):fn=Hn?qi(t.stateNode.nextSibling):null;return!0}function bs(){fn=Hn=null,Ut=!1}function Xh(){var t=Lr;return t!==null&&(_i===null?_i=t:_i.push.apply(_i,t),Lr=null),t}function ac(t){Lr===null?Lr=[t]:Lr.push(t)}var jh=dt(null),Es=null,er=null;function Or(t,n,r){ut(jh,n._currentValue),n._currentValue=r}function tr(t){t._currentValue=jh.current,Nt(jh)}function Xu(t,n,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===r)break;t=t.return}}function qh(t,n,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;e:for(;f!==null;){var A=f;f=u;for(var B=0;B<n.length;B++)if(A.context===n[B]){f.lanes|=r,A=f.alternate,A!==null&&(A.lanes|=r),Xu(f.return,r,t),o||(x=null);break e}f=A.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=r,f=x.alternate,f!==null&&(f.lanes|=r),Xu(x,r,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,x=u.alternate,x!==null&&(x.lanes|=r),Xu(u.return,r,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Ts(t,n,r,o){t=null;for(var u=n,f=!1;u!==null;){if(!f){if(u.flags&524288)f=!0;else if(u.flags&262144)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=u.type;Ai(u.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(u===Qe.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Yo):t=[Yo])}u=u.return}return t!==null&&qh(n,t,r,o),n.flags|=262144,t!==null}function ju(t){for(t=t.firstContext;t!==null;){if(!Ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Es=t,er=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function jn(t){return C_(Es,t)}function qu(t,n){return Es===null&&As(t),C_(t,n)}function C_(t,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},er===null){if(t===null)throw Error(s(308));er=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else er=er.next=n;return r}var lA=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(r){return r()})}},cA=a.unstable_scheduleCallback,uA=a.unstable_NormalPriority,An={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wh(){return{controller:new lA,data:new Map,refCount:0}}function rc(t){t.refCount--,t.refCount===0&&cA(uA,function(){t.controller.abort()})}function D_(t,n){if(t.pendingLanes&4194048){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];r.indexOf(o)===-1&&r.push(o)}}}var sc=null;function fA(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var oc=null,Yh=0,ws=0,Eo=null;function dA(t,n){if(oc===null){var r=oc=[];Yh=0,ws=um(),Eo={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Yh++,n.then(N_,N_),n}function N_(){if(--Yh===0&&(sc=null,oc!==null)){Eo!==null&&(Eo.status="fulfilled");var t=oc;oc=null,ws=0,Eo=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function hA(t,n){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<r.length;u++)(0,r[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var U_=be.S;be.S=function(t,n){if(Ey=st(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dA(t,n),sc!==null)for(var r=Vo;r!==null;)D_(r,sc),r=r.next;if(r=t.types,r!==null){for(var o=Vo;o!==null;)D_(o,r),o=o.next;if(ws!==0){o=sc,o===null&&(o=sc=[]);for(var u=0;u<r.length;u++){var f=r[u];o.indexOf(f)===-1&&o.push(f)}}}U_!==null&&U_(t,n)};var Rs=dt(null);function Zh(){var t=Rs.current;return t!==null?t:un.pooledCache}function Wu(t,n){n===null?ut(Rs,Rs.current):ut(Rs,n.pool)}function L_(){var t=Zh();return t===null?null:{parent:An._currentValue,pool:t}}var To=Error(s(460)),$h=Error(s(474)),Yu=Error(s(542)),Zu={then:function(){}};function P_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function O_(t,n,r){switch(r=t[r],r===void 0?t.push(n):r!==n&&(n.then(Ma,Ma),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,I_(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ma,Ma);else{if(t=un,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,I_(t),t}throw Ds=n,To}}function Cs(t){try{var n=t._init;return n(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Ds=r,To):r}}var Ds=null;function z_(){if(Ds===null)throw Error(s(459));var t=Ds;return Ds=null,t}function I_(t){if(t===To||t===Yu)throw Error(s(483))}var Ao=null,lc=0;function $u(t){var n=lc;return lc+=1,Ao===null&&(Ao=[]),O_(Ao,t,n)}function zr(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Qu(t,n){throw n.$$typeof===E?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function F_(t){function n(K,j){if(t){var ie=K.deletions;ie===null?(K.deletions=[j],K.flags|=16):ie.push(j)}}function r(K,j){if(!t)return null;for(;j!==null;)n(K,j),j=j.sibling;return null}function o(K){for(var j=new Map;K!==null;)K.key===null?j.set(K.index,K):j.set(K.key,K),K=K.sibling;return j}function u(K,j){return K=Ka(K,j),K.index=0,K.sibling=null,K}function f(K,j,ie){return K.index=ie,t?(ie=K.alternate,ie!==null?(ie=ie.index,ie<j?(K.flags|=2,j):ie):(K.flags|=134217730,j)):(K.flags|=1048576,j)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,j,ie,xe){return j===null||j.tag!==6?(j=Hh(ie,K.mode,xe),j.return=K,j):(j=u(j,ie),j.return=K,j)}function B(K,j,ie,xe){var $e=ie.type;return $e===F?(K=le(K,j,ie.props.children,xe,ie.key),zr(K,ie),K):j!==null&&(j.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ge&&Cs($e)===j.type)?(j=u(j,ie.props),zr(j,ie),j.return=K,j):(j=Hu(ie.type,ie.key,ie.props,null,K.mode,xe),zr(j,ie),j.return=K,j)}function J(K,j,ie,xe){return j===null||j.tag!==4||j.stateNode.containerInfo!==ie.containerInfo||j.stateNode.implementation!==ie.implementation?(j=Gh(ie,K.mode,xe),j.return=K,j):(j=u(j,ie.children||[]),j.return=K,j)}function le(K,j,ie,xe,$e){return j===null||j.tag!==7?(j=Ms(ie,K.mode,xe,$e),j.return=K,j):(j=u(j,ie),j.return=K,j)}function ye(K,j,ie){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Hh(""+j,K.mode,ie),j.return=K,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case O:return ie=Hu(j.type,j.key,j.props,null,K.mode,ie),zr(ie,j),ie.return=K,ie;case V:return j=Gh(j,K.mode,ie),j.return=K,j;case ge:return j=Cs(j),ye(K,j,ie)}if(Ce(j)||me(j))return j=Ms(j,K.mode,ie,null),j.return=K,j;if(typeof j.then=="function")return ye(K,$u(j),ie);if(j.$$typeof===q)return ye(K,qu(K,j),ie);Qu(K,j)}return null}function $(K,j,ie,xe){var $e=j!==null?j.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return $e!==null?null:A(K,j,""+ie,xe);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case O:return ie.key===$e?B(K,j,ie,xe):null;case V:return ie.key===$e?J(K,j,ie,xe):null;case ge:return ie=Cs(ie),$(K,j,ie,xe)}if(Ce(ie)||me(ie))return $e!==null?null:le(K,j,ie,xe,null);if(typeof ie.then=="function")return $(K,j,$u(ie),xe);if(ie.$$typeof===q)return $(K,j,qu(K,ie),xe);Qu(K,ie)}return null}function re(K,j,ie,xe,$e){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return K=K.get(ie)||null,A(j,K,""+xe,$e);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case O:return K=K.get(xe.key===null?ie:xe.key)||null,B(j,K,xe,$e);case V:return K=K.get(xe.key===null?ie:xe.key)||null,J(j,K,xe,$e);case ge:return xe=Cs(xe),re(K,j,ie,xe,$e)}if(Ce(xe)||me(xe))return K=K.get(ie)||null,le(j,K,xe,$e,null);if(typeof xe.then=="function")return re(K,j,ie,$u(xe),$e);if(xe.$$typeof===q)return re(K,j,ie,qu(j,xe),$e);Qu(j,xe)}return null}function Be(K,j,ie,xe){for(var $e=null,Ft=null,ot=j,ht=j=0,Cn=null;ot!==null&&ht<ie.length;ht++){ot.index>ht?(Cn=ot,ot=null):Cn=ot.sibling;var jt=$(K,ot,ie[ht],xe);if(jt===null){ot===null&&(ot=Cn);break}t&&ot&&jt.alternate===null&&n(K,ot),j=f(jt,j,ht),Ft===null?$e=jt:Ft.sibling=jt,Ft=jt,ot=Cn}if(ht===ie.length)return r(K,ot),Ut&&Ja(K,ht),$e;if(ot===null){for(;ht<ie.length;ht++)ot=ye(K,ie[ht],xe),ot!==null&&(j=f(ot,j,ht),Ft===null?$e=ot:Ft.sibling=ot,Ft=ot);return Ut&&Ja(K,ht),$e}for(ot=o(ot);ht<ie.length;ht++)Cn=re(ot,K,ht,ie[ht],xe),Cn!==null&&(t&&(jt=Cn.alternate,jt!==null&&ot.delete(jt.key===null?ht:jt.key)),j=f(Cn,j,ht),Ft===null?$e=Cn:Ft.sibling=Cn,Ft=Cn);return t&&ot.forEach(function(ts){return n(K,ts)}),Ut&&Ja(K,ht),$e}function tt(K,j,ie,xe){if(ie==null)throw Error(s(151));for(var $e=null,Ft=null,ot=j,ht=j=0,Cn=null,jt=ie.next();ot!==null&&!jt.done;ht++,jt=ie.next()){ot.index>ht?(Cn=ot,ot=null):Cn=ot.sibling;var ts=$(K,ot,jt.value,xe);if(ts===null){ot===null&&(ot=Cn);break}t&&ot&&ts.alternate===null&&n(K,ot),j=f(ts,j,ht),Ft===null?$e=ts:Ft.sibling=ts,Ft=ts,ot=Cn}if(jt.done)return r(K,ot),Ut&&Ja(K,ht),$e;if(ot===null){for(;!jt.done;ht++,jt=ie.next())jt=ye(K,jt.value,xe),jt!==null&&(j=f(jt,j,ht),Ft===null?$e=jt:Ft.sibling=jt,Ft=jt);return Ut&&Ja(K,ht),$e}for(ot=o(ot);!jt.done;ht++,jt=ie.next())jt=re(ot,K,ht,jt.value,xe),jt!==null&&(t&&(Cn=jt.alternate,Cn!==null&&ot.delete(Cn.key===null?ht:Cn.key)),j=f(jt,j,ht),Ft===null?$e=jt:Ft.sibling=jt,Ft=jt);return t&&ot.forEach(function(Ww){return n(K,Ww)}),Ut&&Ja(K,ht),$e}function Tt(K,j,ie,xe){if(typeof ie=="object"&&ie!==null&&ie.type===F&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case O:e:{for(var $e=ie.key;j!==null;){if(j.key===$e){if($e=ie.type,$e===F){if(j.tag===7){r(K,j.sibling),xe=u(j,ie.props.children),zr(xe,ie),xe.return=K,K=xe;break e}}else if(j.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ge&&Cs($e)===j.type){r(K,j.sibling),xe=u(j,ie.props),zr(xe,ie),xe.return=K,K=xe;break e}r(K,j);break}else n(K,j);j=j.sibling}ie.type===F?(xe=Ms(ie.props.children,K.mode,xe,ie.key),zr(xe,ie),xe.return=K,K=xe):(xe=Hu(ie.type,ie.key,ie.props,null,K.mode,xe),zr(xe,ie),xe.return=K,K=xe)}return x(K);case V:e:{for($e=ie.key;j!==null;){if(j.key===$e)if(j.tag===4&&j.stateNode.containerInfo===ie.containerInfo&&j.stateNode.implementation===ie.implementation){r(K,j.sibling),xe=u(j,ie.children||[]),xe.return=K,K=xe;break e}else{r(K,j);break}else n(K,j);j=j.sibling}xe=Gh(ie,K.mode,xe),xe.return=K,K=xe}return x(K);case ge:return ie=Cs(ie),Tt(K,j,ie,xe)}if(Ce(ie))return Be(K,j,ie,xe);if(me(ie)){if($e=me(ie),typeof $e!="function")throw Error(s(150));return ie=$e.call(ie),tt(K,j,ie,xe)}if(typeof ie.then=="function")return Tt(K,j,$u(ie),xe);if(ie.$$typeof===q)return Tt(K,j,qu(K,ie),xe);Qu(K,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,j!==null&&j.tag===6?(r(K,j.sibling),xe=u(j,ie),xe.return=K,K=xe):(r(K,j),xe=Hh(ie,K.mode,xe),xe.return=K,K=xe),x(K)):r(K,j)}return function(K,j,ie,xe){try{lc=0;var $e=Tt(K,j,ie,xe);return Ao=null,$e}catch(ot){if(ot===To||ot===Yu)throw ot;var Ft=mi(29,ot,null,K.mode);return Ft.lanes=xe,Ft.return=K,Ft}finally{}}}var Ns=F_(!0),B_=F_(!1),Ir=!1;function Qh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kh(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Br(t,n,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,Yt&2){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Bu(t),M_(t,null,r),n}return Fu(t,o,n,r),Bu(t)}function cc(t,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,Tu(t,r)}}function Jh(t,n){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,f=null;if(r=r.firstBaseUpdate,r!==null){do{var x={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,r=r.next}while(r!==null);f===null?u=f=n:f=f.next=n}else u=f=n;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=n:t.next=n,r.lastBaseUpdate=n}var ep=!1;function uc(){if(ep){var t=Eo;if(t!==null)throw t}}function fc(t,n,r,o){ep=!1;var u=t.updateQueue;Ir=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var B=A,J=B.next;B.next=null,x===null?f=J:x.next=J,x=B;var le=t.alternate;le!==null&&(le=le.updateQueue,A=le.lastBaseUpdate,A!==x&&(A===null?le.firstBaseUpdate=J:A.next=J,le.lastBaseUpdate=B))}if(f!==null){var ye=u.baseState;x=0,le=J=B=null,A=f;do{var $=A.lane&-536870913,re=$!==A.lane;if(re?(It&$)===$:(o&$)===$){$!==0&&$===ws&&(ep=!0),le!==null&&(le=le.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Be=t,tt=A;$=n;var Tt=r;switch(tt.tag){case 1:if(Be=tt.payload,typeof Be=="function"){ye=Be.call(Tt,ye,$);break e}ye=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=tt.payload,$=typeof Be=="function"?Be.call(Tt,ye,$):Be,$==null)break e;ye=P({},ye,$);break e;case 2:Ir=!0}}$=A.callback,$!==null&&(t.flags|=64,re&&(t.flags|=8192),re=u.callbacks,re===null?u.callbacks=[$]:re.push($))}else re={lane:$,tag:A.tag,payload:A.payload,callback:A.callback,next:null},le===null?(J=le=re,B=ye):le=le.next=re,x|=$;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;re=A,A=re.next,re.next=null,u.lastBaseUpdate=re,u.shared.pending=null}}while(!0);le===null&&(B=ye),u.baseState=B,u.firstBaseUpdate=J,u.lastBaseUpdate=le,f===null&&(u.shared.lanes=0),qr|=x,t.lanes=x,t.memoizedState=ye}}function H_(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function G_(t,n){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)H_(r[t],n)}var Hr=dt(null),Ku=dt(0);function V_(t,n){t=sr,ut(Ku,t),ut(Hr,n),sr=t|n.baseLanes}function tp(){ut(Ku,sr),ut(Hr,Hr.current)}function np(){sr=Ku.current,Nt(Hr),Nt(Ku)}var qn=dt(null),Kn=null;function Gr(t){var n=t.alternate;ut(Wn,Wn.current&1),ut(qn,t),Kn===null&&(n===null||Hr.current!==null||n.memoizedState!==null)&&(Kn=t)}function ip(t){ut(Wn,Wn.current),ut(qn,t),Kn===null&&(Kn=t)}function k_(t){t.tag===22?(ut(Wn,Wn.current),ut(qn,t),Kn===null&&(Kn=t)):Vr()}function Vr(){ut(Wn,Wn.current),ut(qn,qn.current)}function wi(t){Nt(qn),Kn===t&&(Kn=null),Nt(Wn)}var Wn=dt(0);function dc(t,n){ut(qn,qn.current),ut(Wn,n)}function ap(t){Nt(Wn),Nt(qn),Kn===t&&(Kn=null)}function Ju(t){for(var n=t;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Am(r)||wm(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var nr=0,Et=null,sn=null,wn=null,ef=!1,wo=!1,Us=!1,tf=0,hc=0,Ro=null,pA=0;function _n(){throw Error(s(321))}function rp(t,n){if(n===null)return!1;for(var r=0;r<n.length&&r<t.length;r++)if(!Ai(t[r],n[r]))return!1;return!0}function sp(t,n,r,o,u,f){return nr=f,Et=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,be.H=t===null||t.memoizedState===null?Ax:wx,Us=!1,f=r(o,u),Us=!1,wo&&(f=j_(n,r,o,u)),X_(t),f}function X_(t){be.H=cf;var n=sn!==null&&sn.next!==null;if(nr=0,wn=sn=Et=null,ef=!1,hc=0,Ro=null,n)throw Error(s(300));t===null||Rn||(t=t.dependencies,t!==null&&ju(t)&&(Rn=!0))}function j_(t,n,r,o){Et=t;var u=0;do{if(wo&&(Ro=null),hc=0,wo=!1,25<=u)throw Error(s(301));if(u+=1,wn=sn=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}be.H=MA,f=n(r,o)}while(wo);return f}function mA(){var t=be.H,n=t.useState()[0];return n=typeof n.then=="function"?pc(n):n,t=t.useState()[0],(sn!==null?sn.memoizedState:null)!==t&&(Et.flags|=1024),n}function op(){var t=tf!==0;return tf=0,t}function lp(t,n,r){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~r}function cp(t){if(ef){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ef=!1}nr=0,wn=sn=Et=null,wo=!1,hc=tf=0,Ro=null}function ri(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wn===null?Et.memoizedState=wn=t:wn=wn.next=t,wn}function bn(){if(sn===null){var t=Et.alternate;t=t!==null?t.memoizedState:null}else t=sn.next;var n=wn===null?Et.memoizedState:wn.next;if(n!==null)wn=n,sn=t;else{if(t===null)throw Et.alternate===null?Error(s(467)):Error(s(310));sn=t,t={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},wn===null?Et.memoizedState=wn=t:wn=wn.next=t}return wn}function nf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pc(t){var n=hc;return hc+=1,Ro===null&&(Ro=[]),t=O_(Ro,t,n),n=Et,(wn===null?n.memoizedState:wn.next)===null&&(n=n.alternate,be.H=n===null||n.memoizedState===null?Ax:wx),t}function af(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pc(t);if(t.$$typeof===fe)return;if(t.$$typeof===q)return jn(t)}throw Error(s(438,String(t)))}function up(t){var n=null,r=Et.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=Et.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=nf(),Et.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(t),o=0;o<t;o++)r[o]=ct;return n.index++,r}function ir(t,n){return typeof n=="function"?n(t):n}function rf(t){var n=bn();return fp(n,sn,t)}function fp(t,n,r){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var A=x=null,B=null,J=n,le=!1;do{var ye=J.lane&-536870913;if(ye!==J.lane?(It&ye)===ye:(nr&ye)===ye){var $=J.revertLane;if($===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),ye===ws&&(le=!0);else if((nr&$)===$){J=J.next,$===ws&&(le=!0);continue}else ye={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(A=B=ye,x=f):B=B.next=ye,Et.lanes|=$,qr|=$;ye=J.action,Us&&r(f,ye),f=J.hasEagerState?J.eagerState:r(f,ye)}else $={lane:ye,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(A=B=$,x=f):B=B.next=$,Et.lanes|=ye,qr|=ye;J=J.next}while(J!==null&&J!==n);if(B===null?x=f:B.next=A,!Ai(f,t.memoizedState)&&(Rn=!0,le&&(r=Eo,r!==null)))throw r;t.memoizedState=f,t.baseState=x,t.baseQueue=B,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function dp(t){var n=bn(),r=n.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,f=n.memoizedState;if(u!==null){r.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);Ai(f,n.memoizedState)||(Rn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),r.lastRenderedState=f}return[f,o]}function q_(t,n,r){var o=Et,u=bn(),f=Ut;if(f){if(r===void 0)throw Error(s(407));r=r()}else r=n();var x=!Ai((sn||u).memoizedState,r);if(x&&(u.memoizedState=r,Rn=!0),u=u.queue,mp(Z_.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||x||wn!==null&&(wn.memoizedState.tag&1)!==0,Co(t?9:8,{destroy:void 0},Y_.bind(null,o,u,r,n),null),t){if(o.flags|=2048,un===null)throw Error(s(349));f||nr&127||W_(o,n,r)}return r}function W_(t,n,r){t.flags|=16384,t={getSnapshot:n,value:r},n=Et.updateQueue,n===null?(n=nf(),Et.updateQueue=n,n.stores=[t]):(r=n.stores,r===null?n.stores=[t]:r.push(t))}function Y_(t,n,r,o){n.value=r,n.getSnapshot=o,$_(n)&&Q_(t)}function Z_(t,n,r){return r(function(){$_(n)&&Q_(t)})}function $_(t){var n=t.getSnapshot;t=t.value;try{var r=n();return!Ai(t,r)}catch{return!0}}function Q_(t){var n=Ss(t,2);n!==null&&xi(n,t,2)}function hp(t){var n=ri();if(typeof t=="function"){var r=t;if(t=r(),Us){$t(!0);try{r()}finally{$t(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:t},n}function K_(t,n,r,o){return t.baseState=r,fp(t,sn,typeof o=="function"?o:ir)}function gA(t,n,r,o,u){if(lf(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};be.T!==null?r(!0):f.isTransition=!1,o(f),r=n.pending,r===null?(f.next=n.pending=f,J_(n,f)):(f.next=r.next,n.pending=r.next=f)}}function J_(t,n){var r=n.action,o=n.payload,u=t.state;if(n.isTransition){var f=be.T,x={};x.types=f!==null?f.types:null,be.T=x;try{var A=r(u,o),B=be.S;B!==null&&B(x,A),ex(t,n,A)}catch(J){pp(t,n,J)}finally{f!==null&&x.types!==null&&(f.types=x.types),be.T=f}}else try{f=r(u,o),ex(t,n,f)}catch(J){pp(t,n,J)}}function ex(t,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){tx(t,n,o)},function(o){return pp(t,n,o)}):tx(t,n,r)}function tx(t,n,r){n.status="fulfilled",n.value=r,nx(n),t.state=r,n=t.pending,n!==null&&(r=n.next,r===n?t.pending=null:(r=r.next,n.next=r,J_(t,r)))}function pp(t,n,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,nx(n),n=n.next;while(n!==o)}t.action=null}function nx(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function ix(t,n){return n}function ax(t,n){if(Ut){var r=un.formState;if(r!==null){e:{var o=Et;if(Ut){if(fn){t:{for(var u=fn,f=Xi;u.nodeType!==8;){if(!f){u=null;break t}if(u=qi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){fn=qi(u.nextSibling),o=u.data==="F!";break e}}Pr(o)}o=!1}o&&(n=r[0])}}return r=ri(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ix,lastRenderedState:n},r.queue=o,r=bx.bind(null,Et,o),o.dispatch=r,o=hp(!1),f=yp.bind(null,Et,!1,o.queue),o=ri(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,r=gA.bind(null,Et,u,f,r),u.dispatch=r,o.memoizedState=t,[n,r,!1]}function rx(t){var n=bn();return sx(n,sn,t)}function sx(t,n,r){if(n=fp(t,n,ix)[0],t=rf(ir)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=pc(n)}catch(x){throw x===To?Yu:x}else o=n;n=bn();var u=n.queue,f=u.dispatch;return r!==n.memoizedState&&(Et.flags|=2048,Co(9,{destroy:void 0},vA.bind(null,u,r),null)),[o,f,t]}function vA(t,n){t.action=n}function ox(t){var n=bn(),r=sn;if(r!==null)return sx(n,r,t);bn(),n=n.memoizedState,r=bn();var o=r.queue.dispatch;return r.memoizedState=t,[n,o,!1]}function Co(t,n,r,o){return t={tag:t,create:r,deps:o,inst:n,next:null},n=Et.updateQueue,n===null&&(n=nf(),Et.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,n.lastEffect=t),t}function lx(){return bn().memoizedState}function sf(t,n,r,o){var u=ri();Et.flags|=t,u.memoizedState=Co(1|n,{destroy:void 0},r,o===void 0?null:o)}function of(t,n,r,o){var u=bn();o=o===void 0?null:o;var f=u.memoizedState.inst;sn!==null&&o!==null&&rp(o,sn.memoizedState.deps)?u.memoizedState=Co(n,f,r,o):(Et.flags|=t,u.memoizedState=Co(1|n,f,r,o))}function cx(t,n){sf(8390656,8,t,n)}function mp(t,n){of(2048,8,t,n)}function _A(t){Et.flags|=4;var n=Et.updateQueue;if(n===null)n=nf(),Et.updateQueue=n,n.events=[t];else{var r=n.events;r===null?n.events=[t]:r.push(t)}}function ux(t){var n=bn().memoizedState;return _A({ref:n,nextImpl:t}),function(){if(Yt&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function fx(t,n){return of(4,2,t,n)}function dx(t,n){return of(4,4,t,n)}function hx(t,n){if(typeof n=="function"){t=t();var r=n(t);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function px(t,n,r){r=r!=null?r.concat([t]):null,of(4,4,hx.bind(null,n,t),r)}function gp(){}function mx(t,n){var r=bn();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&rp(n,o[1])?o[0]:(r.memoizedState=[t,n],t)}function gx(t,n){var r=bn();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&rp(n,o[1]))return o[0];if(o=t(),Us){$t(!0);try{t()}finally{$t(!1)}}return r.memoizedState=[o,n],o}function vp(t,n,r){return r===void 0||nr&1073741824&&!(It&261930)?t.memoizedState=n:(t.memoizedState=r,t=Ay(),Et.lanes|=t,qr|=t,r)}function vx(t,n,r,o){return Ai(r,n)?r:Hr.current!==null?(t=vp(t,r,o),Ai(t,n)||(Rn=!0),t):!(nr&106)||nr&1073741824&&!(It&261930)?(Rn=!0,t.memoizedState=r):(t=Ay(),Et.lanes|=t,qr|=t,n)}function _x(t,n,r,o,u){var f=Xe.p;Xe.p=f!==0&&8>f?f:8;var x=be.T,A={};A.types=x!==null?x.types:null,be.T=A,yp(t,!1,n,r);try{var B=u(),J=be.S;if(J!==null&&J(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var le=hA(B,o);mc(t,n,le,Ni(t))}else mc(t,n,o,Ni(t))}catch(ye){mc(t,n,{then:function(){},status:"rejected",reason:ye},Ni())}finally{Xe.p=f,x!==null&&A.types!==null&&(x.types=A.types),be.T=x}}function xA(){}function _p(t,n,r,o){if(t.tag!==5)throw Error(s(476));var u=xx(t).queue;_x(t,u,n,pt,r===null?xA:function(){return yx(t),r(o)})}function xx(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:pt,baseState:pt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:pt},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:r},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function yx(t){var n=xx(t);n.next===null&&(n=t.alternate.memoizedState),mc(t,n.next.queue,{},Ni())}function xp(){return jn(Yo)}function Sx(){return bn().memoizedState}function Mx(){return bn().memoizedState}function yA(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var r=Ni();t=Fr(r);var o=Br(n,t,r);o!==null&&(xi(o,n,r),cc(o,n,r)),n={cache:Wh()},t.payload=n;return}n=n.return}}function SA(t,n,r){var o=Ni();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lf(t)?Ex(n,r):(r=Fh(t,n,r,o),r!==null&&(xi(r,t,o),Tx(r,n,o)))}function bx(t,n,r){var o=Ni();mc(t,n,r,o)}function mc(t,n,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(lf(t))Ex(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,r);if(u.hasEagerState=!0,u.eagerState=A,Ai(A,x))return Fu(t,n,u,0),un===null&&Iu(),!1}catch{}finally{}if(r=Fh(t,n,u,o),r!==null)return xi(r,t,o),Tx(r,n,o),!0}return!1}function yp(t,n,r,o){if(o={lane:2,revertLane:um(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},lf(t)){if(n)throw Error(s(479))}else n=Fh(t,r,o,2),n!==null&&xi(n,t,2)}function lf(t){var n=t.alternate;return t===Et||n!==null&&n===Et}function Ex(t,n){wo=ef=!0;var r=t.pending;r===null?n.next=n:(n.next=r.next,r.next=n),t.pending=n}function Tx(t,n,r){if(r&4194048){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,Tu(t,r)}}var cf={readContext:jn,use:af,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useLayoutEffect:_n,useInsertionEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useSyncExternalStore:_n,useId:_n,useHostTransitionStatus:_n,useFormState:_n,useActionState:_n,useOptimistic:_n,useMemoCache:_n,useCacheRefresh:_n,useEffectEvent:_n},Ax={readContext:jn,use:af,useCallback:function(t,n){return ri().memoizedState=[t,n===void 0?null:n],t},useContext:jn,useEffect:cx,useImperativeHandle:function(t,n,r){r=r!=null?r.concat([t]):null,sf(4194308,4,hx.bind(null,n,t),r)},useLayoutEffect:function(t,n){return sf(4194308,4,t,n)},useInsertionEffect:function(t,n){sf(4,2,t,n)},useMemo:function(t,n){var r=ri();n=n===void 0?null:n;var o=t();if(Us){$t(!0);try{t()}finally{$t(!1)}}return r.memoizedState=[o,n],o},useReducer:function(t,n,r){var o=ri();if(r!==void 0){var u=r(n);if(Us){$t(!0);try{r(n)}finally{$t(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=SA.bind(null,Et,t),[o.memoizedState,t]},useRef:function(t){var n=ri();return t={current:t},n.memoizedState=t},useState:function(t){t=hp(t);var n=t.queue,r=bx.bind(null,Et,n);return n.dispatch=r,[t.memoizedState,r]},useDebugValue:gp,useDeferredValue:function(t,n){var r=ri();return vp(r,t,n)},useTransition:function(){var t=hp(!1);return t=_x.bind(null,Et,t.queue,!0,!1),ri().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,r){var o=Et,u=ri();if(Ut){if(r===void 0)throw Error(s(407));r=r()}else{if(r=n(),un===null)throw Error(s(349));It&127||W_(o,n,r)}u.memoizedState=r;var f={value:r,getSnapshot:n};return u.queue=f,cx(Z_.bind(null,o,f,t),[t]),o.flags|=2048,Co(9,{destroy:void 0},Y_.bind(null,o,f,r,n),null),r},useId:function(){var t=ri(),n=un.identifierPrefix;if(Ut){var r=Ea,o=ba;r=(o&~(1<<32-bt(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=tf++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=pA++,n="_"+n+"r_"+r.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:xp,useFormState:ax,useActionState:ax,useOptimistic:function(t){var n=ri();n.memoizedState=n.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=yp.bind(null,Et,!0,r),r.dispatch=n,[t,n]},useMemoCache:up,useCacheRefresh:function(){return ri().memoizedState=yA.bind(null,Et)},useEffectEvent:function(t){var n=ri(),r={impl:t};return n.memoizedState=r,function(){if(Yt&2)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},wx={readContext:jn,use:af,useCallback:mx,useContext:jn,useEffect:mp,useImperativeHandle:px,useInsertionEffect:fx,useLayoutEffect:dx,useMemo:gx,useReducer:rf,useRef:lx,useState:function(){return rf(ir)},useDebugValue:gp,useDeferredValue:function(t,n){var r=bn();return vx(r,sn.memoizedState,t,n)},useTransition:function(){var t=rf(ir)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:pc(t),n]},useSyncExternalStore:q_,useId:Sx,useHostTransitionStatus:xp,useFormState:rx,useActionState:rx,useOptimistic:function(t,n){var r=bn();return K_(r,sn,t,n)},useMemoCache:up,useCacheRefresh:Mx,useEffectEvent:ux},MA={readContext:jn,use:af,useCallback:mx,useContext:jn,useEffect:mp,useImperativeHandle:px,useInsertionEffect:fx,useLayoutEffect:dx,useMemo:gx,useReducer:dp,useRef:lx,useState:function(){return dp(ir)},useDebugValue:gp,useDeferredValue:function(t,n){var r=bn();return sn===null?vp(r,t,n):vx(r,sn.memoizedState,t,n)},useTransition:function(){var t=dp(ir)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:pc(t),n]},useSyncExternalStore:q_,useId:Sx,useHostTransitionStatus:xp,useFormState:ox,useActionState:ox,useOptimistic:function(t,n){var r=bn();return sn!==null?K_(r,sn,t,n):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:up,useCacheRefresh:Mx,useEffectEvent:ux};function Sp(t,n,r,o){n=t.memoizedState,r=r(o,n),r=r==null?n:P({},n,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var Mp={enqueueSetState:function(t,n,r){t=t._reactInternals;var o=Ni(),u=Fr(o);u.payload=n,r!=null&&(u.callback=r),n=Br(t,u,o),n!==null&&(xi(n,t,o),cc(n,t,o))},enqueueReplaceState:function(t,n,r){t=t._reactInternals;var o=Ni(),u=Fr(o);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Br(t,u,o),n!==null&&(xi(n,t,o),cc(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var r=Ni(),o=Fr(r);o.tag=2,n!=null&&(o.callback=n),n=Br(t,o,r),n!==null&&(xi(n,t,r),cc(n,t,r))}};function Rx(t,n,r,o,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!tc(r,o)||!tc(u,f):!0}function Cx(t,n,r,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==t&&Mp.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(t=t.defaultProps){r===n&&(r=P({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function Dx(t){zu(t)}function Nx(t){console.error(t)}function Ux(t){zu(t)}function uf(t,n){try{var r=t.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Lx(t,n,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function bp(t,n,r){return r=Fr(r),r.tag=3,r.payload={element:null},r.callback=function(){uf(t,n)},r}function Px(t){return t=Fr(t),t.tag=3,t}function Ox(t,n,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){Lx(n,r,o)}}var x=r.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Lx(n,r,o),typeof u!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function bA(t,n,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&Ts(n,r,u,!0),r=qn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return Kn===null?Nf():r.alternate===null&&xn===0&&(xn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===Zu?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),om(t,o,u)),!1;case 22:return r.flags|=65536,o===Zu?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),om(t,o,u)),!1}throw Error(s(435,r.tag))}return om(t,o,u),Nf(),!1}if(Ut)return n=qn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==kh&&(t=Error(s(422),{cause:o}),ac(Gi(t,r)))):(o!==kh&&(n=Error(s(423),{cause:o}),ac(Gi(n,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Gi(o,r),u=bp(t.stateNode,o,u),Jh(t,u),xn!==4&&(xn=2)),!1;var f=Error(s(520),{cause:o});if(f=Gi(f,r),bc===null?bc=[f]:bc.push(f),xn!==4&&(xn=2),n===null)return!0;o=Gi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=bp(r.stateNode,o,t),Jh(r,t),!1;case 1:if(n=r.type,f=r.stateNode,!(r.flags&128)&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Wr===null||!Wr.has(f))))return r.flags|=65536,u&=-u,r.lanes|=u,u=Px(u),Ox(u,t,r,o),Jh(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Ep=Error(s(461)),Rn=!1;function Ln(t,n,r,o){n.child=t===null?B_(n,null,r,o):Ns(n,t.child,r,o)}function zx(t,n,r,o,u){r=r.render;var f=n.ref;if("ref"in o){var x={};for(var A in o)A!=="ref"&&(x[A]=o[A])}else x=o;return As(n),o=sp(t,n,r,x,f,u),A=op(),t!==null&&!Rn?(lp(t,n,u),ar(t,n,u)):(Ut&&A&&Vu(n),n.flags|=1,Ln(t,n,o,u),n.child)}function Ix(t,n,r,o,u){if(t===null){var f=r.type;return typeof f=="function"&&!Bh(f)&&f.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=f,Fx(t,n,f,o,u)):(t=Hu(r.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Up(t,u)){var x=f.memoizedProps;if(r=r.compare,r=r!==null?r:tc,r(x,o)&&t.ref===n.ref)return ar(t,n,u)}return n.flags|=1,t=Ka(f,o),t.ref=n.ref,t.return=n,n.child=t}function Fx(t,n,r,o,u){if(t!==null){var f=t.memoizedProps;if(tc(f,o)&&t.ref===n.ref)if(Rn=!1,n.pendingProps=o=f,Up(t,u))t.flags&131072&&(Rn=!0);else return n.lanes=t.lanes,ar(t,n,u)}return Tp(t,n,r,o,u)}function Bx(t,n,r,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if(n.flags&128){if(f=f!==null?f.baseLanes|r:r,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return Hx(t,n,f,r,o)}if(r&536870912)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Wu(n,f!==null?f.cachePool:null),f!==null?V_(n,f):tp(),k_(n);else return o=n.lanes=536870912,Hx(t,n,f!==null?f.baseLanes|r:r,r,o)}else f!==null?(Wu(n,f.cachePool),V_(n,f),Vr(),n.memoizedState=null):(t!==null&&Wu(n,null),tp(),Vr());return Ln(t,n,u,r),n.child}function gc(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Hx(t,n,r,o,u){var f=Zh();return f=f===null?null:{parent:An._currentValue,pool:f},n.memoizedState={baseLanes:r,cachePool:f},t!==null&&Wu(n,null),tp(),k_(n),t!==null&&Ts(t,n,o,!0),n.childLanes=u,null}function ff(t,n){return n=df({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Gx(t,n,r){return Ns(n,t.child,null,r),t=ff(n,n.pendingProps),t.flags|=2,wi(n),n.memoizedState=null,t}function EA(t,n,r){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ut){if(o.mode==="hidden")return t=ff(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},gc(null,t);if(ip(n),(t=fn)?(t=hS(t,Xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ur!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=E_(t),r.return=n,n.child=r,Hn=n,fn=null)):t=null,t===null)throw Pr(n);return n.lanes=536870912,null}return ff(n,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(ip(n),u)if(n.flags&256)n.flags&=-257,n=Gx(t,n,r);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Rn||Ts(t,n,r,!1),u=(r&t.childLanes)!==0,Rn||u){if(Hr.current===null){if(o=un,o!==null&&(x=Au(o,r),x!==0&&x!==f.retryLane))throw f.retryLane=x,Ss(t,x),xi(o,t,x),Ep;Nf()}n=Gx(t,n,r)}else t=f.treeContext,fn=qi(x.nextSibling),Hn=n,Ut=!0,Lr=null,Xi=!1,t!==null&&w_(n,t),n=ff(n,o),n.flags|=134221824;return n}return t=Ka(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Do(t,n){var r=n.ref;if(r===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(t===null||t.ref!==r)&&(n.flags|=4194816)}}function Tp(t,n,r,o,u){return As(n),r=sp(t,n,r,o,void 0,u),o=op(),t!==null&&!Rn?(lp(t,n,u),ar(t,n,u)):(Ut&&o&&Vu(n),n.flags|=1,Ln(t,n,r,u),n.child)}function Vx(t,n,r,o,u,f){return As(n),n.updateQueue=null,r=j_(n,o,r,u),X_(t),o=op(),t!==null&&!Rn?(lp(t,n,f),ar(t,n,f)):(Ut&&o&&Vu(n),n.flags|=1,Ln(t,n,r,f),n.child)}function kx(t,n,r,o,u){if(As(n),n.stateNode===null){var f=yo,x=r.contextType;typeof x=="object"&&x!==null&&(f=jn(x)),f=new r(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Mp,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Qh(n),x=r.contextType,f.context=typeof x=="object"&&x!==null?jn(x):yo,f.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Sp(n,r,x,o),f.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Mp.enqueueReplaceState(f,f.state,null),fc(n,o,f,u),uc(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,B=Ls(r,A);f.props=B;var J=f.context,le=r.contextType;x=yo,typeof le=="object"&&le!==null&&(x=jn(le));var ye=r.getDerivedStateFromProps;le=typeof ye=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,le||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||J!==x)&&Cx(n,f,o,x),Ir=!1;var $=n.memoizedState;f.state=$,fc(n,o,f,u),uc(),J=n.memoizedState,A||$!==J||Ir?(typeof ye=="function"&&(Sp(n,r,ye,o),J=n.memoizedState),(B=Ir||Rx(n,r,B,o,$,J,x))?(le||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=J),f.props=o,f.state=J,f.context=x,o=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Kh(t,n),x=n.memoizedProps,le=Ls(r,x),f.props=le,ye=n.pendingProps,$=f.context,J=r.contextType,B=yo,typeof J=="object"&&J!==null&&(B=jn(J)),A=r.getDerivedStateFromProps,(J=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ye||$!==B)&&Cx(n,f,o,B),Ir=!1,$=n.memoizedState,f.state=$,fc(n,o,f,u),uc();var re=n.memoizedState;x!==ye||$!==re||Ir||t!==null&&t.dependencies!==null&&ju(t.dependencies)?(typeof A=="function"&&(Sp(n,r,A,o),re=n.memoizedState),(le=Ir||Rx(n,r,le,o,$,re,B)||t!==null&&t.dependencies!==null&&ju(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,re,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,re,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=re),f.props=o,f.state=re,f.context=B,o=le):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Do(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Ns(n,t.child,null,u),n.child=Ns(n,null,r,u)):Ln(t,n,r,u),n.memoizedState=f.state,t=n.child):t=ar(t,n,u),t}function Xx(t,n,r,o){return bs(),n.flags|=256,Ln(t,n,r,o),n.child}var Ap={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wp(t){return{baseLanes:t,cachePool:L_()}}function Rp(t,n,r){return t=t!==null?t.childLanes&~r:0,n&&(t|=Di),t}function jx(t,n,r){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Wn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ut){if(u?Gr(n):Vr(),(t=fn)?(t=hS(t,Xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ur!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=E_(t),r.return=n,n.child=r,Hn=n,fn=null)):t=null,t===null)throw Pr(n);return wm(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(Vr(),u=n.mode,f=df({mode:"hidden",children:f},u),o=Ms(o,u,r,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=wp(r),o.childLanes=Rp(t,x,r),n.memoizedState=Ap,gc(null,o)):(Gr(n),Cp(n,f))}var A=t.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return TA(t,n,f,x,o,B,A,r)}return u?(Vr(),u=o.fallback,f=n.mode,A=t.child,B=A.sibling,o=Ka(A,{mode:"hidden",children:o.children}),o.subtreeFlags=A.subtreeFlags&1206910976,B!==null?u=Ka(B,u):(u=Ms(u,f,r,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,gc(null,o),o=n.child,u=t.child.memoizedState,u===null?u=wp(r):(f=u.cachePool,f!==null?(A=An._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=L_(),u={baseLanes:u.baseLanes|r,cachePool:f}),o.memoizedState=u,o.childLanes=Rp(t,x,r),n.memoizedState=Ap,gc(t.child,o)):(Gr(n),r=t.child,t=r.sibling,r=Ka(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=r,n.memoizedState=null,r)}function Cp(t,n){return n=df({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function df(t,n){return t=mi(22,t,null,n),t.lanes=0,t}function hf(t,n,r){return Ns(n,t.child,null,r),t=Cp(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function TA(t,n,r,o,u,f,x,A){if(r)return n.flags&256?(Gr(n),n.flags&=-257,hf(t,n,A)):n.memoizedState!==null?(Vr(),n.child=t.child,n.flags|=128,null):(Vr(),f=u.fallback,x=n.mode,u=df({mode:"visible",children:u.children},x),f=Ms(f,x,A,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ns(n,t.child,null,A),u=n.child,u.memoizedState=wp(A),u.childLanes=Rp(t,o,A),n.memoizedState=Ap,gc(null,u));if(Gr(n),wm(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var B=o.dgst;return o=B,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,ac({value:u,source:null,stack:null})),hf(t,n,A)}if(Rn||Ts(t,n,A,!1),o=(A&t.childLanes)!==0,Rn||o){if(Hr.current!==null)return hf(t,n,A);if(o=un,o!==null&&(u=Au(o,A),u!==0&&u!==x.retryLane))throw x.retryLane=u,Ss(t,u),xi(o,t,u),Ep;return Am(f)||Nf(),hf(t,n,A)}return Am(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,fn=qi(f.nextSibling),Hn=n,Ut=!0,Lr=null,Xi=!1,t!==null&&w_(n,t),n=Cp(n,u.children),n.flags|=134221824,n)}function qx(t,n,r){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Xu(t.return,n,r)}function Wx(t){for(var n=null;t!==null;){var r=t.alternate;r!==null&&Ju(r)===null&&(n=t),t=t.sibling}return n}function pf(t,n,r,o,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=r,x.tailMode=u,x.treeForkCount=f)}function Dp(t){var n=t.child;for(t.child=null;n!==null;){var r=n.sibling;n.sibling=t.child,t.child=n,n=r}}function Np(t,n,r){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=Wn.current;if(n.flags&128)return dc(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,dc(n,x),u==="backwards"&&t!==null?(Dp(t),Ln(t,n,o,r),Dp(t)):Ln(t,n,o,r),o=Ut?ic:0,!A&&t!==null&&t.flags&128)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qx(t,r,n);else if(t.tag===19)qx(t,r,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=Wx(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null,Dp(n)),pf(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(r=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ju(t)===null){n.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}pf(n,!0,r,null,f,o);break;case"together":pf(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=Wx(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null),pf(n,!1,u,r,f,o)}return n.child}function Yx(t,n,r){var o=n.pendingProps;return Or(n,n.type,o.value),Ln(t,n,o.children,r),n.child}function ar(t,n,r){if(t!==null&&(n.dependencies=t.dependencies),qr|=n.lanes,!(r&n.childLanes))if(t!==null){if(Ts(t,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,r=Ka(t,t.pendingProps),n.child=r,r.return=n;t.sibling!==null;)t=t.sibling,r=r.sibling=Ka(t,t.pendingProps),r.return=n;r.sibling=null}return n.child}function Up(t,n){return t.lanes&n?!0:(t=t.dependencies,!!(t!==null&&ju(t)))}function AA(t,n,r){switch(n.tag){case 3:ft(n,n.stateNode.containerInfo),Or(n,An,t.memoizedState.cache),bs();break;case 27:case 5:Ht(n);break;case 4:ft(n,n.stateNode.containerInfo);break;case 10:Or(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ip(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Gr(n),n.flags|=128,null;o=Ts(t,n,r,!1);var u=n.child.childLanes;return o||r&u?jx(t,n,r):(Gr(n),t=ar(t,n,r),t!==null?t.sibling:null)}Gr(n);break;case 19:if(n.flags&128)return Np(t,n,r);if(u=(t.flags&128)!==0,o=(r&n.childLanes)!==0,o||(Ts(t,n,r,!1),o=(r&n.childLanes)!==0),u){if(o)return Np(t,n,r);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),dc(n,Wn.current),o)break;return null;case 22:return n.lanes=0,Bx(t,n,r,n.pendingProps);case 24:Or(n,An,t.memoizedState.cache)}return ar(t,n,r)}function Zx(t,n,r){if(t!==null)if(t.memoizedProps!==n.pendingProps)Rn=!0;else{if(!Up(t,r)&&!(n.flags&128))return Rn=!1,AA(t,n,r);Rn=!!(t.flags&131072)}else Rn=!1,Ut&&n.flags&1048576&&A_(n,ic,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=Cs(n.elementType),n.type=t,typeof t=="function")Bh(t)?(o=Ls(t,o),n.tag=1,n=kx(null,n,t,o,r)):(n.tag=0,n=Tp(null,n,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===G){n.tag=11,n=zx(null,n,t,o,r);break e}else if(u===pe){n.tag=14,n=Ix(null,n,t,o,r);break e}else if(u===q){n.tag=10,n.type=t,n=Yx(null,n,r);break e}}throw n=Ue(t)||t,Error(s(306,n,""))}}return n;case 0:return Tp(t,n,n.type,n.pendingProps,r);case 1:return o=n.type,u=Ls(o,n.pendingProps),kx(t,n,o,u,r);case 3:e:{if(ft(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Kh(t,n),fc(n,o,null,r);var x=n.memoizedState;if(o=x.cache,Or(n,An,o),o!==f.cache&&qh(n,[An],r,!0),uc(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Xx(t,n,o,r);break e}else if(o!==u){u=Gi(Error(s(424)),n),ac(u),n=Xx(t,n,o,r);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(fn=qi(t.firstChild),Hn=n,Ut=!0,Lr=null,Xi=!0,r=B_(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(bs(),o===u){n=ar(t,n,r);break e}Ln(t,n,o,r)}n=n.child}return n;case 26:return Do(t,n),t===null?(r=yS(n.type,null,n.pendingProps,null))?n.memoizedState=r:Ut||(n.stateNode=Jy(n.type,n.pendingProps,mt.current,n)):n.memoizedState=yS(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Ht(n),t===null&&Ut&&(o=n.stateNode=gS(n.type,n.pendingProps,mt.current),Hn=n,Xi=!0,u=fn,$r(n.type)?(Rm=u,fn=qi(o.firstChild)):fn=u),Ln(t,n,n.pendingProps.children,r),Do(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ut&&((u=o=fn)&&(o=yw(o,n.type,n.pendingProps,Xi),o!==null?(n.stateNode=o,Hn=n,fn=qi(o.firstChild),Xi=!1,u=!0):u=!1),u||Pr(n)),Ht(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,xm(u,f)?o=null:x!==null&&xm(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=sp(t,n,mA,null,null,r),Yo._currentValue=u),Do(t,n),Ln(t,n,o,r),n.child;case 6:return t===null&&Ut&&((t=r=fn)&&(r=Sw(r,n.pendingProps,Xi),r!==null?(n.stateNode=r,Hn=n,fn=null,t=!0):t=!1),t||Pr(n)),null;case 13:return jx(t,n,r);case 4:return ft(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Ns(n,null,o,r):Ln(t,n,o,r),n.child;case 11:return zx(t,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,Do(t,n),Ln(t,n,o,r),n.child;case 8:return Ln(t,n,n.pendingProps.children,r),n.child;case 12:return Ln(t,n,n.pendingProps.children,r),n.child;case 10:return Yx(t,n,r);case 9:return u=n.type._context,o=n.pendingProps.children,As(n),u=jn(u),o=o(u),n.flags|=1,Ln(t,n,o,r),n.child;case 14:return Ix(t,n,n.type,n.pendingProps,r);case 15:return Fx(t,n,n.type,n.pendingProps,r);case 19:return Np(t,n,r);case 31:return EA(t,n,r);case 22:return Bx(t,n,r,n.pendingProps);case 24:return As(n),o=jn(An),t===null?(u=Zh(),u===null&&(u=un,f=Wh(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=r),u=f),n.memoizedState={parent:o,cache:u},Qh(n),Or(n,An,u)):(t.lanes&r&&(Kh(t,n),fc(n,null,null,r),uc()),u=t.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Or(n,An,o)):(o=f.cache,Or(n,An,o),o!==u.cache&&qh(n,[An],r,!0))),Ln(t,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Ut&&Vu(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Do(t,n),Ln(t,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function rr(t){t.flags|=4}function Lp(t,n,r,o,u){var f;if((f=(t.mode&32)!==0)&&(f=r===null?ES(n,o):ES(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Dy())t.flags|=8192;else throw Ds=Zu,$h}else t.flags&=-16777217}function $x(t,n){if(n.type!=="stylesheet"||n.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!TS(n))if(Dy())t.flags|=8192;else throw Ds=Zu,$h}function mf(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Xl():536870912,t.lanes|=n,Oo|=n)}function vc(t,n){if(!Ut)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t.tail=null:r.sibling=null}}function dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(n)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,n}function wA(t,n,r){var o=n.pendingProps;switch(Vh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return r=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),tr(An),Te(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(bo(n)?rr(n):t===null||t.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Xh())),dn(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(rr(n),f!==null?(dn(n),$x(n,f)):(dn(n),Lp(n,u,null,o,r))):f?f!==t.memoizedState?(rr(n),dn(n),$x(n,f)):(dn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&rr(n),dn(n),Lp(n,u,t,o,r)),null;case 27:if(D(n),r=mt.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&rr(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}t=cn.current,bo(n)?R_(n):(t=gS(u,o,r),n.stateNode=t,rr(n))}return dn(n),n.subtreeFlags&=-33554433,null;case 5:if(D(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&rr(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}if(f=cn.current,bo(n))R_(n);else{var x=Rc(mt.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[Y]=n,f[se]=o;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;e:switch(Zn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&rr(n)}}return dn(n),n.subtreeFlags&=-33554433,Lp(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,r),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&rr(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=mt.current,bo(n)){if(t=n.stateNode,r=n.memoizedProps,o=null,u=Hn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[Y]=n,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||Zy(t.nodeValue,r)),t||Pr(n,!0)}else t=Rc(t).createTextNode(o),t[Y]=n,n.stateNode=t}return dn(n),null;case 31:if(r=n.memoizedState,t===null||t.memoizedState!==null){if(o=bo(n),r!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Y]=n}else bs(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;dn(n),t=!1}else r=Xh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return n.flags&256?(wi(n),n):(wi(n),null);if(n.flags&128)throw Error(s(558))}return dn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=bo(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Y]=n}else bs(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;dn(n),u=!1}else u=Xh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(wi(n),n):(wi(n),null)}return wi(n),n.flags&128?(n.lanes=r,n):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),r!==t&&r&&(n.child.flags|=8192),mf(n,n.updateQueue),dn(n),null);case 4:return Te(),t===null&&pm(n.stateNode.containerInfo),n.flags|=67108864,dn(n),null;case 10:return tr(n.type),dn(n),null;case 19:if(ap(n),o=n.memoizedState,o===null)return dn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)vc(o,!1);else{if(xn!==0||t!==null&&t.flags&128)for(t=n.child;t!==null;){if(f=Ju(t),f!==null){for(n.flags|=128,vc(o,!1),t=f.updateQueue,n.updateQueue=t,mf(n,t),n.subtreeFlags=0,t=r,r=n.child;r!==null;)b_(r,t),r=r.sibling;return dc(n,Wn.current&1|2),Ut&&Ja(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&st()>wf&&(n.flags|=128,u=!0,vc(o,!1),n.lanes=4194304)}else{if(!u)if(t=Ju(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,mf(n,t),vc(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Ut)return dn(n),null}else 2*st()-o.renderingStartTime>wf&&r!==536870912&&(n.flags|=128,u=!0,vc(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=st(),t.sibling=null,f=Wn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||Ut?dc(n,f):(r=f,ut(qn,n),ut(Wn,r),Kn===null&&(Kn=n)),Ut&&Ja(n,o.treeForkCount),t}return dn(n),null;case 22:case 23:return wi(n),np(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?r&536870912&&!(n.flags&128)&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),r=n.updateQueue,r!==null&&mf(n,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),t!==null&&Nt(Rs),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),tr(An),dn(n),null;case 25:return null;case 30:return n.flags|=33554432,dn(n),null}throw Error(s(156,n.tag))}function RA(t,n){switch(Vh(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return tr(An),Te(),t=n.flags,t&65536&&!(t&128)?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return D(n),null;case 31:if(n.memoizedState!==null){if(wi(n),n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(wi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ap(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Te(),null;case 10:return tr(n.type),null;case 22:case 23:return wi(n),np(),t!==null&&Nt(Rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return tr(An),null;case 25:return null;default:return null}}function Qx(t,n){switch(Vh(n),n.tag){case 3:tr(An),Te();break;case 26:case 27:case 5:D(n);break;case 4:Te();break;case 31:n.memoizedState!==null&&wi(n);break;case 13:wi(n);break;case 19:ap(n);break;case 10:tr(n.type);break;case 22:case 23:wi(n),np(),t!==null&&Nt(Rs);break;case 24:tr(An)}}function _c(t,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var f=r.create,x=r.inst;o=f(),x.destroy=o}r=r.next}while(r!==u)}}catch(A){en(n,n.return,A)}}function kr(t,n,r){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var x=o.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,u=n;var B=r,J=A;try{J()}catch(le){en(u,B,le)}}}o=o.next}while(o!==f)}}catch(le){en(n,n.return,le)}}function Kx(t){var n=t.updateQueue;if(n!==null){var r=t.stateNode;try{G_(n,r)}catch(o){en(t,t.return,o)}}}function Jx(t,n,r){r.props=Ls(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){en(t,n,o)}}function Ta(t,n){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=$a(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=sS(f)),o=u.ref;break;case 7:if(t.stateNode===null){var x=new Ui(t);g(t.child,!1,_w,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(A){en(t,n,A)}}function Yn(t,n){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){en(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){en(t,n,u)}else r.current=null}function gf(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var r=0;r<n.length;r++)dS(t.stateNode,n[r])}function ey(t){for(var n=t.return;n!==null&&(Op(n)&&dS(t.stateNode,n.stateNode),!Pp(n));)n=n.return}function xc(t){for(var n=t.return;n!==null&&(Op(n)&&xw(t.stateNode,n.stateNode),!Pp(n));)n=n.return}function Pp(t){return t.tag===5||t.tag===3||t.tag===27}function Op(t){return t&&t.tag===7&&t.stateNode!==null}function zp(t){var n=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){en(t,t.return,u)}}function Ip(t,n,r){try{var o=t.stateNode;ew(o,t.type,r,n),o[se]=n}catch(u){en(t,t.return,u)}}function ty(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$r(t.type)||t.tag===4}function Fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ty(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$r(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Bp(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(u),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ma)),gf(t,o),at=!0;else if(u!==4&&(u===27&&(gf(t,o),o=null,$r(t.type)&&(r=t.stateNode,n=null)),t=t.child,t!==null))for(Bp(t,n,r,o),t=t.sibling;t!==null;)Bp(t,n,r,o),t=t.sibling}function vf(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?r.insertBefore(u,n):r.appendChild(u),gf(t,o),at=!0;else if(u!==4&&(u===27&&(gf(t,o),o=null,$r(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(vf(t,n,r,o),t=t.sibling;t!==null;)vf(t,n,r,o),t=t.sibling}function ny(t){var n=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Zn(n,o,r),n[Y]=t,n[se]=r}catch(f){en(t,t.return,f)}}var _f=!1,Ri=null;function iy(t){(t.tag===30||t.subtreeFlags&33554432)&&(_f=!0)}var Aa=null;function ay(){var t=Aa;return Aa=null,t}var gi=0;function No(t,n,r,o,u){return gi=0,ry(t.child,n,r,o,u)}function ry(t,n,r,o,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var A=Mm(x);o.push(A),A.view&&(f=!0)}else f||Mm(x).view&&(f=!0);_f=!0,aS(x,gi===0?n:n+"_"+gi,r),gi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||ry(t.child,n,r,o,u)&&(f=!0));t=t.sibling}return f}function wa(t,n){for(;t!==null;)t.tag===5?rS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||wa(t.child,n)),t=t.sibling}function xf(t){if(t.subtreeFlags&18874368)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var r=n.name;n=Qa(n.default,n.share),n!=="none"&&(No(t,r,n,null,!1)||wa(t.child,!1))}t=t.sibling}}function Hp(t,n){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=$a(o,r),f=Qa(o.default,r.paired?o.share:o.enter);f!=="none"?No(t,u,f,null,!1)?(xf(t),r.paired||n||Bo(t,o.onEnter)):wa(t.child,!1):xf(t)}else if(t.subtreeFlags&33554432)for(t=t.child;t!==null;)Hp(t,n),t=t.sibling;else xf(t)}function Gp(t){if(Ri!==null&&Ri.size!==0){var n=Ri;if(t.subtreeFlags&18874368)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&t.flags&18874368){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=Qa(r.default,r.share);if(f!=="none"&&(No(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Bo(t,r.onShare)):wa(t.child,!1)),n.delete(o),n.size===0)break}}}Gp(t)}t=t.sibling}}}function Vp(t){if(t.tag===30){var n=t.memoizedProps,r=$a(n,t.stateNode),o=Ri!==null?Ri.get(r):void 0,u=Qa(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(No(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,Ri.delete(r),Bo(t,n.onShare)):Bo(t,n.onExit):wa(t.child,!1)),Ri!==null&&Gp(t)}else if(t.subtreeFlags&33554432)for(t=t.child;t!==null;)Vp(t),t=t.sibling;else Ri!==null&&Gp(t)}function sy(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,r=$a(n,t.stateNode);n=Qa(n.default,n.update),t.flags&=-5,n!=="none"&&No(t,r,n,t.memoizedState=[],!1)}else t.subtreeFlags&33554432&&sy(t);t=t.sibling}}function kp(t){if(t.subtreeFlags&18874368)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&t.flags&18874368){var n=t.stateNode;n.paired!==null&&(n.paired=null,wa(t.child,!1))}kp(t)}t=t.sibling}}function yf(t){if(t.tag===30)t.stateNode.paired=null,wa(t.child,!1),kp(t);else if(t.subtreeFlags&33554432)for(t=t.child;t!==null;)yf(t),t=t.sibling;else kp(t)}function oy(t){for(t=t.child;t!==null;)t.tag===30?wa(t.child,!1):t.subtreeFlags&33554432&&oy(t),t=t.sibling}function Xp(t,n,r,o,u,f,x){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&gi<f.length){var J=f[gi],le=Mm(B);(J.view||le.view)&&(A=!0);var ye;if(ye=(t.flags&4)===0)if(le.clip)ye=!0;else{ye=J.rect;var $=le.rect;ye=ye.y!==$.y||ye.x!==$.x||ye.height!==$.height||ye.width!==$.width}ye&&(t.flags|=4),le.abs?le=!J.abs:(J=J.rect,le=le.rect,le=J.height!==le.height||J.width!==le.width),le&&(t.flags|=32)}else t.flags|=32;t.flags&4&&aS(B,gi===0?r:r+"_"+gi,u),A&&t.flags&4||(Aa===null&&(Aa=[]),Aa.push(B,gi===0?o:o+"_"+gi,n.memoizedProps)),gi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Xp(t,n.child,r,o,u,f,x)&&(A=!0));n=n.sibling}return A}function ly(t,n){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=$a(r,o),f=Qa(r.default,r.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var A=t.child;gi=0,u=Xp(o,A,u,u,f,x,!1),t.flags&4&&u&&Bo(t,r.onUpdate)}else t.subtreeFlags&33554432&&ly(t);t=t.sibling}}var Gn=!1,Kt=!1,Ra=!1,jp=!1,cy=typeof WeakSet=="function"?WeakSet:Set,Vn=null,Ca=!1,yc=!1,Sf=!1,qp=!1;function CA(t,n,r){if(t=t.containerInfo,vm=Zo,t=h_(t),Uh(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var A=0,B=-1,J=-1,le=0,ye=0,$=t,re=null;t:for(;;){for(var Be;$!==o||f!==0&&$.nodeType!==3||(B=A+f),$!==x||u!==0&&$.nodeType!==3||(J=A+u),$.nodeType===3&&(A+=$.nodeValue.length),(Be=$.firstChild)!==null;)re=$,$=Be;for(;;){if($===t)break t;if(re===o&&++le===f&&(B=A),re===x&&++ye===u&&(J=A),(Be=$.nextSibling)!==null)break;$=re,re=$.parentNode}$=Be}o=B===-1||J===-1?null:{start:B,end:J}}else o=null}o=o||{start:0,end:0}}else o=null;for(_m={focusedElem:t,selectionRange:o},Zo=!1,r=(r&335544064)===r,Vn=n,n=r?9270:1024;Vn!==null;){if(t=Vn,r&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)r&&Vp(o[f]);if(t.alternate===null&&t.flags&2)r&&iy(t),Mf(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Vp(o),Mf(r);continue}else if(o!==null&&o.memoizedState!==null){r&&iy(t),Mf(r);continue}}o=t.child,t.subtreeFlags&n&&o!==null?(o.return=t,Vn=o):(r&&sy(t),Mf(r))}}Ri=null}function Mf(t){for(;Vn!==null;){var n=Vn,r=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(u&1024&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=Ls(n.type,u);r=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=r}catch(A){en(n,n.return,A)}}break;case 3:if(u&1024){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)Tm(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Tm(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=$a(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=Qa(u.default,u.update),u!=="none"&&No(o,r,u,o.memoizedState=[],!0));break;default:if(u&1024)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Vn=o;break}Vn=n.return}}function uy(t,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:Da(t,r),o&4&&_c(5,r);break;case 1:if(Da(t,r),o&4)if(t=r.stateNode,n===null)try{t.componentDidMount()}catch(x){en(r,r.return,x)}else{var u=Ls(r.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){en(r,r.return,x)}}o&64&&Kx(r),o&512&&Ta(r,r.return);break;case 3:if(Da(t,r),o&64&&(t=r.updateQueue,t!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{G_(t,n)}catch(x){en(r,r.return,x)}}break;case 27:n===null&&o&4&&ny(r);case 26:case 5:Da(t,r),n===null&&o&4&&zp(r),o&512&&Ta(r,r.return);break;case 12:Da(t,r);break;case 31:Da(t,r),o&4&&py(t,r);break;case 13:Da(t,r),o&4&&my(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=GA.bind(null,r),Mw(t,r))));break;case 22:if(o=r.memoizedState!==null||Gn,!o){var f=n!==null&&n.memoizedState!==null||Kt;n=Gn,u=Kt,Gn=o,(Kt=f)&&!u?(o=2,r.subtreeFlags&8772&&(o|=1),oa(t,r,o)):Da(t,r),Gn=n,Kt=u}break;case 30:Da(t,r),o&512&&Ta(r,r.return);break;case 7:o&512&&Ta(r,r.return);default:Da(t,r)}}function Wp(t,n){for(t=t.child;t!==null;)fy(t,n),t=t.sibling}function fy(t,n){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){en(t,t.return,B)}Yp(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,at=!0}catch(B){en(t,t.return,B)}break;case 18:try{var A=t.stateNode;n?iS(A,!0):iS(t.stateNode,!1)}catch(B){en(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Wp(t,n);break;default:Wp(t,n)}}function Yp(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=n;switch(r.tag){case 4:fy(r,o);break e;case 22:r.memoizedState===null&&Yp(r,o);break e;default:Yp(r,o)}}t=t.sibling}}function dy(t){var n=t.alternate;n!==null&&(t.alternate=null,dy(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&gt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var mn=null,vi=!1;function ra(t,n,r){for(r=r.child;r!==null;)hy(t,n,r),r=r.sibling}function hy(t,n,r){if(lt&&typeof lt.onCommitFiberUnmount=="function")try{lt.onCommitFiberUnmount(et,r)}catch{}switch(r.tag){case 26:Kt||Yn(r,n),ra(t,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Kt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Kt||Yn(r,n),xc(r);var o=mn,u=vi;$r(r.type)&&(mn=r.stateNode,vi=!1),ra(t,n,r),vS(r.stateNode,r.type,r.memoizedProps),mn=o,vi=u;break;case 5:Kt||Yn(r,n),xc(r);case 6:if(r.tag===6&&xc(r),o=mn,u=vi,mn=null,ra(t,n,r),mn=o,vi=u,mn!==null)if(vi)try{(mn.nodeType===9?mn.body:mn.nodeName==="HTML"?mn.ownerDocument.body:mn).removeChild(r.stateNode),at=!0}catch(f){en(r,n,f)}else try{mn.removeChild(r.stateNode),at=!0}catch(f){en(r,n,f)}break;case 18:mn!==null&&(vi?(t=mn,nS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),$o(t)):nS(mn,r.stateNode));break;case 4:o=mn,u=vi,mn=r.stateNode.containerInfo,vi=!0,ra(t,n,r),mn=o,vi=u;break;case 0:case 11:case 14:case 15:kr(2,r,n),Kt||kr(4,r,n),ra(t,n,r);break;case 1:Kt||(Yn(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&Jx(r,n,o)),ra(t,n,r);break;case 21:ra(t,n,r);break;case 22:Kt=(o=Kt)||r.memoizedState!==null,ra(t,n,r),Kt=o;break;case 30:Yn(r,n),ra(t,n,r);break;case 7:Kt||Yn(r,n),ra(t,n,r);break;default:ra(t,n,r)}}function py(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{$o(t)}catch(r){en(n,n.return,r)}}}function my(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{$o(t)}catch(r){en(n,n.return,r)}}function DA(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new cy),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new cy),n;default:throw Error(s(435,t.tag))}}function bf(t,n){var r=DA(t);n.forEach(function(o){if(!r.has(o)){r.add(o);var u=VA.bind(null,t,o);o.then(u,u)}})}function si(t,n,r){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],x=t,A=n,B=A;e:for(;B!==null;){switch(B.tag){case 27:if($r(B.type)){mn=B.stateNode,vi=!1;break e}break;case 5:mn=B.stateNode,vi=!1;break e;case 3:case 4:mn=B.stateNode.containerInfo,vi=!0;break e}B=B.return}if(mn===null)throw Error(s(160));hy(x,A,f),mn=null,vi=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)gy(n,t,r),n=n.sibling}var sa=null;function gy(t,n,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}si(n,t,r),oi(t),u&4&&(kr(3,t,t.return),_c(3,t),kr(5,t,t.return));break;case 1:si(n,t,r),oi(t),u&512&&(Kt||o===null||Yn(o,o.return)),u&64&&Gn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(f=sa,si(n,t,r),oi(t),u&512&&(Kt||o===null||Yn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(Gn)t.stateNode=Jy(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,r=t.memoizedProps,u=f.ownerDocument||f;t:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Je]||o[Y]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Zn(o,n,r),o[Y]=t,At(o),n=o;break e;case"link":if(f=bS("link","href",u).get(n+(r.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){f.splice(x,1);break t}}o=u.createElement(n),Zn(o,n,r),u.head.appendChild(o);break;case"meta":if(f=bS("meta","content",u).get(n+(r.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){f.splice(x,1);break t}}o=u.createElement(n),Zn(o,n,r),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[Y]=t,At(o),n=o}t.stateNode=n}else Gn||Um(f,t.type,t.stateNode);else t.stateNode=MS(f,r,t.memoizedProps);else u!==r?(u===null?(n=o.stateNode,n===null||Kt||n.parentNode.removeChild(n)):u.count--,r===null?Gn||Um(f,t.type,t.stateNode):MS(f,r,t.memoizedProps)):r===null&&t.stateNode!==null&&Ip(t,t.memoizedProps,o.memoizedProps);break;case 27:si(n,t,r),oi(t),u&512&&(Kt||o===null||Yn(o,o.return)),o!==null&&u&4&&Ip(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=Ra,Ra=!1,si(n,t,r),Ra=f,oi(t),u&512&&(Kt||o===null||Yn(o,o.return)),t.flags&32){n=t.stateNode;try{ho(n,""),at=!0}catch(le){en(t,t.return,le)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ip(t,n,o!==null?o.memoizedProps:n)),u&1024&&(jp=!0);break;case 6:if(si(n,t,r),oi(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,r=t.stateNode;try{r.nodeValue=n,at=!0}catch(le){en(t,t.return,le)}}break;case 3:if(at=!1,Ff=null,f=sa,sa=Cc(n.containerInfo),si(n,t,r),sa=f,oi(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{$o(n.containerInfo)}catch(le){en(t,t.return,le)}jp&&(jp=!1,vy(t)),at=!1;break;case 4:u=Ra,Ra=Gn,o=pn(),f=sa,sa=Cc(t.stateNode.containerInfo),si(n,t,r),oi(t),sa=f,at&&yc&&(Sf=!0),at=o,Ra=u;break;case 12:si(n,t,r),oi(t);break;case 31:si(n,t,r),oi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bf(t,n)));break;case 13:si(n,t,r),oi(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Af=st()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bf(t,n)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var A=Gn,B=Kt,J=Ra;Gn=A||f,Ra=J||f,Kt=B||x,si(n,t,r),Kt=B,Ra=J,Gn=A,oi(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||Gn||Kt||(n=x||Kt,r=Gn,o=Kt,Gn=f||Gn,Kt=n,Xr(t,2),Gn=r,Kt=o),!f&&Ra||Wp(t,f)),u&4&&(n=t.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,bf(t,r))));break;case 19:si(n,t,r),oi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bf(t,n)));break;case 30:u&512&&(Kt||o===null||Yn(o,o.return)),u=pn(),f=yc,x=(r&335544064)===r,A=t.memoizedProps,yc=x&&Qa(A.default,A.update)!=="none",si(n,t,r),oi(t),x&&o!==null&&at&&(t.flags|=4),yc=f,at=u;break;case 21:break;case 7:u&512&&(Kt||o===null||Yn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:si(n,t,r),oi(t)}}function oi(t){var n=t.flags;if(n&2){try{for(var r,o=t.return;o!==null;){if(ty(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(Op(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Pp(u))break;u=u.return}var x=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var A=r.stateNode,B=Fp(t);vf(t,B,A,x);break;case 5:var J=r.stateNode;r.flags&32&&(ho(J,""),r.flags&=-33);var le=Fp(t);vf(t,le,J,x);break;case 3:case 4:var ye=r.stateNode.containerInfo,$=Fp(t);Bp(t,$,ye,x);break;default:throw Error(s(161))}}catch(re){en(t,t.return,re)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function vy(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;vy(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zo=!0,n.reset(),Zo=!1),t=t.sibling}}function Uo(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)_y(n,t),n=n.sibling;else ly(n)}function _y(t,n){var r=t.alternate;if(r===null)Hp(t,!1);else switch(t.tag){case 3:if(qp=Ca=!1,ay(),Uo(n,t),!Ca&&!Sf){if(t=Aa,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];rS(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qp=!0}Aa=null;break;case 5:Uo(n,t);break;case 4:o=Ca,Ca=!1,Uo(n,t),Ca&&(Sf=!0),Ca=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?Hp(t,!1):Uo(n,t));break;case 30:o=Ca,u=ay(),Ca=!1,Uo(n,t),Ca&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=$a(f,x),x=$a(r.memoizedProps,x);var A=Qa(f.default,f.update);A==="none"?n=!1:(f=r.memoizedState,r.memoizedState=null,r=t.child,gi=0,n=Xp(t,r,n,x,A,f,!0),gi!==(f===null?0:f.length)&&(t.flags|=32)),t.flags&4&&n?(Bo(t,t.memoizedProps.onUpdate),Aa=u):u!==null&&(u.push.apply(u,Aa),Aa=u),Ca=t.flags&32?!0:o;break;default:Uo(n,t)}}function Da(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)uy(t,n.alternate,n),n=n.sibling}function Xr(t,n){for(t=t.child;t!==null;){var r=t,o=n;switch(r.tag){case 0:case 11:case 14:case 15:kr(4,r,r.return),Xr(r,o);break;case 1:Yn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&Jx(r,r.return,u),Xr(r,o);break;case 27:o&2&&vS(r.stateNode,r.type,r.memoizedProps);case 5:Yn(r,r.return),r.tag!==5&&r.tag!==27||xc(r),Xr(r,o);break;case 6:xc(r);break;case 26:Yn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Kt||u.parentNode.removeChild(u),Xr(r,o);break;case 22:r.memoizedState===null&&Xr(r,o);break;case 30:Yn(r,r.return),Xr(r,o);break;case 7:Yn(r,r.return);default:Xr(r,o)}t=t.sibling}}function oa(t,n,r){for(r=n.subtreeFlags&8772?r:r&-2,n=n.child;n!==null;){var o=n.alternate,u=t,f=n,x=f.flags,A=(r&1)!==0;switch(f.tag){case 0:case 11:case 15:oa(u,f,r),_c(4,f);break;case 1:if(oa(u,f,r),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(le){en(o,o.return,le)}if(o=f,u=o.updateQueue,u!==null){var B=o.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)H_(J[u],B)}catch(le){en(o,o.return,le)}}A&&x&64&&Kx(f),Ta(f,f.return);break;case 27:r&2&&ny(f);case 5:f.tag!==5&&f.tag!==27||ey(f),oa(u,f,r),A&&o===null&&x&4&&zp(f),Ta(f,f.return);break;case 6:ey(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Gn||Um(Cc(B.ownerDocument),f.type,B),oa(u,f,r),A&&o===null&&x&4&&zp(f),Ta(f,f.return);break;case 12:oa(u,f,r);break;case 31:oa(u,f,r),A&&x&4&&py(u,f);break;case 13:oa(u,f,r),A&&x&4&&my(u,f);break;case 22:f.memoizedState===null&&oa(u,f,r),Ta(f,f.return);break;case 30:oa(u,f,r),Ta(f,f.return);break;case 7:Ta(f,f.return);default:oa(u,f,r)}n=n.sibling}}function Zp(t,n){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&rc(r))}function $p(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&rc(t))}function ji(t,n,r,o){var u=(r&335544064)===r;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)xy(t,n,r,o),n=n.sibling;else u&&oy(n)}function xy(t,n,r,o){var u=(r&335544064)===r;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yf(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:ji(t,n,r,o),f&2048&&_c(9,n);break;case 1:ji(t,n,r,o);break;case 3:ji(t,n,r,o),u&&qp&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&rc(f)));break;case 12:if(f&2048){ji(t,n,r,o),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,B=x.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){en(n,n.return,J)}}else ji(t,n,r,o);break;case 31:ji(t,n,r,o);break;case 13:ji(t,n,r,o);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&yf(A),x._visibility&2?ji(t,n,r,o):Sc(t,n)):(u&&A!==null&&A.memoizedState!==null&&yf(n),x._visibility&2?ji(t,n,r,o):(x._visibility|=2,Lo(t,n,r,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Zp(A,n);break;case 24:ji(t,n,r,o),f&2048&&$p(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(wa(f.child,!0),wa(n.child,!0))),ji(t,n,r,o);break;default:ji(t,n,r,o)}}function Lo(t,n,r,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,A=r,B=o,J=x.flags;switch(x.tag){case 0:case 11:case 15:Lo(f,x,A,B,u),_c(8,x);break;case 23:break;case 22:var le=x.stateNode;x.memoizedState!==null?le._visibility&2?Lo(f,x,A,B,u):Sc(f,x):(le._visibility|=2,Lo(f,x,A,B,u)),u&&J&2048&&Zp(x.alternate,x);break;case 24:Lo(f,x,A,B,u),u&&J&2048&&$p(x.alternate,x);break;default:Lo(f,x,A,B,u)}n=n.sibling}}function Sc(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=t,o=n,u=o.flags;switch(o.tag){case 22:Sc(r,o),u&2048&&Zp(o.alternate,o);break;case 24:Sc(r,o),u&2048&&$p(o.alternate,o);break;default:Sc(r,o)}n=n.sibling}}var Ps=8192;function Os(t,n,r){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)yy(t,n,r),t=t.sibling}function yy(t,n,r){switch(t.tag){case 26:Os(t,n,r),t.flags&Ps&&(t.memoizedState!==null?zw(r,sa,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&wS(r,t)));break;case 5:Os(t,n,r),t.flags&Ps&&(t=t.stateNode,(n&335544128)===n&&wS(r,t));break;case 3:case 4:var o=sa;sa=Cc(t.stateNode.containerInfo),Os(t,n,r),sa=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Ps,Ps=16777216,Os(t,n,r),Ps=o):Os(t,n,r));break;case 30:if(t.flags&Ps&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,Ri===null&&(Ri=new Map),Ri.set(o,u)}Os(t,n,r);break;default:Os(t,n,r)}}function Sy(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Mc(t){var n=t.deletions;if(t.flags&16){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Vn=o,by(o,t)}Sy(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)My(t),t=t.sibling}function My(t){switch(t.tag){case 0:case 11:case 15:Mc(t),t.flags&2048&&kr(9,t,t.return);break;case 3:Mc(t);break;case 12:Mc(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ef(t)):Mc(t);break;default:Mc(t)}}function Ef(t){var n=t.deletions;if(t.flags&16){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Vn=o,by(o,t)}Sy(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:kr(8,n,n.return),Ef(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Ef(n));break;default:Ef(n)}t=t.sibling}}function by(t,n){for(;Vn!==null;){var r=Vn;switch(r.tag){case 0:case 11:case 15:kr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:rc(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Vn=o;else e:for(r=t;Vn!==null;){o=Vn;var u=o.sibling,f=o.return;if(dy(o),o===r){Vn=null;break e}if(u!==null){u.return=f,Vn=u;break e}Vn=f}}}var NA={getCacheForType:function(t){var n=jn(An),r=n.data.get(t);return r===void 0&&(r=t(),n.data.set(t,r)),r},cacheSignal:function(){return jn(An).controller.signal}},UA=typeof WeakMap=="function"?WeakMap:Map,Yt=0,un=null,Pt=null,It=0,Jt=0,Ci=null,jr=!1,Po=!1,Qp=!1,sr=0,xn=0,qr=0,zs=0,Tf=0,Di=0,Oo=0,bc=null,_i=null,Kp=!1,Af=0,Ey=0,wf=1/0,Rf=null,Wr=null,gn=0,la=null,Is=null,Na=0,Jp=0,em=null,Ty=null,zo=null,Io=null,Fo=null,Ec=0,Cf=null;function Ni(){return Yt&2&&It!==0?It&-It:be.T!==null?um():wu()}function Ay(){if(Di===0)if(!(It&536870912)||Ut){var t=vs;vs<<=1,!(vs&3932160)&&(vs=262144),Di=t}else Di=536870912;return t=qn.current,t!==null&&(t.flags|=32),Di}function Bo(t,n){if(n!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=sS($a(t.memoizedProps,r))),Io===null&&(Io=[]),Io.push(n.bind(null,o))}}function xi(t,n,r){(t===un&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)&&(Ho(t,0),Yr(t,It,Di,!1)),Rr(t,r),(!(Yt&2)||t!==un)&&(t===un&&(!(Yt&2)&&(zs|=r),xn===4&&Yr(t,It,Di,!1)),Ua(t))}function wy(t,n,r){if(Yt&6)throw Error(s(327));var o=!r&&(n&127)===0&&(n&t.expiredLanes)===0||Ar(t,n),u=o?OA(t,n):nm(t,n,!0),f=o;do{if(u===0){Po&&!o&&Yr(t,n,0,!1);break}else{if(r=t.current.alternate,f&&!LA(r)){u=nm(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var A=t;u=bc;var B=A.current.memoizedState.isDehydrated;if(B&&(Ho(A,x).flags|=256),x=nm(A,x,!1),x!==2&&x!==6){if(Qp&&!B){A.errorRecoveryDisabledLanes|=f,zs|=f,u=4;break e}f=_i,_i=u,f!==null&&(_i===null?_i=f:_i.push.apply(_i,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Ho(t,0),Yr(t,n,0,!0);break}e:{switch(o=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Yr(o,n,Di,!jr);break e;case 2:_i=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Af+300-st(),10<u)){if(Yr(o,n,Di,!jr),Tr(o,0,!0)!==0)break e;Na=n,o.timeoutHandle=Sm(Ry.bind(null,o,r,_i,Rf,Kp,n,Di,zs,Oo,jr,f,"Throttled",-0,0),u);break e}Ry(o,r,_i,Rf,Kp,n,Di,zs,Oo,jr,f,null,-0,0)}}break}while(!0);Ua(t)}function Ry(t,n,r,o,u,f,x,A,B,J,le,ye,$,re){t.timeoutHandle=-1;var Be=n.subtreeFlags,tt=(f&335544064)===f;if(ye=null,(tt||Be&8192||(Be&16785408)===16785408)&&(ye={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},Ri=null,yy(n,f,ye),tt&&(Be=ye,tt=t.containerInfo,tt=(tt.nodeType===9?tt:tt.ownerDocument).__reactViewTransition,tt!=null&&(Be.count++,Be.waitingForViewTransition=!0,Be=Uc.bind(Be),tt.finished.then(Be,Be))),Be=(f&62914560)===f?Af-st():(f&4194048)===f?Ey-st():0,Be=Iw(ye,Be),Be!==null)){Na=f,t.cancelPendingCommit=Be(zy.bind(null,t,n,f,r,o,u,x,A,B,J,le,ye,null,$,re)),Yr(t,f,x,!J);return}zy(t,n,f,r,o,u,x,A,B,J,le,ye)}function LA(t){for(var n=t;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],f=u.getSnapshot;u=u.value;try{if(!Ai(f(),u))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Yr(t,n,r,o){n=kl(t,n),n&=~Tf,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var f=31-bt(u),x=1<<f;o[f]=-1,u&=~x}r!==0&&Eu(t,r,n)}function Df(){return Yt&6?!0:(Tc(0),!1)}function tm(){if(Pt!==null){if(Jt===0)var t=Pt.return;else t=Pt,er=Es=null,cp(t),Ao=null,lc=0,t=Pt;for(;t!==null;)Qx(t.alternate,t),t=t.return;Pt=null}}function Ho(t,n){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,iw(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),Na=0,tm(),un=t,Pt=r=Ka(t.current,null),It=n,Jt=0,Ci=null,jr=!1,Po=Ar(t,n),Qp=!1,Oo=Di=Tf=zs=qr=xn=0,_i=bc=null,Kp=!1,sr=kl(t,n),Iu(),r}function Cy(t,n){Et=null,be.H=cf,n===To||n===Yu?(n=z_(),Jt=3):n===$h?(n=z_(),Jt=4):Jt=n===Ep?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ci=n,Pt===null&&(xn=1,uf(t,Gi(n,t.current)))}function Dy(){var t=qn.current;return t===null?!0:(It&4194048)===It?Kn===null:(It&62914560)===It||It&536870912?t===Kn:!1}function Ny(){var t=be.H;return be.H=cf,t===null?cf:t}function Uy(){var t=be.A;return be.A=NA,t}function Nf(){xn=4,jr||(It&4194048)!==It&&qn.current!==null||(Po=!0),!(qr&134217727)&&!(zs&134217727)||un===null||Yr(un,It,Di,!1)}function nm(t,n,r){var o=Yt;Yt|=2;var u=Ny(),f=Uy();(un!==t||It!==n)&&(Rf=null,Ho(t,n)),n=!1;var x=xn;e:do try{if(Jt!==0&&Pt!==null){var A=Pt,B=Ci;switch(Jt){case 8:tm(),x=6;break e;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var J=Jt;if(Jt=0,Ci=null,Go(t,A,B,J),r&&Po){x=0;break e}break;default:J=Jt,Jt=0,Ci=null,Go(t,A,B,J)}}PA(),x=xn;break}catch(le){Cy(t,le)}while(!0);return n&&t.shellSuspendCounter++,er=Es=null,Yt=o,be.H=u,be.A=f,Pt===null&&(un=null,It=0,Iu()),x}function PA(){for(;Pt!==null;)Ly(Pt)}function OA(t,n){var r=Yt;Yt|=2;var o=Ny(),u=Uy();un!==t||It!==n?(Rf=null,wf=st()+500,Ho(t,n)):Po=Ar(t,n);e:do try{if(Jt!==0&&Pt!==null){n=Pt;var f=Ci;t:switch(Jt){case 1:Jt=0,Ci=null,Go(t,n,f,1);break;case 2:case 9:if(P_(f)){Jt=0,Ci=null,Py(n);break}n=function(){Jt!==2&&Jt!==9||un!==t||(Jt=7),Ua(t)},f.then(n,n);break e;case 3:Jt=7;break e;case 4:Jt=5;break e;case 7:P_(f)?(Jt=0,Ci=null,Py(n)):(Jt=0,Ci=null,Go(t,n,f,7));break;case 5:var x=null;switch(Pt.tag){case 26:x=Pt.memoizedState;case 5:case 27:var A=Pt;if(x?TS(x):A.stateNode.complete){Jt=0,Ci=null;var B=A.sibling;if(B!==null)Pt=B;else{var J=A.return;J!==null?(Pt=J,Uf(J)):Pt=null}break t}}Jt=0,Ci=null,Go(t,n,f,5);break;case 6:Jt=0,Ci=null,Go(t,n,f,6);break;case 8:tm(),xn=6;break e;default:throw Error(s(462))}}zA();break}catch(le){Cy(t,le)}while(!0);return er=Es=null,be.H=o,be.A=u,Yt=r,Pt!==null?0:(un=null,It=0,Iu(),xn)}function zA(){for(;Pt!==null&&!ze();)Ly(Pt)}function Ly(t){var n=Zx(t.alternate,t,sr);t.memoizedProps=t.pendingProps,n===null?Uf(t):Pt=n}function Py(t){var n=t,r=n.alternate;switch(n.tag){case 15:case 0:n=Vx(r,n,n.pendingProps,n.type,void 0,It);break;case 11:n=Vx(r,n,n.pendingProps,n.type.render,n.ref,It);break;case 5:cp(n);var o=n;o===Hn&&(Ut?(ku(o),o.tag===5&&o.stateNode!=null&&(fn=o.stateNode)):(ku(o),Ut=!0));default:Qx(r,n),n=Pt=b_(n,sr),n=Zx(r,n,sr)}t.memoizedProps=t.pendingProps,n===null?Uf(t):Pt=n}function Go(t,n,r,o){er=Es=null,cp(n),Ao=null,lc=0;var u=n.return;try{if(bA(t,u,n,r,It)){xn=1,uf(t,Gi(r,t.current)),Pt=null;return}}catch(f){if(u!==null)throw Pt=u,f;xn=1,uf(t,Gi(r,t.current)),Pt=null;return}n.flags&32768?(Ut||o===1?t=!0:Po||It&536870912?t=!1:(jr=t=!0,(o===2||o===9||o===3||o===6)&&(o=qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Oy(n,t)):Uf(n)}function Uf(t){var n=t;do{if(n.flags&32768){Oy(n,jr);return}t=n.return;var r=wA(n.alternate,n,sr);if(r!==null){Pt=r;return}if(n=n.sibling,n!==null){Pt=n;return}Pt=n=t}while(n!==null);xn===0&&(xn=5)}function Oy(t,n){do{var r=RA(t.alternate,t);if(r!==null){r.flags&=32767,Pt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(t=t.sibling,t!==null)){Pt=t;return}Pt=t=r}while(t!==null);xn=6,Pt=null}function zy(t,n,r,o,u,f,x,A,B,J,le,ye){t.cancelPendingCommit=null;do Lf();while(gn!==0);if(Yt&6)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===un&&(Pt=un=null,It=0),Is=n,la=t,Na=r,em=u,Ty=o,IA(t,n,r,x,A,B,ye)}}function IA(t,n,r,o,u,f,x){var A=n.lanes|n.childLanes;if(Jp=A,A|=Ih,bu(t,r,A,o,u,f),Io=null,(r&335544064)===r?(Fo=fA(t),o=10262):(Fo=null,o=10256),n.subtreeFlags&o||n.flags&o?(t.callbackNode=null,t.callbackPriority=0,kA(De,function(){return sm(),null})):(t.callbackNode=null,t.callbackPriority=0),_f=!1,o=(n.flags&13878)!==0,n.subtreeFlags&13878||o){o=be.T,be.T=null,u=Xe.p,Xe.p=2,f=Yt,Yt|=4;try{CA(t,n,r)}finally{Yt=f,Xe.p=u,be.T=o}}gn=1,_f?zo=cw(x,t.containerInfo,Fo,im,am,BA,rm,sm,FA):(im(),am(),rm())}function FA(t){if(gn!==0){var n=la.onRecoverableError;n(t,{componentStack:null})}}function BA(){gn===3&&(gn=0,_y(Is,la),gn=4)}function im(){if(gn===1){gn=0;var t=la,n=Is,r=Na,o=(n.flags&13878)!==0;if(n.subtreeFlags&13878||o){o=be.T,be.T=null;var u=Xe.p;Xe.p=2;var f=Yt;Yt|=4;try{yc=Sf=!1,gy(n,t,r),r=_m;var x=h_(t.containerInfo),A=r.focusedElem,B=r.selectionRange;if(x!==A&&A&&A.ownerDocument&&d_(A.ownerDocument.documentElement,A)){if(B!==null&&Uh(A)){var J=B.start,le=B.end;if(le===void 0&&(le=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(le,A.value.length);else{var ye=A.ownerDocument||document,$=ye&&ye.defaultView||window;if($.getSelection){var re=$.getSelection(),Be=A.textContent.length,tt=Math.min(B.start,Be),Tt=B.end===void 0?tt:Math.min(B.end,Be);!re.extend&&tt>Tt&&(x=Tt,Tt=tt,tt=x);var K=f_(A,tt),j=f_(A,Tt);if(K&&j&&(re.rangeCount!==1||re.anchorNode!==K.node||re.anchorOffset!==K.offset||re.focusNode!==j.node||re.focusOffset!==j.offset)){var ie=ye.createRange();ie.setStart(K.node,K.offset),re.removeAllRanges(),tt>Tt?(re.addRange(ie),re.extend(j.node,j.offset)):(ie.setEnd(j.node,j.offset),re.addRange(ie))}}}}for(ye=[],re=A;re=re.parentNode;)re.nodeType===1&&ye.push({element:re,left:re.scrollLeft,top:re.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<ye.length;A++){var xe=ye[A];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}Zo=!!vm,_m=vm=null}finally{Yt=f,Xe.p=u,be.T=o}}t.current=n,gn=2}}function am(){if(gn===2){gn=0;var t=la,n=Is,r=(n.flags&8772)!==0;if(n.subtreeFlags&8772||r){r=be.T,be.T=null;var o=Xe.p;Xe.p=2;var u=Yt;Yt|=4;try{uy(t,n.alternate,n)}finally{Yt=u,Xe.p=o,be.T=r}}gn=3}}function rm(){if(gn===4||gn===3){gn=0;var t=zo;zo=null,Pe();var n=la,r=Is,o=Na,u=Ty,f=(o&335544064)===o?10262:10256;if(r.subtreeFlags&f||r.flags&f?gn=5:(gn=0,Is=la=null,Iy(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Wr=null),ql(o),r=r.stateNode,lt&&typeof lt.onCommitFiberRoot=="function")try{lt.onCommitFiberRoot(et,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=be.T,f=Xe.p,Xe.p=2,be.T=null;try{for(var x=n.onRecoverableError,A=0;A<u.length;A++){var B=u[A];x(B.value,{componentStack:B.stack})}}finally{be.T=r,Xe.p=f}}if(u=Io,x=Fo,Fo=null,u!==null&&(Io=null,x===null&&(x=[]),t!==null))for(B=0;B<u.length;B++)r=(0,u[B])(x),r!==void 0&&t.finished.finally(r);Na&3&&Lf(),Ua(n),f=n.pendingLanes,o&261930&&f&42?n===Cf?Ec++:(Ec=0,Cf=n):(Ec=0,Cf=null),Tc(0)}}function Iy(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,rc(n)))}function Lf(){return zo!==null&&(zo.skipTransition(),zo=null),im(),am(),rm(),sm()}function sm(){if(gn!==5)return!1;var t=la,n=Jp;Jp=0;var r=ql(Na),o=be.T,u=Xe.p;try{Xe.p=32>r?32:r,be.T=null,r=em,em=null;var f=la,x=Na;if(gn=0,Is=la=null,Na=0,Yt&6)throw Error(s(331));var A=Yt;if(Yt|=4,My(f.current),xy(f,f.current,x,r),Yt=A,Tc(0,!1),lt&&typeof lt.onPostCommitFiberRoot=="function")try{lt.onPostCommitFiberRoot(et,f)}catch{}return!0}finally{Xe.p=u,be.T=o,Iy(t,n)}}function Fy(t,n,r){n=Gi(r,n),n=bp(t.stateNode,n,2),t=Br(t,n,2),t!==null&&(Rr(t,2),Ua(t))}function en(t,n,r){if(t.tag===3)Fy(t,t,r);else for(;n!==null;){if(n.tag===3){Fy(n,t,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Wr===null||!Wr.has(o))){t=Gi(r,t),r=Px(2),o=Br(n,r,2),o!==null&&(Ox(r,o,n,t),Rr(o,2),Ua(o));break}}n=n.return}}function om(t,n,r){var o=t.pingCache;if(o===null){o=t.pingCache=new UA;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(r)||(Qp=!0,u.add(r),t=HA.bind(null,t,n,r),n.then(t,t))}function HA(t,n,r){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,un===t&&(It&r)===r&&(xn===4||xn===3&&(It&62914560)===It&&300>st()-Af?Yt&2?Tf|=r:Ho(t,0):Tf|=r,Oo===It&&(Oo=0)),Ua(t)}function By(t,n){n===0&&(n=Xl()),t=Ss(t,n),t!==null&&(Rr(t,n),Ua(t))}function GA(t){var n=t.memoizedState,r=0;n!==null&&(r=n.retryLane),By(t,r)}function VA(t,n){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),By(t,r)}function kA(t,n){return Ge(t,n)}var Vo=null,ko=null,lm=!1,Pf=!1,cm=!1,Zr=0;function Ua(t){t!==ko&&t.next===null&&(ko===null?Vo=ko=t:ko=ko.next=t),Pf=!0,lm||(lm=!0,jA())}function Tc(t,n){if(!cm&&Pf){cm=!0;do for(var r=!1,o=Vo;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,A=o.pingedLanes;f=(1<<31-bt(42|t)+1)-1,f&=u&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(r=!0,ky(o,f))}else f=It,f=Tr(o,o===un?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),!(f&3)||Ar(o,f)||(r=!0,ky(o,f));o=o.next}while(r);cm=!1}}function XA(){Hy()}function Hy(){Pf=lm=!1;var t=0;Zr!==0&&nw()&&(t=Zr);for(var n=st(),r=null,o=Vo;o!==null;){var u=o.next,f=Gy(o,n);f===0?(o.next=null,r===null?Vo=u:r.next=u,u===null&&(ko=r)):(r=o,(t!==0||f&3)&&(Pf=!0)),o=u}gn!==0&&gn!==5||Tc(t),Zr!==0&&(Zr=0)}function Gy(t,n){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-bt(f),A=1<<x,B=u[x];B===-1?(!(A&r)||A&o)&&(u[x]=uo(A,n)):B<=n&&(t.expiredLanes|=A),f&=~A}if(n=un,r=It,r=Tr(t,t===n?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===n&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&We(o),t.callbackNode=null,t.callbackPriority=0;if(!(r&3)||Ar(t,r)){if(n=r&-r,n===t.callbackPriority)return n;switch(o!==null&&We(o),ql(r)){case 2:case 8:r=W;break;case 32:r=De;break;case 268435456:r=je;break;default:r=De}return o=Vy.bind(null,t),r=Ge(r,o),t.callbackPriority=n,t.callbackNode=r,n}return o!==null&&o!==null&&We(o),t.callbackPriority=2,t.callbackNode=null,2}function Vy(t,n){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Lf()&&t.callbackNode!==r)return null;var o=It;return o=Tr(t,t===un?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(wy(t,o,n),Gy(t,st()),t.callbackNode!=null&&t.callbackNode===r?Vy.bind(null,t):null)}function ky(t,n){if(Lf())return null;wy(t,n,!0)}function jA(){aw(function(){Yt&6?Ge(Gt,XA):Hy()})}function um(){if(Zr===0){var t=ws;t===0&&(t=co,co<<=1,!(co&261888)&&(co=256)),Zr=t}return Zr}function Xy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Cu(t)}function qA(t,n,r,o,u){if(n==="submit"&&r&&r.stateNode===u){var f=Xy((u[se]||null).action),x=o.submitter;x&&(n=(n=x[se]||null)?Xy(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new Lu("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Zr!==0){var B=new FormData(u,x);_p(r,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(A.preventDefault(),B=new FormData(u,x),_p(r,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var fm=0;fm<zh.length;fm++){var dm=zh[fm],WA=dm.toLowerCase(),YA=dm[0].toUpperCase()+dm.slice(1);aa(WA,"on"+YA)}aa(g_,"onAnimationEnd"),aa(v_,"onAnimationIteration"),aa(__,"onAnimationStart"),aa("dblclick","onDoubleClick"),aa("focusin","onFocus"),aa("focusout","onBlur"),aa(iA,"onTransitionRun"),aa(aA,"onTransitionStart"),aa(rA,"onTransitionCancel"),aa(x_,"onTransitionEnd"),Rt("onMouseEnter",["mouseout","mouseover"]),Rt("onMouseLeave",["mouseout","mouseover"]),Rt("onPointerEnter",["pointerout","pointerover"]),Rt("onPointerLeave",["pointerout","pointerover"]),Mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ac="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ZA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ac));function jy(t,n){n=(n&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var A=o[x],B=A.instance,J=A.currentTarget;if(A=A.listener,B!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=J;try{f(u)}catch(le){zu(le)}u.currentTarget=null,f=B}else for(x=0;x<o.length;x++){if(A=o[x],B=A.instance,J=A.currentTarget,A=A.listener,B!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=J;try{f(u)}catch(le){zu(le)}u.currentTarget=null,f=B}}}}function Ot(t,n){var r=n[oe];r===void 0&&(r=n[oe]=new Set);var o=t+"__bubble";r.has(o)||(qy(n,t,2,!1),r.add(o))}function hm(t,n,r){var o=0;n&&(o|=4),qy(r,t,o,n)}var Of="_reactListening"+Math.random().toString(36).slice(2);function pm(t){if(!t[Of]){t[Of]=!0,Un.forEach(function(r){r!=="selectionchange"&&(ZA.has(r)||hm(r,!1,t),hm(r,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Of]||(n[Of]=!0,hm("selectionchange",!1,n))}}function qy(t,n,r,o){switch(OS(n)){case 2:var u=Gw;break;case 8:u=Vw;break;default:u=Pm}r=u.bind(null,n,r,t),u=void 0,!Mh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,r,{capture:!0,passive:u}):t.addEventListener(n,r,!0):u!==void 0?t.addEventListener(n,r,{passive:u}):t.addEventListener(n,r,!1)}function mm(t,n,r,o,u){var f=o;if(!(n&1)&&!(n&2)&&o!==null)e:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var A=o.stateNode.containerInfo;if(A===u)break;if(x===4)for(x=o.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;A!==null;){if(x=vt(A),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){o=f=x;continue e}A=A.parentNode}}o=o.return}qv(function(){var J=f,le=yh(r),ye=[];e:{var $=y_.get(t);if($!==void 0){var re=Lu,Be=t;switch(t){case"keypress":if(Nu(r)===0)break e;case"keydown":case"keyup":re=LT;break;case"focusin":Be="focus",re=Ah;break;case"focusout":Be="blur",re=Ah;break;case"beforeblur":case"afterblur":re=Ah;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=Zv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=ST;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=FT;break;case g_:case v_:case __:re=ET;break;case x_:re=HT;break;case"scroll":case"scrollend":re=xT;break;case"wheel":re=VT;break;case"copy":case"cut":case"paste":re=AT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=Qv;break;case"submit":re=zT;break;case"toggle":case"beforetoggle":re=XT}var tt=(n&4)!==0,Tt=!tt&&(t==="scroll"||t==="scrollend"),K=tt?$!==null?$+"Capture":null:$;tt=[];for(var j=J,ie;j!==null;){var xe=j;if(ie=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||ie===null||K===null||(xe=Yl(j,K),xe!=null&&tt.push(wc(j,xe,ie))),Tt)break;j=j.return}0<tt.length&&($=new re($,Be,null,r,le),ye.push({event:$,listeners:tt}))}}if(!(n&7)){e:{if(re=t==="mouseover"||t==="pointerover",$=t==="mouseout"||t==="pointerout",re&&r!==xh&&(Be=r.relatedTarget||r.fromElement)&&(vt(Be)||Be[ae]))break e;($||re)&&(Be=le.window===le?le:(re=le.ownerDocument)?re.defaultView||re.parentWindow:window,$?(re=r.relatedTarget||r.toElement,$=J,re=re?vt(re):null,re!==null&&(Tt=c(re),tt=re.tag,re!==Tt||tt!==5&&tt!==27&&tt!==6)&&(re=null)):($=null,re=J),$!==re&&(tt=Zv,xe="onMouseLeave",K="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(tt=Qv,xe="onPointerLeave",K="onPointerEnter",j="pointer"),Tt=$==null?Be:Xt($),ie=re==null?Be:Xt(re),Be=new tt(xe,j+"leave",$,r,le),Be.target=Tt,Be.relatedTarget=ie,xe=null,vt(le)===J&&(tt=new tt(K,j+"enter",re,r,le),tt.target=ie,tt.relatedTarget=Tt,xe=tt),Tt=xe,tt=$&&re?L($,re,$A):null,$!==null&&Wy(ye,Be,$,tt,!1),re!==null&&Tt!==null&&Wy(ye,Tt,re,tt,!0)))}e:{if($=J?Xt(J):window,re=$.nodeName&&$.nodeName.toLowerCase(),re==="select"||re==="input"&&$.type==="file")var $e=r_;else if(i_($))if(s_)$e=eA;else{$e=KT;var Ft=QT}else re=$.nodeName,!re||re.toLowerCase()!=="input"||$.type!=="checkbox"&&$.type!=="radio"?J&&_h(J.elementType)&&($e=r_):$e=JT;if($e&&($e=$e(t,J))){a_(ye,$e,r,le);break e}Ft&&Ft(t,$,J)}switch(Ft=J?Xt(J):window,t){case"focusin":(i_(Ft)||Ft.contentEditable==="true")&&(vo=Ft,Lh=J,nc=null);break;case"focusout":nc=Lh=vo=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,p_(ye,r,le);break;case"selectionchange":if(nA)break;case"keydown":case"keyup":p_(ye,r,le)}var ot;if(Rh)e:{switch(t){case"compositionstart":var ht="onCompositionStart";break e;case"compositionend":ht="onCompositionEnd";break e;case"compositionupdate":ht="onCompositionUpdate";break e}ht=void 0}else go?t_(t,r)&&(ht="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(ht="onCompositionStart");ht&&(Kv&&r.locale!=="ko"&&(go||ht!=="onCompositionStart"?ht==="onCompositionEnd"&&go&&(ot=Wv()):(Dr=le,bh="value"in Dr?Dr.value:Dr.textContent,go=!0)),Ft=zf(J,ht),0<Ft.length&&(ht=new $v(ht,t,null,r,le),ye.push({event:ht,listeners:Ft}),ot?ht.data=ot:(ot=n_(r),ot!==null&&(ht.data=ot)))),(ot=qT?WT(t,r):YT(t,r))&&(ht=zf(J,"onBeforeInput"),0<ht.length&&(Ft=new $v("onBeforeInput","beforeinput",null,r,le),ye.push({event:Ft,listeners:ht}),Ft.data=ot)),qA(ye,t,J,r,le)}jy(ye,n)})}function wc(t,n,r){return{instance:t,listener:n,currentTarget:r}}function zf(t,n){for(var r=n+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Yl(t,r),u!=null&&o.unshift(wc(t,u,f)),u=Yl(t,n),u!=null&&o.push(wc(t,u,f))),t.tag===3)return o;t=t.return}return[]}function $A(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Wy(t,n,r,o,u){for(var f=n._reactName,x=[];r!==null&&r!==o;){var A=r,B=A.alternate,J=A.stateNode;if(A=A.tag,B!==null&&B===o)break;A!==5&&A!==26&&A!==27||J===null||(B=J,u?(J=Yl(r,f),J!=null&&x.unshift(wc(r,J,B))):u||(J=Yl(r,f),J!=null&&x.push(wc(r,J,B)))),r=r.return}x.length!==0&&t.push({event:n,listeners:x})}var QA=/\r\n?/g,KA=/\u0000|\uFFFD/g;function Yy(t){return(typeof t=="string"?t:""+t).replace(QA,`
`).replace(KA,"")}function Zy(t,n){return n=Yy(n),Yy(t)===n}function tn(t,n,r,o,u,f){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||ho(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&ho(t,""+o);else return;break;case"className":Wt(t,"class",o);break;case"tabIndex":Wt(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Wt(t,r,o);break;case"style":Xv(t,o,f);return;case"data":if(n!=="object"){Wt(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Cu(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(r==="formAction"?(n!=="input"&&tn(t,n,"name",u.name,u,null),tn(t,n,"formEncType",u.formEncType,u,null),tn(t,n,"formMethod",u.formMethod,u,null),tn(t,n,"formTarget",u.formTarget,u,null)):(tn(t,n,"encType",u.encType,u,null),tn(t,n,"method",u.method,u,null),tn(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Cu(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=Ma);return;case"onScroll":o!=null&&Ot("scroll",t);return;case"onScrollEnd":o!=null&&Ot("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=Cu(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":Ot("beforetoggle",t),Ot("toggle",t),Ti(t,"popover",o);break;case"xlinkActuate":Bn(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Bn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Bn(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Bn(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Bn(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Bn(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Bn(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Bn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Bn(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ti(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=vT.get(r)||r,Ti(t,r,o);else return}at=!0}function gm(t,n,r,o,u,f){switch(r){case"style":Xv(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")ho(t,o);else if(typeof o=="number"||typeof o=="bigint")ho(t,""+o);else return;break;case"onScroll":o!=null&&Ot("scroll",t);return;case"onScrollEnd":o!=null&&Ot("scrollend",t);return;case"onClick":o!=null&&(t.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ye.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),f=r.slice(2,u?r.length-7:void 0),n=t[se]||null,n=n!=null?n[r]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(f,o,u);break e}at=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):Ti(t,r,o)}return}at=!0}function Zn(t,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ot("error",t),Ot("load",t);var o=!1,u=!1,f;for(f in r)if(r.hasOwnProperty(f)){var x=r[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:tn(t,n,f,x,r,null)}}u&&tn(t,n,"srcSet",r.srcSet,r,null),o&&tn(t,n,"src",r.src,r,null);return;case"input":Ot("invalid",t);var A=f=x=u=null,B=null,J=null;for(o in r)if(r.hasOwnProperty(o)){var le=r[o];if(le!=null)switch(o){case"name":u=le;break;case"type":x=le;break;case"checked":B=le;break;case"defaultChecked":J=le;break;case"value":f=le;break;case"defaultValue":A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:tn(t,n,o,le,r,null)}}Hv(t,f,A,B,J,x,u,!1);return;case"select":Ot("invalid",t),o=x=f=null;for(u in r)if(r.hasOwnProperty(u)&&(A=r[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":o=A;default:tn(t,n,u,A,r,null)}n=f,r=x,t.multiple=!!o,n!=null?fo(t,!!o,n,!1):r!=null&&fo(t,!!o,r,!0);return;case"textarea":Ot("invalid",t),f=u=o=null;for(x in r)if(r.hasOwnProperty(x)&&(A=r[x],A!=null))switch(x){case"value":o=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:tn(t,n,x,A,r,null)}Vv(t,o,u,f);return;case"option":for(B in r)if(r.hasOwnProperty(B)&&(o=r[B],o!=null))switch(B){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:tn(t,n,B,o,r,null)}return;case"dialog":Ot("beforetoggle",t),Ot("toggle",t),Ot("cancel",t),Ot("close",t);break;case"iframe":case"object":Ot("load",t);break;case"video":case"audio":for(o=0;o<Ac.length;o++)Ot(Ac[o],t);break;case"image":Ot("error",t),Ot("load",t);break;case"details":Ot("toggle",t);break;case"embed":case"source":case"link":Ot("error",t),Ot("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in r)if(r.hasOwnProperty(J)&&(o=r[J],o!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:tn(t,n,J,o,r,null)}return;default:if(_h(n)){for(le in r)r.hasOwnProperty(le)&&(o=r[le],o!==void 0&&gm(t,n,le,o,r,void 0));return}}for(A in r)r.hasOwnProperty(A)&&(o=r[A],o!=null&&tn(t,n,A,o,r,null))}var JA={};function ew(t,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,A=null,B=null,J=null,le=null;for(re in r){var ye=r[re];if(r.hasOwnProperty(re)&&ye!=null)switch(re){case"checked":break;case"value":break;case"defaultValue":B=ye;default:o.hasOwnProperty(re)||tn(t,n,re,null,o,ye)}}for(var $ in o){var re=o[$];if(ye=r[$],o.hasOwnProperty($)&&(re!=null||ye!=null))switch($){case"type":re!==ye&&(at=!0),f=re;break;case"name":re!==ye&&(at=!0),u=re;break;case"checked":re!==ye&&(at=!0),J=re;break;case"defaultChecked":re!==ye&&(at=!0),le=re;break;case"value":re!==ye&&(at=!0),x=re;break;case"defaultValue":re!==ye&&(at=!0),A=re;break;case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(s(137,n));break;default:re!==ye&&tn(t,n,$,re,o,ye)}}gh(t,x,A,B,J,le,f,u);return;case"select":re=x=A=$=null;for(f in r)if(B=r[f],r.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":re=B;default:o.hasOwnProperty(f)||tn(t,n,f,null,o,B)}for(u in o)if(f=o[u],B=r[u],o.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(at=!0),$=f;break;case"defaultValue":f!==B&&(at=!0),A=f;break;case"multiple":f!==B&&(at=!0),x=f;default:f!==B&&tn(t,n,u,f,o,B)}n=A,r=x,o=re,$!=null?fo(t,!!r,$,!1):!!o!=!!r&&(n!=null?fo(t,!!r,n,!0):fo(t,!!r,r?[]:"",!1));return;case"textarea":re=$=null;for(A in r)if(u=r[A],r.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:tn(t,n,A,null,o,u)}for(x in o)if(u=o[x],f=r[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(at=!0),$=u;break;case"defaultValue":u!==f&&(at=!0),re=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&tn(t,n,x,u,o,f)}Gv(t,$,re);return;case"option":for(var Be in r)if($=r[Be],r.hasOwnProperty(Be)&&$!=null&&!o.hasOwnProperty(Be))switch(Be){case"selected":t.selected=!1;break;default:tn(t,n,Be,null,o,$)}for(B in o)if($=o[B],re=r[B],o.hasOwnProperty(B)&&$!==re&&($!=null||re!=null))switch(B){case"selected":$!==re&&(at=!0),t.selected=$&&typeof $!="function"&&typeof $!="symbol";break;default:tn(t,n,B,$,o,re)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var tt in r)$=r[tt],r.hasOwnProperty(tt)&&$!=null&&!o.hasOwnProperty(tt)&&tn(t,n,tt,null,o,$);for(J in o)if($=o[J],re=r[J],o.hasOwnProperty(J)&&$!==re&&($!=null||re!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:tn(t,n,J,$,o,re)}return;default:if(_h(n)){for(var Tt in r)$=r[Tt],r.hasOwnProperty(Tt)&&$!==void 0&&!o.hasOwnProperty(Tt)&&gm(t,n,Tt,void 0,o,$);for(le in o)$=o[le],re=r[le],!o.hasOwnProperty(le)||$===re||$===void 0&&re===void 0||gm(t,n,le,$,o,re);return}}for(var K in r)$=r[K],r.hasOwnProperty(K)&&$!=null&&!o.hasOwnProperty(K)&&tn(t,n,K,null,o,$);for(ye in o)$=o[ye],re=r[ye],!o.hasOwnProperty(ye)||$===re||$==null&&re==null||tn(t,n,ye,$,o,re)}function $y(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tw(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],f=u.transferSize,x=u.initiatorType,A=u.duration;if(f&&A&&$y(x)){for(x=0,A=u.responseEnd,o+=1;o<r.length;o++){var B=r[o],J=B.startTime;if(J>A)break;var le=B.transferSize,ye=B.initiatorType;le&&$y(ye)&&(B=B.responseEnd,x+=le*(B<A?1:(A-J)/(B-J)))}if(--o,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vm=null,_m=null;function Rc(t){return t.nodeType===9?t:t.ownerDocument}function Qy(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ky(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Jy(t,n,r,o){return r=Rc(r).createElement(t),r[Y]=o,r[se]=n,Zn(r,t,n),At(r),r}function xm(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ym=null;function nw(){var t=window.event;return t&&t.type==="popstate"?t===ym?!1:(ym=t,!0):(ym=null,!1)}var Sm=typeof setTimeout=="function"?setTimeout:void 0,iw=typeof clearTimeout=="function"?clearTimeout:void 0,eS=typeof Promise=="function"?Promise:void 0,tS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sm,aw=typeof queueMicrotask=="function"?queueMicrotask:typeof eS<"u"?function(t){return eS.resolve(null).then(t).catch(rw)}:Sm;function rw(t){setTimeout(function(){throw t})}function $r(t){return t==="head"}function nS(t,n){var r=n,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),$o(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Cm(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Cm(r);for(var f=r.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[Je]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||r.removeChild(f),f=x}}else r==="body"&&Cm(t.ownerDocument.body);r=u}while(r);$o(n)}function iS(t,n){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function aS(t,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function rS(t,n){t=t.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(r=n.display,t.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?t.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function sw(t,n,r){return r=r.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function Mm(t){var n=t.getBoundingClientRect(),r=getComputedStyle(t);return sw(n,r,t)}function ow(t){return t.documentElement.clientHeight}function lw(t){this.addEventListener("load",t),this.addEventListener("error",t)}function cw(t,n,r,o,u,f,x,A,B){var J=n.nodeType===9?n:n.ownerDocument;try{var le=J.startViewTransition({update:function(){var $=J.defaultView,re=$.navigation&&$.navigation.transition,Be=J.fonts.status;o();var tt=[];if(Be==="loaded"&&(ow(J),J.fonts.status==="loading"&&tt.push(J.fonts.ready)),Be=tt.length,t!==null)for(var Tt=t.suspenseyImages,K=0,j=0;j<Tt.length;j++){var ie=Tt[j];if(!ie.complete){var xe=ie.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<$.innerHeight&&xe.left<$.innerWidth){if(K+=AS(ie),K>Bf){tt.length=Be;break}ie=new Promise(lw.bind(ie)),tt.push(ie)}}}if(0<tt.length)return $=Promise.race([Promise.all(tt),new Promise(function($e){return setTimeout($e,500)})]).then(u,u),(re?Promise.allSettled([re.finished,$]):$).then(f,f);if(u(),re)return re.finished.then(f,f);f()},types:r});J.__reactViewTransition=le;var ye=[];return le.ready.then(function(){for(var $=J.documentElement.getAnimations({subtree:!0}),re=0;re<$.length;re++){var Be=$[re],tt=Be.effect,Tt=tt.pseudoElement;if(Tt!=null&&Tt.startsWith("::view-transition")){ye.push(Be),Be=tt.getKeyframes();for(var K=Tt=void 0,j=!0,ie=0;ie<Be.length;ie++){var xe=Be[ie],$e=xe.width;if(Tt===void 0)Tt=$e;else if(Tt!==$e){j=!1;break}if($e=xe.height,K===void 0)K=$e;else if(K!==$e){j=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}j&&Tt!==void 0&&K!==void 0&&(tt.setKeyframes(Be),j=getComputedStyle(tt.target,tt.pseudoElement),j.width!==Tt||j.height!==K)&&(j=Be[0],j.width=Tt,j.height=K,j=Be[Be.length-1],j.width=Tt,j.height=K,tt.setKeyframes(Be))}}x()},function($){J.__reactViewTransition===le&&(J.__reactViewTransition=null);try{if(typeof $=="object"&&$!==null)switch($.name){case"InvalidStateError":($.message==="View transition was skipped because document visibility state is hidden."||$.message==="Skipping view transition because document visibility state has become hidden."||$.message==="Skipping view transition because viewport size changed."||$.message==="Transition was aborted because of invalid state")&&($=null)}$!==null&&B($)}finally{o(),u(),x()}}),le.finished.finally(function(){for(var $=0;$<ye.length;$++)ye[$].cancel();J.__reactViewTransition===le&&(J.__reactViewTransition=null),A()}),le}catch{return o(),u(),x(),null}}function Fs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var f=r[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(r[u])}return o},Fs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sS(t){return{name:t,group:new Fs("group",t),imagePair:new Fs("image-pair",t),old:new Fs("old",t),new:new Fs("new",t)}}function Ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ui.prototype.addEventListener=function(t,n,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(lS(f,t,n,r)===-1){var x=this,A=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(A=function(B){x.removeEventListener(t,n,r),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),o!==null&&(u=x.removeEventListener.bind(x,t,n,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Xo(r),f.push({type:t,listener:n,optionsOrUseCapture:r,attachedListener:A,cleanup:u}),g(this._fragmentFiber.child,!1,uw,t,A,o)}this._eventListeners=f}};function uw(t,n,r,o){return y(t).addEventListener(n,r,o),!1}Ui.prototype.removeEventListener=function(t,n,r){var o=this._eventListeners;if(o!==null&&(n=lS(o,t,n,r),n!==-1)){var u=o[n];r=u.attachedListener;var f=u.cleanup;u=Xo(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,fw,t,r,u),o.splice(n,1),f!==null&&f()}};function fw(t,n,r,o){return y(t).removeEventListener(n,r,o),!1}function Xo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function oS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function lS(t,n,r,o){if(t.length===0)return-1;o=oS(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===r&&oS(f.optionsOrUseCapture)===o)return u}return-1}Ui.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=y(n);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var f=r[u];o.addEventListener(f.type,f.attachedListener,Xo(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)f=r[u],o.removeEventListener(f.type,f.attachedListener,Xo(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,cS,t,void 0,void 0)};function cS(t,n){return t.tag===6?!1:(t=y(t),bw(t,n))}Ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,bm,n,void 0,void 0);for(var r=n.length-1;0<=r&&!cS(n[r],t);r--);};function bm(t,n){return n.push(t),!1}Ui.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=Rc(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,dw,t,void 0,void 0))};function dw(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,hw,t,void 0,void 0)};function hw(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}Ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,pw,t,void 0,void 0);for(var r=n=0;r<ca.length;r++){var o=ca[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):ca[n++]=o}ca.length=n}};function pw(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var ca=[],Em=!1;function mw(t,n,r){ca.push({fragmentInstance:t,observer:n,instance:r}),Em||(Em=!0,Ew(function(){Em=!1;var o=ca;ca=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}Ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,gw,t,void 0,void 0),t};function gw(t,n){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),n.push.apply(n,r.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}Ui.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},Ui.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];g(this._fragmentFiber.child,!1,bm,r,void 0,void 0);var o=y(n);if(r.length===0){if(r=o,S(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=b(n)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=y(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(r[0]),u=y(r[r.length-1]);var f=S(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&u===t||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vw(n,this._fragmentFiber,r[0],r[r.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vw(t,n,r,o,u){var f=vt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){r=!0;break e}f=f.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;e:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===r)&&(n=L(r,f,k),n===null?n=!1:(g(n,!0,I,f,r),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=L(o,f,k),n===null?n=!1:(g(n,!0,N,f,o),f=M,R=M=null,n=f!==null)),n):!1}function uS(t,n){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,bm,n,void 0,void 0);var r=t!==!1;if(n.length===0){var o=b(this._fragmentFiber);if(o=r?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=y(o),uS(t,r);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var u=n[o];u.tag===6?(u=y(u),uS(u,r)):y(u).scrollIntoView(t),o+=r?-1:1}};function _w(t,n){return t=y(t),fS(t,n),!1}function fS(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function dS(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,Xo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(f){for(var x=0,A=0;A<ca.length;A++){var B=ca[A];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(ca[x++]=B)}ca.length=x,f.observe(t)}),fS(t,n))}function xw(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,Xo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(f){typeof f.rootMargin=="string"?mw(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Tm(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Tm(r),gt(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function yw(t,n,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=qi(t.nextSibling),t===null)break}return null}function Sw(t,n,r){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=qi(t.nextSibling),t===null))return null;return t}function hS(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=qi(t.nextSibling),t===null))return null;return t}function Am(t){return t.data==="$?"||t.data==="$~"}function wm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Mw(t,n){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function qi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Rm=null;function pS(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(n===0)return qi(t.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}t=t.nextSibling}return null}function mS(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return t;n--}else r!=="/$"&&r!=="/&"||n++}t=t.previousSibling}return null}function bw(t,n){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function Ew(t){tS(function(){tS(function(n){return t(n)})})}function gS(t,n,r){switch(n=Rc(r),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function vS(t,n,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&tn(t,n,o,null,JA,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ma&&(t.onclick=null),gt(t)}function Cm(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);gt(t)}var Wi=new Map,_S=new Set;function Cc(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var or=Xe.d;Xe.d={f:Tw,r:Aw,D:ww,C:Rw,L:Cw,m:Dw,X:Uw,S:Nw,M:Lw};function Tw(){var t=or.f(),n=Df();return t||n}function Aw(t){var n=nt(t);n!==null&&n.tag===5&&n.type==="form"?yx(n):or.r(t)}var jo=typeof document>"u"?null:document;function xS(t,n,r){var o=jo;if(o&&typeof n=="string"&&n){var u=Bi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),_S.has(u)||(_S.add(u),t={rel:t,crossOrigin:r,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Zn(n,"link",t),At(n),o.head.appendChild(n)))}}function ww(t){or.D(t),xS("dns-prefetch",t,null)}function Rw(t,n){or.C(t,n),xS("preconnect",t,n)}function Cw(t,n,r){or.L(t,n,r);var o=jo;if(o&&t&&n){var u='link[rel="preload"][as="'+Bi(n)+'"]';n==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+Bi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+Bi(r.imageSizes)+'"]')):u+='[href="'+Bi(t)+'"]';var f=u;switch(n){case"style":f=qo(t);break;case"script":f=Wo(t)}if(!(Wi.has(f)||(t=P({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:t,as:n},r),Wi.set(f,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Dc(f))||n==="script"&&o.querySelector(Nc(f))))){var x=o.createElement("link");Zn(x,"link",t),n==="style"&&(x[it]=!0,x.onload=x.onerror=function(){Qt(x)}),At(x),o.head.appendChild(x)}}}function Dw(t,n){or.m(t,n);var r=jo;if(r&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Bi(o)+'"][href="'+Bi(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Wo(t)}if(!Wi.has(f)&&(t=P({rel:"modulepreload",href:t},n),Wi.set(f,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Nc(f)))return}o=r.createElement("link"),Zn(o,"link",t),At(o),r.head.appendChild(o)}}}function Nw(t,n,r){or.S(t,n,r);var o=jo;if(o&&t){var u=rn(o).hoistableStyles,f=qo(t);n=n||"default";var x=u.get(f);if(!x){var A={loading:0,preload:null};if(x=o.querySelector(Dc(f)))A.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},r),(r=Wi.get(f))&&Dm(t,r);var B=x=o.createElement("link");At(B),Zn(B,"link",t),B._p=new Promise(function(J,le){B.onload=J,B.onerror=le}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,If(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:A},u.set(f,x)}}}function Uw(t,n){or.X(t,n);var r=jo;if(r&&t){var o=rn(r).hoistableScripts,u=Wo(t),f=o.get(u);f||(f=r.querySelector(Nc(u)),f||(t=P({src:t,async:!0},n),(n=Wi.get(u))&&Nm(t,n),f=r.createElement("script"),At(f),Zn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Lw(t,n){or.M(t,n);var r=jo;if(r&&t){var o=rn(r).hoistableScripts,u=Wo(t),f=o.get(u);f||(f=r.querySelector(Nc(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Wi.get(u))&&Nm(t,n),f=r.createElement("script"),At(f),Zn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function yS(t,n,r,o){var u=(u=mt.current)?Cc(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=qo(r.href),n=rn(u).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=qo(r.href);var f=rn(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(Dc(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Wi.get(t),f||(f={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Wi.set(t,f)),Pw(u,t,f,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Wo(r),n=rn(u).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function qo(t){return'href="'+Bi(t)+'"'}function Dc(t){return'link[rel="stylesheet"]['+t+"]"}function SS(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function Pw(t,n,r,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[it]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[it]=!0,n.onload=n.onerror=Qt.bind(null,n),Zn(n,"link",r),At(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Wo(t){return'[src="'+Bi(t)+'"]'}function Nc(t){return"script[async]"+t}function MS(t,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Bi(r.href)+'"]');if(o)return n.instance=o,At(o),o;var u=P({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),At(o),Zn(o,"style",u),If(o,r.precedence,t),n.instance=o;case"stylesheet":u=qo(r.href);var f=t.querySelector(Dc(u));if(f)return n.state.loading|=4,n.instance=f,At(f),f;o=SS(r),(u=Wi.get(u))&&Dm(o,u),f=(t.ownerDocument||t).createElement("link"),At(f);var x=f;return x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),Zn(f,"link",o),n.state.loading|=4,If(f,r.precedence,t),n.instance=f;case"script":return f=Wo(r.src),(u=t.querySelector(Nc(f)))?(n.instance=u,At(u),u):(o=r,(u=Wi.get(f))&&(o=P({},r),Nm(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),At(u),Zn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(o=n.instance,n.state.loading|=4,If(o,r.precedence,t));return n.instance}function If(t,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var A=o[x];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(t,n.firstChild))}function Dm(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Nm(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ff=null;function bS(t,n,r){if(Ff===null){var o=new Map,u=Ff=new Map;u.set(r,o)}else u=Ff,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var f=r[u];if(!(f[Je]||f[Y]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var A=o.get(x);A?A.push(f):o.set(x,[f])}}return o}function Um(t,n,r){t=t.ownerDocument||t,t.head.insertBefore(r,n==="title"?t.querySelector("head > title"):null)}function Ow(t,n,r){if(r===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ES(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function TS(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function AS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function wS(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=AS(n),t.suspenseyImages.push(n)),t=Fw.bind(t),n.decode().then(t,t))}function zw(t,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&!(r.state.loading&4)){if(r.instance===null){var u=qo(o.href),f=n.querySelector(Dc(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Uc.bind(t),n.then(t,t)),r.state.loading|=4,r.instance=f,At(f);return}f=n.ownerDocument||n,o=SS(o),(u=Wi.get(u))&&Dm(o,u),f=f.createElement("link"),At(f);var x=f;x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),Zn(f,"link",o),r.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,n),(n=r.state.preload)&&!(r.state.loading&3)&&(t.count++,r=Uc.bind(t),n.addEventListener("load",r),n.addEventListener("error",r))}}var Bf=0;function Iw(t,n){return t.stylesheets&&t.count===0&&Gf(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&Gf(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Bf===0&&(Bf=62500*tw());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gf(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Bf?50:800)+n);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function RS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gf(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Uc(){this.count--,RS(this)}function Fw(){this.imgCount--,RS(this)}var Hf=null;function Gf(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hf=new Map,n.forEach(Bw,t),Hf=null,Uc.call(t))}function Bw(t,n){if(!(n.state.loading&4)){var r=Hf.get(t);if(r)var o=r.get(null);else{r=new Map,Hf.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(r.set(x.dataset.precedence,x),o=x)}o&&r.set(null,o)}u=n.instance,x=u.getAttribute("data-precedence"),f=r.get(x)||o,f===o&&r.set(null,u),r.set(x,u),this.count++,o=Uc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Yo={$$typeof:q,Provider:null,Consumer:null,_currentValue:pt,_currentValue2:pt,_threadCount:0};function Hw(t,n,r,o,u,f,x,A,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wr(0),this.hiddenUpdates=wr(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function CS(t,n,r,o,u,f,x,A,B,J,le,ye){return t=new Hw(t,n,r,x,B,J,le,ye,A),n=1,f===!0&&(n|=24),f=mi(3,null,null,n),t.current=f,f.stateNode=t,n=Wh(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:r,cache:n},Qh(f),t}function DS(t){return t?(t=yo,t):yo}function NS(t,n,r,o,u,f){u=DS(u),o.context===null?o.context=u:o.pendingContext=u,o=Fr(n),o.payload={element:r},f=f===void 0?null:f,f!==null&&(o.callback=f),r=Br(t,o,n),r!==null&&(xi(r,t,n),cc(r,t,n))}function US(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<n?r:n}}function Lm(t,n){US(t,n),(t=t.alternate)&&US(t,n)}function LS(t){if(t.tag===13||t.tag===31){var n=Ss(t,67108864);n!==null&&xi(n,t,67108864),Lm(t,67108864)}}function PS(t){if(t.tag===13||t.tag===31){var n=Ni();n=jl(n);var r=Ss(t,n);r!==null&&xi(r,t,n),Lm(t,n)}}var Zo=!0;function Gw(t,n,r,o){var u=be.T;be.T=null;var f=Xe.p;try{Xe.p=2,Pm(t,n,r,o)}finally{Xe.p=f,be.T=u}}function Vw(t,n,r,o){var u=be.T;be.T=null;var f=Xe.p;try{Xe.p=8,Pm(t,n,r,o)}finally{Xe.p=f,be.T=u}}function Pm(t,n,r,o){if(Zo){var u=Om(o);if(u===null)mm(t,n,o,Vf,r),zS(t,o);else if(Xw(u,t,n,r,o))o.stopPropagation();else if(zS(t,o),n&4&&-1<kw.indexOf(t)){for(;u!==null;){var f=nt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=ii(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var B=1<<31-bt(x);A.entanglements[1]|=B,x&=~B}Ua(f),!(Yt&6)&&(wf=st()+500,Tc(0))}}break;case 31:case 13:A=Ss(f,2),A!==null&&xi(A,f,2),Df(),Lm(f,2)}if(f=Om(o),f===null&&mm(t,n,o,Vf,r),f===u)break;u=f}u!==null&&o.stopPropagation()}else mm(t,n,o,null,r)}}function Om(t){return t=yh(t),zm(t)}var Vf=null;function zm(t){if(Vf=null,t=vt(t),t!==null){var n=c(t);if(n===null)t=null;else{var r=n.tag;if(r===13){if(t=d(n),t!==null)return t;t=null}else if(r===31){if(t=h(n),t!==null)return t;t=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vf=t,null}function OS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case Gt:return 2;case W:return 8;case De:case Se:return 32;case je:return 268435456;default:return 32}default:return 32}}var Im=!1,Qr=null,Kr=null,Jr=null,Lc=new Map,Pc=new Map,es=[],kw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zS(t,n){switch(t){case"focusin":case"focusout":Qr=null;break;case"dragenter":case"dragleave":Kr=null;break;case"mouseover":case"mouseout":Jr=null;break;case"pointerover":case"pointerout":Lc.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pc.delete(n.pointerId)}}function Oc(t,n,r,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=nt(n),n!==null&&LS(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Xw(t,n,r,o,u){switch(n){case"focusin":return Qr=Oc(Qr,t,n,r,o,u),!0;case"dragenter":return Kr=Oc(Kr,t,n,r,o,u),!0;case"mouseover":return Jr=Oc(Jr,t,n,r,o,u),!0;case"pointerover":var f=u.pointerId;return Lc.set(f,Oc(Lc.get(f)||null,t,n,r,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Pc.set(f,Oc(Pc.get(f)||null,t,n,r,o,u)),!0}return!1}function IS(t){var n=vt(t.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=d(r),n!==null){t.blockedOn=n,Ru(t.priority,function(){PS(r)});return}}else if(n===31){if(n=h(r),n!==null){t.blockedOn=n,Ru(t.priority,function(){PS(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kf(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var r=Om(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);xh=o,r.target.dispatchEvent(o),xh=null}else return n=nt(r),n!==null&&LS(n),t.blockedOn=r,!1;n.shift()}return!0}function FS(t,n,r){kf(t)&&r.delete(n)}function jw(){Im=!1,Qr!==null&&kf(Qr)&&(Qr=null),Kr!==null&&kf(Kr)&&(Kr=null),Jr!==null&&kf(Jr)&&(Jr=null),Lc.forEach(FS),Pc.forEach(FS)}function Xf(t,n){t.blockedOn===n&&(t.blockedOn=null,Im||(Im=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,jw)))}var jf=null;function BS(t){jf!==t&&(jf=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){jf===t&&(jf=null);for(var n=0;n<t.length;n+=3){var r=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(zm(o||r)===null)continue;break}var f=nt(r);f!==null&&(t.splice(n,3),n-=3,_p(f,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function $o(t){function n(B){return Xf(B,t)}Qr!==null&&Xf(Qr,t),Kr!==null&&Xf(Kr,t),Jr!==null&&Xf(Jr,t),Lc.forEach(n),Pc.forEach(n);for(var r=0;r<es.length;r++){var o=es[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<es.length&&(r=es[0],r.blockedOn===null);)IS(r),r.blockedOn===null&&es.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],f=r[o+1],x=u[se]||null;if(typeof f=="function")x||BS(r);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[se]||null)A=x.formAction;else if(zm(u)!==null)continue}else A=x.action;typeof A=="function"?r[o+1]=A:(r.splice(o,3),o-=3),BS(r)}}}function HS(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Fm(t){this._internalRoot=t}qf.prototype.render=Fm.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var r=n.current,o=Ni();NS(r,o,t,n,null,null)},qf.prototype.unmount=Fm.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;NS(t.current,2,null,t,null,null),Df(),n[ae]=null}};function qf(t){this._internalRoot=t}qf.prototype.unstable_scheduleHydration=function(t){if(t){var n=wu();t={blockedOn:null,target:t,priority:n};for(var r=0;r<es.length&&n!==0&&n<es[r].priority;r++);es.splice(r,0,t),r===0&&IS(t)}};var GS=e.version;if(GS!=="19.3.1")throw Error(s(527,GS,"19.3.1"));Xe.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var qw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:be,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wf.isDisabled&&Wf.supportsFiber)try{et=Wf.inject(qw),lt=Wf}catch{}}return iu.createRoot=function(t,n){if(!l(t))throw Error(s(299));var r=!1,o="",u=Dx,f=Nx,x=Ux;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=CS(t,1,!1,null,null,r,o,null,u,f,x,HS),t[ae]=n.current,pm(t),new Fm(n)},iu.hydrateRoot=function(t,n,r){if(!l(t))throw Error(s(299));var o=!1,u="",f=Dx,x=Nx,A=Ux,B=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(f=r.onUncaughtError),r.onCaughtError!==void 0&&(x=r.onCaughtError),r.onRecoverableError!==void 0&&(A=r.onRecoverableError),r.formState!==void 0&&(B=r.formState)),n=CS(t,1,!0,n,r??null,o,u,B,f,x,A,HS),n.context=DS(null),r=n.current,o=Ni(),o=jl(o),u=Fr(o),u.callback=null,Br(r,u,o),r=o,n.current.lanes=r,Rr(n,r),Ua(n),t[ae]=n.current,pm(t),new qf(n)},iu.version="19.3.1",iu}var eb;function Kz(){if(eb)return J0.exports;eb=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),J0.exports=Qz(),J0.exports}var tb=Kz();class a4{constructor(e){this.version=qz,e.ipd=0,fu.getState().setInputMode(e.primaryInputMode),this.devUIContainer=document.createElement("div"),this.devUIContainer.style.position="fixed",this.devUIContainer.style.width="100vw",this.devUIContainer.style.height="100vh",this.devUIContainer.style.top="50vh",this.devUIContainer.style.left="50vw",this.devUIContainer.style.transform="translate(-50%, -50%)",this.devUIContainer.style.pointerEvents="none";const i=this.devUIContainer.attachShadow({mode:"open"});this.inputLayer=new jz(e),za.setState({mode:this.inputLayer.currentGazeMode,commitHand:this.inputLayer.currentGazeCommitHand}),this.unsubscribeControlMode=e.onControlModeChange(c=>{c==="programmatic"?(this.inputLayer.setProgrammaticMode(!0),this.inputLayer.syncFromDevice(),fu.getState().setInputMode(e.primaryInputMode),za.getState().setMode(this.inputLayer.currentGazeMode),this.inputLayer.setInteractionsEnabled(!1)):(this.inputLayer.setProgrammaticMode(!1),this.inputLayer.setInteractionsEnabled(!0),za.getState().setMode(this.inputLayer.currentGazeMode))}),this.unsubscribeStateChange=e.onStateChange(()=>{this.inputLayer.isInProgrammaticMode&&(this.inputLayer.syncFromDevice(),fu.getState().setInputMode(e.primaryInputMode),za.getState().setMode(this.inputLayer.currentGazeMode))}),tb.createRoot(i).render(U.jsx(Jz,{xrDevice:e,inputLayer:this.inputLayer,shadowRoot:i}));const l=()=>{const c=document.createElement("div");document.body.appendChild(c);const d=c.attachShadow({mode:"open"});tb.createRoot(d).render(U.jsx(e4,{xrDevice:e,shadowRoot:d}))};document.body?l():window.onload=l}render(e){this.inputLayer.renderScene(e)}applyDefaultPose(e){this.inputLayer.applyDefaultPose(e)}setGazeMode(e){this.inputLayer.setGazeMode(e),za.getState().setMode(this.inputLayer.currentGazeMode)}setGazeCommitHand(e){this.inputLayer.setGazeCommitHand(e),za.getState().setCommitHand(e)}onSessionEnd(){this.inputLayer.onSessionEnd()}dispose(){this.unsubscribeControlMode(),this.unsubscribeStateChange(),this.inputLayer.dispose()}get devUICanvas(){return this.inputLayer.domElement}}const Jz=({xrDevice:a,inputLayer:e,shadowRoot:i})=>{const[s,l]=yt.useState(!1),[c,d]=yt.useState(a.controlMode);return yt.useEffect(()=>{const h=()=>{const m=document.pointerLockElement||document.mozPointerLockElement||document.webkitPointerLockElement;l(!!m)};document.addEventListener("pointerlockchange",h,!1),document.addEventListener("mozpointerlockchange",h,!1),document.addEventListener("webkitpointerlockchange",h,!1);const p=a.onControlModeChange(m=>{d(m)});return()=>{document.removeEventListener("pointerlockchange",h,!1),document.removeEventListener("mozpointerlockchange",h,!1),document.removeEventListener("webkitpointerlockchange",h,!1),p()}},[a]),U.jsx(Lb,{target:i,disableCSSOMInjection:!0,children:U.jsxs("div",{style:{width:"100vw",height:"100vh",display:"flex",flexDirection:"column",justifyContent:"space-between",pointerEvents:"none"},children:[c==="programmatic"&&U.jsxs(U.Fragment,{children:[U.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,bottom:0,pointerEvents:"none",zIndex:999,boxShadow:"inset 0 0 20px 5px rgba(59, 130, 246, 0.5)"}}),U.jsxs("div",{style:{position:"absolute",bottom:"8px",left:"50%",transform:"translateX(-50%)",backgroundColor:"rgba(59, 130, 246, 0.9)",color:"white",padding:"6px 16px",borderRadius:"16px",fontSize:"12px",fontFamily:"system-ui, sans-serif",fontWeight:500,zIndex:1e3,display:"flex",alignItems:"center",gap:"6px",boxShadow:"0 2px 8px rgba(0,0,0,0.3)"},children:[U.jsx("span",{style:{fontSize:"14px"},children:"●"}),"Remote Control Active"]})]}),c!=="programmatic"&&U.jsxs(U.Fragment,{children:[U.jsx(pC,{xrDevice:a,inputLayer:e}),U.jsx(nC,{xrDevice:a,inputLayer:e,pointerLocked:s})]})]})})},e4=({xrDevice:a,shadowRoot:e})=>{const[i,s]=wt.useState(a.sessionOffered&&!a.activeSession);return wt.useEffect(()=>{const l=setInterval(()=>{s(a.sessionOffered&&!a.activeSession)},1e3);return()=>{clearInterval(l)}},[]),U.jsx(Lb,{target:e,disableCSSOMInjection:!0,children:U.jsxs(dg,{style:{zIndex:899,position:"fixed",top:"8px",display:"flex",flexDirection:"row",alignItems:"center",justifyItems:"space-between",left:"50vw",transform:i?"translateX(-50%)":"translateX(-50%) translateY(calc(-100% - 12px))",transition:"transform 0.2s ease-in-out",paddingLeft:"5px",gap:"3px"},children:[U.jsx(rt,{name:"iwer",size:24}),U.jsx(ti,{onClick:()=>{a.grantOfferedSession()},style:{fontSize:"16px"},children:"Enter XR"})]})})};export{u1 as DEFAULT_KEYMAP,a4 as DevUI,_R as IWE_PREFS_CHANNEL,qz as VERSION,iC as cursorToViewerDirection,mr as emitPrefsPatch,yR as getEnvironmentLoader,gv as useKeyMapStore};
