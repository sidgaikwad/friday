import{a as jQ,b as P7,c as F6,d as AX,e as TX}from"./part-g9tggfej.js";import{h as RX,i as x8,j as D8,k as i9,l as yX,m as lQ,n as fX,o as VZ,p as pQ,q as dQ,r as CZ,s as bX,t as BZ,u as xX}from"./part-gscy1e5n.js";import{w as TQ,x as WJ,y as D6,z as mQ}from"./part-zd6rn7mp.js";var RK="188";var MK=0,L$=1,LK=2;var g7=1,VK=2,K9=3,F7=0,cJ=1,AJ=2,A9=0,p7=1,m7=2,V$=3,B$=4,BK=5;var D7=100,kK=101,IK=102,zK=103,PK=104,CK=200,_K=201,AK=202,TK=203,wK=204,SK=205,jK=206,vK=207,yK=208,fK=209,hK=210,bK=211,xK=212,gK=213,pK=214,mK=0,lK=1,dK=2,k$=3,uK=4,cK=5,nK=6,sK=7,iK=0,oK=1,aK=2,S8=0,I$=1,z$=2,P$=3,C$=4,_$=5,l7=6,A$=7;var T9=301,H9=302,d7=303,u7=304,O7=1000,s6=1001,rK=1002,Q8=1003,i6=1004;var T$=1005;var Y8=1006,tK=1007;var X9=1008;var k8=1009,eK=1010,JH=1011,c7=1012,w$=1013,Y9=1014,U8=1015,G8=1016,S$=1017,j$=1018,w9=1020,QH=35902,$H=35899,WH=1021,ZH=1022,n8=1023,S9=1026,s8=1027,KH=1028,v$=1029,j9=1030,y$=1031;var f$=1033,o6=33776,a6=33777,r6=33778,t6=33779,h$=35840,b$=35841,x$=35842,g$=35843,p$=36196,m$=37492,l$=37496,d$=37488,u$=37489,e6=37490,c$=37491,n$=37808,s$=37809,i$=37810,o$=37811,a$=37812,r$=37813,t$=37814,e$=37815,JW=37816,QW=37817,$W=37818,WW=37819,ZW=37820,KW=37821,HW=36492,XW=36494,YW=36495,UW=36283,GW=36284,JQ=36285,NW=36286;var EW=0,HH=1,i8="",U9="srgb",qW="srgb-linear",FW="linear",FJ="srgb";var XH=512,YH=513,UH=514,DW=515,GH=516,NH=517,OW=518,RW=519;var MW="300 es",LW=2000;function uX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var cX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")cX.Float16Array=Float16Array;function nX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function G7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function EH(){let J=G7("canvas");return J.style.display="block",J}var bZ={},N7=null;function VW(...J){let Q="THREE."+J.shift();if(N7)N7("log",Q,...J);else console.log(Q,...J)}function qH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function m0(...J){J=qH(J);let Q="THREE."+J.shift();if(N7)N7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function p0(...J){J=qH(J);let Q="THREE."+J.shift();if(N7)N7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function X8(...J){let Q=J.join(" ");if(Q in bZ)return;bZ[Q]=!0,m0(...J)}function FH(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var DH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class o8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var dJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xZ=1234567,j7=Math.PI/180,P9=180/Math.PI;function v9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(dJ[J&255]+dJ[J>>8&255]+dJ[J>>16&255]+dJ[J>>24&255]+"-"+dJ[Q&255]+dJ[Q>>8&255]+"-"+dJ[Q>>16&15|64]+dJ[Q>>24&255]+"-"+dJ[$&63|128]+dJ[$>>8&255]+"-"+dJ[$>>16&255]+dJ[$>>24&255]+dJ[W&255]+dJ[W>>8&255]+dJ[W>>16&255]+dJ[W>>24&255]).toLowerCase()}function a0(J,Q,$){return Math.max(Q,Math.min($,J))}function BW(J,Q){return(J%Q+Q)%Q}function sX(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function iX(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function v7(J,Q,$){return(1-$)*J+$*Q}function oX(J,Q,$,W){return v7(J,Q,1-Math.exp(-$*W))}function aX(J,Q=1){return Q-Math.abs(BW(J,Q*2)-Q)}function rX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function tX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function eX(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function JY(J,Q){return J+Math.random()*(Q-J)}function QY(J){return J*(0.5-Math.random())}function $Y(J){if(J!==void 0)xZ=J;let Q=xZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function WY(J){return J*j7}function ZY(J){return J*P9}function KY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function HY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function n7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function XY(J,Q,$,W,Z){let{cos:K,sin:H}=Math,X=K($/2),Y=H($/2),U=K((Q+W)/2),N=H((Q+W)/2),E=K((Q-W)/2),G=H((Q-W)/2),F=K((W-Q)/2),D=H((W-Q)/2);switch(Z){case"XYX":J.set(X*N,Y*E,Y*G,X*U);break;case"YZY":J.set(Y*G,X*N,Y*E,X*U);break;case"ZXZ":J.set(Y*E,Y*G,X*N,X*U);break;case"XZX":J.set(X*N,Y*D,Y*F,X*U);break;case"YXY":J.set(Y*F,X*N,Y*D,X*U);break;case"ZYZ":J.set(Y*D,Y*F,X*N,X*U);break;default:m0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function kW(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function OH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=kW(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function RH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=kW(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var s7={DEG2RAD:j7,RAD2DEG:P9,generateUUID:v9,clamp:a0,euclideanModulo:BW,mapLinear:sX,inverseLerp:iX,lerp:v7,damp:oX,pingpong:aX,smoothstep:rX,smootherstep:tX,randInt:eX,randFloat:JY,randFloatSpread:QY,seededRandom:$Y,degToRad:WY,radToDeg:ZY,isPowerOfTwo:KY,ceilPowerOfTwo:HY,floorPowerOfTwo:n7,setQuaternionFromProperEuler:XY,normalize:RH,denormalize:OH};class W0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $8{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let X=$[W+0],Y=$[W+1],U=$[W+2],N=$[W+3],E=Z[K+0],G=Z[K+1],F=Z[K+2],D=Z[K+3];if(N!==D||X!==E||Y!==G||U!==F){let M=X*E+Y*G+U*F+N*D;if(M<0)E=-E,G=-G,F=-F,D=-D,M=-M;let O=1-H;if(M<0.9995){let q=Math.acos(M),V=Math.sin(q);O=Math.sin(O*q)/V,H=Math.sin(H*q)/V,X=X*O+E*H,Y=Y*O+G*H,U=U*O+F*H,N=N*O+D*H}else{X=X*O+E*H,Y=Y*O+G*H,U=U*O+F*H,N=N*O+D*H;let q=1/Math.sqrt(X*X+Y*Y+U*U+N*N);X*=q,Y*=q,U*=q,N*=q}}J[Q]=X,J[Q+1]=Y,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],X=$[W+1],Y=$[W+2],U=$[W+3],N=Z[K],E=Z[K+1],G=Z[K+2],F=Z[K+3];return J[Q]=H*F+U*N+X*G-Y*E,J[Q+1]=X*F+U*E+Y*N-H*G,J[Q+2]=Y*F+U*G+H*E-X*N,J[Q+3]=U*F-H*N-X*E-Y*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,X=Math.sin,Y=H($/2),U=H(W/2),N=H(Z/2),E=X($/2),G=X(W/2),F=X(Z/2);switch(K){case"XYZ":this._x=E*U*N+Y*G*F,this._y=Y*G*N-E*U*F,this._z=Y*U*F+E*G*N,this._w=Y*U*N-E*G*F;break;case"YXZ":this._x=E*U*N+Y*G*F,this._y=Y*G*N-E*U*F,this._z=Y*U*F-E*G*N,this._w=Y*U*N+E*G*F;break;case"ZXY":this._x=E*U*N-Y*G*F,this._y=Y*G*N+E*U*F,this._z=Y*U*F+E*G*N,this._w=Y*U*N-E*G*F;break;case"ZYX":this._x=E*U*N-Y*G*F,this._y=Y*G*N+E*U*F,this._z=Y*U*F-E*G*N,this._w=Y*U*N+E*G*F;break;case"YZX":this._x=E*U*N+Y*G*F,this._y=Y*G*N+E*U*F,this._z=Y*U*F-E*G*N,this._w=Y*U*N-E*G*F;break;case"XZY":this._x=E*U*N-Y*G*F,this._y=Y*G*N-E*U*F,this._z=Y*U*F+E*G*N,this._w=Y*U*N+E*G*F;break;default:m0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],X=Q[9],Y=Q[2],U=Q[6],N=Q[10],E=$+H+N;if(E>0){let G=0.5/Math.sqrt(E+1);this._w=0.25/G,this._x=(U-X)*G,this._y=(Z-Y)*G,this._z=(K-W)*G}else if($>H&&$>N){let G=2*Math.sqrt(1+$-H-N);this._w=(U-X)/G,this._x=0.25*G,this._y=(W+K)/G,this._z=(Z+Y)/G}else if(H>N){let G=2*Math.sqrt(1+H-$-N);this._w=(Z-Y)/G,this._x=(W+K)/G,this._y=0.25*G,this._z=(X+U)/G}else{let G=2*Math.sqrt(1+N-$-H);this._w=(K-W)/G,this._x=(Z+Y)/G,this._y=(X+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,X=Q._y,Y=Q._z,U=Q._w;return this._x=$*U+K*H+W*Y-Z*X,this._y=W*U+K*X+Z*H-$*Y,this._z=Z*U+K*Y+$*X-W*H,this._w=K*U-$*H-W*X-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let X=1-Q;if(H<0.9995){let Y=Math.acos(H),U=Math.sin(Y);X=Math.sin(X*Y)/U,Q=Math.sin(Q*Y)/U,this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(gZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(gZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,X=J.w,Y=2*(K*W-H*$),U=2*(H*Q-Z*W),N=2*(Z*$-K*Q);return this.x=Q+X*Y+K*N-H*U,this.y=$+X*U+H*Y-Z*N,this.z=W+X*N+Z*U-K*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,X=Q.z;return this.x=W*X-Z*H,this.y=Z*K-$*X,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return nQ.copy(this).projectOnVector(J),this.sub(nQ)}reflect(J){return this.sub(nQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var nQ=new S,gZ=new $8;class s0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,X,Y)}set(J,Q,$,W,Z,K,H,X,Y){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=X,U[6]=$,U[7]=K,U[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],X=$[6],Y=$[1],U=$[4],N=$[7],E=$[2],G=$[5],F=$[8],D=W[0],M=W[3],O=W[6],q=W[1],V=W[4],k=W[7],L=W[2],P=W[5],C=W[8];return Z[0]=K*D+H*q+X*L,Z[3]=K*M+H*V+X*P,Z[6]=K*O+H*k+X*C,Z[1]=Y*D+U*q+N*L,Z[4]=Y*M+U*V+N*P,Z[7]=Y*O+U*k+N*C,Z[2]=E*D+G*q+F*L,Z[5]=E*M+G*V+F*P,Z[8]=E*O+G*k+F*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8];return Q*K*U-Q*H*Y-$*Z*U+$*H*X+W*Z*Y-W*K*X}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],N=U*K-H*Y,E=H*X-U*Z,G=Y*Z-K*X,F=Q*N+$*E+W*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/F;return J[0]=N*D,J[1]=(W*Y-U*$)*D,J[2]=(H*$-W*K)*D,J[3]=E*D,J[4]=(U*Q-W*X)*D,J[5]=(W*Z-H*Q)*D,J[6]=G*D,J[7]=($*X-Y*Q)*D,J[8]=(K*Q-$*Z)*D,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let X=Math.cos(Z),Y=Math.sin(Z);return this.set($*X,$*Y,-$*(X*K+Y*H)+K+J,-W*Y,W*X,-W*(-Y*K+X*H)+H+Q,0,0,1),this}scale(J,Q){return X8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sQ.makeScale(J,Q)),this}rotate(J){return X8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sQ.makeRotation(-J)),this}translate(J,Q){return X8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var sQ=new s0,pZ=new s0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),mZ=new s0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function YY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=c8(Z.r),Z.g=c8(Z.g),Z.b=c8(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=U7(Z.r),Z.g=U7(Z.g),Z.b=U7(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:pZ,fromXYZ:mZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:pZ,fromXYZ:mZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var KJ=YY();function c8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function U7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var o9;class IW{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(o9===void 0)o9=G7("canvas");o9.width=J.width,o9.height=J.height;let W=o9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=o9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=G7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=c8(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(c8(Q[$]/255)*255);else Q[$]=c8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return m0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var UY=0;class i7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UY++}),this.uuid=v9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(iQ(W[K].image));else Z.push(iQ(W[K]))}else Z=iQ(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function iQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return IW.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return m0("Texture: Unable to serialize Texture."),{}}var GY=0,oQ=new S;class xJ extends o8{constructor(J=xJ.DEFAULT_IMAGE,Q=xJ.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,X=1009,Y=xJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:GY++}),this.uuid=v9(),this.name="",this.source=new i7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=Y,this.format=H,this.internalFormat=null,this.type=X,this.offset=new W0(0,0),this.repeat=new W0(1,1),this.center=new W0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new s0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oQ).x}get height(){return this.source.getSize(oQ).y}get depth(){return this.source.getSize(oQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){m0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){m0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}xJ.DEFAULT_IMAGE=null;xJ.DEFAULT_MAPPING=300;xJ.DEFAULT_ANISOTROPY=1;class OJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=a0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,X=J.elements,Y=X[0],U=X[4],N=X[8],E=X[1],G=X[5],F=X[9],D=X[2],M=X[6],O=X[10];if(Math.abs(U-E)<0.01&&Math.abs(N-D)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(N+D)<0.1&&Math.abs(F+M)<0.1&&Math.abs(Y+G+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(Y+1)/2,k=(G+1)/2,L=(O+1)/2,P=(U+E)/4,C=(N+D)/4,R=(F+M)/4;if(V>k&&V>L)if(V<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(V),W=P/$,Z=C/$;else if(k>L)if(k<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(k),$=P/W,Z=R/W;else if(L<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(L),$=C/Z,W=R/Z;return this.set($,W,Z,Q),this}let q=Math.sqrt((M-F)*(M-F)+(N-D)*(N-D)+(E-U)*(E-U));if(Math.abs(q)<0.001)q=1;return this.x=(M-F)/q,this.y=(N-D)/q,this.z=(E-U)/q,this.w=Math.acos((Y+G+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this.w=a0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this.w=a0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zW extends o8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new OJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new OJ(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new xJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++){let H=this.textures[Z],X=H.images?H.images[0]:H.image;if(X.width=J,X.height=Q,X.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=X.depth>1}let W=this._depthTexture;if(this.textures.length===0&&W!==null&&W.renderTarget===this)W.image.width=J,W.image.height=Q,W.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new i7(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nJ extends zW{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class QQ extends xJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class PW extends xJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class qJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,X,Y,U,N,E,G,F,D,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,X,Y,U,N,E,G,F,D,M)}set(J,Q,$,W,Z,K,H,X,Y,U,N,E,G,F,D,M){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=K,O[9]=H,O[13]=X,O[2]=Y,O[6]=U,O[10]=N,O[14]=E,O[3]=G,O[7]=F,O[11]=D,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/a9.setFromMatrixColumn(J,0).length(),Z=1/a9.setFromMatrixColumn(J,1).length(),K=1/a9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),X=Math.cos(W),Y=Math.sin(W),U=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let E=K*U,G=K*N,F=H*U,D=H*N;Q[0]=X*U,Q[4]=-X*N,Q[8]=Y,Q[1]=G+F*Y,Q[5]=E-D*Y,Q[9]=-H*X,Q[2]=D-E*Y,Q[6]=F+G*Y,Q[10]=K*X}else if(J.order==="YXZ"){let E=X*U,G=X*N,F=Y*U,D=Y*N;Q[0]=E+D*H,Q[4]=F*H-G,Q[8]=K*Y,Q[1]=K*N,Q[5]=K*U,Q[9]=-H,Q[2]=G*H-F,Q[6]=D+E*H,Q[10]=K*X}else if(J.order==="ZXY"){let E=X*U,G=X*N,F=Y*U,D=Y*N;Q[0]=E-D*H,Q[4]=-K*N,Q[8]=F+G*H,Q[1]=G+F*H,Q[5]=K*U,Q[9]=D-E*H,Q[2]=-K*Y,Q[6]=H,Q[10]=K*X}else if(J.order==="ZYX"){let E=K*U,G=K*N,F=H*U,D=H*N;Q[0]=X*U,Q[4]=F*Y-G,Q[8]=E*Y+D,Q[1]=X*N,Q[5]=D*Y+E,Q[9]=G*Y-F,Q[2]=-Y,Q[6]=H*X,Q[10]=K*X}else if(J.order==="YZX"){let E=K*X,G=K*Y,F=H*X,D=H*Y;Q[0]=X*U,Q[4]=D-E*N,Q[8]=F*N+G,Q[1]=N,Q[5]=K*U,Q[9]=-H*U,Q[2]=-Y*U,Q[6]=G*N+F,Q[10]=E-D*N}else if(J.order==="XZY"){let E=K*X,G=K*Y,F=H*X,D=H*Y;Q[0]=X*U,Q[4]=-N,Q[8]=Y*U,Q[1]=E*N+D,Q[5]=K*U,Q[9]=G*N-F,Q[2]=F*N-G,Q[6]=H*U,Q[10]=D*N+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(NY,J,EY)}lookAt(J,Q,$){let W=this.elements;if(tJ.subVectors(J,Q),tJ.lengthSq()===0)tJ.z=1;if(tJ.normalize(),Q9.crossVectors($,tJ),Q9.lengthSq()===0){if(Math.abs($.z)===1)tJ.x+=0.0001;else tJ.z+=0.0001;tJ.normalize(),Q9.crossVectors($,tJ)}return Q9.normalize(),M6.crossVectors(tJ,Q9),W[0]=Q9.x,W[4]=M6.x,W[8]=tJ.x,W[1]=Q9.y,W[5]=M6.y,W[9]=tJ.y,W[2]=Q9.z,W[6]=M6.z,W[10]=tJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],X=$[8],Y=$[12],U=$[1],N=$[5],E=$[9],G=$[13],F=$[2],D=$[6],M=$[10],O=$[14],q=$[3],V=$[7],k=$[11],L=$[15],P=W[0],C=W[4],R=W[8],B=W[12],A=W[1],h=W[5],w=W[9],x=W[13],b=W[2],f=W[6],u=W[10],r=W[14],j=W[3],n=W[7],l=W[11],i=W[15];return Z[0]=K*P+H*A+X*b+Y*j,Z[4]=K*C+H*h+X*f+Y*n,Z[8]=K*R+H*w+X*u+Y*l,Z[12]=K*B+H*x+X*r+Y*i,Z[1]=U*P+N*A+E*b+G*j,Z[5]=U*C+N*h+E*f+G*n,Z[9]=U*R+N*w+E*u+G*l,Z[13]=U*B+N*x+E*r+G*i,Z[2]=F*P+D*A+M*b+O*j,Z[6]=F*C+D*h+M*f+O*n,Z[10]=F*R+D*w+M*u+O*l,Z[14]=F*B+D*x+M*r+O*i,Z[3]=q*P+V*A+k*b+L*j,Z[7]=q*C+V*h+k*f+L*n,Z[11]=q*R+V*w+k*u+L*l,Z[15]=q*B+V*x+k*r+L*i,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],X=J[9],Y=J[13],U=J[2],N=J[6],E=J[10],G=J[14],F=J[3],D=J[7],M=J[11],O=J[15],q=X*G-Y*E,V=H*G-Y*N,k=H*E-X*N,L=K*G-Y*U,P=K*E-X*U,C=K*N-H*U;return Q*(D*q-M*V+O*k)-$*(F*q-M*L+O*P)+W*(F*V-D*L+O*C)-Z*(F*k-D*P+M*C)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],X=J[2],Y=J[6],U=J[10];return Q*(K*U-H*Y)-$*(Z*U-H*X)+W*(Z*Y-K*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],N=J[9],E=J[10],G=J[11],F=J[12],D=J[13],M=J[14],O=J[15],q=Q*H-$*K,V=Q*X-W*K,k=Q*Y-Z*K,L=$*X-W*H,P=$*Y-Z*H,C=W*Y-Z*X,R=U*D-N*F,B=U*M-E*F,A=U*O-G*F,h=N*M-E*D,w=N*O-G*D,x=E*O-G*M,b=q*x-V*w+k*h+L*A-P*B+C*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/b;return J[0]=(H*x-X*w+Y*h)*f,J[1]=(W*w-$*x-Z*h)*f,J[2]=(D*C-M*P+O*L)*f,J[3]=(E*P-N*C-G*L)*f,J[4]=(X*A-K*x-Y*B)*f,J[5]=(Q*x-W*A+Z*B)*f,J[6]=(M*k-F*C-O*V)*f,J[7]=(U*C-E*k+G*V)*f,J[8]=(K*w-H*A+Y*R)*f,J[9]=($*A-Q*w-Z*R)*f,J[10]=(F*P-D*k+O*q)*f,J[11]=(N*k-U*P-G*q)*f,J[12]=(H*B-K*h-X*R)*f,J[13]=(Q*h-$*B+W*R)*f,J[14]=(D*V-F*L-M*q)*f,J[15]=(U*L-N*V+E*q)*f,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,X=J.z,Y=Z*K,U=Z*H;return this.set(Y*K+$,Y*H-W*X,Y*X+W*H,0,Y*H+W*X,U*H+$,U*X-W*K,0,Y*X-W*H,U*X+W*K,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,X=Q._w,Y=Z+Z,U=K+K,N=H+H,E=Z*Y,G=Z*U,F=Z*N,D=K*U,M=K*N,O=H*N,q=X*Y,V=X*U,k=X*N,L=$.x,P=$.y,C=$.z;return W[0]=(1-(D+O))*L,W[1]=(G+k)*L,W[2]=(F-V)*L,W[3]=0,W[4]=(G-k)*P,W[5]=(1-(E+O))*P,W[6]=(M+q)*P,W[7]=0,W[8]=(F+V)*C,W[9]=(M-q)*C,W[10]=(1-(E+D))*C,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=a9.set(W[0],W[1],W[2]).length(),H=a9.set(W[4],W[5],W[6]).length(),X=a9.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;R8.copy(this);let Y=1/K,U=1/H,N=1/X;return R8.elements[0]*=Y,R8.elements[1]*=Y,R8.elements[2]*=Y,R8.elements[4]*=U,R8.elements[5]*=U,R8.elements[6]*=U,R8.elements[8]*=N,R8.elements[9]*=N,R8.elements[10]*=N,Q.setFromRotationMatrix(R8),$.x=K,$.y=H,$.z=X,this}makePerspective(J,Q,$,W,Z,K,H=2000,X=!1){let Y=this.elements,U=2*Z/(Q-J),N=2*Z/($-W),E=(Q+J)/(Q-J),G=($+W)/($-W),F,D;if(X)F=Z/(K-Z),D=K*Z/(K-Z);else if(H===2000)F=-(K+Z)/(K-Z),D=-2*K*Z/(K-Z);else if(H===2001)F=-K/(K-Z),D=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=E,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,X=!1){let Y=this.elements,U=2/(Q-J),N=2/($-W),E=-(Q+J)/(Q-J),G=-($+W)/($-W),F,D;if(X)F=1/(K-Z),D=K/(K-Z);else if(H===2000)F=-2/(K-Z),D=-(K+Z)/(K-Z);else if(H===2001)F=-1/(K-Z),D=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=0,Y[12]=E,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=G,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var a9=new S,R8=new qJ,NY=new S(0,0,0),EY=new S(1,1,1),Q9=new S,M6=new S,tJ=new S,lZ=new qJ,dZ=new $8;class J8{constructor(J=0,Q=0,$=0,W=J8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],X=W[1],Y=W[5],U=W[9],N=W[2],E=W[6],G=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(a0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(E,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(a0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-K,Y);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-a0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(E,G),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-K,Y);break;case"YZX":if(this._z=Math.asin(a0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,Y),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-a0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,Y),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,G),this._y=0;break;default:m0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return lZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(lZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return dZ.setFromEuler(this),this.setFromQuaternion(dZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}J8.DEFAULT_ORDER="XYZ";class $Q{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var qY=0,uZ=new S,r9=new $8,g8=new qJ,L6=new S,_7=new S,FY=new S,DY=new $8,cZ=new S(1,0,0),nZ=new S(0,1,0),sZ=new S(0,0,1),iZ={type:"added"},OY={type:"removed"},t9={type:"childadded",child:null},aQ={type:"childremoved",child:null},rQ=!0,tQ=!0;class gJ extends o8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:qY++}),this.uuid=v9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gJ.DEFAULT_UP.clone();let J=new S,Q=new J8,$=new $8,W=new S(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new qJ},normalMatrix:{value:new s0}}),this.matrix=new qJ,this.matrixWorld=new qJ,this.matrixAutoUpdate=rQ,this.matrixWorldAutoUpdate=tQ,this.matrixWorldNeedsUpdate=!1,this.layers=new $Q,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return r9.setFromAxisAngle(J,Q),this.quaternion.multiply(r9),this}rotateOnWorldAxis(J,Q){return r9.setFromAxisAngle(J,Q),this.quaternion.premultiply(r9),this}rotateX(J){return this.rotateOnAxis(cZ,J)}rotateY(J){return this.rotateOnAxis(nZ,J)}rotateZ(J){return this.rotateOnAxis(sZ,J)}translateOnAxis(J,Q){return uZ.copy(J).applyQuaternion(this.quaternion),this.position.add(uZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(cZ,J)}translateY(J){return this.translateOnAxis(nZ,J)}translateZ(J){return this.translateOnAxis(sZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(g8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)L6.copy(J);else L6.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),_7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)g8.lookAt(_7,L6,this.up);else g8.lookAt(L6,_7,this.up);if(this.quaternion.setFromRotationMatrix(g8),W)g8.extractRotation(W.matrixWorld),r9.setFromRotationMatrix(g8),this.quaternion.premultiply(r9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return p0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(iZ),t9.child=J,this.dispatchEvent(t9),t9.child=null;else p0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(OY),aQ.child=J,this.dispatchEvent(aQ),aQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),g8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),g8.multiply(J.parent.matrixWorld);return J.applyMatrix4(g8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(iZ),t9.child=J,this.dispatchEvent(t9),t9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_7,J,FY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_7,DY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null){if(W.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,W.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)W.count=this.count;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)W.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,X){if(H[X.uuid]===void 0)H[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let X=H.shapes;if(Array.isArray(X))for(let Y=0,U=X.length;Y<U;Y++){let N=X[Y];Z(J.shapes,N)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let X=0,Y=this.material.length;X<Y;X++)H.push(Z(J.materials,this.material[X]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let X=this.animations[H];W.animations.push(Z(J.animations,X))}}if(Q){let H=K(J.geometries),X=K(J.materials),Y=K(J.textures),U=K(J.images),N=K(J.shapes),E=K(J.skeletons),G=K(J.animations),F=K(J.nodes);if(H.length>0)$.geometries=H;if(X.length>0)$.materials=X;if(Y.length>0)$.textures=Y;if(U.length>0)$.images=U;if(N.length>0)$.shapes=N;if(E.length>0)$.skeletons=E;if(G.length>0)$.animations=G;if(F.length>0)$.nodes=F}return $.object=W,$;function K(H){let X=[];for(let Y in H){let U=H[Y];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return X8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rQ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){X8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rQ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return X8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tQ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){X8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tQ=J}}gJ.DEFAULT_UP=new S(0,1,0);class IJ extends gJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var RY={type:"move"};class o7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new IJ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new IJ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new IJ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){K=!0;for(let D of J.hand.values()){let M=Q.getJointPose(D,$),O=this._getHandJoint(Y,D);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let U=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],E=U.position.distanceTo(N.position),G=0.02,F=0.005;if(Y.inputState.pinching&&E>G+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&E<=G-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(RY)}}}if(H!==null)H.visible=W!==null;if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new IJ;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var MH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},M8={h:0,s:0,l:0},V9={h:0,s:0,l:0};function eQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class c0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,KJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=KJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,KJ.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=KJ.workingColorSpace){if(J=BW(J,1),Q=a0(Q,0,1),$=a0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=eQ(K,Z,J+0.3333333333333333),this.g=eQ(K,Z,J),this.b=eQ(K,Z,J-0.3333333333333333)}return KJ.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)m0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:m0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else m0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=MH[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else m0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=c8(J.r),this.g=c8(J.g),this.b=c8(J.b),this}copyLinearToSRGB(J){return this.r=U7(J.r),this.g=U7(J.g),this.b=U7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return KJ.workingToColorSpace(uJ.copy(this),J),Math.round(a0(uJ.r*255,0,255))*65536+Math.round(a0(uJ.g*255,0,255))*256+Math.round(a0(uJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=KJ.workingColorSpace){KJ.workingToColorSpace(uJ.copy(this),Q);let{r:$,g:W,b:Z}=uJ,K=Math.max($,W,Z),H=Math.min($,W,Z),X,Y,U=(H+K)/2;if(H===K)X=0,Y=0;else{let N=K-H;switch(Y=U<=0.5?N/(K+H):N/(2-K-H),K){case $:X=(W-Z)/N+(W<Z?6:0);break;case W:X=(Z-$)/N+2;break;case Z:X=($-W)/N+4;break}X/=6}return J.h=X,J.s=Y,J.l=U,J}getRGB(J,Q=KJ.workingColorSpace){return KJ.workingToColorSpace(uJ.copy(this),Q),J.r=uJ.r,J.g=uJ.g,J.b=uJ.b,J}getStyle(J="srgb"){KJ.workingToColorSpace(uJ.copy(this),J);let{r:Q,g:$,b:W}=uJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(M8),this.setHSL(M8.h+J,M8.s+Q,M8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(M8),J.getHSL(V9),M8.s===0)M8.h=V9.h;if(V9.s===0)V9.h=M8.h;let $=v7(M8.h,V9.h,Q),W=v7(M8.s,V9.s,Q),Z=v7(M8.l,V9.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var uJ=new c0;c0.NAMES=MH;class G9 extends gJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new J8,this.environmentIntensity=1,this.environmentRotation=new J8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var L8=new S,p8=new S,J$=new S,m8=new S,e9=new S,J7=new S,oZ=new S,Q$=new S,$$=new S,W$=new S,Z$=new OJ,K$=new OJ,H$=new OJ;class u8{constructor(J=new S,Q=new S,$=new S){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),L8.subVectors(J,Q),W.cross(L8);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){L8.subVectors(W,Q),p8.subVectors($,Q),J$.subVectors(J,Q);let K=L8.dot(L8),H=L8.dot(p8),X=L8.dot(J$),Y=p8.dot(p8),U=p8.dot(J$),N=K*Y-H*H;if(N===0)return Z.set(0,0,0),null;let E=1/N,G=(Y*X-H*U)*E,F=(K*U-H*X)*E;return Z.set(1-G-F,F,G)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,m8)===null)return!1;return m8.x>=0&&m8.y>=0&&m8.x+m8.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,X){if(this.getBarycoord(J,Q,$,W,m8)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,m8.x),X.addScaledVector(K,m8.y),X.addScaledVector(H,m8.z),X}static getInterpolatedAttribute(J,Q,$,W,Z,K){return Z$.setScalar(0),K$.setScalar(0),H$.setScalar(0),Z$.fromBufferAttribute(J,Q),K$.fromBufferAttribute(J,$),H$.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(Z$,Z.x),K.addScaledVector(K$,Z.y),K.addScaledVector(H$,Z.z),K}static isFrontFacing(J,Q,$,W){return L8.subVectors($,Q),p8.subVectors(J,Q),L8.cross(p8).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return L8.subVectors(this.c,this.b),p8.subVectors(this.a,this.b),L8.cross(p8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return u8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return u8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return u8.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return u8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return u8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;e9.subVectors(W,$),J7.subVectors(Z,$),Q$.subVectors(J,$);let X=e9.dot(Q$),Y=J7.dot(Q$);if(X<=0&&Y<=0)return Q.copy($);$$.subVectors(J,W);let U=e9.dot($$),N=J7.dot($$);if(U>=0&&N<=U)return Q.copy(W);let E=X*N-U*Y;if(E<=0&&X>=0&&U<=0&&X-U>0)return K=X/(X-U),Q.copy($).addScaledVector(e9,K);W$.subVectors(J,Z);let G=e9.dot(W$),F=J7.dot(W$);if(F>=0&&G<=F)return Q.copy(Z);let D=G*Y-X*F;if(D<=0&&Y>=0&&F<=0)return H=Y/(Y-F),Q.copy($).addScaledVector(J7,H);let M=U*F-G*N;if(M<=0&&N-U>=0&&G-F>=0)return oZ.subVectors(Z,W),H=(N-U)/(N-U+(G-F)),Q.copy(W).addScaledVector(oZ,H);let O=1/(M+D+E);return K=D*O,H=E*O,Q.copy($).addScaledVector(e9,K).addScaledVector(J7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class y9{constructor(J=new S(1/0,1/0,1/0),Q=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(V8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(V8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=V8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,V8);else V8.fromBufferAttribute(Z,K);V8.applyMatrix4(J.matrixWorld),this.expandByPoint(V8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();V6.copy($.boundingBox)}V6.applyMatrix4(J.matrixWorld),this.union(V6)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,V8),V8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(A7),B6.subVectors(this.max,A7),Q7.subVectors(J.a,A7),$7.subVectors(J.b,A7),W7.subVectors(J.c,A7),!X$(MY,Q7,$7,W7,B6))return!1;$9.subVectors($7,Q7),W9.subVectors(W7,$7),B9.subVectors(Q7,W7);let Q=[0,-$9.z,$9.y,0,-W9.z,W9.y,0,-B9.z,B9.y,$9.z,0,-$9.x,W9.z,0,-W9.x,B9.z,0,-B9.x,-$9.y,$9.x,0,-W9.y,W9.x,0,-B9.y,B9.x,0];if(!X$(Q,Q7,$7,W7,B6))return!1;return k6.crossVectors($9,W9),Q=[k6.x,k6.y,k6.z],X$(Q,Q7,$7,W7,B6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,V8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(V8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return l8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),l8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),l8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),l8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),l8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),l8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),l8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),l8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(l8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var l8=[new S,new S,new S,new S,new S,new S,new S,new S],V8=new S,V6=new y9,Q7=new S,$7=new S,W7=new S,$9=new S,W9=new S,B9=new S,A7=new S,B6=new S,k6=new S,k9=new S,MY=[1,0,0,0,1,0,0,0,1];function X$(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){k9.fromArray(J,K);let X=Z.x*Math.abs(k9.x)+Z.y*Math.abs(k9.y)+Z.z*Math.abs(k9.z),Y=Q.dot(k9),U=$.dot(k9),N=W.dot(k9);if(Math.max(-Math.max(Y,U,N),Math.min(Y,U,N))>X)return!1}return!0}var wJ=new S,I6=new W0,LY=0;class B8 extends o8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?kW(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)I6.fromBufferAttribute(this,Q),I6.applyMatrix3(J),this.setXY(Q,I6.x,I6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyMatrix3(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyMatrix4(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyNormalMatrix(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.transformDirection(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):OH(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):RH(J,this.array)}}class a7 extends B8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class r7 extends B8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class l0 extends B8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var VY=new y9,T7=new S,Y$=new S;class t7{constructor(J=new S,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else VY.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;T7.subVectors(J,this.center);let Q=T7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(T7,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else Y$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(T7.copy(J.center).add(Y$)),this.expandByPoint(T7.copy(J.center).sub(Y$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var BY=0,H8=new qJ,U$=new gJ,Z7=new S,eJ=new y9,w7=new y9,_8=new S,z6=new S,P6=new S;class MJ extends o8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BY++}),this.uuid=v9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((uX(J))?r7:a7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new s0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return H8.makeRotationFromQuaternion(J),this.applyMatrix4(H8),this}rotateX(J){return H8.makeRotationX(J),this.applyMatrix4(H8),this}rotateY(J){return H8.makeRotationY(J),this.applyMatrix4(H8),this}rotateZ(J){return H8.makeRotationZ(J),this.applyMatrix4(H8),this}translate(J,Q,$){return H8.makeTranslation(J,Q,$),this.applyMatrix4(H8),this}scale(J,Q,$){return H8.makeScale(J,Q,$),this.applyMatrix4(H8),this}lookAt(J){return U$.lookAt(J),U$.updateMatrix(),this.applyMatrix4(U$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Z7).negate(),this.translate(Z7.x,Z7.y,Z7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new l0($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)m0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new y9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(eJ.setFromBufferAttribute(Z),this.morphTargetsRelative)z6.addVectors(this.boundingBox.min,eJ.min),P6.addVectors(this.boundingBox.max,eJ.max),this.boundingBox.expandByPoint(z6),this.boundingBox.expandByPoint(P6);else this.boundingBox.expandByPoint(eJ.min),this.boundingBox.expandByPoint(eJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))p0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new t7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(J){let $=this.boundingSphere.center;if(eJ.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(w7.setFromBufferAttribute(H),this.morphTargetsRelative)z6.addVectors(eJ.min,w7.min),P6.addVectors(eJ.max,w7.max),eJ.expandByPoint(z6),eJ.expandByPoint(P6);else eJ.expandByPoint(w7.min),eJ.expandByPoint(w7.max)}eJ.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)_8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(_8));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],X=this.morphTargetsRelative;for(let Y=0,U=H.count;Y<U;Y++){if(_8.fromBufferAttribute(H,Y),X)Z7.fromBufferAttribute(J,Y),_8.add(Z7);W=Math.max(W,$.distanceToSquared(_8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))p0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){p0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new B8(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],X=[],Y=new Uint8Array($.count);for(let B=0;B<$.count;B++)H[B]=new S,X[B]=new S;let U=new S,N=new S,E=new S,G=new W0,F=new W0,D=new W0,M=new S,O=new S;function q(B,A,h){Y[B]=Y[A]=Y[h]=1,U.fromBufferAttribute($,B),N.fromBufferAttribute($,A),E.fromBufferAttribute($,h),G.fromBufferAttribute(Z,B),F.fromBufferAttribute(Z,A),D.fromBufferAttribute(Z,h),N.sub(U),E.sub(U),F.sub(G),D.sub(G);let w=1/(F.x*D.y-D.x*F.y);if(!isFinite(w))return;M.copy(N).multiplyScalar(D.y).addScaledVector(E,-F.y).multiplyScalar(w),O.copy(E).multiplyScalar(F.x).addScaledVector(N,-D.x).multiplyScalar(w),H[B].add(M),H[A].add(M),H[h].add(M),X[B].add(O),X[A].add(O),X[h].add(O)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let B=0,A=V.length;B<A;++B){let h=V[B],w=h.start,x=h.count;for(let b=w,f=Math.min(J.count,w+x);b<f;b+=3)q(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let k=new S,L=new S,P=new S,C=new S;function R(B){P.fromBufferAttribute(W,B),C.copy(P);let A=H[B];if(k.copy(A),k.sub(P.multiplyScalar(P.dot(A))).normalize(),k.lengthSq()===0){if(Math.abs(C.x)<0.9)k.set(1,0,0);else k.set(0,1,0);k.crossVectors(C,k).normalize()}L.crossVectors(C,A);let w=L.dot(X[B])<0?-1:1;K.setXYZW(B,k.x,k.y,k.z,w)}for(let B=0,A=$.count;B<A;++B)if(Y[B])R(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new B8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,G=$.count;E<G;E++)$.setXYZ(E,0,0,0);let W=new S,Z=new S,K=new S,H=new S,X=new S,Y=new S,U=new S,N=new S;if(J)for(let E=0,G=J.count;E<G;E+=3){let F=J.getX(E+0),D=J.getX(E+1),M=J.getX(E+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),H.fromBufferAttribute($,F),X.fromBufferAttribute($,D),Y.fromBufferAttribute($,M),H.add(U),X.add(U),Y.add(U),$.setXYZ(F,H.x,H.y,H.z),$.setXYZ(D,X.x,X.y,X.z),$.setXYZ(M,Y.x,Y.y,Y.z)}else for(let E=0,G=Q.count;E<G;E+=3)W.fromBufferAttribute(Q,E+0),Z.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)_8.fromBufferAttribute(J,Q),_8.normalize(),J.setXYZ(Q,_8.x,_8.y,_8.z)}toNonIndexed(){function J(H,X){let{array:Y,itemSize:U,normalized:N}=H,E=new Y.constructor(X.length*U),G=0,F=0;for(let D=0,M=X.length;D<M;D++){if(H.isInterleavedBufferAttribute)G=X[D]*H.data.stride+H.offset;else G=X[D]*U;for(let O=0;O<U;O++)E[F++]=Y[G++]}return new B8(E,U,N)}if(this.index===null)return m0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new MJ,$=this.index.array,W=this.attributes;for(let H in W){let X=W[H],Y=J(X,$);Q.setAttribute(H,Y)}let Z=this.morphAttributes;for(let H in Z){let X=[],Y=Z[H];for(let U=0,N=Y.length;U<N;U++){let E=Y[U],G=J(E,$);X.push(G)}Q.morphAttributes[H]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,X=K.length;H<X;H++){let Y=K[H];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let Y=$[X];J.data.attributes[X]=Y.toJSON(J.data)}let W={},Z=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],U=[];for(let N=0,E=Y.length;N<E;N++){let G=Y[N];U.push(G.toJSON(J.data))}if(U.length>0)W[X]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let Y in W){let U=W[Y];this.setAttribute(Y,U.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let U=[],N=Z[Y];for(let E=0,G=N.length;E<G;E++)U.push(N[E].clone(Q));this.morphAttributes[Y]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let Y=0,U=K.length;Y<U;Y++){let N=K[Y];this.addGroup(N.start,N.count,N.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var G$=new S,kY=new S,IY=new s0;class T8{constructor(J=new S(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=G$.subVectors($,Q).cross(kY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(G$),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||IY.getNormalMatrix(J),W=this.coplanarPoint(G$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var zY=0;class f9 extends o8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:zY++}),this.uuid=v9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new c0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){m0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){m0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let X=Z[H];delete X.metadata,K.push(X)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new c0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new T8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new W0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new W0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var d8=new S,N$=new S,C6=new S,_6=new S;class CW{constructor(J=new S,Q=new S(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,d8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=d8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return d8.copy(this.origin).addScaledVector(this.direction,Q),d8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){N$.copy(J).add(Q).multiplyScalar(0.5),C6.copy(Q).sub(J).normalize(),_6.copy(this.origin).sub(N$);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(C6),H=_6.dot(this.direction),X=-_6.dot(C6),Y=_6.lengthSq(),U=Math.abs(1-K*K),N,E,G,F;if(U>0)if(N=K*X-H,E=K*H-X,F=Z*U,N>=0)if(E>=-F)if(E<=F){let D=1/U;N*=D,E*=D,G=N*(N+K*E+2*H)+E*(K*N+E+2*X)+Y}else E=Z,N=Math.max(0,-(K*E+H)),G=-N*N+E*(E+2*X)+Y;else E=-Z,N=Math.max(0,-(K*E+H)),G=-N*N+E*(E+2*X)+Y;else if(E<=-F)N=Math.max(0,-(-K*Z+H)),E=N>0?-Z:Math.min(Math.max(-Z,-X),Z),G=-N*N+E*(E+2*X)+Y;else if(E<=F)N=0,E=Math.min(Math.max(-Z,-X),Z),G=E*(E+2*X)+Y;else N=Math.max(0,-(K*Z+H)),E=N>0?Z:Math.min(Math.max(-Z,-X),Z),G=-N*N+E*(E+2*X)+Y;else E=K>0?-Z:Z,N=Math.max(0,-(K*E+H)),G=-N*N+E*(E+2*X)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(W)W.copy(N$).addScaledVector(C6,E);return G}intersectSphere(J,Q){if(J.radius<0)return null;d8.subVectors(J.center,this.origin);let $=d8.dot(this.direction),W=d8.dot(d8)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,X=$+K;if(X<0)return null;if(H<0)return this.at(X,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,X,Y=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,E=this.origin;if(Y>=0)$=(J.min.x-E.x)*Y,W=(J.max.x-E.x)*Y;else $=(J.max.x-E.x)*Y,W=(J.min.x-E.x)*Y;if(U>=0)Z=(J.min.y-E.y)*U,K=(J.max.y-E.y)*U;else Z=(J.max.y-E.y)*U,K=(J.min.y-E.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(N>=0)H=(J.min.z-E.z)*N,X=(J.max.z-E.z)*N;else H=(J.max.z-E.z)*N,X=(J.min.z-E.z)*N;if($>X||H>W)return null;if(H>$||$!==$)$=H;if(X<W||W!==W)W=X;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,d8)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,X=H.x,Y=H.y,U=H.z,N=J.x-K.x,E=J.y-K.y,G=J.z-K.z,F=Q.x-K.x,D=Q.y-K.y,M=Q.z-K.z,O=$.x-K.x,q=$.y-K.y,V=$.z-K.z,k=Math.abs(X),L=Math.abs(Y),P=Math.abs(U),C,R,B,A,h,w,x,b,f,u,r,j;if(k>=L&&k>=P)if(B=X,w=N,f=F,j=O,X>=0)C=Y,R=U,A=E,h=G,x=D,b=M,u=q,r=V;else C=U,R=Y,A=G,h=E,x=M,b=D,u=V,r=q;else if(L>=P)if(B=Y,w=E,f=D,j=q,Y>=0)C=U,R=X,A=G,h=N,x=M,b=F,u=V,r=O;else C=X,R=U,A=N,h=G,x=F,b=M,u=O,r=V;else if(B=U,w=G,f=M,j=V,U>=0)C=X,R=Y,A=N,h=E,x=F,b=D,u=O,r=q;else C=Y,R=X,A=E,h=N,x=D,b=F,u=q,r=O;if(B===0)return null;let n=C/B,l=R/B,i=1/B,E0=A-n*w,Z0=h-l*w,o=x-n*f,Q0=b-l*f,I0=u-n*j,w0=r-l*j,A0=I0*Q0-w0*o,H0=E0*w0-Z0*I0,x0=o*Z0-Q0*E0;if(W){if(A0<0||H0<0||x0<0)return null}else if((A0<0||H0<0||x0<0)&&(A0>0||H0>0||x0>0))return null;let d0=A0+H0+x0;if(d0===0)return null;let y0=i*(A0*w+H0*f+x0*j);if(d0>0?y0<0:y0>0)return null;return this.at(y0/d0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class N8 extends f9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new c0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new J8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var aZ=new qJ,I9=new CW,A6=new t7,rZ=new S,T6=new S,w6=new S,S6=new S,tZ=new S,eZ=new S,JK=new S,j6=new W0,v6=new W0,y6=new W0,E$=new OJ,f6=new OJ,QK=new S,h6=new S;class LJ extends gJ{constructor(J=new MJ,Q=new N8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let W=this.geometry,Z=W.attributes[J],K=W.morphAttributes[J],H=W.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let X=this.morphTargetInfluences;if(K&&X){f6.setScalar(0);for(let Y=0,U=K.length;Y<U;Y++){let N=X[Y];if(N===0)continue;if(E$.fromBufferAttribute(K[Y],Q),H)f6.addScaledVector(E$,N);else f6.addScaledVector(E$.sub($),N)}$.add(f6)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(A6.copy($.boundingSphere),A6.applyMatrix4(Z),I9.copy(J.ray).recast(J.near),A6.containsPoint(I9.origin)===!1){if(I9.intersectSphere(A6,rZ)===null)return;if(I9.origin.distanceToSquared(rZ)>(J.far-J.near)**2)return}if(aZ.copy(Z).invert(),I9.copy(J.ray).applyMatrix4(aZ),$.boundingBox!==null){if(I9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,I9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,X=Z.attributes.position,Y=Z.attributes.uv,U=Z.attributes.uv1,N=Z.attributes.normal,E=Z.groups,G=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let F=0,D=E.length;F<D;F++){let M=E[F],O=K[M.materialIndex],q=Math.max(M.start,G.start),V=Math.min(H.count,Math.min(M.start+M.count,G.start+G.count));for(let k=q,L=V;k<L;k+=3){let P=H.getX(k),C=H.getX(k+1),R=H.getX(k+2);if(W=b6(this,O,J,$,Y,U,N,P,C,R),W)W.faceIndex=Math.floor(k/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,G.start),D=Math.min(H.count,G.start+G.count);for(let M=F,O=D;M<O;M+=3){let q=H.getX(M),V=H.getX(M+1),k=H.getX(M+2);if(W=b6(this,K,J,$,Y,U,N,q,V,k),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray(K))for(let F=0,D=E.length;F<D;F++){let M=E[F],O=K[M.materialIndex],q=Math.max(M.start,G.start),V=Math.min(X.count,Math.min(M.start+M.count,G.start+G.count));for(let k=q,L=V;k<L;k+=3){let P=k,C=k+1,R=k+2;if(W=b6(this,O,J,$,Y,U,N,P,C,R),W)W.faceIndex=Math.floor(k/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,G.start),D=Math.min(X.count,G.start+G.count);for(let M=F,O=D;M<O;M+=3){let q=M,V=M+1,k=M+2;if(W=b6(this,K,J,$,Y,U,N,q,V,k),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function PY(J,Q,$,W,Z,K,H,X){let Y;if(Q.side===1)Y=W.intersectTriangle(H,K,Z,!0,X);else Y=W.intersectTriangle(Z,K,H,Q.side===0,X);if(Y===null)return null;h6.copy(X),h6.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(h6);if(U<$.near||U>$.far)return null;return{distance:U,point:h6.clone(),object:J}}function b6(J,Q,$,W,Z,K,H,X,Y,U){J.getVertexAttribute("position",X,T6),J.getVertexAttribute("position",Y,w6),J.getVertexAttribute("position",U,S6);let N=PY(J,Q,$,W,T6,w6,S6,QK);if(N){let E=new S;if(u8.getBarycoord(QK,T6,w6,S6,E),Z)J.getVertexAttribute("uv",X,j6),J.getVertexAttribute("uv",Y,v6),J.getVertexAttribute("uv",U,y6),N.uv=new W0().addScaledVector(j6,E.x).addScaledVector(v6,E.y).addScaledVector(y6,E.z);if(K)J.getVertexAttribute("uv1",X,j6),J.getVertexAttribute("uv1",Y,v6),J.getVertexAttribute("uv1",U,y6),N.uv1=new W0().addScaledVector(j6,E.x).addScaledVector(v6,E.y).addScaledVector(y6,E.z);if(H){if(J.getVertexAttribute("normal",X,tZ),J.getVertexAttribute("normal",Y,eZ),J.getVertexAttribute("normal",U,JK),N.normal=new S().addScaledVector(tZ,E.x).addScaledVector(eZ,E.y).addScaledVector(JK,E.z),N.normal.dot(W.direction)>0)N.normal.multiplyScalar(-1)}let G={a:X,b:Y,c:U,normal:new S,materialIndex:0};u8.getNormal(T6,w6,S6,G.normal),N.face=G,N.barycoord=E}return N}class _W extends xJ{constructor(J=null,Q=1,$=1,W,Z,K,H,X,Y=1003,U=1003,N,E){super(null,K,H,X,Y,U,W,Z,N,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var z9=new t7,CY=new W0(0.5,0.5),x6=new S;class C9{constructor(J=new T8,Q=new T8,$=new T8,W=new T8,Z=new T8,K=new T8){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],X=Z[2],Y=Z[3],U=Z[4],N=Z[5],E=Z[6],G=Z[7],F=Z[8],D=Z[9],M=Z[10],O=Z[11],q=Z[12],V=Z[13],k=Z[14],L=Z[15];if(W[0].setComponents(Y-K,G-U,O-F,L-q).normalize(),W[1].setComponents(Y+K,G+U,O+F,L+q).normalize(),W[2].setComponents(Y+H,G+N,O+D,L+V).normalize(),W[3].setComponents(Y-H,G-N,O-D,L-V).normalize(),$)W[4].setComponents(X,E,M,k).normalize(),W[5].setComponents(Y-X,G-E,O-M,L-k).normalize();else if(W[4].setComponents(Y-X,G-E,O-M,L-k).normalize(),Q===2000)W[5].setComponents(Y+X,G+E,O+M,L+k).normalize();else if(Q===2001)W[5].setComponents(X,E,M,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();z9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();z9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(z9)}intersectsSprite(J){z9.center.set(0,0,0);let Q=CY.distanceTo(J.center);return z9.radius=0.7071067811865476+Q,z9.applyMatrix4(J.matrixWorld),this.intersectsSphere(z9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(x6.x=W.normal.x>0?J.max.x:J.min.x,x6.y=W.normal.y>0?J.max.y:J.min.y,x6.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(x6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $K=new qJ;class WQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if($K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new C9;$[W].setFromProjectionMatrix($K,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new C9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new WQ().copy(this)}}class ZQ extends xJ{constructor(J=[],Q=301,$,W,Z,K,H,X,Y,U){super(J,Q,$,W,Z,K,H,X,Y,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class W8 extends xJ{constructor(J,Q,$,W,Z,K,H,X,Y){super(J,Q,$,W,Z,K,H,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class N9 extends xJ{constructor(J,Q,$=1014,W,Z,K,H=1003,X=1003,Y,U=1026,N=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:N};super(E,W,Z,K,H,X,U,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new i7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class KQ extends N9{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,X,Y=1026){let U={width:J,height:J,depth:1},N=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,X,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class HQ extends xJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class I8 extends MJ{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let X=[],Y=[],U=[],N=[],E=0,G=0;F("z","y","x",-1,-1,$,Q,J,K,Z,0),F("z","y","x",1,-1,$,Q,-J,K,Z,1),F("x","z","y",1,1,J,$,Q,W,K,2),F("x","z","y",1,-1,J,$,-Q,W,K,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(X),this.setAttribute("position",new l0(Y,3)),this.setAttribute("normal",new l0(U,3)),this.setAttribute("uv",new l0(N,2));function F(D,M,O,q,V,k,L,P,C,R,B){let A=k/C,h=L/R,w=k/2,x=L/2,b=P/2,f=C+1,u=R+1,r=0,j=0,n=new S;for(let l=0;l<u;l++){let i=l*h-x;for(let E0=0;E0<f;E0++){let Z0=E0*A-w;n[D]=Z0*q,n[M]=i*V,n[O]=b,Y.push(n.x,n.y,n.z),n[D]=0,n[M]=0,n[O]=P>0?1:-1,U.push(n.x,n.y,n.z),N.push(E0/C),N.push(1-l/R),r+=1}}for(let l=0;l<R;l++)for(let i=0;i<C;i++){let E0=E+i+f*l,Z0=E+i+f*(l+1),o=E+(i+1)+f*(l+1),Q0=E+(i+1)+f*l;X.push(E0,Z0,Q0),X.push(Z0,o,Q0),j+=6}H.addGroup(G,j,B),G+=j,E+=r}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class e7 extends MJ{constructor(J=1,Q=1,$=4,W=8,Z=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:W,heightSegments:Z},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),W=Math.max(3,Math.floor(W)),Z=Math.max(1,Math.floor(Z));let K=[],H=[],X=[],Y=[],U=Q/2,N=Math.PI/2*J,E=Q,G=2*N+E,F=$*2+Z,D=W+1,M=new S,O=new S;for(let q=0;q<=F;q++){let V=0,k=0,L=0,P=0;if(q<=$){let B=q/$,A=B*Math.PI/2;k=-U-J*Math.cos(A),L=J*Math.sin(A),P=-J*Math.cos(A),V=B*N}else if(q<=$+Z){let B=(q-$)/Z;k=-U+B*Q,L=J,P=0,V=N+B*E}else{let B=(q-$-Z)/$,A=B*Math.PI/2;k=U+J*Math.sin(A),L=J*Math.cos(A),P=J*Math.sin(A),V=N+E+B*N}let C=Math.max(0,Math.min(1,V/G)),R=0;if(q===0)R=-0.5/W;else if(q===F)R=0.5/W;for(let B=0;B<=W;B++){let A=B/W,h=A*Math.PI*2,w=Math.sin(h),x=Math.cos(h);O.x=-L*x,O.y=k,O.z=L*w,H.push(O.x,O.y,O.z),M.set(-L*x,P,L*w),M.normalize(),X.push(M.x,M.y,M.z),Y.push(A+R,C)}if(q>0){let B=(q-1)*D;for(let A=0;A<W;A++){let h=B+A,w=B+A+1,x=q*D+A,b=q*D+A+1;K.push(h,w,x),K.push(w,b,x)}}}this.setIndex(K),this.setAttribute("position",new l0(H,3)),this.setAttribute("normal",new l0(X,3)),this.setAttribute("uv",new l0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e7(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class j8 extends MJ{constructor(J=1,Q=32,$=0,W=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:W},Q=Math.max(3,Q);let Z=[],K=[],H=[],X=[],Y=new S,U=new W0;K.push(0,0,0),H.push(0,0,1),X.push(0.5,0.5);for(let N=0,E=3;N<=Q;N++,E+=3){let G=$+N/Q*W;Y.x=J*Math.cos(G),Y.y=J*Math.sin(G),K.push(Y.x,Y.y,Y.z),H.push(0,0,1),U.x=(K[E]/J+1)/2,U.y=(K[E+1]/J+1)/2,X.push(U.x,U.y)}for(let N=1;N<=Q;N++)Z.push(N,N+1,0);this.setIndex(Z),this.setAttribute("position",new l0(K,3)),this.setAttribute("normal",new l0(H,3)),this.setAttribute("uv",new l0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j8(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class E8 extends MJ{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:X};let Y=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],N=[],E=[],G=[],F=0,D=[],M=$/2,O=0;if(q(),K===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new l0(N,3)),this.setAttribute("normal",new l0(E,3)),this.setAttribute("uv",new l0(G,2));function q(){let k=new S,L=new S,P=0,C=(Q-J)/$;for(let R=0;R<=Z;R++){let B=[],A=R/Z,h=A*(Q-J)+J;for(let w=0;w<=W;w++){let x=w/W,b=x*X+H,f=Math.sin(b),u=Math.cos(b);L.x=h*f,L.y=-A*$+M,L.z=h*u,N.push(L.x,L.y,L.z),k.set(f,C,u).normalize(),E.push(k.x,k.y,k.z),G.push(x,1-A),B.push(F++)}D.push(B)}for(let R=0;R<W;R++)for(let B=0;B<Z;B++){let A=D[B][R],h=D[B+1][R],w=D[B+1][R+1],x=D[B][R+1];if(J>0||B!==0)U.push(A,h,x),P+=3;if(Q>0||B!==Z-1)U.push(h,w,x),P+=3}Y.addGroup(O,P,0),O+=P}function V(k){let L=F,P=new W0,C=new S,R=0,B=k===!0?J:Q,A=k===!0?1:-1;for(let w=1;w<=W;w++)N.push(0,M*A,0),E.push(0,A,0),G.push(0.5,0.5),F++;let h=F;for(let w=0;w<=W;w++){let b=w/W*X+H,f=Math.cos(b),u=Math.sin(b);C.x=B*u,C.y=M*A,C.z=B*f,N.push(C.x,C.y,C.z),E.push(0,A,0),P.x=f*0.5+0.5,P.y=u*0.5*A+0.5,G.push(P.x,P.y),F++}for(let w=0;w<W;w++){let x=L+w,b=h+w;if(k===!0)U.push(b,b+1,x);else U.push(b+1,b,x);R+=3}Y.addGroup(O,R,k===!0?1:2),O+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class XQ extends MJ{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),Y($),U(),this.setAttribute("position",new l0(Z,3)),this.setAttribute("normal",new l0(Z.slice(),3)),this.setAttribute("uv",new l0(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(q){let V=new S,k=new S,L=new S;for(let P=0;P<Q.length;P+=3)G(Q[P+0],V),G(Q[P+1],k),G(Q[P+2],L),X(V,k,L,q)}function X(q,V,k,L){let P=L+1,C=[];for(let R=0;R<=P;R++){C[R]=[];let B=q.clone().lerp(k,R/P),A=V.clone().lerp(k,R/P),h=P-R;for(let w=0;w<=h;w++)if(w===0&&R===P)C[R][w]=B;else C[R][w]=B.clone().lerp(A,w/h)}for(let R=0;R<P;R++)for(let B=0;B<2*(P-R)-1;B++){let A=Math.floor(B/2);if(B%2===0)E(C[R][A+1]),E(C[R+1][A]),E(C[R][A]);else E(C[R][A+1]),E(C[R+1][A+1]),E(C[R+1][A])}}function Y(q){let V=new S;for(let k=0;k<Z.length;k+=3)V.x=Z[k+0],V.y=Z[k+1],V.z=Z[k+2],V.normalize().multiplyScalar(q),Z[k+0]=V.x,Z[k+1]=V.y,Z[k+2]=V.z}function U(){let q=new S;for(let V=0;V<Z.length;V+=3){q.x=Z[V+0],q.y=Z[V+1],q.z=Z[V+2];let k=M(q)/2/Math.PI+0.5,L=O(q)/Math.PI+0.5;K.push(k,1-L)}F(),N()}function N(){for(let q=0;q<K.length;q+=6){let V=K[q+0],k=K[q+2],L=K[q+4],P=Math.max(V,k,L),C=Math.min(V,k,L);if(P>0.9&&C<0.1){if(V<0.2)K[q+0]+=1;if(k<0.2)K[q+2]+=1;if(L<0.2)K[q+4]+=1}}}function E(q){Z.push(q.x,q.y,q.z)}function G(q,V){let k=q*3;V.x=J[k+0],V.y=J[k+1],V.z=J[k+2]}function F(){let q=new S,V=new S,k=new S,L=new S,P=new W0,C=new W0,R=new W0;for(let B=0,A=0;B<Z.length;B+=9,A+=6){q.set(Z[B+0],Z[B+1],Z[B+2]),V.set(Z[B+3],Z[B+4],Z[B+5]),k.set(Z[B+6],Z[B+7],Z[B+8]),P.set(K[A+0],K[A+1]),C.set(K[A+2],K[A+3]),R.set(K[A+4],K[A+5]),L.copy(q).add(V).add(k).divideScalar(3);let h=M(L);D(P,A+0,q,h),D(C,A+2,V,h),D(R,A+4,k,h)}}function D(q,V,k,L){if(L<0&&q.x===1)K[V]=q.x-1;if(k.x===0&&k.z===0)K[V]=L/2/Math.PI+0.5}function M(q){return Math.atan2(q.z,-q.x)}function O(q){return Math.atan2(-q.y,Math.sqrt(q.x*q.x+q.z*q.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new XQ(J.vertices,J.indices,J.radius,J.detail)}}class q8{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){m0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,X=Z-1,Y;while(H<=X)if(W=Math.floor(H+(X-H)/2),Y=$[W]-K,Y<0)H=W+1;else if(Y>0)X=W-1;else{X=W;break}if(W=X,$[W]===K)return W/(Z-1);let U=$[W],E=$[W+1]-U,G=(K-U)/E;return(W+G)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),X=Q||(K.isVector2?new W0:new S);return X.copy(H).sub(K).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new S,W=[],Z=[],K=[],H=new S,X=new qJ;for(let G=0;G<=J;G++){let F=G/J;W[G]=this.getTangentAt(F,new S)}Z[0]=new S,K[0]=new S;let Y=Number.MAX_VALUE,U=Math.abs(W[0].x),N=Math.abs(W[0].y),E=Math.abs(W[0].z);if(U<=Y)Y=U,$.set(1,0,0);if(N<=Y)Y=N,$.set(0,1,0);if(E<=Y)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let G=1;G<=J;G++){if(Z[G]=Z[G-1].clone(),K[G]=K[G-1].clone(),H.crossVectors(W[G-1],W[G]),H.length()>Number.EPSILON){H.normalize();let F=Math.acos(a0(W[G-1].dot(W[G]),-1,1));Z[G].applyMatrix4(X.makeRotationAxis(H,F))}K[G].crossVectors(W[G],Z[G])}if(Q===!0){let G=Math.acos(a0(Z[0].dot(Z[J]),-1,1));if(G/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)G=-G;for(let F=1;F<=J;F++)Z[F].applyMatrix4(X.makeRotationAxis(W[F],G*F)),K[F].crossVectors(W[F],Z[F])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class J6 extends q8{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=X}getPoint(J,Q=new W0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,X=this.aX+this.xRadius*Math.cos(H),Y=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),N=Math.sin(this.aRotation),E=X-this.aX,G=Y-this.aY;X=E*U-G*N+this.aX,Y=E*N+G*U+this.aY}return $.set(X,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class AW extends J6{constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function TW(){let J=0,Q=0,$=0,W=0;function Z(K,H,X,Y){J=K,Q=X,$=-3*K+3*H-2*X-Y,W=2*K-2*H+X+Y}return{initCatmullRom:function(K,H,X,Y,U){Z(H,X,U*(X-K),U*(Y-H))},initNonuniformCatmullRom:function(K,H,X,Y,U,N,E){let G=(H-K)/U-(X-K)/(U+N)+(X-H)/N,F=(X-H)/N-(Y-H)/(N+E)+(Y-X)/E;G*=N,F*=N,Z(H,X,G,F)},calc:function(K){let H=K*K,X=H*K;return J+Q*K+$*H+W*X}}}var WK=new S,ZK=new S,q$=new TW,F$=new TW,D$=new TW;class Q6 extends q8{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new S){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),X=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(X===0&&H===Z-1)H=Z-2,X=1;let Y,U;if(this.closed||H>0)Y=W[(H-1)%Z];else ZK.subVectors(W[0],W[1]).add(W[0]),Y=ZK;let N=W[H%Z],E=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else WK.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=WK;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,F=Math.pow(Y.distanceToSquared(N),G),D=Math.pow(N.distanceToSquared(E),G),M=Math.pow(E.distanceToSquared(U),G);if(D<0.0001)D=1;if(F<0.0001)F=D;if(M<0.0001)M=D;q$.initNonuniformCatmullRom(Y.x,N.x,E.x,U.x,F,D,M),F$.initNonuniformCatmullRom(Y.y,N.y,E.y,U.y,F,D,M),D$.initNonuniformCatmullRom(Y.z,N.z,E.z,U.z,F,D,M)}else if(this.curveType==="catmullrom")q$.initCatmullRom(Y.x,N.x,E.x,U.x,this.tension),F$.initCatmullRom(Y.y,N.y,E.y,U.y,this.tension),D$.initCatmullRom(Y.z,N.z,E.z,U.z,this.tension);return $.set(q$.calc(X),F$.calc(X),D$.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new S().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function KK(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,X=J*J,Y=J*X;return(2*$-2*W+K+H)*Y+(-3*$+3*W-2*K-H)*X+K*J+$}function _Y(J,Q){let $=1-J;return $*$*Q}function AY(J,Q){return 2*(1-J)*J*Q}function TY(J,Q){return J*J*Q}function y7(J,Q,$,W){return _Y(J,Q)+AY(J,$)+TY(J,W)}function wY(J,Q){let $=1-J;return $*$*$*Q}function SY(J,Q){let $=1-J;return 3*$*$*J*Q}function jY(J,Q){return 3*(1-J)*J*J*Q}function vY(J,Q){return J*J*J*Q}function f7(J,Q,$,W,Z){return wY(J,Q)+SY(J,$)+jY(J,W)+vY(J,Z)}class YQ extends q8{constructor(J=new W0,Q=new W0,$=new W0,W=new W0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new W0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(f7(J,W.x,Z.x,K.x,H.x),f7(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class wW extends q8{constructor(J=new S,Q=new S,$=new S,W=new S){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new S){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(f7(J,W.x,Z.x,K.x,H.x),f7(J,W.y,Z.y,K.y,H.y),f7(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class UQ extends q8{constructor(J=new W0,Q=new W0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new W0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new W0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class SW extends q8{constructor(J=new S,Q=new S){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new S){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new S){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class GQ extends q8{constructor(J=new W0,Q=new W0,$=new W0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new W0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(y7(J,W.x,Z.x,K.x),y7(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class NQ extends q8{constructor(J=new S,Q=new S,$=new S){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new S){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(y7(J,W.x,Z.x,K.x),y7(J,W.y,Z.y,K.y),y7(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class R7 extends q8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new W0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,X=W[K===0?K:K-1],Y=W[K],U=W[K>W.length-2?W.length-1:K+1],N=W[K>W.length-3?W.length-1:K+2];return $.set(KK(H,X.x,Y.x,U.x,N.x),KK(H,X.y,Y.y,U.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new W0().fromArray(W))}return this}}var n6=Object.freeze({__proto__:null,ArcCurve:AW,CatmullRomCurve3:Q6,CubicBezierCurve:YQ,CubicBezierCurve3:wW,EllipseCurve:J6,LineCurve:UQ,LineCurve3:SW,QuadraticBezierCurve:GQ,QuadraticBezierCurve3:NQ,SplineCurve:R7});class jW extends q8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new n6[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),W=this.getCurveLengths(),Z=0;while(Z<W.length){if(W[Z]>=$){let K=W[Z]-$,H=this.curves[Z],X=H.getLength(),Y=X===0?0:1-K/X;return H.getPointAt(Y,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,W=this.curves.length;$<W;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let W=0,Z=this.curves;W<Z.length;W++){let K=Z[W],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,X=K.getPoints(H);for(let Y=0;Y<X.length;Y++){let U=X[Y];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(W.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let W=this.curves[Q];J.curves.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(new n6[W.type]().fromJSON(W))}return this.cacheLengths=null,this}}class E7 extends jW{constructor(J){super();if(this.type="Path",this.currentPoint=new W0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new UQ(this.currentPoint.clone(),new W0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,W){let Z=new GQ(this.currentPoint.clone(),new W0(J,Q),new W0($,W));return this.curves.push(Z),this.currentPoint.set($,W),this}bezierCurveTo(J,Q,$,W,Z,K){let H=new YQ(this.currentPoint.clone(),new W0(J,Q),new W0($,W),new W0(Z,K));return this.curves.push(H),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new R7(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,W,Z,K){let H=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+H,Q+X,$,W,Z,K),this}absarc(J,Q,$,W,Z,K){return this.absellipse(J,Q,$,$,W,Z,K),this}ellipse(J,Q,$,W,Z,K,H,X){let Y=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+Y,Q+U,$,W,Z,K,H,X),this}absellipse(J,Q,$,W,Z,K,H,X){let Y=new J6(J,Q,$,W,Z,K,H,X);if(this.curves.length>0){let N=Y.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(Y);let U=Y.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class v8 extends E7{constructor(J){super(J);this.uuid=v9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,W=this.holes.length;$<W;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let W=this.holes[Q];J.holes.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(new E7().fromJSON(W))}return this}}function yY(J,Q,$=2){let W=Q&&Q.length,Z=W?Q[0]*$:J.length,K=LH(J,0,Z,$,!0),H=[];if(!K||K.next===K.prev)return H;let X,Y,U;if(W)K=gY(J,Q,K,$);if(J.length>80*$){X=J[0],Y=J[1];let N=X,E=Y;for(let G=$;G<Z;G+=$){let F=J[G],D=J[G+1];if(F<X)X=F;if(D<Y)Y=D;if(F>N)N=F;if(D>E)E=D}U=Math.max(N-X,E-Y),U=U!==0?32767/U:0}return h7(K,H,$,X,Y,U,0),H}function LH(J,Q,$,W,Z){let K;if(Z===aY(J,Q,$,W)>0)for(let H=Q;H<$;H+=W)K=HK(H/W|0,J[H],J[H+1],K);else for(let H=$-W;H>=Q;H-=W)K=HK(H/W|0,J[H],J[H+1],K);if(K&&q7(K,K.next))x7(K),K=K.next;return K}function _9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,W;do if(W=!1,!$.steiner&&(q7($,$.next)||kJ($.prev,$,$.next)===0)){if(x7($),$=Q=$.prev,$===$.next)break;W=!0}else $=$.next;while(W||$!==Q);return Q}function h7(J,Q,$,W,Z,K,H){if(!J)return;if(!H&&K)uY(J,W,Z,K);let X=J;while(J.prev!==J.next){let{prev:Y,next:U}=J;if(K?hY(J,W,Z,K):fY(J)){Q.push(Y.i,J.i,U.i),x7(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!H)h7(_9(J),Q,$,W,Z,K,1);else if(H===1)J=bY(_9(J),Q),h7(J,Q,$,W,Z,K,2);else if(H===2)xY(J,Q,$,W,Z,K);break}}}function fY(J){let Q=J.prev,$=J,W=J.next;if(kJ(Q,$,W)>=0)return!1;let Z=Q.x,K=$.x,H=W.x,X=Q.y,Y=$.y,U=W.y,N=Math.min(Z,K,H),E=Math.min(X,Y,U),G=Math.max(Z,K,H),F=Math.max(X,Y,U),D=W.next;while(D!==Q){if(D.x>=N&&D.x<=G&&D.y>=E&&D.y<=F&&S7(Z,X,K,Y,H,U,D.x,D.y)&&kJ(D.prev,D,D.next)>=0)return!1;D=D.next}return!0}function hY(J,Q,$,W){let Z=J.prev,K=J,H=J.next;if(kJ(Z,K,H)>=0)return!1;let X=Z.x,Y=K.x,U=H.x,N=Z.y,E=K.y,G=H.y,F=Math.min(X,Y,U),D=Math.min(N,E,G),M=Math.max(X,Y,U),O=Math.max(N,E,G),q=R$(F,D,Q,$,W),V=R$(M,O,Q,$,W),k=J.prevZ,L=J.nextZ;while(k&&k.z>=q&&L&&L.z<=V){if(k.x>=F&&k.x<=M&&k.y>=D&&k.y<=O&&k!==Z&&k!==H&&S7(X,N,Y,E,U,G,k.x,k.y)&&kJ(k.prev,k,k.next)>=0)return!1;if(k=k.prevZ,L.x>=F&&L.x<=M&&L.y>=D&&L.y<=O&&L!==Z&&L!==H&&S7(X,N,Y,E,U,G,L.x,L.y)&&kJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(k&&k.z>=q){if(k.x>=F&&k.x<=M&&k.y>=D&&k.y<=O&&k!==Z&&k!==H&&S7(X,N,Y,E,U,G,k.x,k.y)&&kJ(k.prev,k,k.next)>=0)return!1;k=k.prevZ}while(L&&L.z<=V){if(L.x>=F&&L.x<=M&&L.y>=D&&L.y<=O&&L!==Z&&L!==H&&S7(X,N,Y,E,U,G,L.x,L.y)&&kJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function bY(J,Q){let $=J;do{let W=$.prev,Z=$.next.next;if(!q7(W,Z)&&BH(W,$,$.next,Z)&&b7(W,Z)&&b7(Z,W))Q.push(W.i,$.i,Z.i),x7($),x7($.next),$=J=Z;$=$.next}while($!==J);return _9($)}function xY(J,Q,$,W,Z,K){let H=J;do{let X=H.next.next;while(X!==H.prev){if(H.i!==X.i&&sY(H,X)){let Y=kH(H,X);H=_9(H,H.next),Y=_9(Y,Y.next),h7(H,Q,$,W,Z,K,0),h7(Y,Q,$,W,Z,K,0);return}X=X.next}H=H.next}while(H!==J)}function gY(J,Q,$,W){let Z=[];for(let K=0,H=Q.length;K<H;K++){let X=Q[K]*W,Y=K<H-1?Q[K+1]*W:J.length,U=LH(J,X,Y,W,!1);if(U===U.next)U.steiner=!0;Z.push(nY(U))}Z.sort(pY);for(let K=0;K<Z.length;K++)$=mY(Z[K],$);return $}function pY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let W=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=W-Z}}return $}function mY(J,Q){let $=lY(J,Q);if(!$)return Q;let W=kH($,J);return _9(W,W.next),_9($,$.next)}function lY(J,Q){let $=Q,W=J.x,Z=J.y,K=-1/0,H;if(q7(J,$))return $;do{if(q7(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let E=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=W&&E>K){if(K=E,H=$.x<$.next.x?$:$.next,E===W)return H}}$=$.next}while($!==Q);if(!H)return null;let X=H,Y=H.x,U=H.y,N=1/0;$=H;do{if(W>=$.x&&$.x>=Y&&W!==$.x&&VH(Z<U?W:K,Z,Y,U,Z<U?K:W,Z,$.x,$.y)){let E=Math.abs(Z-$.y)/(W-$.x);if(b7($,J)&&(E<N||E===N&&($.x>H.x||$.x===H.x&&dY(H,$))))H=$,N=E}$=$.next}while($!==X);return H}function dY(J,Q){return kJ(J.prev,J,Q.prev)<0&&kJ(Q.next,J,J.next)<0}function uY(J,Q,$,W){let Z=J;do{if(Z.z===0)Z.z=R$(Z.x,Z.y,Q,$,W);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,cY(Z)}function cY(J){let Q,$=1;do{let W=J,Z;J=null;let K=null;Q=0;while(W){Q++;let H=W,X=0;for(let U=0;U<$;U++)if(X++,H=H.nextZ,!H)break;let Y=$;while(X>0||Y>0&&H){if(X!==0&&(Y===0||!H||W.z<=H.z))Z=W,W=W.nextZ,X--;else Z=H,H=H.nextZ,Y--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}W=H}K.nextZ=null,$*=2}while(Q>1);return J}function R$(J,Q,$,W,Z){return J=(J-$)*Z|0,Q=(Q-W)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function nY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function VH(J,Q,$,W,Z,K,H,X){return(Z-H)*(Q-X)>=(J-H)*(K-X)&&(J-H)*(W-X)>=($-H)*(Q-X)&&($-H)*(K-X)>=(Z-H)*(W-X)}function S7(J,Q,$,W,Z,K,H,X){return!(J===H&&Q===X)&&VH(J,Q,$,W,Z,K,H,X)}function sY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!iY(J,Q)&&(b7(J,Q)&&b7(Q,J)&&oY(J,Q)&&(kJ(J.prev,J,Q.prev)||kJ(J,Q.prev,Q))||q7(J,Q)&&kJ(J.prev,J,J.next)>0&&kJ(Q.prev,Q,Q.next)>0)}function kJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function q7(J,Q){return J.x===Q.x&&J.y===Q.y}function BH(J,Q,$,W){let Z=p6(kJ(J,Q,$)),K=p6(kJ(J,Q,W)),H=p6(kJ($,W,J)),X=p6(kJ($,W,Q));if(Z!==K&&H!==X)return!0;if(Z===0&&g6(J,$,Q))return!0;if(K===0&&g6(J,W,Q))return!0;if(H===0&&g6($,J,W))return!0;if(X===0&&g6($,Q,W))return!0;return!1}function g6(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function p6(J){return J>0?1:J<0?-1:0}function iY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&BH($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function b7(J,Q){return kJ(J.prev,J,J.next)<0?kJ(J,Q,J.next)>=0&&kJ(J,J.prev,Q)>=0:kJ(J,Q,J.prev)<0||kJ(J,J.next,Q)<0}function oY(J,Q){let $=J,W=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&Z<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)W=!W;$=$.next}while($!==J);return W}function kH(J,Q){let $=M$(J.i,J.x,J.y),W=M$(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,W.next=$,$.prev=W,K.next=W,W.prev=K,W}function HK(J,Q,$,W){let Z=M$(J,Q,$);if(!W)Z.prev=Z,Z.next=Z;else Z.next=W.next,Z.prev=W,W.next.prev=Z,W.next=Z;return Z}function x7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function M$(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function aY(J,Q,$,W){let Z=0;for(let K=Q,H=$-W;K<$;K+=W)Z+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return Z}class IH{static triangulate(J,Q,$=2){return yY(J,Q,$)}}class w8{static area(J){let Q=J.length,$=0;for(let W=Q-1,Z=0;Z<Q;W=Z++)$+=J[W].x*J[Z].y-J[Z].x*J[W].y;return $*0.5}static isClockWise(J){return w8.area(J)<0}static triangulateShape(J,Q){let $=[],W=[],Z=[];XK(J),YK($,J);let K=J.length;Q.forEach(XK);for(let X=0;X<Q.length;X++)W.push(K),K+=Q[X].length,YK($,Q[X]);let H=IH.triangulate($,W);for(let X=0;X<H.length;X+=3)Z.push(H.slice(X,X+3));return Z}}function XK(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function YK(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class $6 extends MJ{constructor(J=new v8([new W0(0.5,0.5),new W0(-0.5,0.5),new W0(-0.5,-0.5),new W0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,W=[],Z=[];for(let H=0,X=J.length;H<X;H++){let Y=J[H];K(Y)}this.setAttribute("position",new l0(W,3)),this.setAttribute("uv",new l0(Z,2)),this.computeVertexNormals();function K(H){let X=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,D=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,q=Q.UVGenerator!==void 0?Q.UVGenerator:rY,V,k=!1,L,P,C,R;if(O){V=O.getSpacedPoints(U),k=!0,E=!1;let t=O.isCatmullRomCurve3?O.closed:!1;L=O.computeFrenetFrames(U,t),P=new S,C=new S,R=new S}if(!E)M=0,G=0,F=0,D=0;let B=H.extractPoints(Y),A=B.shape,h=B.holes;if(!w8.isClockWise(A))A=A.reverse();for(let t=0,K0=h.length;t<K0;t++){let Y0=h[t];if(w8.isClockWise(Y0))h[t]=Y0.reverse()}function x(t){let q0=t[0];for(let z0=1;z0<=t.length;z0++){let S0=z0%t.length,v0=t[S0],QJ=v0.x-q0.x,e0=v0.y-q0.y,XJ=QJ*QJ+e0*e0,y=Math.max(Math.abs(v0.x),Math.abs(v0.y),Math.abs(q0.x),Math.abs(q0.y)),SJ=0.000000000000000000010000000000000001*y*y;if(XJ<=SJ){t.splice(S0,1),z0--;continue}q0=v0}}x(A),h.forEach(x);let b=h.length,f=A;for(let t=0;t<b;t++){let K0=h[t];A=A.concat(K0)}function u(t,K0,Y0){if(!K0)p0("ExtrudeGeometry: vec does not exist");return t.clone().addScaledVector(K0,Y0)}let r=A.length;function j(t,K0,Y0){let q0,z0,S0,v0=t.x-K0.x,QJ=t.y-K0.y,e0=Y0.x-t.x,XJ=Y0.y-t.y,y=v0*v0+QJ*QJ,SJ=v0*XJ-QJ*e0;if(Math.abs(SJ)>Number.EPSILON){let i0=Math.sqrt(y),_J=Math.sqrt(e0*e0+XJ*XJ),F0=K0.x-QJ/i0,UJ=K0.y+v0/i0,g0=Y0.x-XJ/_J,n0=Y0.y+e0/_J,jJ=((g0-F0)*XJ-(n0-UJ)*e0)/(v0*XJ-QJ*e0);q0=F0+v0*jJ-t.x,z0=UJ+QJ*jJ-t.y;let _=q0*q0+z0*z0;if(_<=2)return new W0(q0,z0);else S0=Math.sqrt(_/2)}else{let i0=!1;if(v0>Number.EPSILON){if(e0>Number.EPSILON)i0=!0}else if(v0<-Number.EPSILON){if(e0<-Number.EPSILON)i0=!0}else if(Math.sign(QJ)===Math.sign(XJ))i0=!0;if(i0)q0=-QJ,z0=v0,S0=Math.sqrt(y);else q0=v0,z0=QJ,S0=Math.sqrt(y/2)}return new W0(q0/S0,z0/S0)}let n=[];for(let t=0,K0=f.length,Y0=K0-1,q0=t+1;t<K0;t++,Y0++,q0++){if(Y0===K0)Y0=0;if(q0===K0)q0=0;n[t]=j(f[t],f[Y0],f[q0])}let l=[],i,E0=n.concat();for(let t=0,K0=b;t<K0;t++){let Y0=h[t];i=[];for(let q0=0,z0=Y0.length,S0=z0-1,v0=q0+1;q0<z0;q0++,S0++,v0++){if(S0===z0)S0=0;if(v0===z0)v0=0;i[q0]=j(Y0[q0],Y0[S0],Y0[v0])}l.push(i),E0=E0.concat(i)}let Z0;if(M===0)Z0=w8.triangulateShape(f,h);else{let t=[],K0=[];for(let Y0=0;Y0<M;Y0++){let q0=Y0/M,z0=G*Math.cos(q0*Math.PI/2),S0=F*Math.sin(q0*Math.PI/2)+D;for(let v0=0,QJ=f.length;v0<QJ;v0++){let e0=u(f[v0],n[v0],S0);if(H0(e0.x,e0.y,-z0),q0===0)t.push(e0)}for(let v0=0,QJ=b;v0<QJ;v0++){let e0=h[v0];i=l[v0];let XJ=[];for(let y=0,SJ=e0.length;y<SJ;y++){let i0=u(e0[y],i[y],S0);if(H0(i0.x,i0.y,-z0),q0===0)XJ.push(i0)}if(q0===0)K0.push(XJ)}}Z0=w8.triangulateShape(t,K0)}let o=Z0.length,Q0=F+D;for(let t=0;t<r;t++){let K0=E?u(A[t],E0[t],Q0):A[t];if(!k)H0(K0.x,K0.y,0);else C.copy(L.normals[0]).multiplyScalar(K0.x),P.copy(L.binormals[0]).multiplyScalar(K0.y),R.copy(V[0]).add(C).add(P),H0(R.x,R.y,R.z)}for(let t=1;t<=U;t++)for(let K0=0;K0<r;K0++){let Y0=E?u(A[K0],E0[K0],Q0):A[K0];if(!k)H0(Y0.x,Y0.y,N/U*t);else C.copy(L.normals[t]).multiplyScalar(Y0.x),P.copy(L.binormals[t]).multiplyScalar(Y0.y),R.copy(V[t]).add(C).add(P),H0(R.x,R.y,R.z)}for(let t=M-1;t>=0;t--){let K0=t/M,Y0=G*Math.cos(K0*Math.PI/2),q0=F*Math.sin(K0*Math.PI/2)+D;for(let z0=0,S0=f.length;z0<S0;z0++){let v0=u(f[z0],n[z0],q0);H0(v0.x,v0.y,N+Y0)}for(let z0=0,S0=h.length;z0<S0;z0++){let v0=h[z0];i=l[z0];for(let QJ=0,e0=v0.length;QJ<e0;QJ++){let XJ=u(v0[QJ],i[QJ],q0);if(!k)H0(XJ.x,XJ.y,N+Y0);else H0(XJ.x,XJ.y+V[U-1].y,V[U-1].x+Y0)}}}I0(),w0();function I0(){let t=W.length/3;if(E){let K0=0,Y0=r*K0;for(let q0=0;q0<o;q0++){let z0=Z0[q0];x0(z0[2]+Y0,z0[1]+Y0,z0[0]+Y0)}K0=U+M*2,Y0=r*K0;for(let q0=0;q0<o;q0++){let z0=Z0[q0];x0(z0[0]+Y0,z0[1]+Y0,z0[2]+Y0)}}else{for(let K0=0;K0<o;K0++){let Y0=Z0[K0];x0(Y0[2],Y0[1],Y0[0])}for(let K0=0;K0<o;K0++){let Y0=Z0[K0];x0(Y0[0]+r*U,Y0[1]+r*U,Y0[2]+r*U)}}$.addGroup(t,W.length/3-t,0)}function w0(){let t=W.length/3,K0=0;A0(f,K0),K0+=f.length;for(let Y0=0,q0=h.length;Y0<q0;Y0++){let z0=h[Y0];A0(z0,K0),K0+=z0.length}$.addGroup(t,W.length/3-t,1)}function A0(t,K0){let Y0=t.length;while(--Y0>=0){let q0=Y0,z0=Y0-1;if(z0<0)z0=t.length-1;for(let S0=0,v0=U+M*2;S0<v0;S0++){let QJ=r*S0,e0=r*(S0+1),XJ=K0+q0+QJ,y=K0+z0+QJ,SJ=K0+z0+e0,i0=K0+q0+e0;d0(XJ,y,SJ,i0)}}}function H0(t,K0,Y0){X.push(t),X.push(K0),X.push(Y0)}function x0(t,K0,Y0){y0(t),y0(K0),y0(Y0);let q0=W.length/3,z0=q.generateTopUV($,W,q0-3,q0-2,q0-1);t0(z0[0]),t0(z0[1]),t0(z0[2])}function d0(t,K0,Y0,q0){y0(t),y0(K0),y0(q0),y0(K0),y0(Y0),y0(q0);let z0=W.length/3,S0=q.generateSideWallUV($,W,z0-6,z0-3,z0-2,z0-1);t0(S0[0]),t0(S0[1]),t0(S0[3]),t0(S0[1]),t0(S0[2]),t0(S0[3])}function y0(t){W.push(X[t*3+0]),W.push(X[t*3+1]),W.push(X[t*3+2])}function t0(t){Z.push(t.x),Z.push(t.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return tY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let H=Q[J.shapes[Z]];$.push(H)}let W=J.options.extrudePath;if(W!==void 0)J.options.extrudePath=new n6[W.type]().fromJSON(W);return new $6($,J.options)}}var rY={generateTopUV:function(J,Q,$,W,Z){let K=Q[$*3],H=Q[$*3+1],X=Q[W*3],Y=Q[W*3+1],U=Q[Z*3],N=Q[Z*3+1];return[new W0(K,H),new W0(X,Y),new W0(U,N)]},generateSideWallUV:function(J,Q,$,W,Z,K){let H=Q[$*3],X=Q[$*3+1],Y=Q[$*3+2],U=Q[W*3],N=Q[W*3+1],E=Q[W*3+2],G=Q[Z*3],F=Q[Z*3+1],D=Q[Z*3+2],M=Q[K*3],O=Q[K*3+1],q=Q[K*3+2];if(Math.abs(X-N)<Math.abs(H-U))return[new W0(H,1-Y),new W0(U,1-E),new W0(G,1-D),new W0(M,1-q)];else return[new W0(X,1-Y),new W0(N,1-E),new W0(F,1-D),new W0(O,1-q)]}};function tY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class W6 extends XQ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new W6(J.radius,J.detail)}}class E9 extends MJ{constructor(J=[new W0(0,-0.5),new W0(0.5,0),new W0(0,0.5)],Q=12,$=0,W=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:W},Q=Math.floor(Q),W=a0(W,0,Math.PI*2);let Z=[],K=[],H=[],X=[],Y=[],U=1/Q,N=new S,E=new W0,G=new S,F=new S,D=new S,M=0,O=0;for(let q=0;q<=J.length-1;q++)switch(q){case 0:M=J[q+1].x-J[q].x,O=J[q+1].y-J[q].y,G.x=O*1,G.y=-M,G.z=O*0,D.copy(G),G.normalize(),X.push(G.x,G.y,G.z);break;case J.length-1:D.normalize(),X.push(D.x,D.y,D.z);break;default:M=J[q+1].x-J[q].x,O=J[q+1].y-J[q].y,G.x=O*1,G.y=-M,G.z=O*0,F.copy(G),G.x+=D.x,G.y+=D.y,G.z+=D.z,G.normalize(),X.push(G.x,G.y,G.z),D.copy(F)}for(let q=0;q<=Q;q++){let V=$+q*U*W,k=Math.sin(V),L=Math.cos(V);for(let P=0;P<=J.length-1;P++){N.x=J[P].x*k,N.y=J[P].y,N.z=J[P].x*L,K.push(N.x,N.y,N.z),E.x=q/Q,E.y=P/(J.length-1),H.push(E.x,E.y);let C=X[3*P+0]*k,R=X[3*P+1],B=X[3*P+0]*L;Y.push(C,R,B)}}for(let q=0;q<Q;q++)for(let V=0;V<J.length-1;V++){let k=V+q*J.length,L=k,P=k+J.length,C=k+J.length+1,R=k+1;Z.push(L,P,R),Z.push(C,R,P)}this.setIndex(Z),this.setAttribute("position",new l0(K,3)),this.setAttribute("uv",new l0(H,2)),this.setAttribute("normal",new l0(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E9(J.points,J.segments,J.phiStart,J.phiLength)}}class zJ extends MJ{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),X=Math.floor(W),Y=H+1,U=X+1,N=J/H,E=Q/X,G=[],F=[],D=[],M=[];for(let O=0;O<U;O++){let q=O*E-K;for(let V=0;V<Y;V++){let k=V*N-Z;F.push(k,-q,0),D.push(0,0,1),M.push(V/H),M.push(1-O/X)}}for(let O=0;O<X;O++)for(let q=0;q<H;q++){let V=q+Y*O,k=q+Y*(O+1),L=q+1+Y*(O+1),P=q+1+Y*O;G.push(V,k,P),G.push(k,L,P)}this.setIndex(G),this.setAttribute("position",new l0(F,3)),this.setAttribute("normal",new l0(D,3)),this.setAttribute("uv",new l0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new zJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class a8 extends MJ{constructor(J=0.5,Q=1,$=32,W=1,Z=0,K=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:W,thetaStart:Z,thetaLength:K},$=Math.max(3,$),W=Math.max(1,W);let H=[],X=[],Y=[],U=[],N=J,E=(Q-J)/W,G=new S,F=new W0;for(let D=0;D<=W;D++){for(let M=0;M<=$;M++){let O=Z+M/$*K;G.x=N*Math.cos(O),G.y=N*Math.sin(O),X.push(G.x,G.y,G.z),Y.push(0,0,1),F.x=(G.x/Q+1)/2,F.y=(G.y/Q+1)/2,U.push(F.x,F.y)}N+=E}for(let D=0;D<W;D++){let M=D*($+1);for(let O=0;O<$;O++){let q=O+M,V=q,k=q+$+1,L=q+$+2,P=q+1;H.push(V,k,P),H.push(k,L,P)}}this.setIndex(H),this.setAttribute("position",new l0(X,3)),this.setAttribute("normal",new l0(Y,3)),this.setAttribute("uv",new l0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a8(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class h9 extends MJ{constructor(J=new v8([new W0(0,0.5),new W0(-0.5,-0.5),new W0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],W=[],Z=[],K=[],H=0,X=0;if(Array.isArray(J)===!1)Y(J);else for(let U=0;U<J.length;U++)Y(J[U]),this.addGroup(H,X,U),H+=X,X=0;this.setIndex($),this.setAttribute("position",new l0(W,3)),this.setAttribute("normal",new l0(Z,3)),this.setAttribute("uv",new l0(K,2));function Y(U){let N=W.length/3,E=U.extractPoints(Q),G=E.shape,F=E.holes;if(w8.isClockWise(G)===!1)G=G.reverse();for(let M=0,O=F.length;M<O;M++){let q=F[M];if(w8.isClockWise(q)===!0)F[M]=q.reverse()}let D=w8.triangulateShape(G,F);for(let M=0,O=F.length;M<O;M++){let q=F[M];G=G.concat(q)}for(let M=0,O=G.length;M<O;M++){let q=G[M];W.push(q.x,q.y,0),Z.push(0,0,1),K.push(q.x,q.y)}for(let M=0,O=D.length;M<O;M++){let q=D[M],V=q[0]+N,k=q[1]+N,L=q[2]+N;$.push(V,k,L),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return eY(Q,J)}static fromJSON(J,Q){let $=[];for(let W=0,Z=J.shapes.length;W<Z;W++){let K=Q[J.shapes[W]];$.push(K)}return new h9($,J.curveSegments)}}function eY(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class b9 extends MJ{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(K+H,Math.PI),Y=0,U=[],N=new S,E=new S,G=[],F=[],D=[],M=[];for(let O=0;O<=$;O++){let q=[],V=O/$,k=K+V*H,L=J*Math.cos(k),P=Math.sqrt(J*J-L*L),C=0;if(O===0&&K===0)C=0.5/Q;else if(O===$&&X===Math.PI)C=-0.5/Q;for(let R=0;R<=Q;R++){let B=R/Q,A=W+B*Z;N.x=-P*Math.cos(A),N.y=L,N.z=P*Math.sin(A),F.push(N.x,N.y,N.z),E.copy(N).normalize(),D.push(E.x,E.y,E.z),M.push(B+C,1-V),q.push(Y++)}U.push(q)}for(let O=0;O<$;O++)for(let q=0;q<Q;q++){let V=U[O][q+1],k=U[O][q],L=U[O+1][q],P=U[O+1][q+1];if(O!==0||K>0)G.push(V,k,P);if(O!==$-1||X<Math.PI)G.push(k,L,P)}this.setIndex(G),this.setAttribute("position",new l0(F,3)),this.setAttribute("normal",new l0(D,3)),this.setAttribute("uv",new l0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class M7 extends MJ{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let X=[],Y=[],U=[],N=[],E=new S,G=new S,F=new S;for(let D=0;D<=$;D++){let M=K+D/$*H;for(let O=0;O<=W;O++){let q=O/W*Z;G.x=(J+Q*Math.cos(M))*Math.cos(q),G.y=(J+Q*Math.cos(M))*Math.sin(q),G.z=Q*Math.sin(M),Y.push(G.x,G.y,G.z),E.x=J*Math.cos(q),E.y=J*Math.sin(q),F.subVectors(G,E).normalize(),U.push(F.x,F.y,F.z),N.push(O/W),N.push(D/$)}}for(let D=1;D<=$;D++)for(let M=1;M<=W;M++){let O=(W+1)*D+M-1,q=(W+1)*(D-1)+M-1,V=(W+1)*(D-1)+M,k=(W+1)*D+M;X.push(O,q,k),X.push(q,V,k)}this.setIndex(X),this.setAttribute("position",new l0(Y,3)),this.setAttribute("normal",new l0(U,3)),this.setAttribute("uv",new l0(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M7(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class Z6 extends MJ{constructor(J=new NQ(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let K=J.computeFrenetFrames(Q,Z);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new S,X=new S,Y=new W0,U=new S,N=[],E=[],G=[],F=[];D(),this.setIndex(F),this.setAttribute("position",new l0(N,3)),this.setAttribute("normal",new l0(E,3)),this.setAttribute("uv",new l0(G,2));function D(){for(let V=0;V<Q;V++)M(V);M(Z===!1?Q:0),q(),O()}function M(V){U=J.getPointAt(V/Q,U);let k=K.normals[V],L=K.binormals[V];for(let P=0;P<=W;P++){let C=P/W*Math.PI*2,R=Math.sin(C),B=-Math.cos(C);X.x=B*k.x+R*L.x,X.y=B*k.y+R*L.y,X.z=B*k.z+R*L.z,X.normalize(),E.push(X.x,X.y,X.z),H.x=U.x+$*X.x,H.y=U.y+$*X.y,H.z=U.z+$*X.z,N.push(H.x,H.y,H.z)}}function O(){for(let V=1;V<=Q;V++)for(let k=1;k<=W;k++){let L=(W+1)*(V-1)+(k-1),P=(W+1)*V+(k-1),C=(W+1)*V+k,R=(W+1)*(V-1)+k;F.push(L,P,R),F.push(P,C,R)}}function q(){for(let V=0;V<=Q;V++)for(let k=0;k<=W;k++)Y.x=V/Q,Y.y=k/W,G.push(Y.x,Y.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new Z6(new n6[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function x9(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(UK(Z))if(Z.isRenderTargetTexture)m0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(UK(Z[0])){let K=[];for(let H=0,X=Z.length;H<X;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function sJ(J){let Q={};for(let $=0;$<J.length;$++){let W=x9(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function UK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function JU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function vW(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return KJ.workingColorSpace}var zH={clone:x9,merge:sJ},QU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$U=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class z8 extends f9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QU,this.fragmentShader=$U,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=x9(J.uniforms),this.uniformsGroups=JU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new c0().setHex(W.value);break;case"v2":this.uniforms[$].value=new W0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new S().fromArray(W.value);break;case"v4":this.uniforms[$].value=new OJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new s0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new qJ().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class yW extends z8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class VJ extends f9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new c0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new c0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new J8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class NJ extends VJ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new c0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new c0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new c0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return a0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return X8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){X8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class fW extends f9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class hW extends f9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function K7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function m6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class g9{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let K;Q:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break J}K=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class bW extends g9{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],X=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,X=2*$-Q;break;case 2402:K=1,X=$+W[1]-W[0];break;default:K=J-1,X=Q}let Y=($-Q)*0.5,U=this.valueSize;this._weightPrev=Y/(Q-H),this._weightNext=Y/(X-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this._offsetPrev,N=this._offsetNext,E=this._weightPrev,G=this._weightNext,F=($-Q)/(W-Q),D=F*F,M=D*F,O=-E*M+2*E*D-E*F,q=(1+E)*M+(-1.5-2*E)*D+(-0.5+E)*F+1,V=(-1-G)*M+(1.5+G)*D+0.5*F,k=G*M-G*D;for(let L=0;L!==H;++L)Z[L]=O*K[U+L]+q*K[Y+L]+V*K[X+L]+k*K[N+L];return Z}}class xW extends g9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=($-Q)/(W-Q),N=1-U;for(let E=0;E!==H;++E)Z[E]=K[Y+E]*N+K[X+E]*U;return Z}}class gW extends g9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class pW extends g9{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this.inTangents,N=this.outTangents;if(!U||!N){let F=($-Q)/(W-Q),D=1-F;for(let M=0;M!==H;++M)Z[M]=K[Y+M]*D+K[X+M]*F;return Z}let E=H*2,G=J-1;for(let F=0;F!==H;++F){let D=K[Y+F],M=K[X+F],O=G*E+F*2,q=N[O],V=N[O+1],k=J*E+F*2,L=U[k],P=U[k+1],C=ZU($,Q,q,L,W);Z[F]=PH(C,D,V,P,M)}return Z}}function PH(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function WU(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function ZU(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let X=PH(K,Q,$,W,Z)-J;if(Math.abs(X)<0.0000000001)break;let Y=WU(K,Q,$,W,Z);if(Math.abs(Y)<0.0000000001)break;K=Math.max(0,Math.min(1,K-X/Y))}return K}class F8{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=K7(Q,this.TimeBufferType),this.values=K7($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:K7(J.times,Array),values:K7(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(m6(J.settings))$.settings={inTangents:K7(J.settings.inTangents,Array),outTangents:K7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new gW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new xW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new bW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new pW(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return m0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(m6(this.settings))GK(this.settings.inTangents,J),GK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(m6(this.settings))NK(this.settings.inTangents,J),NK(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)p0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)p0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let X=$[H];if(typeof X==="number"&&isNaN(X)){p0("KeyframeTrack: Time is not a valid number.",this,H,X),J=!1;break}if(K!==null&&K>X){p0("KeyframeTrack: Out of order keys.",this,H,X,K),J=!1;break}K=X}if(W!==void 0){if(nX(W))for(let H=0,X=W.length;H!==X;++H){let Y=W[H];if(isNaN(Y)){p0("KeyframeTrack: Value is not a valid number.",this,H,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let X=!1,Y=J[H],U=J[H+1];if(Y!==U&&(H!==1||Y!==J[0]))if(!W){let N=H*$,E=N-$,G=N+$;for(let F=0;F!==$;++F){let D=Q[N+F];if(D!==Q[E+F]||D!==Q[G+F]){X=!0;break}}}else X=!0;if(X){if(H!==K){J[K]=J[H];let N=H*$,E=K*$;for(let G=0;G!==$;++G)Q[E+G]=Q[N+G]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,X=K*$,Y=0;Y!==$;++Y)Q[X+Y]=Q[H+Y];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,m6(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function GK(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function NK(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}F8.prototype.ValueTypeName="";F8.prototype.TimeBufferType=Float32Array;F8.prototype.ValueBufferType=Float32Array;F8.prototype.DefaultInterpolation=2301;class p9 extends F8{constructor(J,Q,$){super(J,Q,$)}}p9.prototype.ValueTypeName="bool";p9.prototype.ValueBufferType=Array;p9.prototype.DefaultInterpolation=2300;p9.prototype.InterpolantFactoryMethodLinear=void 0;p9.prototype.InterpolantFactoryMethodSmooth=void 0;class mW extends F8{constructor(J,Q,$,W){super(J,Q,$,W)}}mW.prototype.ValueTypeName="color";class lW extends F8{constructor(J,Q,$,W){super(J,Q,$,W)}}lW.prototype.ValueTypeName="number";class dW extends g9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=($-Q)/(W-Q),Y=J*H;for(let U=Y+H;Y!==U;Y+=4)$8.slerpFlat(Z,0,K,Y-H,K,Y,X);return Z}}class EQ extends F8{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new dW(this.times,this.values,this.getValueSize(),J)}}EQ.prototype.ValueTypeName="quaternion";EQ.prototype.InterpolantFactoryMethodSmooth=void 0;class m9 extends F8{constructor(J,Q,$){super(J,Q,$)}}m9.prototype.ValueTypeName="string";m9.prototype.ValueBufferType=Array;m9.prototype.DefaultInterpolation=2300;m9.prototype.InterpolantFactoryMethodLinear=void 0;m9.prototype.InterpolantFactoryMethodSmooth=void 0;class uW extends F8{constructor(J,Q,$,W){super(J,Q,$,W)}}uW.prototype.ValueTypeName="vector";var c6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(EK(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(EK(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function EK(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class cW{constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,N){return Y.push(U,N),this},this.removeHandler=function(U){let N=Y.indexOf(U);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(U){for(let N=0,E=Y.length;N<E;N+=2){let G=Y[N],F=Y[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var CH=new cW;class K6{constructor(J){if(this.manager=J!==void 0?J:CH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}K6.DEFAULT_MATERIAL_NAME="__DEFAULT";var H7=new WeakMap;class nW extends K6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=c6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let N=H7.get(K);if(N===void 0)N=[],H7.set(K,N);N.push({onLoad:Q,onError:W})}return K}let H=G7("img");function X(){if(U(),Q)Q(this);let N=H7.get(this)||[];for(let E=0;E<N.length;E++){let G=N[E];if(G.onLoad)G.onLoad(this)}H7.delete(this),Z.manager.itemEnd(J)}function Y(N){if(U(),W)W(N);c6.remove(`image:${J}`);let E=H7.get(this)||[];for(let G=0;G<E.length;G++){let F=E[G];if(F.onError)F.onError(N)}H7.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",X,!1),H.removeEventListener("error",Y,!1)}if(H.addEventListener("load",X,!1),H.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return c6.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class qQ extends K6{constructor(J){super(J)}load(J,Q,$,W){let Z=new xJ,K=new nW(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class H6 extends gJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new c0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class L7 extends H6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new c0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var O$=new qJ,qK=new S,FK=new S;class FQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new qJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new C9,this._frameExtents=new W0(1,1),this._viewportCount=1,this._viewports=[new OJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;qK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(qK),FK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(FK),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){O$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(O$,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,X=W?W.x/Z.x:0,Y=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(O$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var l6=new S,d6=new $8,A8=new S;class DQ extends gJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qJ,this.projectionMatrix=new qJ,this.projectionMatrixInverse=new qJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(l6,d6,A8),A8.x===1&&A8.y===1&&A8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l6,d6,A8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let W=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(l6,d6,A8),A8.x===1&&A8.y===1&&A8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l6,d6,A8.set(1,1,1)).invert();return W}clone(){return new this.constructor().copy(this)}}var Z9=new S,DK=new W0,OK=new W0;class bJ extends DQ{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=P9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(j7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return P9*2*Math.atan(Math.tan(j7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){Z9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Z9.x,Z9.y).multiplyScalar(-J/Z9.z),Z9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(Z9.x,Z9.y).multiplyScalar(-J/Z9.z)}getViewSize(J,Q){return this.getViewBounds(J,DK,OK),Q.subVectors(OK,DK)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(j7*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=K;Z+=K.offsetX*W/X,Q-=K.offsetY*$/Y,W*=K.width/X,$*=K.height/Y}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class _H extends FQ{constructor(){super(new bJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=P9*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class q9 extends H6{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gJ.DEFAULT_UP),this.updateMatrix(),this.target=new gJ,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new _H}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class AH extends FQ{constructor(){super(new bJ(90,1,0.5,500));this.isPointLightShadow=!0}}class F9 extends H6{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new AH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class sW extends DQ{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,K=Z+Y*this.view.width,H-=U*this.view.offsetY,X=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var X7=-90,Y7=1;class X6 extends gJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new bJ(X7,Y7,J,Q);W.layers=this.layers,this.add(W);let Z=new bJ(X7,Y7,J,Q);Z.layers=this.layers,this.add(Z);let K=new bJ(X7,Y7,J,Q);K.layers=this.layers,this.add(K);let H=new bJ(X7,Y7,J,Q);H.layers=this.layers,this.add(H);let X=new bJ(X7,Y7,J,Q);X.layers=this.layers,this.add(X);let Y=new bJ(X7,Y7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,X,Y,U]=this.children,N=J.getRenderTarget(),E=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let D=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=D,J.setRenderTarget($,5,W),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(N,E,G),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class iW extends bJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var oW="\\[\\]\\.:\\/",KU=new RegExp("["+oW+"]","g"),aW="[^"+oW+"]",HU="[^"+oW.replace("\\.","")+"]",XU=/((?:WC+[\/:])*)/.source.replace("WC",aW),YU=/(WCOD+)?/.source.replace("WCOD",HU),UU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",aW),GU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",aW),NU=new RegExp("^"+XU+YU+UU+GU+"$"),EU=["material","materials","bones","map"],u6=["__proto__","constructor","prototype"];class TH{constructor(J,Q,$){let W=$||GJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class GJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||GJ.parseTrackName(Q),this.node=GJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new GJ(J,Q,$);else return new GJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(KU,"")}static parseTrackName(J){let Q=NU.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(EU.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let X=$(H.children);if(X)return X}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=GJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){m0("PropertyBinding: No target node found for track: "+this.path+".");return}if(u6.includes($)||u6.includes(Q.objectIndex)||u6.includes(W)||u6.includes(Z)){p0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){p0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){p0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===Y){Y=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){p0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){p0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){p0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let K=J[W];if(K===void 0){let Y=Q.nodeName;p0("PropertyBinding: Trying to update property for track: "+Y+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(K[Z]===void 0){p0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))X=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}GJ.Composite=TH;GJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};GJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};GJ.prototype.GetterByBindingType=[GJ.prototype._getValue_direct,GJ.prototype._getValue_array,GJ.prototype._getValue_arrayElement,GJ.prototype._getValue_toArray];GJ.prototype.SetterByBindingTypeAndVersioning=[[GJ.prototype._setValue_direct,GJ.prototype._setValue_direct_setNeedsUpdate,GJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[GJ.prototype._setValue_array,GJ.prototype._setValue_array_setNeedsUpdate,GJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[GJ.prototype._setValue_arrayElement,GJ.prototype._setValue_arrayElement_setNeedsUpdate,GJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[GJ.prototype._setValue_fromArray,GJ.prototype._setValue_fromArray_setNeedsUpdate,GJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);class wH{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function rW(J,Q,$,W){let Z=qU(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function qU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)m0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function tH(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function VU(J){let Q=new WeakMap;function $(Y,U){let{array:N,usage:E}=Y,G=N.byteLength,F=J.createBuffer();J.bindBuffer(U,F),J.bufferData(U,N,E),Y.onUploadCallback();let D;if(N instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&N instanceof Float16Array)D=J.HALF_FLOAT;else if(N instanceof Uint16Array)D=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)D=J.SHORT;else if(N instanceof Uint32Array)D=J.UNSIGNED_INT;else if(N instanceof Int32Array)D=J.INT;else if(N instanceof Int8Array)D=J.BYTE;else if(N instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:F,type:D,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:G}}function W(Y,U,N){let{array:E,updateRanges:G}=U;if(J.bindBuffer(N,Y),G.length===0)J.bufferSubData(N,0,E);else{G.sort(Z);let F=0;for(let D=1;D<G.length;D++){let M=G[F],O=G[D];if(O.start<=M.start+M.count+1)M.count=Math.max(M.count,O.start+O.count-M.start);else++F,G[F]=O}G.length=F+1;for(let D=0,M=G.length;D<M;D++){let O=G[D];J.bufferSubData(N,O.start*E.BYTES_PER_ELEMENT,E,O.start,O.count)}U.clearUpdateRanges()}U.onUploadCallback()}function Z(Y,U){return Y.start-U.start}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let U=Q.get(Y);if(U)J.deleteBuffer(U.buffer),Q.delete(Y)}function X(Y,U){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let E=Q.get(Y);if(!E||E.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,U));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(N.buffer,Y,U),N.version=Y.version}}return{get:K,remove:H,update:X}}var BU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kU=`#ifdef USE_ALPHAHASH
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
#endif`,IU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_U=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,AU=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TU=`#ifdef USE_BATCHING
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
#endif`,wU=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SU=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jU=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vU=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yU=`#ifdef USE_IRIDESCENCE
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
#endif`,fU=`#ifdef USE_BUMPMAP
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
#endif`,hU=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gU=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uU=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cU=`vec3 transformedNormal = objectNormal;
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
#endif`,nU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aU="gl_FragColor = linearToOutputTexel( gl_FragColor );",rU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tU=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,eU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JG=`#ifdef USE_ENVMAP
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
#endif`,QG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$G=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,WG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XG=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,YG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NG=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,EG=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RG=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,MG=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,LG=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,VG=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kG=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,IG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_G=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wG=`#if defined( USE_POINTS_UV )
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
#endif`,SG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yG=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fG=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hG=`#ifdef USE_MORPHTARGETS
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
#endif`,bG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gG=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dG=`#ifdef USE_NORMALMAP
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
#endif`,uG=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sG=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iG=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oG=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aG=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rG=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tG=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eG=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$5=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W5=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Z5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,K5=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,H5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X5=`#ifdef USE_SKINNING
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
#endif`,Y5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U5=`#ifdef USE_SKINNING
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
#endif`,G5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F5=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D5=`#ifdef USE_TRANSMISSION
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
#endif`,O5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,R5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,M5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,L5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B5=`uniform sampler2D t2D;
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
}`,k5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C5=`#include <common>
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
}`,_5=`#if DEPTH_PACKING == 3200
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
}`,A5=`#define DISTANCE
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
}`,T5=`#define DISTANCE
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
void main() {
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
}`,w5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j5=`uniform float scale;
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
}`,v5=`uniform vec3 diffuse;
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
}`,y5=`#include <common>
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
}`,f5=`uniform vec3 diffuse;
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
}`,h5=`#define LAMBERT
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
}`,b5=`#define LAMBERT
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
}`,x5=`#define MATCAP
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
}`,g5=`#define MATCAP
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
}`,p5=`#define NORMAL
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
}`,m5=`#define NORMAL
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
}`,l5=`#define PHONG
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
}`,d5=`#define PHONG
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
}`,u5=`#define STANDARD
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
}`,c5=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,n5=`#define TOON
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
}`,s5=`#define TOON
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
}`,i5=`uniform float size;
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
}`,o5=`uniform vec3 diffuse;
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
}`,a5=`#include <common>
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
}`,r5=`uniform vec3 color;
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
}`,t5=`uniform float rotation;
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
}`,e5=`uniform vec3 diffuse;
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
}`,r0={alphahash_fragment:BU,alphahash_pars_fragment:kU,alphamap_fragment:IU,alphamap_pars_fragment:zU,alphatest_fragment:PU,alphatest_pars_fragment:CU,aomap_fragment:_U,aomap_pars_fragment:AU,batching_pars_vertex:TU,batching_vertex:wU,begin_vertex:SU,beginnormal_vertex:jU,bsdfs:vU,iridescence_fragment:yU,bumpmap_pars_fragment:fU,clipping_planes_fragment:hU,clipping_planes_pars_fragment:bU,clipping_planes_pars_vertex:xU,clipping_planes_vertex:gU,color_fragment:pU,color_pars_fragment:mU,color_pars_vertex:lU,color_vertex:dU,common:uU,defaultnormal_vertex:cU,displacementmap_pars_vertex:nU,displacementmap_vertex:sU,emissivemap_fragment:iU,emissivemap_pars_fragment:oU,colorspace_fragment:aU,colorspace_pars_fragment:rU,envmap_fragment:tU,envmap_common_pars_fragment:eU,envmap_pars_fragment:JG,envmap_pars_vertex:QG,envmap_physical_pars_fragment:EG,envmap_vertex:$G,fog_vertex:WG,fog_pars_vertex:ZG,fog_fragment:KG,fog_pars_fragment:HG,gradientmap_pars_fragment:XG,lightmap_pars_fragment:YG,lights_lambert_fragment:UG,lights_lambert_pars_fragment:GG,lights_pars_begin:NG,lights_toon_fragment:qG,lights_toon_pars_fragment:FG,lights_phong_fragment:DG,lights_phong_pars_fragment:OG,lights_physical_fragment:RG,lights_physical_pars_fragment:MG,lights_fragment_begin:LG,lights_fragment_maps:VG,lights_fragment_end:BG,lightprobes_pars_fragment:kG,logdepthbuf_fragment:IG,logdepthbuf_pars_fragment:zG,logdepthbuf_pars_vertex:PG,logdepthbuf_vertex:CG,map_fragment:_G,map_pars_fragment:AG,map_particle_fragment:TG,map_particle_pars_fragment:wG,metalnessmap_fragment:SG,metalnessmap_pars_fragment:jG,morphinstance_vertex:vG,morphcolor_vertex:yG,morphnormal_vertex:fG,morphtarget_pars_vertex:hG,morphtarget_vertex:bG,normal_fragment_begin:xG,normal_fragment_maps:gG,normal_pars_fragment:pG,normal_pars_vertex:mG,normal_vertex:lG,normalmap_pars_fragment:dG,clearcoat_normal_fragment_begin:uG,clearcoat_normal_fragment_maps:cG,clearcoat_pars_fragment:nG,iridescence_pars_fragment:sG,opaque_fragment:iG,packing:oG,premultiplied_alpha_fragment:aG,project_vertex:rG,dithering_fragment:tG,dithering_pars_fragment:eG,roughnessmap_fragment:J5,roughnessmap_pars_fragment:Q5,shadowmap_pars_fragment:$5,shadowmap_pars_vertex:W5,shadowmap_vertex:Z5,shadowmask_pars_fragment:K5,skinbase_vertex:H5,skinning_pars_vertex:X5,skinning_vertex:Y5,skinnormal_vertex:U5,specularmap_fragment:G5,specularmap_pars_fragment:N5,tonemapping_fragment:E5,tonemapping_pars_fragment:q5,transmission_fragment:F5,transmission_pars_fragment:D5,uv_pars_fragment:O5,uv_pars_vertex:R5,uv_vertex:M5,worldpos_vertex:L5,background_vert:V5,background_frag:B5,backgroundCube_vert:k5,backgroundCube_frag:I5,cube_vert:z5,cube_frag:P5,depth_vert:C5,depth_frag:_5,distance_vert:A5,distance_frag:T5,equirect_vert:w5,equirect_frag:S5,linedashed_vert:j5,linedashed_frag:v5,meshbasic_vert:y5,meshbasic_frag:f5,meshlambert_vert:h5,meshlambert_frag:b5,meshmatcap_vert:x5,meshmatcap_frag:g5,meshnormal_vert:p5,meshnormal_frag:m5,meshphong_vert:l5,meshphong_frag:d5,meshphysical_vert:u5,meshphysical_frag:c5,meshtoon_vert:n5,meshtoon_frag:s5,points_vert:i5,points_frag:o5,shadow_vert:a5,shadow_frag:r5,sprite_vert:t5,sprite_frag:e5};class LQ extends nJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new ZQ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new I8(5,5,5),Z=new z8({name:"CubemapFromEquirect",uniforms:x9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:cJ,blending:A9});Z.uniforms.tEquirect.value=Q;let K=new LJ(W,Z),H=Q.minFilter;if(Q.minFilter===X9)Q.minFilter=Y8;return new X6(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}class QZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new X6(1,10,null),this._boxMesh=new LJ(new I8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===T9||J.mapping===H9){if(this._cubemapMaterial===null)this._cubemapMaterial=jH(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=SH(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=jH(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=SH(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function MQ(J,Q,$){return new LQ(J,{minFilter:X9,generateMipmaps:Q,type:G8,colorSpace:qW,depthBuffer:$})}function B7(J,Q,$){return new z8({name:J,uniforms:Q,vertexShader:r0.cube_vert,fragmentShader:$,side:cJ,blending:A9,depthTest:!1,depthWrite:!1})}function SH(J){return B7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jH(J){return B7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var JN=256,vH=256,QN=512;class eH{constructor(J){this._cubeMapGenerator=new QZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let W=Q*9-1,Z=(W<0?Math.max(W+1,0):Math.pow(2,W))/64,K=Math.min(Math.max(n7(6/Z),16),JN),H=Math.min(2*K,vH),X=2/H,Y=2/K,U=Math.max(Math.sqrt(Math.max(Z*Z-Y*Y/3-X*X/6,0)),0.25*Y);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=MQ(K,!1,!1),$.texture.minFilter=Y8;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=$N();let E=this._blurMaterial.uniforms;return E.envMap.value=N.texture,E.falloff.value=-0.5/(U*U),E.level.value=Math.log2(N.width/H),E.sourceSize.value=H,E.radius.value=K>16?Math.ceil(4*U/X):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,W=J.mapping===T9||J.mapping===H9?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(n7(W),vH),QN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=MQ(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function $N(){return B7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var V0={common:{diffuse:{value:new c0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s0}},envmap:{envMap:{value:null},envMapRotation:{value:new s0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s0},normalScale:{value:new W0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new c0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new c0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0},uvTransform:{value:new s0}},sprite:{diffuse:{value:new c0(16777215)},opacity:{value:1},center:{value:new W0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}}},f8={basic:{uniforms:sJ([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.fog]),vertexShader:r0.meshbasic_vert,fragmentShader:r0.meshbasic_frag},lambert:{uniforms:sJ([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new c0(0)},envMapIntensity:{value:1}}]),vertexShader:r0.meshlambert_vert,fragmentShader:r0.meshlambert_frag},phong:{uniforms:sJ([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new c0(0)},specular:{value:new c0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:r0.meshphong_vert,fragmentShader:r0.meshphong_frag},standard:{uniforms:sJ([V0.common,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.roughnessmap,V0.metalnessmap,V0.fog,V0.lights,{emissive:{value:new c0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag},toon:{uniforms:sJ([V0.common,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.gradientmap,V0.fog,V0.lights,{emissive:{value:new c0(0)}}]),vertexShader:r0.meshtoon_vert,fragmentShader:r0.meshtoon_frag},matcap:{uniforms:sJ([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,{matcap:{value:null}}]),vertexShader:r0.meshmatcap_vert,fragmentShader:r0.meshmatcap_frag},points:{uniforms:sJ([V0.points,V0.fog]),vertexShader:r0.points_vert,fragmentShader:r0.points_frag},dashed:{uniforms:sJ([V0.common,V0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:r0.linedashed_vert,fragmentShader:r0.linedashed_frag},depth:{uniforms:sJ([V0.common,V0.displacementmap]),vertexShader:r0.depth_vert,fragmentShader:r0.depth_frag},normal:{uniforms:sJ([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,{opacity:{value:1}}]),vertexShader:r0.meshnormal_vert,fragmentShader:r0.meshnormal_frag},sprite:{uniforms:sJ([V0.sprite,V0.fog]),vertexShader:r0.sprite_vert,fragmentShader:r0.sprite_frag},background:{uniforms:{uvTransform:{value:new s0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:r0.background_vert,fragmentShader:r0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s0}},vertexShader:r0.backgroundCube_vert,fragmentShader:r0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:r0.cube_vert,fragmentShader:r0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:r0.equirect_vert,fragmentShader:r0.equirect_frag},distance:{uniforms:sJ([V0.common,V0.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:r0.distance_vert,fragmentShader:r0.distance_frag},shadow:{uniforms:sJ([V0.lights,V0.fog,{color:{value:new c0(0)},opacity:{value:1}}]),vertexShader:r0.shadow_vert,fragmentShader:r0.shadow_frag}};f8.physical={uniforms:sJ([f8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s0},clearcoatNormalScale:{value:new W0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new s0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s0},sheen:{value:0},sheenColor:{value:new c0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s0},transmissionSamplerSize:{value:new W0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s0},attenuationDistance:{value:0},attenuationColor:{value:new c0(0)},specularColor:{value:new c0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s0},anisotropyVector:{value:new W0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s0}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag};var OQ={r:0,b:0,g:0},WN=new qJ,JX=new s0;JX.set(-1,0,0,0,1,0,0,0,1);function ZN(J,Q,$,W,Z,K){let H=new c0(0),X=Z===!0?0:1,Y,U,N=null,E=0,G=null,F=new WeakMap,D=null;function M(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let R=C.mapping;if((R===T9||R===H9||R===d7||R===u7)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=O(P);else C=Q.get(C)}return C}function O(P){let C=P.background,R=F.get(P);if(R===void 0)R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},F.set(P,R);let B=P.backgroundBlurriness;if(R.texture!==C||R.version!==C.pmremVersion||R.blurriness!==B){let A=C.image;if(!(A&&(C.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(D===null)D=new eH(J);if(R.renderTarget=D.fromTexture(C,B,R.renderTarget),R.texture!==C){if(R.texture!==null)R.texture.removeEventListener("dispose",R.onTextureDispose);C.addEventListener("dispose",R.onTextureDispose),R.texture=C}R.version=C.pmremVersion,R.blurriness=B}return R.renderTarget.texture}function q(P){let C=!1,R=M(P);if(R===null)k(H,X);else if(R&&R.isColor)k(R,1),C=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||C)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(P,C){let R=M(C);if(R&&R.isCubeTexture){if(U===void 0)U=new LJ(new I8(1,1,1),new z8({name:"BackgroundCubeMaterial",uniforms:x9(f8.backgroundCube.uniforms),vertexShader:f8.backgroundCube.vertexShader,fragmentShader:f8.backgroundCube.fragmentShader,side:cJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(B,A,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=R,U.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(WN.makeRotationFromEuler(C.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(JX);if(U.material.toneMapped=KJ.getTransfer(R.colorSpace)!==FJ,N!==R||E!==R.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=R,E=R.version,G=J.toneMapping;U.layers.enableAll(),P.unshift(U,U.geometry,U.material,0,0,null)}else if(R&&R.isTexture){if(Y===void 0)Y=new LJ(new zJ(2,2),new z8({name:"BackgroundMaterial",uniforms:x9(f8.background.uniforms),vertexShader:f8.background.vertexShader,fragmentShader:f8.background.fragmentShader,side:F7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(Y);if(Y.material.uniforms.t2D.value=R,Y.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,Y.material.toneMapped=KJ.getTransfer(R.colorSpace)!==FJ,R.matrixAutoUpdate===!0)R.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(R.matrix),N!==R||E!==R.version||G!==J.toneMapping)Y.material.needsUpdate=!0,N=R,E=R.version,G=J.toneMapping;Y.layers.enableAll(),P.unshift(Y,Y.geometry,Y.material,0,0,null)}}function k(P,C){P.getRGB(OQ,vW(J)),$.buffers.color.setClear(OQ.r,OQ.g,OQ.b,C,K)}function L(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F=new WeakMap,D!==null)D.dispose(),D=null}return{getClearColor:function(){return H},setClearColor:function(P,C=1){H.set(P),X=C,k(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(P){X=P,k(H,X)},render:q,addToRenderList:V,dispose:L}}function KN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=G(null),K=Z,H=!1;function X(w,x,b,f,u){let r=!1,j=E(w,f,b,x);if(K!==j)K=j,U(K.object);if(r=F(w,f,b,u),r)D(w,f,b,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(r||H){if(H=!1,L(w,x,b,f),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function Y(){return J.createVertexArray()}function U(w){return J.bindVertexArray(w)}function N(w){return J.deleteVertexArray(w)}function E(w,x,b,f){let u=f.wireframe===!0,r=W[x.id];if(r===void 0)r={},W[x.id]=r;let j=w.isInstancedMesh===!0?w.id:0,n=r[j];if(n===void 0)n={},r[j]=n;let l=n[b.id];if(l===void 0)l={},n[b.id]=l;let i=l[u];if(i===void 0)i=G(Y()),l[u]=i;return i}function G(w){let x=[],b=[],f=[];for(let u=0;u<$;u++)x[u]=0,b[u]=0,f[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:b,attributeDivisors:f,object:w,attributes:{},index:null}}function F(w,x,b,f){let u=K.attributes,r=x.attributes,j=0,n=b.getAttributes();for(let l in n)if(n[l].location>=0){let E0=u[l],Z0=r[l];if(Z0===void 0){if(l==="instanceMatrix"&&w.instanceMatrix)Z0=w.instanceMatrix;if(l==="instanceColor"&&w.instanceColor)Z0=w.instanceColor}if(E0===void 0)return!0;if(E0.attribute!==Z0)return!0;if(Z0&&E0.data!==Z0.data)return!0;j++}if(K.attributesNum!==j)return!0;if(K.index!==f)return!0;return!1}function D(w,x,b,f){let u={},r=x.attributes,j=0,n=b.getAttributes();for(let l in n)if(n[l].location>=0){let E0=r[l];if(E0===void 0){if(l==="instanceMatrix"&&w.instanceMatrix)E0=w.instanceMatrix;if(l==="instanceColor"&&w.instanceColor)E0=w.instanceColor}let Z0={};if(Z0.attribute=E0,E0&&E0.data)Z0.data=E0.data;u[l]=Z0,j++}K.attributes=u,K.attributesNum=j,K.index=f}function M(){let w=K.newAttributes;for(let x=0,b=w.length;x<b;x++)w[x]=0}function O(w){q(w,0)}function q(w,x){let{newAttributes:b,enabledAttributes:f,attributeDivisors:u}=K;if(b[w]=1,f[w]===0)J.enableVertexAttribArray(w),f[w]=1;if(u[w]!==x)J.vertexAttribDivisor(w,x),u[w]=x}function V(){let{newAttributes:w,enabledAttributes:x}=K;for(let b=0,f=x.length;b<f;b++)if(x[b]!==w[b])J.disableVertexAttribArray(b),x[b]=0}function k(w,x,b,f,u,r,j){if(j===!0)J.vertexAttribIPointer(w,x,b,u,r);else J.vertexAttribPointer(w,x,b,f,u,r)}function L(w,x,b,f){M();let u=f.attributes,r=b.getAttributes(),j=x.defaultAttributeValues;for(let n in r){let l=r[n];if(l.location>=0){let i=u[n];if(i===void 0){if(n==="instanceMatrix"&&w.instanceMatrix)i=w.instanceMatrix;if(n==="instanceColor"&&w.instanceColor)i=w.instanceColor}if(i!==void 0){let{normalized:E0,itemSize:Z0}=i,o=Q.get(i);if(o===void 0)continue;let{buffer:Q0,type:I0,bytesPerElement:w0}=o,A0=I0===J.INT||I0===J.UNSIGNED_INT||i.gpuType===w$;if(i.isInterleavedBufferAttribute){let H0=i.data,x0=H0.isInterleavedBuffer===!0?H0.stride:H0.itemSize,d0=i.offset;if(H0.isInstancedInterleavedBuffer||H0.isInstancedBufferAttribute){for(let y0=0;y0<l.locationSize;y0++)q(l.location+y0,H0.meshPerAttribute);if(w.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=H0.meshPerAttribute*H0.count}else for(let y0=0;y0<l.locationSize;y0++)O(l.location+y0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let y0=0;y0<l.locationSize;y0++)k(l.location+y0,Z0/l.locationSize,I0,E0,x0*w0,(d0+Z0/l.locationSize*y0)*w0,A0)}else{if(i.isInstancedBufferAttribute){for(let H0=0;H0<l.locationSize;H0++)q(l.location+H0,i.meshPerAttribute);if(w.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=i.meshPerAttribute*i.count}else for(let H0=0;H0<l.locationSize;H0++)O(l.location+H0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let H0=0;H0<l.locationSize;H0++)k(l.location+H0,Z0/l.locationSize,I0,E0,Z0*w0,Z0/l.locationSize*H0*w0,A0)}}else if(j!==void 0){let E0=j[n];if(E0!==void 0)switch(E0.length){case 2:J.vertexAttrib2fv(l.location,E0);break;case 3:J.vertexAttrib3fv(l.location,E0);break;case 4:J.vertexAttrib4fv(l.location,E0);break;default:J.vertexAttrib1fv(l.location,E0)}}}}V()}function P(){A();for(let w in W){let x=W[w];for(let b in x){let f=x[b];for(let u in f){let r=f[u];for(let j in r)N(r[j].object),delete r[j];delete f[u]}}delete W[w]}}function C(w){if(W[w.id]===void 0)return;let x=W[w.id];for(let b in x){let f=x[b];for(let u in f){let r=f[u];for(let j in r)N(r[j].object),delete r[j];delete f[u]}}delete W[w.id]}function R(w){for(let x in W){let b=W[x];for(let f in b){let u=b[f];if(u[w.id]===void 0)continue;let r=u[w.id];for(let j in r)N(r[j].object),delete r[j];delete u[w.id]}}}function B(w){for(let x in W){let b=W[x],f=w.isInstancedMesh===!0?w.id:0,u=b[f];if(u===void 0)continue;for(let r in u){let j=u[r];for(let n in j)N(j[n].object),delete j[n];delete u[r]}if(delete b[f],Object.keys(b).length===0)delete W[x]}}function A(){if(h(),H=!0,K===Z)return;K=Z,U(K.object)}function h(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:A,resetDefaultState:h,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:B,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:O,disableUnusedAttributes:V}}function HN(J,Q,$){let W;function Z(Y){W=Y}function K(Y,U){J.drawArrays(W,Y,U),$.update(U,W,1)}function H(Y,U,N){if(N===0)return;J.drawArraysInstanced(W,Y,U,N),$.update(U,W,N)}function X(Y,U,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,Y,0,U,0,N);let G=0;for(let F=0;F<N;F++)G+=U[F];$.update(G,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=X}function XN(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(R){if(R!==n8&&W.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(R){let B=R===G8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==k8&&R!==U8&&!B&&W.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",N=Y(U);if(N!==U)m0("WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let E=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&E===!1;if($.reversedDepthBuffer===!0&&E===!1)m0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&E===!0)m0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),C=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Y,textureFormatReadable:H,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:E,maxTextures:F,maxVertexTextures:D,maxTextureSize:M,maxCubemapSize:O,maxAttributes:q,maxVertexUniforms:V,maxVaryings:k,maxFragmentUniforms:L,maxSamples:P,samples:C}}function YN(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new T8,X=new s0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(E,G){let F=E.length!==0||G||W!==0||Z;return Z=G,W=E.length,F},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,G){$=N(E,G,0)},this.setState=function(E,G,F){let{clippingPlanes:D,clipIntersection:M,clipShadows:O}=E,q=J.get(E);if(!Z||D===null||D.length===0||K&&!O)if(K)N(null);else U();else{let V=K?0:W,k=V*4,L=q.clippingState||null;Y.value=L,L=N(D,G,k,F);for(let P=0;P!==k;++P)L[P]=$[P];q.clippingState=L,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=V}};function U(){if(Y.value!==$)Y.value=$,Y.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function N(E,G,F,D){let M=E!==null?E.length:0,O=null;if(M!==0){if(O=Y.value,D!==!0||O===null){let q=F+M*4,V=G.matrixWorldInverse;if(X.getNormalMatrix(V),O===null||O.length<q)O=new Float32Array(q);for(let k=0,L=F;k!==M;++k,L+=4)H.copy(E[k]).applyMatrix4(V,X),H.normal.toArray(O,L),O[L+3]=H.constant}Y.value=O,Y.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,O}}var yH=256,UN=3,GN=20,QX=256,$X=16,NN=3,EN=new S,qN=new c0;class V7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new QZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=EN}=Z,X=this._renderer;this._setSize(K);let Y=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:E,autoClearDepth:G,autoClearStencil:F}=X,D=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,D===null)J.background=X.getClearColor(qN);let M=new X6($,W,U);if(M.position.copy(H),M.update(X,J),X.autoClear=N,X.autoClearColor=E,X.autoClearDepth=G,X.autoClearStencil=F,J.background=D,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(yH,n7(J))}_fromTexture(J,Q){if(J.mapping===T9||J.mapping===H9)this._setSize(J.image.length===0?yH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=MQ(J,!1,!1),$=Math.log2(J)-UN;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=MQ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=FN(),this._integrationMaterial=DN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/$X);for(let K=0;K<=$;K++){let H=V7.lodToRoughness(K,$);if(K>$-NN)Z.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let X=H>0?Math.log2(Q)+0.5*Math.log2(6/(QX*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=X,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=ON();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),W.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function FN(){return B7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${QX}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DN(){return B7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$X}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ON(){return B7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GN}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function RN(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(G,F=!1){if(G===null||G===void 0)return null;if(F)return H(G);return K(G)}function K(G){if(G&&G.isTexture){let F=G.mapping;if(F===d7||F===u7)if(Q.has(G)){let D=Q.get(G).texture;return X(D,G.mapping)}else{let D=G.image;if(D&&D.height>0){let M=new LQ(D.height);return M.fromEquirectangularTexture(J,G),Q.set(G,M),G.addEventListener("dispose",U),X(M.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let F=G.mapping,D=F===d7||F===u7,M=F===T9||F===H9;if(D||M){let O=$.get(G),q=O!==void 0?O.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==q){if(W===null)W=new V7(J);return O=D?W.fromEquirectangular(G,O):W.fromCubemap(G,O),O.texture.pmremVersion=G.pmremVersion,$.set(G,O),O.texture}else if(O!==void 0)return O.texture;else{let V=G.image;if(D&&V&&V.height>0||M&&V&&Y(V)){if(W===null)W=new V7(J);return O=D?W.fromEquirectangular(G):W.fromCubemap(G),O.texture.pmremVersion=G.pmremVersion,$.set(G,O),G.addEventListener("dispose",N),O.texture}else return null}}}return G}function X(G,F){if(F===d7)G.mapping=T9;else if(F===u7)G.mapping=H9;return G}function Y(G){let F=0,D=6;for(let M=0;M<D;M++)if(G[M]!==void 0)F++;return F===D}function U(G){let F=G.target;F.removeEventListener("dispose",U);let D=Q.get(F);if(D!==void 0)Q.delete(F),D.dispose()}function N(G){let F=G.target;F.removeEventListener("dispose",N);let D=$.get(F);if(D!==void 0)$.delete(F),D.dispose()}function E(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:E}}function MN(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)X8("WebGLRenderer: "+W+" extension not supported.");return Z}}}function LN(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((D)=>delete Z[D]);function X(D){Y(D.target)}function Y(D){if(D.index!==null)Q.remove(D.index);for(let O in D.attributes)Q.remove(D.attributes[O]);D.removeEventListener("dispose",X),delete Z[D.id],H.unregister(D);let M=K.get(D);if(M)Q.remove(M),K.delete(D);if(W.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;$.memory.geometries--}function U(D,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",X),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function N(D){let M=D.attributes;for(let O in M)Q.update(M[O],J.ARRAY_BUFFER)}function E(D){let M=D.index,O=D.attributes.position,q=0;if(O===void 0)return;let V=M!==null?M.count:O.count-1,L=new(O.count>=65535?r7:a7)(Math.ceil(V/3)*6,1),P=L.array;if(M!==null){let R=M.array;q=M.version;for(let B=0,A=0;B<V;B+=3){let h=R[B+0],w=R[B+1],x=R[B+2];P[A++]=h,P[A++]=w,P[A++]=w,P[A++]=x,P[A++]=x,P[A++]=h}}else{q=O.version;for(let R=0,B=0;R<V;R+=3){let A=R+0,h=R+1,w=R+2;P[B++]=A,P[B++]=h,P[B++]=h,P[B++]=w,P[B++]=w,P[B++]=A}}L.version=q;let C=K.get(D);if(C)Q.remove(C);K.set(D,L)}function G(D){let M=K.get(D);if(M){let O=D.index;if(O!==null){if(M.version<O.version)E(D)}}else E(D);return K.get(D)}function F(){for(let D in Z){let M=Z[D].deref();if(M!==void 0)Y(M)}}return{get:U,update:N,getWireframeAttribute:G,dispose:F}}function VN(J,Q,$){let W;function Z(E){W=E}let K,H;function X(E){K=E.type,H=E.bytesPerElement}function Y(E,G){J.drawElements(W,G,K,E*H),$.update(G,W,1)}function U(E,G,F){if(F===0)return;J.drawElementsInstanced(W,G,K,E*H,F),$.update(G,W,F)}function N(E,G,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,G,0,K,E,0,F);let M=0;for(let O=0;O<F;O++)M+=G[O];$.update(M,W,1)}this.setMode=Z,this.setIndex=X,this.render=Y,this.renderInstances=U,this.renderMultiDraw=N}function BN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,X){switch($.calls++,H){case J.TRIANGLES:$.triangles+=X*(K/3);break;case J.LINES:$.lines+=X*(K/2);break;case J.LINE_STRIP:$.lines+=X*(K-1);break;case J.LINE_LOOP:$.lines+=X*K;break;case J.POINTS:$.points+=X*K;break;default:p0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function kN(J,Q,$){let W=new WeakMap,Z=new OJ;function K(H,X,Y){let U=H.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,E=N!==void 0?N.length:0,G=W.get(X);if(G===void 0||G.count!==E){let A=function(){R.dispose(),W.delete(X),X.removeEventListener("dispose",A)};if(G!==void 0)G.texture.dispose();let F=X.morphAttributes.position!==void 0,D=X.morphAttributes.normal!==void 0,M=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],q=X.morphAttributes.normal||[],V=X.morphAttributes.color||[],k=0;if(F===!0)k=1;if(D===!0)k=2;if(M===!0)k=3;let L=X.attributes.position.count*k,P=1;if(L>Q.maxTextureSize)P=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let C=new Float32Array(L*P*4*E),R=new QQ(C,L,P,E);R.type=U8,R.needsUpdate=!0;let B=k*4;for(let h=0;h<E;h++){let w=O[h],x=q[h],b=V[h],f=L*P*4*h;for(let u=0;u<w.count;u++){let r=u*B;if(F===!0)Z.fromBufferAttribute(w,u),C[f+r+0]=Z.x,C[f+r+1]=Z.y,C[f+r+2]=Z.z,C[f+r+3]=0;if(D===!0)Z.fromBufferAttribute(x,u),C[f+r+4]=Z.x,C[f+r+5]=Z.y,C[f+r+6]=Z.z,C[f+r+7]=0;if(M===!0)Z.fromBufferAttribute(b,u),C[f+r+8]=Z.x,C[f+r+9]=Z.y,C[f+r+10]=Z.z,C[f+r+11]=b.itemSize===4?Z.w:1}}G={count:E,texture:R,size:new W0(L,P)},W.set(X,G),X.addEventListener("dispose",A)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let D=X.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",D),Y.getUniforms().setValue(J,"morphTargetInfluences",U)}Y.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function IN(J,Q,$,W,Z){let K=new WeakMap;function H(U){let N=Z.render.frame,E=U.geometry,G=Q.get(U,E);if(K.get(G)!==N)Q.update(G),K.set(G,N);if(U.isInstancedMesh){if(U.hasEventListener("dispose",Y)===!1)U.addEventListener("dispose",Y);if(K.get(U)!==N){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,N)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==N)F.update(),K.set(F,N)}return G}function X(){K=new WeakMap}function Y(U){let N=U.target;if(N.removeEventListener("dispose",Y),W.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:H,dispose:X}}var zN={[I$]:"LINEAR_TONE_MAPPING",[z$]:"REINHARD_TONE_MAPPING",[P$]:"CINEON_TONE_MAPPING",[C$]:"ACES_FILMIC_TONE_MAPPING",[l7]:"AGX_TONE_MAPPING",[A$]:"NEUTRAL_TONE_MAPPING",[_$]:"CUSTOM_TONE_MAPPING"};function PN(J,Q,$,W,Z,K){let H=new nJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,U=null,N=new MJ;N.setAttribute("position",new l0([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new l0([0,2,0,0,2,0],2));let E=new yW({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new LJ(N,E),F=new sW(-1,1,1,-1,0,1),D=null,M=null,O=!1,q,V=null,k=[],L=!1,P=performance.now();this.setSize=function(C,R){if(H.setSize(C,R),X!==null)X.setSize(C,R);if(Y!==null)Y.setSize(C,R);for(let B=0;B<k.length;B++){let A=k[B];if(A.setSize)A.setSize(C,R)}},this.setEffects=function(C){k=C,L=k.length>0&&k[0].isRenderPass===!0;let{width:R,height:B}=H;if(k.length>0&&X===null)X=new nJ(R,B,{type:G8,depthBuffer:!1,stencilBuffer:!1}),Y=new nJ(R,B,{type:G8,depthBuffer:!1,stencilBuffer:!1});let A=Z===!0&&k.some((h)=>h.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&U===null){if(U=new N9(R,B),K===!0)U.format=s8,U.type=w9}H.dispose(),H.depthTexture=A?U:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let h=0;h<k.length;h++){let w=k[h];if(w.setSize)w.setSize(R,B);if(A&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(U)}},this.begin=function(C,R){if(O)return!1;if(C.toneMapping===S8&&k.length===0)return!1;if(V=R,R!==null){let{width:B,height:A}=R;if(H.width!==B||H.height!==A)this.setSize(B,A)}if(L===!1)C.setRenderTarget(H);return q=C.toneMapping,C.toneMapping=S8,!0},this.hasRenderPass=function(){return L},this.end=function(C){C.toneMapping=q,O=!0;let R=performance.now(),B=(R-P)/1000;P=R;let A=H,h=X;for(let w=0;w<k.length;w++){let x=k[w];if(x.enabled===!1)continue;if(x.render(C,h,A,B),x.needsSwap!==!1)A=h,h=h===X?Y:X}if(D!==C.outputColorSpace||M!==C.toneMapping){if(D=C.outputColorSpace,M=C.toneMapping,E.defines={},KJ.getTransfer(D)===FJ)E.defines.SRGB_TRANSFER="";let w=zN[M];if(w)E.defines[w]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=A.texture,C.setRenderTarget(V),C.render(G,F),V=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();if(U!==null)U.dispose();N.dispose(),E.dispose()}}var WX=new xJ,ZX=new N9(1,1),KX=new KQ(1),HX=new QQ,XX=new PW,YX=new ZQ,fH=[],hH=[],bH=new Float32Array(16),xH=new Float32Array(9),gH=new Float32Array(4);function k7(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=fH[Z];if(K===void 0)K=new Float32Array(Z),fH[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,X=0;H!==Q;++H)X+=$,J[H].toArray(K,X)}return K}function yJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function fJ(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function VQ(J,Q){let $=hH[Q];if($===void 0)$=new Int32Array(Q),hH[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function CN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function _N(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(yJ($,Q))return;J.uniform2fv(this.addr,Q),fJ($,Q)}}function AN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(yJ($,Q))return;J.uniform3fv(this.addr,Q),fJ($,Q)}}function TN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(yJ($,Q))return;J.uniform4fv(this.addr,Q),fJ($,Q)}}function wN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(yJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),fJ($,Q)}else{if(yJ($,W))return;gH.set(W),J.uniformMatrix2fv(this.addr,!1,gH),fJ($,W)}}function SN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(yJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),fJ($,Q)}else{if(yJ($,W))return;xH.set(W),J.uniformMatrix3fv(this.addr,!1,xH),fJ($,W)}}function jN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(yJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),fJ($,Q)}else{if(yJ($,W))return;bH.set(W),J.uniformMatrix4fv(this.addr,!1,bH),fJ($,W)}}function vN(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function yN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(yJ($,Q))return;J.uniform2iv(this.addr,Q),fJ($,Q)}}function fN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(yJ($,Q))return;J.uniform3iv(this.addr,Q),fJ($,Q)}}function hN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(yJ($,Q))return;J.uniform4iv(this.addr,Q),fJ($,Q)}}function bN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function xN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(yJ($,Q))return;J.uniform2uiv(this.addr,Q),fJ($,Q)}}function gN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(yJ($,Q))return;J.uniform3uiv(this.addr,Q),fJ($,Q)}}function pN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(yJ($,Q))return;J.uniform4uiv(this.addr,Q),fJ($,Q)}}function BQ(J){if(J.version===0)J.compareFunction=RW,J.needsUpdate=!0;return J}function mN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=BQ(ZX);else K=WX;$.setTexture2D(Q||K,Z)}function lN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||XX,Z)}function dN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=BQ(KX);else K=YX;$.setTextureCube(Q||K,Z)}function uN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||HX,Z)}function cN(J){switch(J){case 5126:return CN;case 35664:return _N;case 35665:return AN;case 35666:return TN;case 35674:return wN;case 35675:return SN;case 35676:return jN;case 5124:case 35670:return vN;case 35667:case 35671:return yN;case 35668:case 35672:return fN;case 35669:case 35673:return hN;case 5125:return bN;case 36294:return xN;case 36295:return gN;case 36296:return pN;case 35678:case 36198:case 36298:case 36306:case 35682:return mN;case 35679:case 36299:case 36307:return lN;case 35680:case 36300:case 36308:case 36293:return dN;case 36289:case 36303:case 36311:case 36292:return uN}}function nN(J,Q){J.uniform1fv(this.addr,Q)}function sN(J,Q){let $=k7(Q,this.size,2);J.uniform2fv(this.addr,$)}function iN(J,Q){let $=k7(Q,this.size,3);J.uniform3fv(this.addr,$)}function oN(J,Q){let $=k7(Q,this.size,4);J.uniform4fv(this.addr,$)}function aN(J,Q){let $=k7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function rN(J,Q){let $=k7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function tN(J,Q){let $=k7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function eN(J,Q){J.uniform1iv(this.addr,Q)}function JE(J,Q){J.uniform2iv(this.addr,Q)}function QE(J,Q){J.uniform3iv(this.addr,Q)}function $E(J,Q){J.uniform4iv(this.addr,Q)}function WE(J,Q){J.uniform1uiv(this.addr,Q)}function ZE(J,Q){J.uniform2uiv(this.addr,Q)}function KE(J,Q){J.uniform3uiv(this.addr,Q)}function HE(J,Q){J.uniform4uiv(this.addr,Q)}function XE(J,Q,$){let W=this.cache,Z=Q.length,K=VQ($,Z);if(!yJ(W,K))J.uniform1iv(this.addr,K),fJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=BQ(ZX);else H=WX;for(let X=0;X!==Z;++X)$.setTexture2D(Q[X]||H,K[X])}function YE(J,Q,$){let W=this.cache,Z=Q.length,K=VQ($,Z);if(!yJ(W,K))J.uniform1iv(this.addr,K),fJ(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||XX,K[H])}function UE(J,Q,$){let W=this.cache,Z=Q.length,K=VQ($,Z);if(!yJ(W,K))J.uniform1iv(this.addr,K),fJ(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=BQ(KX);else H=YX;for(let X=0;X!==Z;++X)$.setTextureCube(Q[X]||H,K[X])}function GE(J,Q,$){let W=this.cache,Z=Q.length,K=VQ($,Z);if(!yJ(W,K))J.uniform1iv(this.addr,K),fJ(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||HX,K[H])}function NE(J){switch(J){case 5126:return nN;case 35664:return sN;case 35665:return iN;case 35666:return oN;case 35674:return aN;case 35675:return rN;case 35676:return tN;case 5124:case 35670:return eN;case 35667:case 35671:return JE;case 35668:case 35672:return QE;case 35669:case 35673:return $E;case 5125:return WE;case 36294:return ZE;case 36295:return KE;case 36296:return HE;case 35678:case 36198:case 36298:case 36306:case 35682:return XE;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return UE;case 36289:case 36303:case 36311:case 36292:return GE}}class UX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=cN(Q.type)}}class GX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=NE(Q.type)}}class NX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var tW=/(\w+)(\])?(\[|\.)?/g;function pH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function EE(J,Q,$){let W=J.name,Z=W.length;tW.lastIndex=0;while(!0){let K=tW.exec(W),H=tW.lastIndex,X=K[1],Y=K[2]==="]",U=K[3];if(Y)X=X|0;if(U===void 0||U==="["&&H+2===Z){pH($,U===void 0?new UX(X,J,Q):new GX(X,J,Q));break}else{let E=$.map[X];if(E===void 0)E=new NX(X),pH($,E);$=E}}}class G6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),X=J.getUniformLocation(Q,H.name);EE(H,X,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],X=$[H.id];if(X.needsUpdate!==!1)H.setValue(J,X.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function mH(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var qE=37297,FE=0;function DE(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let X=H+1;W.push(`${X===Q?">":" "} ${X}: ${$[H]}`)}return W.join(`
`)}var lH=new s0;function OE(J){KJ._getMatrix(lH,KJ.workingColorSpace,J);let Q=`mat3( ${lH.elements.map(($)=>$.toFixed(4))} )`;switch(KJ.getTransfer(J)){case FW:return[Q,"LinearTransferOETF"];case FJ:return[Q,"sRGBTransferOETF"];default:return m0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function dH(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let X=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+DE(J.getShaderSource(Q),X)}else return K}function RE(J,Q){let $=OE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ME={[I$]:"Linear",[z$]:"Reinhard",[P$]:"Cineon",[C$]:"ACESFilmic",[l7]:"AgX",[A$]:"Neutral",[_$]:"Custom"};function LE(J,Q){let $=ME[Q];if($===void 0)return m0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var RQ=new S;function VE(){KJ.getLuminanceCoefficients(RQ);let J=RQ.x.toFixed(4),Q=RQ.y.toFixed(4),$=RQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function BE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(U6).join(`
`)}function kE(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function IE(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,X=1;if(K.type===J.FLOAT_MAT2)X=2;if(K.type===J.FLOAT_MAT3)X=3;if(K.type===J.FLOAT_MAT4)X=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:X}}return $}function U6(J){return J!==""}function uH(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function cH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var zE=/^[ \t]*#include +<([\w\d./]+)>/gm;function JZ(J){return J.replace(zE,PE)}function PE(J,Q){let $=r0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return JZ($)}var CE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nH(J){return J.replace(CE,_E)}function _E(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function sH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var AE={[g7]:"SHADOWMAP_TYPE_PCF",[K9]:"SHADOWMAP_TYPE_VSM"};function TE(J){return AE[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wE={[H9]:"ENVMAP_MODE_REFRACTION"};function SE(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return wE[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jE={[iK]:"ENVMAP_BLENDING_MULTIPLY",[oK]:"ENVMAP_BLENDING_MIX",[aK]:"ENVMAP_BLENDING_ADD"};function vE(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return jE[J.combine]||"ENVMAP_BLENDING_NONE"}function yE(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,X=$.fragmentShader,Y=TE($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=SE($),E=vE($),G=BE($),F=kE(K),D=Z.createProgram(),M,O,q=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(U6).join(`
`),M.length>0)M+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(U6).join(`
`),O.length>0)O+=`
`}else M=[sH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(U6).join(`
`),O=[sH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+N:"",$.envMap?"#define "+E:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==S8?"#define TONE_MAPPING":"",$.toneMapping!==S8?r0.tonemapping_pars_fragment:"",$.toneMapping!==S8?LE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",r0.colorspace_pars_fragment,RE("linearToOutputTexel",$.outputColorSpace),VE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(U6).join(`
`);if(H=JZ(H),H=uH(H,$),H=cH(H,$),X=JZ(X),X=uH(X,$),X=cH(X,$),H=nH(H),X=nH(X),$.isRawShaderMaterial!==!0)q=`#version 300 es
`,M=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,O=["#define varying in",$.glslVersion===MW?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===MW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let V=q+M+H,k=q+O+X,L=mH(Z,Z.VERTEX_SHADER,V),P=mH(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(D,L),Z.attachShader(D,P),$.index0AttributeName!==void 0)Z.bindAttribLocation(D,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(D,0,"position");Z.linkProgram(D);function C(h){if(J.debug.checkShaderErrors){let w=Z.getProgramInfoLog(D)||"",x=Z.getShaderInfoLog(L)||"",b=Z.getShaderInfoLog(P)||"",f=w.trim(),u=x.trim(),r=b.trim(),j=!0,n=!0;if(Z.getProgramParameter(D,Z.LINK_STATUS)===!1)if(j=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,D,L,P);else{let l=dH(Z,L,"vertex"),i=dH(Z,P,"fragment");p0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(D,Z.VALIDATE_STATUS)+`

Material Name: `+h.name+`
Material Type: `+h.type+`

Program Info Log: `+f+`
`+l+`
`+i)}else if(f!=="")m0("WebGLProgram: Program Info Log:",f);else if(u===""||r==="")n=!1;if(n)h.diagnostics={runnable:j,programLog:f,vertexShader:{log:u,prefix:M},fragmentShader:{log:r,prefix:O}}}Z.deleteShader(L),Z.deleteShader(P),R=new G6(Z,D),B=IE(Z,D)}let R;this.getUniforms=function(){if(R===void 0)C(this);return R};let B;this.getAttributes=function(){if(B===void 0)C(this);return B};let A=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Z.getProgramParameter(D,qE);return A},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(D),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=FE++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=L,this.fragmentShader=P,this}var fE=0;class EX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new qX(J),Q.set(J,$);return $}}class qX{constructor(J){this.id=fE++,this.code=J,this.usedTimes=0}}function hE(J){return J===j9||J===e6||J===JQ}function bE(J,Q,$,W,Z,K){let H=new $Q,X=new EX,Y=new Set,U=[],N=new Map,E=W.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(R){if(Y.add(R),R===0)return"uv";return`uv${R}`}function D(R,B,A,h,w,x){let b=h.fog,f=w.geometry,u=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?h.environment:null,r=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,j=Q.get(R.envMap||u,r),n=G[R.type],l=W.precision;if(R.precision!==null){if(l=W.getMaxPrecision(R.precision),l!==R.precision)m0("WebGLProgram.getParameters:",R.precision,"not supported, using",l,"instead.")}let i=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,E0=i!==void 0?i.length:0,Z0=0;if(f.morphAttributes.position!==void 0)Z0=1;if(f.morphAttributes.normal!==void 0)Z0=2;if(f.morphAttributes.color!==void 0)Z0=3;let o,Q0,I0,w0;if(n){let L0=f8[n];o=L0.vertexShader,Q0=L0.fragmentShader}else{o=R.vertexShader,Q0=R.fragmentShader;let L0=X.getVertexShaderStage(R),JJ=X.getFragmentShaderStage(R);X.update(R,L0,JJ),I0=L0.id,w0=JJ.id}let A0=J.getRenderTarget(),H0=J.state.buffers.depth.getReversed(),x0=w.isInstancedMesh===!0,d0=w.isBatchedMesh===!0,y0=!!R.map,t0=!!R.matcap,t=!!j,K0=t&&j.isPMREMTexture===!0,Y0=!!R.aoMap,q0=!!R.lightMap,z0=!!R.bumpMap&&R.wireframe===!1,S0=!!R.normalMap,v0=!!R.displacementMap,QJ=!!R.emissiveMap,e0=!!R.metalnessMap,XJ=!!R.roughnessMap,y=R.anisotropy>0,SJ=R.clearcoat>0,i0=R.diffuseRoughness>0,_J=R.dispersion>0,F0=R.retroreflectivity>0,UJ=R.iridescence>0,g0=R.sheen>0,n0=R.transmission>0,jJ=y&&!!R.anisotropyMap,_=SJ&&!!R.clearcoatMap,I=SJ&&!!R.clearcoatNormalMap,g=SJ&&!!R.clearcoatRoughnessMap,$0=i0&&!!R.diffuseRoughnessMap,e=UJ&&!!R.iridescenceMap,U0=UJ&&!!R.iridescenceThicknessMap,D0=g0&&!!R.sheenColorMap,c=g0&&!!R.sheenRoughnessMap,a=!!R.specularMap,N0=!!R.specularColorMap,h0=!!R.specularIntensityMap,T=n0&&!!R.transmissionMap,s=n0&&!!R.thicknessMap,J0=!!R.gradientMap,X0=!!R.alphaMap,M0=R.alphaTest>0,B0=!!R.alphaHash,P0=!!R.extensions,G0=S8;if(R.toneMapped){if(A0===null||A0.isXRRenderTarget===!0)G0=J.toneMapping}let o0=K0?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,j0={shaderID:n,shaderType:R.type,shaderName:R.name,vertexShader:o,fragmentShader:Q0,defines:R.defines,customVertexShaderID:I0,customFragmentShaderID:w0,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:l,batching:d0,batchingColor:d0&&w._colorsTexture!==null,instancing:x0,instancingColor:x0&&w.instanceColor!==null,instancingMorph:x0&&w.morphTexture!==null,outputColorSpace:A0===null?J.outputColorSpace:A0.isXRRenderTarget===!0?A0.texture.colorSpace:KJ.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:y0,matcap:t0,envMap:t,envMapMode:t&&j.mapping,envMapPMREM:K0,envMapMaxLod:K0?o0.length-1:null,envMapSize:K0?o0[0].width:null,aoMap:Y0,lightMap:q0,bumpMap:z0,normalMap:S0,displacementMap:v0,emissiveMap:QJ,normalMapObjectSpace:S0&&R.normalMapType===HH,normalMapTangentSpace:S0&&R.normalMapType===EW,packedNormalMap:S0&&R.normalMapType===EW&&hE(R.normalMap.format),metalnessMap:e0,roughnessMap:XJ,anisotropy:y,anisotropyMap:jJ,clearcoat:SJ,clearcoatMap:_,clearcoatNormalMap:I,clearcoatRoughnessMap:g,diffuseRoughness:i0,diffuseRoughnessMap:$0,dispersion:_J,retroreflection:F0,iridescence:UJ,iridescenceMap:e,iridescenceThicknessMap:U0,sheen:g0,sheenColorMap:D0,sheenRoughnessMap:c,specularMap:a,specularColorMap:N0,specularIntensityMap:h0,transmission:n0,transmissionMap:T,thicknessMap:s,gradientMap:J0,opaque:R.transparent===!1&&R.blending===p7&&R.alphaToCoverage===!1,alphaMap:X0,alphaTest:M0,alphaHash:B0,combine:R.combine,mapUv:y0&&F(R.map.channel),aoMapUv:Y0&&F(R.aoMap.channel),lightMapUv:q0&&F(R.lightMap.channel),bumpMapUv:z0&&F(R.bumpMap.channel),normalMapUv:S0&&F(R.normalMap.channel),displacementMapUv:v0&&F(R.displacementMap.channel),emissiveMapUv:QJ&&F(R.emissiveMap.channel),metalnessMapUv:e0&&F(R.metalnessMap.channel),roughnessMapUv:XJ&&F(R.roughnessMap.channel),anisotropyMapUv:jJ&&F(R.anisotropyMap.channel),clearcoatMapUv:_&&F(R.clearcoatMap.channel),clearcoatNormalMapUv:I&&F(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&F(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$0&&F(R.diffuseRoughnessMap.channel),iridescenceMapUv:e&&F(R.iridescenceMap.channel),iridescenceThicknessMapUv:U0&&F(R.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&F(R.sheenColorMap.channel),sheenRoughnessMapUv:c&&F(R.sheenRoughnessMap.channel),specularMapUv:a&&F(R.specularMap.channel),specularColorMapUv:N0&&F(R.specularColorMap.channel),specularIntensityMapUv:h0&&F(R.specularIntensityMap.channel),transmissionMapUv:T&&F(R.transmissionMap.channel),thicknessMapUv:s&&F(R.thicknessMap.channel),alphaMapUv:X0&&F(R.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(S0||y),vertexNormals:!!f.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!f.attributes.uv&&(y0||X0),fog:!!b,useFog:R.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||f.attributes.normal===void 0&&S0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:H0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:E0,morphTextureStride:Z0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:x.filter((L0)=>L0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:G0,decodeVideoTexture:y0&&R.map.isVideoTexture===!0&&KJ.getTransfer(R.map.colorSpace)===FJ,decodeVideoTextureEmissive:QJ&&R.emissiveMap.isVideoTexture===!0&&KJ.getTransfer(R.emissiveMap.colorSpace)===FJ,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===AJ,flipSided:R.side===cJ,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:P0&&R.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P0&&R.extensions.multiDraw===!0||d0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return j0.vertexUv1s=Y.has(1),j0.vertexUv2s=Y.has(2),j0.vertexUv3s=Y.has(3),Y.clear(),j0}function M(R){let B=[];if(R.shaderID)B.push(R.shaderID);else B.push(R.customVertexShaderID),B.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let A in R.defines)B.push(A),B.push(R.defines[A]);if(R.isRawShaderMaterial===!1)O(B,R),q(B,R);return B.push(R.customProgramCacheKey),B.join()}function O(R,B){R.push(B.precision),R.push(B.outputColorSpace),R.push(B.envMapMode),R.push(B.envMapPMREM),R.push(B.envMapMaxLod),R.push(B.envMapSize),R.push(B.mapUv),R.push(B.alphaMapUv),R.push(B.lightMapUv),R.push(B.aoMapUv),R.push(B.bumpMapUv),R.push(B.normalMapUv),R.push(B.displacementMapUv),R.push(B.emissiveMapUv),R.push(B.metalnessMapUv),R.push(B.roughnessMapUv),R.push(B.anisotropyMapUv),R.push(B.clearcoatMapUv),R.push(B.clearcoatNormalMapUv),R.push(B.clearcoatRoughnessMapUv),R.push(B.diffuseRoughnessMapUv),R.push(B.iridescenceMapUv),R.push(B.iridescenceThicknessMapUv),R.push(B.sheenColorMapUv),R.push(B.sheenRoughnessMapUv),R.push(B.specularMapUv),R.push(B.specularColorMapUv),R.push(B.specularIntensityMapUv),R.push(B.transmissionMapUv),R.push(B.thicknessMapUv),R.push(B.combine),R.push(B.fogExp2),R.push(B.sizeAttenuation),R.push(B.morphTargetsCount),R.push(B.numSunLights),R.push(B.numDirLights),R.push(B.numPointLights),R.push(B.numSpotLights),R.push(B.numSpotLightMaps),R.push(B.numHemiLights),R.push(B.numRectAreaLights),R.push(B.numSunLightShadows),R.push(B.numDirLightShadows),R.push(B.numPointLightShadows),R.push(B.numSpotLightShadows),R.push(B.numSpotLightShadowsWithMaps),R.push(B.numLightProbeGrids),R.push(B.shadowMapType),R.push(B.toneMapping),R.push(B.numClippingPlanes),R.push(B.numClipIntersection),R.push(B.depthPacking)}function q(R,B){if(H.disableAll(),B.instancing)H.enable(0);if(B.instancingColor)H.enable(1);if(B.instancingMorph)H.enable(2);if(B.matcap)H.enable(3);if(B.envMap)H.enable(4);if(B.normalMapObjectSpace)H.enable(5);if(B.normalMapTangentSpace)H.enable(6);if(B.clearcoat)H.enable(7);if(B.iridescence)H.enable(8);if(B.alphaTest)H.enable(9);if(B.vertexColors)H.enable(10);if(B.vertexAlphas)H.enable(11);if(B.vertexUv1s)H.enable(12);if(B.vertexUv2s)H.enable(13);if(B.vertexUv3s)H.enable(14);if(B.vertexTangents)H.enable(15);if(B.anisotropy)H.enable(16);if(B.alphaHash)H.enable(17);if(B.batching)H.enable(18);if(B.dispersion)H.enable(19);if(B.retroreflection)H.enable(24);if(B.diffuseRoughness)H.enable(25);if(B.batchingColor)H.enable(20);if(B.gradientMap)H.enable(21);if(B.packedNormalMap)H.enable(22);if(B.vertexNormals)H.enable(23);if(R.push(H.mask),H.disableAll(),B.fog)H.enable(0);if(B.useFog)H.enable(1);if(B.flatShading)H.enable(2);if(B.logarithmicDepthBuffer)H.enable(3);if(B.reversedDepthBuffer)H.enable(4);if(B.skinning)H.enable(5);if(B.morphTargets)H.enable(6);if(B.morphNormals)H.enable(7);if(B.morphColors)H.enable(8);if(B.premultipliedAlpha)H.enable(9);if(B.shadowMapEnabled)H.enable(10);if(B.doubleSided)H.enable(11);if(B.flipSided)H.enable(12);if(B.useDepthPacking)H.enable(13);if(B.dithering)H.enable(14);if(B.transmission)H.enable(15);if(B.sheen)H.enable(16);if(B.opaque)H.enable(17);if(B.pointsUvs)H.enable(18);if(B.decodeVideoTexture)H.enable(19);if(B.decodeVideoTextureEmissive)H.enable(20);if(B.alphaToCoverage)H.enable(21);if(B.numLightProbeGrids>0)H.enable(22);if(B.hasPositionAttribute)H.enable(23);R.push(H.mask)}function V(R){let B=G[R.type],A;if(B){let h=f8[B];A=zH.clone(h.uniforms)}else A=R.uniforms;return A}function k(R,B){let A=N.get(B);if(A!==void 0)++A.usedTimes;else A=new yE(J,B,R,Z),U.push(A),N.set(B,A);return A}function L(R){if(--R.usedTimes===0){let B=U.indexOf(R);U[B]=U[U.length-1],U.pop(),N.delete(R.cacheKey),R.destroy()}}function P(R){X.remove(R)}function C(){X.dispose()}return{getParameters:D,getProgramCacheKey:M,getUniforms:V,acquireProgram:k,releaseProgram:L,releaseShaderCache:P,programs:U,dispose:C}}function xE(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let X=J.get(H);if(X===void 0)X={},J.set(H,X);return X}function W(H){J.delete(H)}function Z(H,X,Y){J.get(H)[X]=Y}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function gE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function iH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function oH(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(G){let F=0;if(G.isInstancedMesh)F+=2;if(G.isSkinnedMesh)F+=1;return F}function X(G,F,D,M,O,q){let V=J[Q];if(V===void 0)V={id:G.id,object:G,geometry:F,material:D,materialVariant:H(G),groupOrder:M,renderOrder:G.renderOrder,z:O,group:q},J[Q]=V;else V.id=G.id,V.object=G,V.geometry=F,V.material=D,V.materialVariant=H(G),V.groupOrder=M,V.renderOrder=G.renderOrder,V.z=O,V.group=q;return Q++,V}function Y(G,F,D,M,O,q,V){if(V.reversedDepth===!0)O=-O;let k=X(G,F,D,M,O,q);if(D.transmission>0)W.push(k);else if(D.transparent===!0)Z.push(k);else $.push(k)}function U(G,F,D,M,O,q){let V=X(G,F,D,M,O,q);if(D.transmission>0)W.unshift(V);else if(D.transparent===!0)Z.unshift(V);else $.unshift(V)}function N(G,F){if($.length>1)$.sort(G||gE);if(W.length>1)W.sort(F||iH);if(Z.length>1)Z.sort(F||iH)}function E(){for(let G=Q,F=J.length;G<F;G++){let D=J[G];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:Y,unshift:U,finish:E,sort:N}}function pE(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new oH,J.set(W,[H]);else if(Z>=K.length)H=new oH,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function mE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new S,color:new c0};break;case"SpotLight":$={position:new S,direction:new S,color:new c0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new S,color:new c0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new S,skyColor:new c0,groundColor:new c0};break;case"RectAreaLight":$={color:new c0,position:new S,halfWidth:new S,halfHeight:new S};break}return J[Q.id]=$,$}}}function lE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var dE=0;function uE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function cE(J){let Q=new mE,$=lE(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new S,K=new qJ,H=new qJ;function X(U){let N=0,E=0,G=0,F=0,D=0,M=0,O=0,q=0,V=0,k=0,L=0,P=0,C=0,R=0,B=0,A=0;U.sort(uE);for(let w=0,x=U.length;w<x;w++){let b=U[w],f=b.color,u=b.intensity,r=b.distance,j=null;if(b.shadow&&b.shadow.map)if(b.shadow.map.texture.format===j9)j=b.shadow.map.texture;else j=b.shadow.map.depthTexture||b.shadow.map.texture;if(b.isAmbientLight)N+=f.r*u,E+=f.g*u,G+=f.b*u;else if(b.isSunLight){let n=Q.get(b);if(n.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let l=b.shadow,i=$.get(b);i.shadowIntensity=l.intensity,i.shadowBias=l.bias,i.shadowNormalBias=l.normalBias,i.shadowRadius=l.radius,i.shadowMapSize.copy(l.mapSize).multiply(l.getFrameExtents()),W.sunShadow[D]=i,W.sunShadowMap[D]=j;let E0=l.getViewportCount();for(let Z0=0;Z0<E0;Z0++)W.sunShadowMatrix[M+Z0]=l.getMatrix(Z0),W.sunShadowCascade[M+Z0]=l._cascadeData[Z0];M+=E0,D++}W.sun[F]=n,F++}else if(b.isDirectionalLight){let n=Q.get(b);if(n.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let l=b.shadow,i=$.get(b);i.shadowIntensity=l.intensity,i.shadowBias=l.bias,i.shadowNormalBias=l.normalBias,i.shadowRadius=l.radius,i.shadowMapSize=l.mapSize,W.directionalShadow[O]=i,W.directionalShadowMap[O]=j,W.directionalShadowMatrix[O]=b.shadow.matrix,P++}W.directional[O]=n,O++}else if(b.isSpotLight){let n=Q.get(b);n.position.setFromMatrixPosition(b.matrixWorld),n.color.copy(f).multiplyScalar(u),n.distance=r,n.coneCos=Math.cos(b.angle),n.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),n.decay=b.decay,W.spot[V]=n;let l=b.shadow;if(b.map){if(W.spotLightMap[B]=b.map,B++,l.updateMatrices(b),b.castShadow)A++}if(W.spotLightMatrix[V]=l.matrix,b.castShadow){let i=$.get(b);i.shadowIntensity=l.intensity,i.shadowBias=l.bias,i.shadowNormalBias=l.normalBias,i.shadowRadius=l.radius,i.shadowMapSize=l.mapSize,W.spotShadow[V]=i,W.spotShadowMap[V]=j,R++}V++}else if(b.isRectAreaLight){let n=Q.get(b);n.color.copy(f).multiplyScalar(u),n.halfWidth.set(b.width*0.5,0,0),n.halfHeight.set(0,b.height*0.5,0),W.rectArea[k]=n,k++}else if(b.isPointLight){let n=Q.get(b);if(n.color.copy(b.color).multiplyScalar(b.intensity),n.distance=b.distance,n.decay=b.decay,b.castShadow){let l=b.shadow,i=$.get(b);i.shadowIntensity=l.intensity,i.shadowBias=l.bias,i.shadowNormalBias=l.normalBias,i.shadowRadius=l.radius,i.shadowMapSize=l.mapSize,i.shadowCameraNear=l.camera.near,i.shadowCameraFar=l.camera.far,W.pointShadow[q]=i,W.pointShadowMap[q]=j,W.pointShadowMatrix[q]=b.shadow.matrix,C++}W.point[q]=n,q++}else if(b.isHemisphereLight){let n=Q.get(b);n.skyColor.copy(b.color).multiplyScalar(u),n.groundColor.copy(b.groundColor).multiplyScalar(u),W.hemi[L]=n,L++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=V0.LTC_FLOAT_1,W.rectAreaLTC2=V0.LTC_FLOAT_2;else W.rectAreaLTC1=V0.LTC_HALF_1,W.rectAreaLTC2=V0.LTC_HALF_2;W.ambient[0]=N,W.ambient[1]=E,W.ambient[2]=G;let h=W.hash;if(h.sunLength!==F||h.directionalLength!==O||h.pointLength!==q||h.spotLength!==V||h.rectAreaLength!==k||h.hemiLength!==L||h.numSunShadows!==D||h.numDirectionalShadows!==P||h.numPointShadows!==C||h.numSpotShadows!==R||h.numSpotMaps!==B)W.sun.length=F,W.directional.length=O,W.spot.length=V,W.rectArea.length=k,W.point.length=q,W.hemi.length=L,W.sunShadow.length=D,W.sunShadowMap.length=D,W.sunShadowMatrix.length=M,W.sunShadowCascade.length=M,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=C,W.pointShadowMap.length=C,W.pointShadowMatrix.length=C,W.spotShadow.length=R,W.spotShadowMap.length=R,W.spotLightMatrix.length=R+B-A,W.spotLightMap.length=B,W.numSpotLightShadowsWithMaps=A,h.sunLength=F,h.directionalLength=O,h.pointLength=q,h.spotLength=V,h.rectAreaLength=k,h.hemiLength=L,h.numSunShadows=D,h.numDirectionalShadows=P,h.numPointShadows=C,h.numSpotShadows=R,h.numSpotMaps=B,W.version=dE++}function Y(U,N){let E=0,G=0,F=0,D=0,M=0,O=0,q=N.matrixWorldInverse;for(let V=0,k=U.length;V<k;V++){let L=U[V];if(L.isSunLight){let P=W.sun[E];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(q),E++}else if(L.isDirectionalLight){let P=W.directional[G];P.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(q),G++}else if(L.isSpotLight){let P=W.spot[D];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(q),P.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(q),D++}else if(L.isRectAreaLight){let P=W.rectArea[M];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(q),H.identity(),K.copy(L.matrixWorld),K.premultiply(q),H.extractRotation(K),P.halfWidth.set(L.width*0.5,0,0),P.halfHeight.set(0,L.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),M++}else if(L.isPointLight){let P=W.point[F];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(q),F++}else if(L.isHemisphereLight){let P=W.hemi[O];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(q),O++}}}return{setup:X,setupView:Y,state:W}}function aH(J){let Q=new cE(J),$=[],W=[],Z=[];function K(E){N.camera=E,$.length=0,W.length=0,Z.length=0}function H(E){if(E.isLightProbeGrid)Z.push(E);else $.push(E)}function X(E){W.push(E)}function Y(){Q.setup($),Z.sort((E,G)=>E.priority-G.priority||E.id-G.id)}function U(E){Q.setupView($,E)}let N={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:N,setupLights:Y,setupLightsView:U,pushLight:H,pushShadow:X}}function nE(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),X;if(H===void 0)X=new aH(J),Q.set(Z,[X]);else if(K>=H.length)X=new aH(J),H.push(X);else X=H[K];return X}function W(){Q=new WeakMap}return{get:$,dispose:W}}var sE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oE=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],aE=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],rH=new qJ,Y6=new S,eW=new S;function rE(J,Q,$){let W=new C9,Z=new W0,K=new W0,H=new OJ,X=new fW,Y=new hW,U={},N=$.maxTextureSize,E={[F7]:cJ,[cJ]:F7,[AJ]:AJ},G=new z8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W0},radius:{value:4}},vertexShader:sE,fragmentShader:iE}),F=G.clone();F.defines.HORIZONTAL_PASS=1;let D=new MJ;D.setAttribute("position",new B8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new LJ(D,G),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=g7;let q=this.type;this.render=function(C,R,B){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(C.length===0)return;if(this.type===VK)m0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=g7;let A=J.getRenderTarget(),h=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),x=J.state;if(x.setBlending(A9),x.buffers.depth.getReversed()===!0)x.buffers.color.setClear(0,0,0,0);else x.buffers.color.setClear(1,1,1,1);x.buffers.depth.setTest(!0),x.setScissorTest(!1);let b=q!==this.type;if(b)R.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((u)=>u.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,u=C.length;f<u;f++){let r=C[f],j=r.shadow;if(j===void 0){m0("WebGLShadowMap:",r,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;Z.copy(j.mapSize);let n=j.getFrameExtents();if(Z.multiply(n),K.copy(j.mapSize),Z.x>N||Z.y>N){if(Z.x>N)K.x=Math.floor(N/n.x),Z.x=K.x*n.x,j.mapSize.x=K.x;if(Z.y>N)K.y=Math.floor(N/n.y),Z.y=K.y*n.y,j.mapSize.y=K.y}let l=J.state.buffers.depth.getReversed();if(j.camera._reversedDepth=l,j.map===null||b===!0){if(j.map!==null){if(j.map.depthTexture!==null)j.map.depthTexture.dispose(),j.map.depthTexture=null;j.map.dispose()}if(this.type===K9){if(r.isPointLight){m0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new nJ(Z.x,Z.y,{format:j9,type:G8,minFilter:Y8,magFilter:Y8,generateMipmaps:!1}),j.map.texture.name=r.name+".shadowMap",j.map.depthTexture=new N9(Z.x,Z.y,U8),j.map.depthTexture.name=r.name+".shadowMapDepth",j.map.depthTexture.format=S9,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Q8,j.map.depthTexture.magFilter=Q8}else{if(r.isPointLight)j.map=new LQ(Z.x),j.map.depthTexture=new KQ(Z.x,Y9);else j.map=new nJ(Z.x,Z.y),j.map.depthTexture=new N9(Z.x,Z.y,Y9);if(j.map.depthTexture.name=r.name+".shadowMap",j.map.depthTexture.format=S9,this.type===g7)j.map.depthTexture.compareFunction=l?OW:DW,j.map.depthTexture.minFilter=Y8,j.map.depthTexture.magFilter=Y8;else j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Q8,j.map.depthTexture.magFilter=Q8}j.camera.updateProjectionMatrix()}if(j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==Z.x||j.map.height!==Z.y))j.map.setSize(Z.x,Z.y);let i=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();if(r.isPointLight!==!0)j.updateMatrices(r,B);let E0=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:B.layers;for(let Z0=0;Z0<i;Z0++){let o=j.getCamera(Z0);if(r.isPointLight){let{camera:Q0,matrix:I0}=j,w0=r.distance||Q0.far;if(w0!==Q0.far)Q0.far=w0,Q0.updateProjectionMatrix();Y6.setFromMatrixPosition(r.matrixWorld),Q0.position.copy(Y6),eW.copy(Q0.position),eW.add(oE[Z0]),Q0.up.copy(aE[Z0]),Q0.lookAt(eW),Q0.updateMatrixWorld(),I0.makeTranslation(-Y6.x,-Y6.y,-Y6.z),rH.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),j._frustum.setFromProjectionMatrix(rH,Q0.coordinateSystem,Q0.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)J.setRenderTarget(j.map,Z0),J.clear();else{if(Z0===0)J.setRenderTarget(j.map),J.clear();let Q0=j.getViewport(Z0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),x.viewport(H)}W=j.getFrustum(Z0),L(R,B,o,r,E0,this.type)}if(j.isPointLightShadow!==!0&&this.type===K9)V(j,B);j.needsUpdate=!1}q=this.type,O.needsUpdate=!1,J.setRenderTarget(A,h,w)};function V(C,R){let B=Q.update(M);if(G.defines.VSM_SAMPLES!==C.blurSamples)G.defines.VSM_SAMPLES=C.blurSamples,F.defines.VSM_SAMPLES=C.blurSamples,G.needsUpdate=!0,F.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new nJ(Z.x,Z.y,{format:j9,type:G8});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);G.uniforms.shadow_pass.value=C.map.depthTexture,G.uniforms.resolution.value.set(C.map.width,C.map.height),G.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(R,null,B,G,M,null),F.uniforms.shadow_pass.value=C.mapPass.texture,F.uniforms.resolution.value.set(C.map.width,C.map.height),F.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(R,null,B,F,M,null)}function k(C,R,B,A){let h=null,w=B.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)h=w;else if(h=B.isPointLight===!0?Y:X,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let x=h.uuid,b=R.uuid,f=U[x];if(f===void 0)f={},U[x]=f;let u=f[b];if(u===void 0)u=h.clone(),f[b]=u,R.addEventListener("dispose",P);h=u}if(h.visible=R.visible,h.wireframe=R.wireframe,A===K9)h.side=R.shadowSide!==null?R.shadowSide:R.side;else h.side=R.shadowSide!==null?R.shadowSide:E[R.side];if(h.alphaMap=R.alphaMap,h.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,h.map=R.map,h.clipShadows=R.clipShadows,h.clippingPlanes=R.clippingPlanes,h.clipIntersection=R.clipIntersection,h.displacementMap=R.displacementMap,h.displacementScale=R.displacementScale,h.displacementBias=R.displacementBias,h.wireframeLinewidth=R.wireframeLinewidth,h.linewidth=R.linewidth,B.isPointLight===!0&&h.isMeshDistanceMaterial===!0){let x=J.properties.get(h);x.light=B}return h}function L(C,R,B,A,h,w){if(C.visible===!1)return;if(C.layers.test(h)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&w===K9)&&(!C.frustumCulled||C.intersectsFrustum(W))){C.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,C.matrixWorld);let f=Q.update(C),u=C.material;if(Array.isArray(u)){let r=f.groups;for(let j=0,n=r.length;j<n;j++){let l=r[j],i=u[l.materialIndex];if(i&&i.visible){let E0=k(C,i,A,w);C.onBeforeShadow(J,C,R,B,f,E0,l),J.renderBufferDirect(B,null,f,E0,C,l),C.onAfterShadow(J,C,R,B,f,E0,l)}}}else if(u.visible){let r=k(C,u,A,w);C.onBeforeShadow(J,C,R,B,f,r,null),J.renderBufferDirect(B,null,f,r,C,null),C.onAfterShadow(J,C,R,B,f,r,null)}}}let b=C.children;for(let f=0,u=b.length;f<u;f++)L(b[f],R,B,A,h,w)}function P(C){C.target.removeEventListener("dispose",P);for(let B in U){let A=U[B],h=C.target.uuid;if(h in A)A[h].dispose(),delete A[h]}}}function tE(J,Q){function $(){let T=!1,s=new OJ,J0=null,X0=new OJ(0,0,0,0);return{setMask:function(M0){if(J0!==M0&&!T)J.colorMask(M0,M0,M0,M0),J0=M0},setLocked:function(M0){T=M0},setClear:function(M0,B0,P0,G0,o0){if(o0===!0)M0*=G0,B0*=G0,P0*=G0;if(s.set(M0,B0,P0,G0),X0.equals(s)===!1)J.clearColor(M0,B0,P0,G0),X0.copy(s)},reset:function(){T=!1,J0=null,X0.set(-1,0,0,0)}}}function W(){let T=!1,s=!1,J0=null,X0=null,M0=null;return{setReversed:function(B0){if(s!==B0){let P0=Q.get("EXT_clip_control");if(B0)P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.ZERO_TO_ONE_EXT);else P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.NEGATIVE_ONE_TO_ONE_EXT);s=B0;let G0=M0;M0=null,this.setClear(G0)}},getReversed:function(){return s},setTest:function(B0){if(B0)H0(J.DEPTH_TEST);else x0(J.DEPTH_TEST)},setMask:function(B0){if(J0!==B0&&!T)J.depthMask(B0),J0=B0},setFunc:function(B0){if(s)B0=DH[B0];if(X0!==B0){switch(B0){case mK:J.depthFunc(J.NEVER);break;case lK:J.depthFunc(J.ALWAYS);break;case dK:J.depthFunc(J.LESS);break;case k$:J.depthFunc(J.LEQUAL);break;case uK:J.depthFunc(J.EQUAL);break;case cK:J.depthFunc(J.GEQUAL);break;case nK:J.depthFunc(J.GREATER);break;case sK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}X0=B0}},setLocked:function(B0){T=B0},setClear:function(B0){if(M0!==B0){if(M0=B0,s)B0=1-B0;J.clearDepth(B0)}},reset:function(){T=!1,J0=null,X0=null,M0=null,s=!1}}}function Z(){let T=!1,s=null,J0=null,X0=null,M0=null,B0=null,P0=null,G0=null,o0=null;return{setTest:function(j0){if(!T)if(j0)H0(J.STENCIL_TEST);else x0(J.STENCIL_TEST)},setMask:function(j0){if(s!==j0&&!T)J.stencilMask(j0),s=j0},setFunc:function(j0,L0,JJ){if(J0!==j0||X0!==L0||M0!==JJ)J.stencilFunc(j0,L0,JJ),J0=j0,X0=L0,M0=JJ},setOp:function(j0,L0,JJ){if(B0!==j0||P0!==L0||G0!==JJ)J.stencilOp(j0,L0,JJ),B0=j0,P0=L0,G0=JJ},setLocked:function(j0){T=j0},setClear:function(j0){if(o0!==j0)J.clearStencil(j0),o0=j0},reset:function(){T=!1,s=null,J0=null,X0=null,M0=null,B0=null,P0=null,G0=null,o0=null}}}let K=new $,H=new W,X=new Z,Y={},U=new WeakMap,N={},E={},G={},F=new WeakMap,D=[],M=null,O=!1,q=null,V=null,k=null,L=null,P=null,C=null,R=null,B=new c0(0,0,0),A=0,h=!1,w=null,x=null,b=null,f=null,u=null,r=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,n=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(l)[1]),j=n>=1;else if(l.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),j=n>=2;let i=null,E0={},Z0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),Q0=new OJ().fromArray(Z0),I0=new OJ().fromArray(o);function w0(T,s,J0,X0){let M0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(T,B0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let P0=0;P0<J0;P0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,X0,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(s+P0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return B0}let A0={};A0[J.TEXTURE_2D]=w0(J.TEXTURE_2D,J.TEXTURE_2D,1),A0[J.TEXTURE_CUBE_MAP]=w0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),A0[J.TEXTURE_2D_ARRAY]=w0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),A0[J.TEXTURE_3D]=w0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),X.setClear(0),H0(J.DEPTH_TEST),H.setFunc(k$),S0(!1),v0(L$),H0(J.CULL_FACE),q0(A9);function H0(T){if(N[T]!==!0)J.enable(T),N[T]=!0}function x0(T){if(N[T]!==!1)J.disable(T),N[T]=!1}function d0(T,s){if(T===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===s&&G[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),G[J.DRAW_FRAMEBUFFER]=s,G[J.READ_FRAMEBUFFER]=s,!0}if(G[T]===s)return!1;return J.bindFramebuffer(T,s),G[T]=s,!0}function y0(T){if(T===J.FRAMEBUFFER)T=J.DRAW_FRAMEBUFFER;return G[T]||null}function t0(T,s){let J0=D,X0=!1;if(T){if(J0=F.get(s),J0===void 0)J0=[],F.set(s,J0);let M0=T.textures;if(J0.length!==M0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,P0=M0.length;B0<P0;B0++)J0[B0]=J.COLOR_ATTACHMENT0+B0;J0.length=M0.length,X0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,X0=!0;if(X0)J.drawBuffers(J0)}function t(T){if(M!==T)return J.useProgram(T),M=T,!0;return!1}let K0={[D7]:J.FUNC_ADD,[kK]:J.FUNC_SUBTRACT,[IK]:J.FUNC_REVERSE_SUBTRACT};K0[zK]=J.MIN,K0[PK]=J.MAX;let Y0={[CK]:J.ZERO,[_K]:J.ONE,[AK]:J.SRC_COLOR,[wK]:J.SRC_ALPHA,[hK]:J.SRC_ALPHA_SATURATE,[yK]:J.DST_COLOR,[jK]:J.DST_ALPHA,[TK]:J.ONE_MINUS_SRC_COLOR,[SK]:J.ONE_MINUS_SRC_ALPHA,[fK]:J.ONE_MINUS_DST_COLOR,[vK]:J.ONE_MINUS_DST_ALPHA,[bK]:J.CONSTANT_COLOR,[xK]:J.ONE_MINUS_CONSTANT_COLOR,[gK]:J.CONSTANT_ALPHA,[pK]:J.ONE_MINUS_CONSTANT_ALPHA};function q0(T,s,J0,X0,M0,B0,P0,G0,o0,j0){if(T===A9){if(O===!0)x0(J.BLEND),O=!1;return}if(O===!1)H0(J.BLEND),O=!0;if(T!==BK){if(T!==q||j0!==h){if(V!==D7||P!==D7)J.blendEquation(J.FUNC_ADD),V=D7,P=D7;if(j0)switch(T){case p7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case m7:J.blendFunc(J.ONE,J.ONE);break;case V$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case B$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:p0("WebGLState: Invalid blending: ",T);break}else switch(T){case p7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case m7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case V$:p0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B$:p0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:p0("WebGLState: Invalid blending: ",T);break}k=null,L=null,C=null,R=null,B.set(0,0,0),A=0,q=T,h=j0}return}if(M0=M0||s,B0=B0||J0,P0=P0||X0,s!==V||M0!==P)J.blendEquationSeparate(K0[s],K0[M0]),V=s,P=M0;if(J0!==k||X0!==L||B0!==C||P0!==R)J.blendFuncSeparate(Y0[J0],Y0[X0],Y0[B0],Y0[P0]),k=J0,L=X0,C=B0,R=P0;if(G0.equals(B)===!1||o0!==A)J.blendColor(G0.r,G0.g,G0.b,o0),B.copy(G0),A=o0;q=T,h=!1}function z0(T,s){T.side===AJ?x0(J.CULL_FACE):H0(J.CULL_FACE);let J0=T.side===cJ;if(s)J0=!J0;S0(J0),T.blending===p7&&T.transparent===!1?q0(A9):q0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),H.setFunc(T.depthFunc),H.setTest(T.depthTest),H.setMask(T.depthWrite),K.setMask(T.colorWrite);let X0=T.stencilWrite;if(X.setTest(X0),X0)X.setMask(T.stencilWriteMask),X.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),X.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);e0(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?H0(J.SAMPLE_ALPHA_TO_COVERAGE):x0(J.SAMPLE_ALPHA_TO_COVERAGE)}function S0(T){if(w!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);w=T}}function v0(T){if(T!==MK){if(H0(J.CULL_FACE),T!==x)if(T===L$)J.cullFace(J.BACK);else if(T===LK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else x0(J.CULL_FACE);x=T}function QJ(T){if(T!==b){if(j)J.lineWidth(T);b=T}}function e0(T,s,J0){if(T){if(H0(J.POLYGON_OFFSET_FILL),f!==s||u!==J0){if(f=s,u=J0,H.getReversed())s=-s,J0=-J0;J.polygonOffset(s,J0)}}else x0(J.POLYGON_OFFSET_FILL)}function XJ(T){if(T)H0(J.SCISSOR_TEST);else x0(J.SCISSOR_TEST)}function y(T){if(T===void 0)T=J.TEXTURE0+r-1;if(i!==T)J.activeTexture(T),i=T}function SJ(T,s,J0){if(J0===void 0)if(i===null)J0=J.TEXTURE0+r-1;else J0=i;let X0=E0[J0];if(X0===void 0)X0={type:void 0,texture:void 0},E0[J0]=X0;if(X0.type!==T||X0.texture!==s){if(i!==J0)J.activeTexture(J0),i=J0;J.bindTexture(T,s||A0[T]),X0.type=T,X0.texture=s}}function i0(){let T=E0[i];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function _J(){try{J.compressedTexImage2D(...arguments)}catch(T){p0("WebGLState:",T)}}function F0(){try{J.compressedTexImage3D(...arguments)}catch(T){p0("WebGLState:",T)}}function UJ(){try{J.texSubImage2D(...arguments)}catch(T){p0("WebGLState:",T)}}function g0(){try{J.texSubImage3D(...arguments)}catch(T){p0("WebGLState:",T)}}function n0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){p0("WebGLState:",T)}}function jJ(){try{J.compressedTexSubImage3D(...arguments)}catch(T){p0("WebGLState:",T)}}function _(){try{J.texStorage2D(...arguments)}catch(T){p0("WebGLState:",T)}}function I(){try{J.texStorage3D(...arguments)}catch(T){p0("WebGLState:",T)}}function g(){try{J.texImage2D(...arguments)}catch(T){p0("WebGLState:",T)}}function $0(){try{J.texImage3D(...arguments)}catch(T){p0("WebGLState:",T)}}function e(T){if(E[T]!==void 0)return E[T];else return J.getParameter(T)}function U0(T,s){if(E[T]!==s)J.pixelStorei(T,s),E[T]=s}function D0(T){if(Q0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),Q0.copy(T)}function c(T){if(I0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),I0.copy(T)}function a(T,s){let J0=U.get(s);if(J0===void 0)J0=new WeakMap,U.set(s,J0);let X0=J0.get(T);if(X0===void 0)X0=J.getUniformBlockIndex(s,T.name),J.uniformBlockBinding(s,X0,X0),J0.set(T,X0)}function N0(T,s,J0){let M0=U.get(s).get(T);if(Y[M0]!==J0)J.bindBufferBase(J.UNIFORM_BUFFER,M0,J0),Y[M0]=J0}function h0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},E={},i=null,E0={},G={},Y={},F=new WeakMap,D=[],M=null,O=!1,q=null,V=null,k=null,L=null,P=null,C=null,R=null,B=new c0(0,0,0),A=0,h=!1,w=null,x=null,b=null,f=null,u=null,Q0.set(0,0,J.canvas.width,J.canvas.height),I0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),X.reset()}return{buffers:{color:K,depth:H,stencil:X},enable:H0,disable:x0,bindFramebuffer:d0,getBoundFramebuffer:y0,drawBuffers:t0,useProgram:t,setBlending:q0,setMaterial:z0,setFlipSided:S0,setCullFace:v0,setLineWidth:QJ,setPolygonOffset:e0,setScissorTest:XJ,activeTexture:y,bindTexture:SJ,unbindTexture:i0,compressedTexImage2D:_J,compressedTexImage3D:F0,texImage2D:g,texImage3D:$0,pixelStorei:U0,getParameter:e,updateUBOMapping:a,uniformBlockBinding:N0,texStorage2D:_,texStorage3D:I,texSubImage2D:UJ,texSubImage3D:g0,compressedTexSubImage2D:n0,compressedTexSubImage3D:jJ,scissor:D0,viewport:c,reset:h0}}function eE(J,Q,$,W,Z,K,H){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new W0,N=new WeakMap,E=new Set,G,F=new WeakMap,D=new Set,M=new FinalizationRegistry((_)=>D.delete(_)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function q(_,I){return O?new OffscreenCanvas(_,I):G7("canvas")}function V(_,I,g){let $0=1,e=jJ(_);if(e.width>g||e.height>g)$0=g/Math.max(e.width,e.height);if($0<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let U0=Math.floor($0*e.width),D0=Math.floor($0*e.height);if(G===void 0)G=q(U0,D0);let c=I?q(U0,D0):G;return c.width=U0,c.height=D0,c.getContext("2d").drawImage(_,0,0,U0,D0),m0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+U0+"x"+D0+")."),c}else{if("data"in _)m0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return _}return _}function k(_){if(_.type===U8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function L(_){J.generateMipmap(_)}function P(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function C(_,I,g,$0,e,U0=!1){if(_!==null){if(J[_]!==void 0)return J[_];m0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let D0;if($0){if(D0=Q.get("EXT_texture_norm16"),!D0)m0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let c=I;if(I===J.RED){if(g===J.FLOAT)c=J.R32F;if(g===J.HALF_FLOAT)c=J.R16F;if(g===J.UNSIGNED_BYTE)c=J.R8;if(g===J.UNSIGNED_SHORT&&D0)c=D0.R16_EXT;if(g===J.SHORT&&D0)c=D0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)c=J.R8UI;if(g===J.UNSIGNED_SHORT)c=J.R16UI;if(g===J.UNSIGNED_INT)c=J.R32UI;if(g===J.BYTE)c=J.R8I;if(g===J.SHORT)c=J.R16I;if(g===J.INT)c=J.R32I}if(I===J.RG){if(g===J.FLOAT)c=J.RG32F;if(g===J.HALF_FLOAT)c=J.RG16F;if(g===J.UNSIGNED_BYTE)c=J.RG8;if(g===J.UNSIGNED_SHORT&&D0)c=D0.RG16_EXT;if(g===J.SHORT&&D0)c=D0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)c=J.RG8UI;if(g===J.UNSIGNED_SHORT)c=J.RG16UI;if(g===J.UNSIGNED_INT)c=J.RG32UI;if(g===J.BYTE)c=J.RG8I;if(g===J.SHORT)c=J.RG16I;if(g===J.INT)c=J.RG32I}if(I===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)c=J.RGB8UI;if(g===J.UNSIGNED_SHORT)c=J.RGB16UI;if(g===J.UNSIGNED_INT)c=J.RGB32UI;if(g===J.BYTE)c=J.RGB8I;if(g===J.SHORT)c=J.RGB16I;if(g===J.INT)c=J.RGB32I}if(I===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(g===J.UNSIGNED_INT)c=J.RGBA32UI;if(g===J.BYTE)c=J.RGBA8I;if(g===J.SHORT)c=J.RGBA16I;if(g===J.INT)c=J.RGBA32I}if(I===J.RGB){if(g===J.UNSIGNED_SHORT&&D0)c=D0.RGB16_EXT;if(g===J.SHORT&&D0)c=D0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(I===J.RGBA){let a=U0?FW:KJ.getTransfer(e);if(g===J.FLOAT)c=J.RGBA32F;if(g===J.HALF_FLOAT)c=J.RGBA16F;if(g===J.UNSIGNED_BYTE)c=a===FJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&D0)c=D0.RGBA16_EXT;if(g===J.SHORT&&D0)c=D0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function R(_,I){let g;if(_){if(I===null||I===Y9||I===w9)g=J.DEPTH24_STENCIL8;else if(I===U8)g=J.DEPTH32F_STENCIL8;else if(I===c7)g=J.DEPTH24_STENCIL8,m0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===Y9||I===w9)g=J.DEPTH_COMPONENT24;else if(I===U8)g=J.DEPTH_COMPONENT32F;else if(I===c7)g=J.DEPTH_COMPONENT16;return g}function B(_,I){if(k(_)===!0||_.isFramebufferTexture&&_.minFilter!==Q8&&_.minFilter!==Y8)return Math.log2(Math.max(I.width,I.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return I.mipmaps.length;else return 1}function A(_){let I=new WeakRef(_);W.get(_).__ref=I,D.add(I),M.register(_,I,I)}function h(_){let I=W.get(_).__ref;if(I===void 0)return;D.delete(I),M.unregister(I)}function w(_){b(_.target)}function x(_){f(_.target)}function b(_){if(_.removeEventListener("dispose",w),h(_),r(_),_.isVideoTexture)N.delete(_);if(_.isHTMLTexture)E.delete(_)}function f(_){_.removeEventListener("dispose",x),h(_),n(_)}function u(){for(let _ of D){let I=_.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)f(I);else b(I)}D.clear(),E.clear()}function r(_){let I=W.get(_);if(I.__webglInit===void 0)return;let g=_.source,$0=F.get(g);if($0){let e=$0[I.__cacheKey];if(e.usedTimes--,e.usedTimes===0)j(_);if(Object.keys($0).length===0)F.delete(g)}W.remove(_)}function j(_){let I=W.get(_);J.deleteTexture(I.__webglTexture);let g=_.source,$0=F.get(g);delete $0[I.__cacheKey],H.memory.textures--}function n(_){let I=W.get(_);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let g=_.depthTexture;if(g&&g.renderTarget===_)b(g);if(_.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(I.__webglFramebuffer[e]))for(let U0=0;U0<I.__webglFramebuffer[e].length;U0++)J.deleteFramebuffer(I.__webglFramebuffer[e][U0]);else J.deleteFramebuffer(I.__webglFramebuffer[e]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[e])}else{if(Array.isArray(I.__webglFramebuffer))for(let e=0;e<I.__webglFramebuffer.length;e++)J.deleteFramebuffer(I.__webglFramebuffer[e]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let e=0;e<I.__webglColorRenderbuffer.length;e++)if(I.__webglColorRenderbuffer[e])J.deleteRenderbuffer(I.__webglColorRenderbuffer[e])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $0=_.textures;for(let e=0,U0=$0.length;e<U0;e++){let D0=W.get($0[e]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),H.memory.textures--;W.remove($0[e])}W.remove(_)}let l=0;function i(){l=0}function E0(){return l}function Z0(_){l=_}function o(){let _=l;if(_>=Z.maxTextures)m0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+Z.maxTextures);return l+=1,_}function Q0(_){let I=[];return I.push(_.wrapS),I.push(_.wrapT),I.push(_.wrapR||0),I.push(_.magFilter),I.push(_.minFilter),I.push(_.anisotropy),I.push(_.internalFormat),I.push(_.format),I.push(_.type),I.push(_.generateMipmaps),I.push(_.mipmapsAutoUpdate),I.push(_.premultiplyAlpha),I.push(_.flipY),I.push(_.unpackAlignment),I.push(_.colorSpace),I.join()}function I0(_,I){let g=W.get(_);if(_.isVideoTexture)g0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&g.__version!==_.version){let $0=_.image;if($0===null)m0("WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)m0("WebGLRenderer: Texture marked for update but image is incomplete");else{q0(g,_,I);return}}else if(_.isExternalTexture)g.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+I)}function w0(_,I){let g=W.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&g.__version!==_.version){q0(g,_,I);return}else if(_.isExternalTexture)g.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+I)}function A0(_,I){let g=W.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&g.__version!==_.version){q0(g,_,I);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+I)}function H0(_,I){let g=W.get(_);if(_.version>0&&g.__version!==_.version){z0(g,_,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+I)}let x0={[O7]:J.REPEAT,[s6]:J.CLAMP_TO_EDGE,[rK]:J.MIRRORED_REPEAT},d0={[Q8]:J.NEAREST,[i6]:J.NEAREST_MIPMAP_NEAREST,[T$]:J.NEAREST_MIPMAP_LINEAR,[Y8]:J.LINEAR,[tK]:J.LINEAR_MIPMAP_NEAREST,[X9]:J.LINEAR_MIPMAP_LINEAR},y0={[XH]:J.NEVER,[RW]:J.ALWAYS,[YH]:J.LESS,[DW]:J.LEQUAL,[UH]:J.EQUAL,[OW]:J.GEQUAL,[GH]:J.GREATER,[NH]:J.NOTEQUAL};function t0(_,I){let{magFilter:g,minFilter:$0}=I;if(I.type===U8&&I.format!==S9&&I.format!==s8&&Q.has("OES_texture_float_linear")===!1){if(g!==Q8||$0!==Q8&&$0!==i6)X8("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");g=Q8,$0=$0!==Q8&&$0!==Y8&&I.mipmaps.length>0?i6:Q8}if(J.texParameteri(_,J.TEXTURE_WRAP_S,x0[I.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,x0[I.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,x0[I.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,d0[g]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,d0[$0]),I.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,y0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Q8)return;if(I.minFilter!==T$&&I.minFilter!==X9)return;if(I.type===U8&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||W.get(I).__currentAnisotropy){let e=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,Z.getMaxAnisotropy())),W.get(I).__currentAnisotropy=I.anisotropy}}}function t(_,I){let g=!1;if(_.__webglInit===void 0)_.__webglInit=!0,I.addEventListener("dispose",w),A(I);let $0=I.source,e=F.get($0);if(e===void 0)e={},F.set($0,e);let U0=Q0(I);if(U0!==_.__cacheKey){if(e[U0]===void 0)e[U0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,g=!0;e[U0].usedTimes++;let D0=e[_.__cacheKey];if(D0!==void 0){if(e[_.__cacheKey].usedTimes--,D0.usedTimes===0)j(I)}_.__cacheKey=U0,_.__webglTexture=e[U0].texture}return g}function K0(_,I,g){return Math.floor(Math.floor(_/g)/I)}function Y0(_,I,g,$0){let U0=_.updateRanges;if(U0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,g,$0,I.data);else{U0.sort((h0,T)=>h0.start-T.start);let D0=0;for(let h0=1;h0<U0.length;h0++){let T=U0[D0],s=U0[h0],J0=T.start+T.count,X0=K0(s.start,I.width,4),M0=K0(T.start,I.width,4);if(s.start<=J0+1&&X0===M0&&K0(s.start+s.count-1,I.width,4)===X0)T.count=Math.max(T.count,s.start+s.count-T.start);else++D0,U0[D0]=s}U0.length=D0+1;let c=$.getParameter(J.UNPACK_ROW_LENGTH),a=$.getParameter(J.UNPACK_SKIP_PIXELS),N0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let h0=0,T=U0.length;h0<T;h0++){let s=U0[h0],J0=Math.floor(s.start/4),X0=Math.ceil(s.count/4),M0=J0%I.width,B0=Math.floor(J0/I.width),P0=X0,G0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),$.pixelStorei(J.UNPACK_SKIP_ROWS,B0),$.texSubImage2D(J.TEXTURE_2D,0,M0,B0,P0,1,g,$0,I.data)}_.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,c),$.pixelStorei(J.UNPACK_SKIP_PIXELS,a),$.pixelStorei(J.UNPACK_SKIP_ROWS,N0)}}function q0(_,I,g){let $0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)$0=J.TEXTURE_3D;let e=t(_,I),U0=I.source;$.bindTexture($0,_.__webglTexture,J.TEXTURE0+g);let D0=W.get(U0);if(U0.version!==D0.__version||e===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let G0=KJ.getPrimaries(KJ.workingColorSpace),o0=I.colorSpace===i8?null:KJ.getPrimaries(I.colorSpace),j0=I.colorSpace===i8||G0===o0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,j0)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let a=V(I.image,!1,Z.maxTextureSize);a=n0(I,a);let N0=K.convert(I.format,I.colorSpace),h0=K.convert(I.type),T=C(I.internalFormat,N0,h0,I.normalized,I.colorSpace,I.isVideoTexture);t0($0,I);let s,J0=I.mipmaps,X0=I.isVideoTexture!==!0,M0=D0.__version===void 0||e===!0,B0=U0.dataReady,P0=B(I,a);if(I.isDepthTexture){if(T=R(I.format===s8,I.type),M0)if(X0)$.texStorage2D(J.TEXTURE_2D,1,T,a.width,a.height);else $.texImage2D(J.TEXTURE_2D,0,T,a.width,a.height,0,N0,h0,null)}else if(I.isDataTexture)if(J0.length>0){if(X0&&M0)$.texStorage2D(J.TEXTURE_2D,P0,T,J0[0].width,J0[0].height);for(let G0=0,o0=J0.length;G0<o0;G0++)if(s=J0[G0],X0){if(B0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,h0,s.data)}else $.texImage2D(J.TEXTURE_2D,G0,T,s.width,s.height,0,N0,h0,s.data);I.generateMipmaps=!1}else if(X0){if(M0)$.texStorage2D(J.TEXTURE_2D,P0,T,a.width,a.height);if(B0)Y0(I,a,N0,h0)}else $.texImage2D(J.TEXTURE_2D,0,T,a.width,a.height,0,N0,h0,a.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(X0&&M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,P0,T,J0[0].width,J0[0].height,a.depth);for(let G0=0,o0=J0.length;G0<o0;G0++)if(s=J0[G0],I.format!==n8)if(N0!==null)if(X0){if(B0)if(I.layerUpdates.size>0){let j0=rW(s.width,s.height,I.format,I.type);for(let L0 of I.layerUpdates){let JJ=s.data.subarray(L0*j0/s.data.BYTES_PER_ELEMENT,(L0+1)*j0/s.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,L0,s.width,s.height,1,N0,JJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,s.width,s.height,a.depth,N0,s.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,T,s.width,s.height,a.depth,0,s.data,0,0);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(X0){if(B0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,s.width,s.height,a.depth,N0,h0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,G0,T,s.width,s.height,a.depth,0,N0,h0,s.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(X0&&M0)$.texStorage2D(J.TEXTURE_2D,P0,T,J0[0].width,J0[0].height);for(let G0=0,o0=J0.length;G0<o0;G0++)if(s=J0[G0],I.format!==n8)if(N0!==null)if(X0){if(B0)$.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,s.data)}else $.compressedTexImage2D(J.TEXTURE_2D,G0,T,s.width,s.height,0,s.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(X0){if(B0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,h0,s.data)}else $.texImage2D(J.TEXTURE_2D,G0,T,s.width,s.height,0,N0,h0,s.data)}else if(I.isDataArrayTexture)if(X0){if(M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,P0,T,a.width,a.height,a.depth);if(B0)if(I.layerUpdates.size>0){let G0=rW(a.width,a.height,I.format,I.type);for(let o0 of I.layerUpdates){let j0=a.data.subarray(o0*G0/a.data.BYTES_PER_ELEMENT,(o0+1)*G0/a.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,o0,a.width,a.height,1,N0,h0,j0)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,N0,h0,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,T,a.width,a.height,a.depth,0,N0,h0,a.data);else if(I.isData3DTexture)if(X0){if(M0)$.texStorage3D(J.TEXTURE_3D,P0,T,a.width,a.height,a.depth);if(B0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,N0,h0,a.data)}else $.texImage3D(J.TEXTURE_3D,0,T,a.width,a.height,a.depth,0,N0,h0,a.data);else if(I.isFramebufferTexture){if(M0)if(X0)$.texStorage2D(J.TEXTURE_2D,P0,T,a.width,a.height);else{let{width:G0,height:o0}=a;for(let j0=0;j0<P0;j0++)$.texImage2D(J.TEXTURE_2D,j0,T,G0,o0,0,N0,h0,null),G0>>=1,o0>>=1}}else if(I.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let G0=J.canvas;if(G0.getAttribute("content")!=="drawable")G0.setAttribute("content","drawable");if(!a.hasAttribute("drawable"))a.setAttribute("drawable","");if(a.parentNode!==G0){G0.appendChild(a),E.add(I),G0.onpaint=(JJ)=>{let TJ=JJ.changedElements;for(let K8 of E)if(TJ.includes(K8.image))K8.needsUpdate=!0},G0.requestPaint();return}let o0;try{o0=G0.getElementImageDefaultSize(a)}catch(JJ){if(JJ.name!=="InvalidStateError")throw JJ;G0.requestPaint();return}let j0=Math.ceil(o0.width),L0=Math.ceil(o0.height);if(j0===0||L0===0)return;if(M0||_.__width!==j0||_.__height!==L0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,j0,L0,0,J.RGBA,J.UNSIGNED_BYTE,null),_.__width=j0,_.__height=L0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,a,{width:j0,height:L0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if(X0&&M0){let G0=jJ(J0[0]);$.texStorage2D(J.TEXTURE_2D,P0,T,G0.width,G0.height)}for(let G0=0,o0=J0.length;G0<o0;G0++)if(s=J0[G0],X0){if(B0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,N0,h0,s)}else $.texImage2D(J.TEXTURE_2D,G0,T,N0,h0,s);I.generateMipmaps=!1}else if(X0){if(M0){let G0=jJ(a);$.texStorage2D(J.TEXTURE_2D,P0,T,G0.width,G0.height)}if(B0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,N0,h0,a)}else $.texImage2D(J.TEXTURE_2D,0,T,N0,h0,a);if(k(I)&&I.mipmapsAutoUpdate===!0)L($0);if(D0.__version=U0.version,I.onUpdate)I.onUpdate(I)}_.__version=I.version}function z0(_,I,g){if(I.image.length!==6)return;let $0=t(_,I),e=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+g);let U0=W.get(e);if(e.version!==U0.__version||$0===!0){$.activeTexture(J.TEXTURE0+g);let D0=KJ.getPrimaries(KJ.workingColorSpace),c=I.colorSpace===i8?null:KJ.getPrimaries(I.colorSpace),a=I.colorSpace===i8||D0===c?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let N0=I.isCompressedTexture||I.image[0].isCompressedTexture,h0=I.image[0]&&I.image[0].isDataTexture,T=[];for(let L0=0;L0<6;L0++){if(!N0&&!h0)T[L0]=V(I.image[L0],!0,Z.maxCubemapSize);else T[L0]=h0?I.image[L0].image:I.image[L0];T[L0]=n0(I,T[L0])}let s=T[0],J0=K.convert(I.format,I.colorSpace),X0=K.convert(I.type),M0=C(I.internalFormat,J0,X0,I.normalized,I.colorSpace),B0=I.isVideoTexture!==!0,P0=U0.__version===void 0||$0===!0,G0=e.dataReady,o0=B(I,s);t0(J.TEXTURE_CUBE_MAP,I);let j0;if(I.isDepthTexture){if(M0=R(I.format===s8,I.type),P0)if(B0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,s.width,s.height);else for(let L0=0;L0<6;L0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,M0,s.width,s.height,0,J0,X0,null)}else if(N0){if(B0&&P0)$.texStorage2D(J.TEXTURE_CUBE_MAP,o0,M0,s.width,s.height);for(let L0=0;L0<6;L0++){j0=T[L0].mipmaps;for(let JJ=0;JJ<j0.length;JJ++){let TJ=j0[JJ];if(I.format!==n8)if(J0!==null)if(B0){if(G0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ,0,0,TJ.width,TJ.height,J0,TJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ,M0,TJ.width,TJ.height,0,TJ.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(B0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ,0,0,TJ.width,TJ.height,J0,X0,TJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ,M0,TJ.width,TJ.height,0,J0,X0,TJ.data)}}}else{if(j0=I.mipmaps,B0&&P0){if(j0.length>0)o0++;let L0=jJ(T[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,o0,M0,L0.width,L0.height)}for(let L0=0;L0<6;L0++)if(h0){if(B0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,T[L0].width,T[L0].height,J0,X0,T[L0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,M0,T[L0].width,T[L0].height,0,J0,X0,T[L0].data);for(let JJ=0;JJ<j0.length;JJ++){let K8=j0[JJ].image[L0].image;if(B0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ+1,0,0,K8.width,K8.height,J0,X0,K8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ+1,M0,K8.width,K8.height,0,J0,X0,K8.data)}}else{if(B0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,J0,X0,T[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,M0,J0,X0,T[L0]);for(let JJ=0;JJ<j0.length;JJ++){let TJ=j0[JJ];if(B0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ+1,0,0,J0,X0,TJ.image[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,JJ+1,M0,J0,X0,TJ.image[L0])}}}if(k(I)&&I.mipmapsAutoUpdate===!0)L(J.TEXTURE_CUBE_MAP);if(U0.__version=e.version,I.onUpdate)I.onUpdate(I)}_.__version=I.version}function S0(_,I,g,$0,e,U0){let D0=K.convert(g.format,g.colorSpace),c=K.convert(g.type),a=C(g.internalFormat,D0,c,g.normalized,g.colorSpace),N0=W.get(I),h0=W.get(g);if(h0.__renderTarget=I,!N0.__hasExternalTextures){let T=Math.max(1,I.width>>U0),s=Math.max(1,I.height>>U0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)$.texImage3D(e,U0,a,T,s,I.depth,0,D0,c,null);else $.texImage2D(e,U0,a,T,s,0,D0,c,null)}if($.bindFramebuffer(J.FRAMEBUFFER,_),UJ(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,e,h0.__webglTexture,0,F0(I));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,e,h0.__webglTexture,U0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function v0(_,I,g){if(J.bindRenderbuffer(J.RENDERBUFFER,_),I.depthBuffer){let $0=I.depthTexture,e=$0&&$0.isDepthTexture?$0.type:null,U0=R(I.stencilBuffer,e),D0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(UJ(I))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(I),U0,I.width,I.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(I),U0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,_)}else{let $0=I.textures;for(let e=0;e<$0.length;e++){let U0=$0[e],D0=K.convert(U0.format,U0.colorSpace),c=K.convert(U0.type),a=C(U0.internalFormat,D0,c,U0.normalized,U0.colorSpace);if(UJ(I))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(I),a,I.width,I.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(I),a,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,a,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function QJ(_,I,g){let $0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,_),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=W.get(I.depthTexture);e.__renderTarget=I;let U0=$0?I.depthTexture.image[0]:I.depthTexture.image;if(!e.__webglTexture||U0.width!==I.width||U0.height!==I.height)U0.width=I.width,U0.height=I.height,I.depthTexture.needsUpdate=!0;if($0)H0(I.depthTexture,0);else I0(I.depthTexture,0);let D0=e.__webglTexture,c=F0(I),a=$0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,N0=I.depthTexture.format===s8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===S9)if(UJ(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,a,D0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,a,D0,0);else if(I.depthTexture.format===s8)if(UJ(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,a,D0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,a,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function e0(_){let I=W.get(_),g=_.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==_.depthTexture){let $0=_.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if($0){let e=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,$0.removeEventListener("dispose",e)};$0.addEventListener("dispose",e),I.__depthDisposeCallback=e}I.__boundDepthTexture=$0}if(_.depthTexture&&!I.__autoAllocateDepthBuffer)if(g)for(let $0=0;$0<6;$0++)QJ(I.__webglFramebuffer[$0],_,$0);else if(_.texture.mipmaps.length>0)QJ(I.__webglFramebuffer[0],_,0);else QJ(I.__webglFramebuffer,_,0);else if(g){I.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[$0]),I.__webglDepthbuffer[$0]===void 0)I.__webglDepthbuffer[$0]=J.createRenderbuffer(),v0(I.__webglDepthbuffer[$0],_,!1);else{let e=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=I.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,U0)}}else{if(_.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),v0(I.__webglDepthbuffer,_,!1);else{let e=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,U0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function XJ(_,I,g){let $0=W.get(_);if(I!==void 0)S0($0.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)e0(_)}function y(_){let I=_.texture,g=W.get(_),$0=W.get(I);_.addEventListener("dispose",x),A(_);let e=_.textures,U0=_.isWebGLCubeRenderTarget===!0,D0=e.length>1;if(!D0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=I.version,H.memory.textures++}if(U0){g.__webglFramebuffer=[];for(let c=0;c<6;c++)if(I.mipmaps.length>0){g.__webglFramebuffer[c]=[];for(let a=0;a<I.mipmaps.length;a++)g.__webglFramebuffer[c][a]=J.createFramebuffer()}else g.__webglFramebuffer[c]=J.createFramebuffer()}else{if(I.mipmaps.length>0){g.__webglFramebuffer=[];for(let c=0;c<I.mipmaps.length;c++)g.__webglFramebuffer[c]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(D0)for(let c=0,a=e.length;c<a;c++){let N0=W.get(e[c]);if(N0.__webglTexture===void 0)N0.__webglTexture=J.createTexture(),H.memory.textures++}if(_.samples>0&&UJ(_)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let c=0;c<e.length;c++){let a=e[c];g.__webglColorRenderbuffer[c]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[c]);let N0=K.convert(a.format,a.colorSpace),h0=K.convert(a.type),T=C(a.internalFormat,N0,h0,a.normalized,a.colorSpace,_.isXRRenderTarget===!0),s=F0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,T,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+c,J.RENDERBUFFER,g.__webglColorRenderbuffer[c])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),v0(g.__webglDepthRenderbuffer,_,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(U0){$.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),t0(J.TEXTURE_CUBE_MAP,I);for(let c=0;c<6;c++)if(I.mipmaps.length>0)for(let a=0;a<I.mipmaps.length;a++)S0(g.__webglFramebuffer[c][a],_,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,a);else S0(g.__webglFramebuffer[c],_,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);if(k(I))L(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let c=0,a=e.length;c<a;c++){let N0=e[c],h0=W.get(N0),T=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)T=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(T,h0.__webglTexture),t0(T,N0),S0(g.__webglFramebuffer,_,N0,J.COLOR_ATTACHMENT0+c,T,0),k(N0))L(T)}$.unbindTexture()}else{let c=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)c=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(c,$0.__webglTexture),t0(c,I),I.mipmaps.length>0)for(let a=0;a<I.mipmaps.length;a++)S0(g.__webglFramebuffer[a],_,I,J.COLOR_ATTACHMENT0,c,a);else S0(g.__webglFramebuffer,_,I,J.COLOR_ATTACHMENT0,c,0);if(k(I))L(c);else if(I.mipmaps.length>0)J.texParameteri(c,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(_.depthBuffer)e0(_)}function SJ(_){let I=_.textures;for(let g=0,$0=I.length;g<$0;g++){let e=I[g];if(k(e)&&e.mipmapsAutoUpdate===!0){let U0=P(_),D0=W.get(e).__webglTexture;$.bindTexture(U0,D0),L(U0),$.unbindTexture()}}}let i0=[];function _J(_){if(_.samples>0){if(UJ(_)===!1){let{textures:I,width:g,height:$0}=_,e=J.COLOR_BUFFER_BIT,U0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=W.get(_),c=I.length>1;if(c)for(let N0=0;N0<I.length;N0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let N0=0;N0<I.length;N0++){if(_.resolveDepthBuffer){if(_.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(c){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[N0]);let h0=W.get(I[N0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,h0,0)}if(J.blitFramebuffer(0,0,g,$0,0,0,g,$0,e,J.NEAREST),Y===!0){if(i0.length=0,i0.push(J.COLOR_ATTACHMENT0+N0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)i0.push(U0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,i0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),c)for(let N0=0;N0<I.length;N0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[N0]);let h0=W.get(I[N0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,h0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Y){let I=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function F0(_){return Math.min(Z.maxSamples,_.samples)}function UJ(_){let I=W.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function g0(_){let I=H.render.frame;if(N.get(_)!==I)N.set(_,I),_.update()}function n0(_,I){let{colorSpace:g,format:$0,type:e}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return I;if(g!==qW&&g!==i8)if(KJ.getTransfer(g)===FJ){if($0!==n8||e!==k8)m0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else p0("WebGLTextures: Unsupported texture color space:",g);return I}function jJ(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)U.width=_.naturalWidth||_.width,U.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)U.width=_.displayWidth,U.height=_.displayHeight;else U.width=_.width,U.height=_.height;return U}this.allocateTextureUnit=o,this.resetTextureUnits=i,this.getTextureUnits=E0,this.setTextureUnits=Z0,this.setTexture2D=I0,this.setTexture2DArray=w0,this.setTexture3D=A0,this.setTextureCube=H0,this.rebindTextures=XJ,this.setupRenderTarget=y,this.updateRenderTargetMipmap=SJ,this.updateMultisampleRenderTarget=_J,this.setupDepthRenderbuffer=e0,this.setupFrameBufferTexture=S0,this.useMultisampledRTT=UJ,this.dispose=u}function J1(J,Q){function $(W,Z=i8){let K,H=KJ.getTransfer(Z);if(W===k8)return J.UNSIGNED_BYTE;if(W===S$)return J.UNSIGNED_SHORT_4_4_4_4;if(W===j$)return J.UNSIGNED_SHORT_5_5_5_1;if(W===QH)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===$H)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===eK)return J.BYTE;if(W===JH)return J.SHORT;if(W===c7)return J.UNSIGNED_SHORT;if(W===w$)return J.INT;if(W===Y9)return J.UNSIGNED_INT;if(W===U8)return J.FLOAT;if(W===G8)return J.HALF_FLOAT;if(W===WH)return J.ALPHA;if(W===ZH)return J.RGB;if(W===n8)return J.RGBA;if(W===S9)return J.DEPTH_COMPONENT;if(W===s8)return J.DEPTH_STENCIL;if(W===KH)return J.RED;if(W===v$)return J.RED_INTEGER;if(W===j9)return J.RG;if(W===y$)return J.RG_INTEGER;if(W===f$)return J.RGBA_INTEGER;if(W===o6||W===a6||W===r6||W===t6)if(H===FJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===o6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===a6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===r6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===t6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===o6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===a6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===r6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===t6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===h$||W===b$||W===x$||W===g$)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===h$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===b$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===x$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===g$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===p$||W===m$||W===l$||W===d$||W===u$||W===e6||W===c$)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===p$||W===m$)return H===FJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===l$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===d$)return K.COMPRESSED_R11_EAC;if(W===u$)return K.COMPRESSED_SIGNED_R11_EAC;if(W===e6)return K.COMPRESSED_RG11_EAC;if(W===c$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===n$||W===s$||W===i$||W===o$||W===a$||W===r$||W===t$||W===e$||W===JW||W===QW||W===$W||W===WW||W===ZW||W===KW)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===n$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===s$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===i$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===o$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===a$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===r$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===t$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===e$)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===JW)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===QW)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===$W)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===WW)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===ZW)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===KW)return H===FJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===HW||W===XW||W===YW)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===HW)return H===FJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===XW)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===YW)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===UW||W===GW||W===JQ||W===NW)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===UW)return K.COMPRESSED_RED_RGTC1_EXT;if(W===GW)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===JQ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===NW)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===w9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`;class FX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new HQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new z8({vertexShader:Q1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new LJ(new zJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DX extends o8{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",X=1,Y=null,U=null,N=null,E=null,G=null,F=null,D=typeof XRWebGLBinding<"u",M=new FX,O={},q=Q.getContextAttributes(),V=null,k=null,L=[],P=[],C=new W0,R=null,B=null,A=new bJ;A.viewport=new OJ;let h=new bJ;h.viewport=new OJ;let w=[A,h],x=new iW,b=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let Q0=L[o];if(Q0===void 0)Q0=new o7,L[o]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(o){let Q0=L[o];if(Q0===void 0)Q0=new o7,L[o]=Q0;return Q0.getGripSpace()},this.getHand=function(o){let Q0=L[o];if(Q0===void 0)Q0=new o7,L[o]=Q0;return Q0.getHandSpace()};function u(o){let Q0=P.indexOf(o.inputSource);if(Q0===-1)return;let I0=L[Q0];if(I0!==void 0)I0.update(o.inputSource,o.frame,Y||K),I0.dispatchEvent({type:o.type,data:o.inputSource})}function r(){W.removeEventListener("select",u),W.removeEventListener("selectstart",u),W.removeEventListener("selectend",u),W.removeEventListener("squeeze",u),W.removeEventListener("squeezestart",u),W.removeEventListener("squeezeend",u),W.removeEventListener("end",r),W.removeEventListener("inputsourceschange",j);for(let o=0;o<L.length;o++){let Q0=P[o];if(Q0===null)continue;P[o]=null,L[o].disconnect(Q0)}b=null,f=null,M.reset();for(let o in O)delete O[o];if(J.setRenderTarget(V),G=null,E=null,N=null,W=null,k=null,Z0.stop(),$.isPresenting=!1,J.setPixelRatio(R),J.setSize(C.width,C.height,!1),B!==null){let o=B.camera;o.fov=B.fov,o.zoom=B.zoom,o.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(Z=o,$.isPresenting===!0)m0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(H=o,$.isPresenting===!0)m0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||K},this.setReferenceSpace=function(o){Y=o},this.getBaseLayer=function(){return E!==null?E:G},this.getBinding=function(){if(N===null&&D)N=new XRWebGLBinding(W,Q);return N},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(o){if(W=o,W!==null){if(V=J.getRenderTarget(),W.addEventListener("select",u),W.addEventListener("selectstart",u),W.addEventListener("selectend",u),W.addEventListener("squeeze",u),W.addEventListener("squeezestart",u),W.addEventListener("squeezeend",u),W.addEventListener("end",r),W.addEventListener("inputsourceschange",j),q.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(C),!(D&&("createProjectionLayer"in XRWebGLBinding.prototype))){let I0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(W,Q,I0),W.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),k=new nJ(G.framebufferWidth,G.framebufferHeight,{format:n8,type:k8,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let I0=null,w0=null,A0=null;if(q.depth)A0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,I0=q.stencil?s8:S9,w0=q.stencil?w9:Y9;let H0={colorFormat:Q.RGBA8,depthFormat:A0,scaleFactor:Z};N=this.getBinding(),E=N.createProjectionLayer(H0),W.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),k=new nJ(E.textureWidth,E.textureHeight,{format:n8,type:k8,depthTexture:new N9(E.textureWidth,E.textureHeight,w0,void 0,void 0,void 0,void 0,void 0,void 0,I0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(X),Y=null,K=await W.requestReferenceSpace(H),Z0.setContext(W),Z0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function j(o){for(let Q0=0;Q0<o.removed.length;Q0++){let I0=o.removed[Q0],w0=P.indexOf(I0);if(w0>=0)P[w0]=null,L[w0].disconnect(I0)}for(let Q0=0;Q0<o.added.length;Q0++){let I0=o.added[Q0],w0=P.indexOf(I0);if(w0===-1){for(let H0=0;H0<L.length;H0++)if(H0>=P.length){P.push(I0),w0=H0;break}else if(P[H0]===null){P[H0]=I0,w0=H0;break}if(w0===-1)break}let A0=L[w0];if(A0)A0.connect(I0)}}function n(o,Q0){if(Q0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(Q0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(W===null)return;let{near:Q0,far:I0}=o;if(M.texture!==null){if(M.depthNear>0)Q0=M.depthNear;if(M.depthFar>0)I0=M.depthFar}if(x.near=h.near=A.near=Q0,x.far=h.far=A.far=I0,b!==x.near||f!==x.far)W.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,f=x.far;x.layers.mask=o.layers.mask|6,A.layers.mask=x.layers.mask&-5,h.layers.mask=x.layers.mask&-3;let w0=o.parent,A0=x.cameras;n(x,w0);for(let H0=0;H0<A0.length;H0++)n(A0[H0],w0);if(x.projectionMatrix.copy(A.projectionMatrix),x.projectionMatrixInverse.copy(A.projectionMatrixInverse),B===null&&o.isPerspectiveCamera)B={camera:o,fov:o.fov,zoom:o.zoom};l(o,x,w0)};function l(o,Q0,I0){if(I0===null)o.matrix.copy(Q0.matrixWorld);else o.matrix.copy(I0.matrixWorld),o.matrix.invert(),o.matrix.multiply(Q0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(Q0.projectionMatrix),o.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=P9*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return x},this.getFoveation=function(){if(E===null&&G===null)return;return X},this.setFoveation=function(o){if(X=o,E!==null)E.fixedFoveation=o;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=o},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(x)},this.getCameraTexture=function(o){return O[o]};let i=null;function E0(o,Q0){if(U=Q0.getViewerPose(Y||K),F=Q0,U!==null){let I0=U.views;if(G!==null)J.setRenderTargetFramebuffer(k,G.framebuffer),J.setRenderTarget(k);let w0=!1;if(I0.length!==x.cameras.length)x.cameras.length=0,w0=!0;for(let d0=0;d0<I0.length;d0++){let y0=I0[d0],t0=null;if(G!==null)t0=G.getViewport(y0);else{let K0=N.getViewSubImage(E,y0);if(t0=K0.viewport,d0===0)J.setRenderTargetTextures(k,K0.colorTexture,K0.depthStencilTexture),J.setRenderTarget(k)}let t=w[d0];if(t===void 0)t=new bJ,t.layers.enable(d0),t.viewport=new OJ,w[d0]=t;if(t.matrix.fromArray(y0.transform.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale),t.projectionMatrix.fromArray(y0.projectionMatrix),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.viewport.set(t0.x,t0.y,t0.width,t0.height),d0===0)x.matrix.copy(t.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale);if(w0===!0)x.cameras.push(t)}let A0=W.enabledFeatures;if(A0&&A0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&D){N=$.getBinding();let d0=N.getDepthInformation(I0[0]);if(d0&&d0.isValid&&d0.texture)M.init(d0,W.renderState)}if(A0&&A0.includes("camera-access")&&D){J.state.unbindTexture(),N=$.getBinding();for(let d0=0;d0<I0.length;d0++){let y0=I0[d0].camera;if(y0){let t0=O[y0];if(!t0)t0=new HQ,O[y0]=t0;let t=N.getCameraImage(y0);t0.sourceTexture=t}}}}for(let I0=0;I0<L.length;I0++){let w0=P[I0],A0=L[I0];if(w0!==null&&A0!==void 0)A0.update(w0,Q0,Y||K)}if(i)i(o,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});F=null}let Z0=new tH;Z0.setAnimationLoop(E0),this.setAnimationLoop=function(o){i=o},this.dispose=function(){}}}var W1=new qJ,OX=new s0;OX.set(-1,0,0,0,1,0,0,0,1);function Z1(J,Q){function $(O,q){if(O.matrixAutoUpdate===!0)O.updateMatrix();q.value.copy(O.matrix)}function W(O,q){if(q.color.getRGB(O.fogColor.value,vW(J)),q.isFog)O.fogNear.value=q.near,O.fogFar.value=q.far;else if(q.isFogExp2)O.fogDensity.value=q.density}function Z(O,q,V,k,L){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)K(O,q);else if(q.isMeshLambertMaterial){if(K(O,q),q.envMap)O.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)K(O,q),E(O,q);else if(q.isMeshPhongMaterial){if(K(O,q),N(O,q),q.envMap)O.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(K(O,q),G(O,q),q.isMeshPhysicalMaterial)F(O,q,L)}else if(q.isMeshMatcapMaterial)K(O,q),D(O,q);else if(q.isMeshDepthMaterial)K(O,q);else if(q.isMeshDistanceMaterial)K(O,q),M(O,q);else if(q.isMeshNormalMaterial)K(O,q);else if(q.isLineBasicMaterial){if(H(O,q),q.isLineDashedMaterial)X(O,q)}else if(q.isPointsMaterial)Y(O,q,V,k);else if(q.isSpriteMaterial)U(O,q);else if(q.isShadowMaterial)O.color.value.copy(q.color),O.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function K(O,q){if(O.opacity.value=q.opacity,q.color)O.diffuse.value.copy(q.color);if(q.emissive)O.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)O.map.value=q.map,$(q.map,O.mapTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,$(q.alphaMap,O.alphaMapTransform);if(q.bumpMap){if(O.bumpMap.value=q.bumpMap,$(q.bumpMap,O.bumpMapTransform),O.bumpScale.value=q.bumpScale,q.side===cJ)O.bumpScale.value*=-1}if(q.normalMap){if(O.normalMap.value=q.normalMap,$(q.normalMap,O.normalMapTransform),O.normalScale.value.copy(q.normalScale),q.side===cJ)O.normalScale.value.negate()}if(q.displacementMap)O.displacementMap.value=q.displacementMap,$(q.displacementMap,O.displacementMapTransform),O.displacementScale.value=q.displacementScale,O.displacementBias.value=q.displacementBias;if(q.emissiveMap)O.emissiveMap.value=q.emissiveMap,$(q.emissiveMap,O.emissiveMapTransform);if(q.specularMap)O.specularMap.value=q.specularMap,$(q.specularMap,O.specularMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest;let V=Q.get(q),k=V.envMap,L=V.envMapRotation;if(k){if(O.envMap.value=k,O.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(L)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(OX);O.reflectivity.value=q.reflectivity,O.ior.value=q.ior,O.refractionRatio.value=q.refractionRatio}if(q.lightMap)O.lightMap.value=q.lightMap,O.lightMapIntensity.value=q.lightMapIntensity,$(q.lightMap,O.lightMapTransform);if(q.aoMap)O.aoMap.value=q.aoMap,O.aoMapIntensity.value=q.aoMapIntensity,$(q.aoMap,O.aoMapTransform)}function H(O,q){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,q.map)O.map.value=q.map,$(q.map,O.mapTransform)}function X(O,q){O.dashSize.value=q.dashSize,O.totalSize.value=q.dashSize+q.gapSize,O.scale.value=q.scale}function Y(O,q,V,k){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,O.size.value=q.size*V,O.scale.value=k*0.5,q.map)O.map.value=q.map,$(q.map,O.uvTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,$(q.alphaMap,O.alphaMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest}function U(O,q){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,O.rotation.value=q.rotation,q.map)O.map.value=q.map,$(q.map,O.mapTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,$(q.alphaMap,O.alphaMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest}function N(O,q){O.specular.value.copy(q.specular),O.shininess.value=Math.max(q.shininess,0.0001)}function E(O,q){if(q.gradientMap)O.gradientMap.value=q.gradientMap}function G(O,q){if(O.metalness.value=q.metalness,q.metalnessMap)O.metalnessMap.value=q.metalnessMap,$(q.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=q.roughness,q.roughnessMap)O.roughnessMap.value=q.roughnessMap,$(q.roughnessMap,O.roughnessMapTransform);if(q.envMap)O.envMapIntensity.value=q.envMapIntensity}function F(O,q,V){if(O.ior.value=q.ior,q.diffuseRoughness>0){if(O.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)O.diffuseRoughnessMap.value=q.diffuseRoughnessMap,$(q.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(q.sheen>0){if(O.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),O.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)O.sheenColorMap.value=q.sheenColorMap,$(q.sheenColorMap,O.sheenColorMapTransform);if(q.sheenRoughnessMap)O.sheenRoughnessMap.value=q.sheenRoughnessMap,$(q.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(O.clearcoat.value=q.clearcoat,O.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)O.clearcoatMap.value=q.clearcoatMap,$(q.clearcoatMap,O.clearcoatMapTransform);if(q.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,$(q.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(O.clearcoatNormalMap.value=q.clearcoatNormalMap,$(q.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===cJ)O.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)O.dispersion.value=q.dispersion;if(q.retroreflectivity>0)O.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(O.iridescence.value=q.iridescence,O.iridescenceIOR.value=q.iridescenceIOR,O.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)O.iridescenceMap.value=q.iridescenceMap,$(q.iridescenceMap,O.iridescenceMapTransform);if(q.iridescenceThicknessMap)O.iridescenceThicknessMap.value=q.iridescenceThicknessMap,$(q.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(q.transmission>0){if(O.transmission.value=q.transmission,O.transmissionSamplerMap.value=V.texture,O.transmissionSamplerSize.value.set(V.width,V.height),q.transmissionMap)O.transmissionMap.value=q.transmissionMap,$(q.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=q.thickness,q.thicknessMap)O.thicknessMap.value=q.thicknessMap,$(q.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=q.attenuationDistance,O.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(O.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)O.anisotropyMap.value=q.anisotropyMap,$(q.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=q.specularIntensity,O.specularColor.value.copy(q.specularColor),q.specularColorMap)O.specularColorMap.value=q.specularColorMap,$(q.specularColorMap,O.specularColorMapTransform);if(q.specularIntensityMap)O.specularIntensityMap.value=q.specularIntensityMap,$(q.specularIntensityMap,O.specularIntensityMapTransform)}function D(O,q){if(q.matcap)O.matcap.value=q.matcap}function M(O,q){let V=Q.get(q).light;O.referencePosition.value.setFromMatrixPosition(V.matrixWorld),O.nearDistance.value=V.shadow.camera.near,O.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function K1(J,Q,$,W){let Z={},K={};function H(V,k){let L=k.program;W.uniformBlockBinding(V,L,Z[V.id])}function X(V,k){let L=Z[V.id];if(L===void 0)D(V),L=Y(V),Z[V.id]=L,V.addEventListener("dispose",O);let P=k.program;W.updateUBOMapping(V,P);let C=Q.render.frame;if(K[V.id]!==C)U(V),K[V.id]=C}function Y(V){let k=J.createBuffer(),L=V.__size,P=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,L,P),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function U(V){let k=Z[V.id],L=V.uniforms,P=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let C=0,R=L.length;C<R;C++){let B=L[C];if(Array.isArray(B))for(let A=0,h=B.length;A<h;A++)N(B[A],C,A,P);else N(B,C,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(V,k,L,P){if(G(V,k,L,P)===!0){let{__offset:C,value:R}=V;if(Array.isArray(R)){let B=0;for(let A=0;A<R.length;A++){let h=R[A],w=M(h,!0);E(h,V.__data,B),B+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else E(R,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,C,V.__data)}}function E(V,k,L){if(typeof V==="number"||typeof V==="boolean")k[L]=V;else if(V.isMatrix3)k[L]=V.elements[0],k[L+1]=V.elements[1],k[L+2]=V.elements[2],k[L+3]=0,k[L+4]=V.elements[3],k[L+5]=V.elements[4],k[L+6]=V.elements[5],k[L+7]=0,k[L+8]=V.elements[6],k[L+9]=V.elements[7],k[L+10]=V.elements[8],k[L+11]=0;else if(ArrayBuffer.isView(V))k.set(V.subarray(0,k.length-L),L);else V.toArray(k,L)}function G(V,k,L,P){let C=V.value,R=k+"_"+L;if(Array.isArray(C)){if(P[R]===void 0)P[R]=[];let B=P[R],A=!1;for(let h=0;h<C.length;h++)if(F(C[h],B,h)===!0)A=!0;return A}return F(C,P,R)}function F(V,k,L){if(k[L]===void 0){if(typeof V==="number"||typeof V==="boolean")k[L]=V;else if(ArrayBuffer.isView(V))k[L]=V.slice();else k[L]=V.clone();return!0}else{let P=k[L];if(typeof V==="number"||typeof V==="boolean"){if(P!==V)return k[L]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(P.equals(V)===!1)return P.copy(V),!0}return!1}function D(V){let k=V.uniforms,L=0,P=16;for(let R=0,B=k.length;R<B;R++){let A=Array.isArray(k[R])?k[R]:[k[R]];for(let h=0,w=A.length;h<w;h++){let x=A[h],b=Array.isArray(x.value)?x.value:[x.value],f=Array.isArray(k[R])||Array.isArray(x.value),u=L;for(let j=0,n=b.length;j<n;j++){let l=b[j],i=M(l,f),E0=L%P,Z0=E0%i.boundary,o=E0+Z0;if(L+=Z0,o!==0&&P-o<i.storage)L+=P-o;if(j===0)u=L;L+=i.storage}let r=x.type==="int"?Int32Array:x.type==="uint"?Uint32Array:Float32Array;x.__data=new r((L-u)/Float32Array.BYTES_PER_ELEMENT),x.__offset=u}}let C=L%P;if(C>0)L+=P-C;return V.__size=L,V.__cache={},this}function M(V,k){let L={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")L.boundary=4,L.storage=4;else if(V.isVector2)L.boundary=8,L.storage=8;else if(V.isVector3||V.isColor)L.boundary=16,L.storage=12;else if(V.isVector4)L.boundary=16,L.storage=16;else if(V.isMatrix3)L.boundary=16,L.storage=48;else if(V.isMatrix4)L.boundary=16,L.storage=64;else if(V.isTexture)m0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))L.boundary=16,L.storage=V.byteLength;else m0("WebGLRenderer: Unsupported uniform value type.",V);if(k===!0)L.boundary=16,L.storage=Math.ceil(L.storage/16)*16;return L}function O(V){let k=V.target;k.removeEventListener("dispose",O),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete K[k.id]}function q(){for(let V in Z)J.deleteBuffer(Z[V]);Z={},K={}}return{bind:H,update:X,dispose:q}}var H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y8=null;function X1(){if(y8===null)y8=new _W(H1,16,16,j9,G8),y8.name="DFG_LUT",y8.minFilter=Y8,y8.magFilter=Y8,y8.wrapS=s6,y8.wrapT=s6,y8.generateMipmaps=!1,y8.needsUpdate=!0;return y8}class $Z{constructor(J={}){let{canvas:Q=EH(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:E=!1,outputBufferType:G=k8}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=K;let D=G,M=new Set([f$,y$,v$]),O=new Set([k8,Y9,c7,w9,S$,j$]),q=new Uint32Array(4),V=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,P=null,C=[],R=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=S8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,h=!1,w=null,x=null,b=null,f=null;this._outputColorSpace=U9;let u=0,r=0,j=null,n=-1,l=null,i=new OJ,E0=new OJ,Z0=null,o=new c0(0),Q0=0,I0=Q.width,w0=Q.height,A0=1,H0=null,x0=null,d0=new OJ(0,0,I0,w0),y0=new OJ(0,0,I0,w0),t0=!1,t=new C9,K0=new WQ,Y0=!1,q0=!1,z0=new qJ,S0=new S,v0=new OJ,QJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},e0=!1;function XJ(){return j===null?A0:1}let y=$;function SJ(z,v){return Q.getContext(z,v)}let i0,_J,F0,UJ,g0,n0,jJ,_,I,g,$0,e,U0,D0,c,a,N0,h0,T,s,J0,X0,M0;try{let z={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${RK}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",o0,!1),Q.addEventListener("webglcontextcreationerror",j0,!1),y===null){if(y=SJ("webgl2",z),y===null)if(SJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}B0()}catch(z){throw Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",o0,!1),Q.removeEventListener("webglcontextcreationerror",j0,!1),p0("WebGLRenderer: "+z.message),z}function B0(){if(i0=new MN(y),i0.init(),J0=new J1(y,i0),_J=new XN(y,i0,J,J0),F0=new tE(y,i0),_J.reversedDepthBuffer&&E)F0.buffers.depth.setReversed(!0);x=y.createFramebuffer(),b=y.createFramebuffer(),f=y.createFramebuffer(),UJ=new BN(y),g0=new xE,n0=new eE(y,i0,F0,g0,_J,J0,UJ),jJ=new RN(A),_=new VU(y),X0=new KN(y,_),I=new LN(y,_,UJ,X0),g=new IN(y,I,_,X0,UJ),h0=new kN(y,_J,n0),c=new YN(g0),$0=new bE(A,jJ,i0,_J,X0,c),e=new Z1(A,g0),U0=new pE,D0=new nE(i0),N0=new ZN(A,jJ,F0,g,F,X),a=new rE(A,g,_J),M0=new K1(y,UJ,_J,F0),T=new HN(y,i0,UJ),s=new VN(y,i0,UJ),UJ.programs=$0.programs,A.capabilities=_J,A.extensions=i0,A.properties=g0,A.renderLists=U0,A.shadowMap=a,A.state=F0,A.info=UJ}if(D!==k8)B=new PN(D,Q.width,Q.height,H,W,Z);let P0=new DX(A,y);this.xr=P0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let z=i0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=i0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return A0},this.setPixelRatio=function(z){if(z===void 0||z===A0)return;A0=z,this.setSize(I0,w0,!1)},this.getSize=function(z){return z.set(I0,w0)},this.setSize=function(z,v,d=!0){if(P0.isPresenting){m0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(I0=z,w0=v,Q.width=Math.floor(z*A0),Q.height=Math.floor(v*A0),d===!0)Q.style.width=z+"px",Q.style.height=v+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,z,v)},this.getDrawingBufferSize=function(z){return z.set(I0*A0,w0*A0).floor()},this.setDrawingBufferSize=function(z,v,d){if(I0=z,w0=v,A0=d,Q.width=Math.floor(z*d),Q.height=Math.floor(v*d),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,z,v)},this.setEffects=function(z){if(D===k8){p0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let v=0;v<z.length;v++)if(z[v].isOutputPass===!0){m0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(i)},this.getViewport=function(z){return z.copy(d0)},this.setViewport=function(z,v,d,p){if(z.isVector4)d0.set(z.x,z.y,z.z,z.w);else d0.set(z,v,d,p);F0.viewport(i.copy(d0).multiplyScalar(XJ()).round())},this.getScissor=function(z){return z.copy(y0)},this.setScissor=function(z,v,d,p){if(z.isVector4)y0.set(z.x,z.y,z.z,z.w);else y0.set(z,v,d,p);F0.scissor(E0.copy(y0).multiplyScalar(XJ()).round())},this.getScissorTest=function(){return t0},this.setScissorTest=function(z){F0.setScissorTest(t0=z)},this.setOpaqueSort=function(z){H0=z},this.setTransparentSort=function(z){x0=z},this.getClearColor=function(z){return z.copy(N0.getClearColor())},this.setClearColor=function(){N0.setClearColor(...arguments)},this.getClearAlpha=function(){return N0.getClearAlpha()},this.setClearAlpha=function(){N0.setClearAlpha(...arguments)},this.clear=function(z=!0,v=!0,d=!0){let p=0;if(z){let m=!1;if(j!==null){let O0=j.texture.format;m=M.has(O0)}if(m){let O0=j.texture.type,C0=O.has(O0),R0=N0.getClearColor(),k0=N0.getClearAlpha(),b0=R0.r,u0=R0.g,ZJ=R0.b;if(C0)q[0]=b0,q[1]=u0,q[2]=ZJ,q[3]=k0,y.clearBufferuiv(y.COLOR,0,q);else V[0]=b0,V[1]=u0,V[2]=ZJ,V[3]=k0,y.clearBufferiv(y.COLOR,0,V)}else p|=y.COLOR_BUFFER_BIT}if(v)p|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(d)p|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)y.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),w=z},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",o0,!1),Q.removeEventListener("webglcontextcreationerror",j0,!1),B!==null)B.dispose();N0.dispose(),U0.dispose(),D0.dispose(),n0.dispose(),g0.dispose(),jJ.dispose(),g.dispose(),I.dispose(),X0.dispose(),M0.dispose(),$0.dispose(),P0.dispose(),P0.removeEventListener("sessionstart",_Z),P0.removeEventListener("sessionend",AZ),R9.stop()};function G0(z){z.preventDefault(),VW("WebGLRenderer: Context Lost."),h=!0}function o0(){VW("WebGLRenderer: Context Restored."),h=!1;let z=UJ.autoReset,v=a.enabled,d=a.autoUpdate,p=a.needsUpdate,m=a.type;B0(),UJ.autoReset=z,a.enabled=v,a.autoUpdate=d,a.needsUpdate=p,a.type=m}function j0(z){p0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function L0(z){let v=z.target;v.removeEventListener("dispose",L0),JJ(v)}function JJ(z){TJ(z),g0.remove(z)}function TJ(z){let v=g0.get(z).programs;if(v!==void 0){if(v.forEach(function(d){$0.releaseProgram(d)}),z.isShaderMaterial||z.isNodeMaterial)$0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,v,d,p,m,O0){if(v===null)v=QJ;let C0=m.isMesh&&m.matrixWorld.determinantAffine()<0,R0=mX(z,v,d,p,m);F0.setMaterial(p,C0);let k0=d.index,b0=1;if(p.wireframe===!0){if(k0=I.getWireframeAttribute(d),k0===void 0)return;b0=2}let u0=d.drawRange,ZJ=d.attributes.position,T0=u0.start*b0,$J=(u0.start+u0.count)*b0;if(O0!==null)T0=Math.max(T0,O0.start*b0),$J=Math.min($J,(O0.start+O0.count)*b0);if(k0!==null)T0=Math.max(T0,0),$J=Math.min($J,k0.count);else if(ZJ!==void 0&&ZJ!==null)T0=Math.max(T0,0),$J=Math.min($J,ZJ.count);let PJ=$J-T0;if(PJ<0||PJ===1/0)return;X0.setup(m,p,R0,d,k0);let DJ,EJ=T;if(k0!==null)DJ=_.get(k0),EJ=s,EJ.setIndex(DJ);if(m.isMesh)if(p.wireframe===!0)F0.setLineWidth(p.wireframeLinewidth*XJ()),EJ.setMode(y.LINES);else EJ.setMode(y.TRIANGLES);else if(m.isLine){let mJ=p.linewidth;if(mJ===void 0)mJ=1;if(F0.setLineWidth(mJ*XJ()),m.isLineSegments)EJ.setMode(y.LINES);else if(m.isLineLoop)EJ.setMode(y.LINE_LOOP);else EJ.setMode(y.LINE_STRIP)}else if(m.isPoints)EJ.setMode(y.POINTS);else if(m.isSprite)EJ.setMode(y.TRIANGLES);if(m.isBatchedMesh)if(!i0.get("WEBGL_multi_draw")){let{_multiDrawStarts:mJ,_multiDrawCounts:_0,_multiDrawCount:aJ}=m,YJ=k0?_.get(k0).bytesPerElement:1,M9=g0.get(p).currentProgram.getUniforms();for(let lJ=0;lJ<aJ;lJ++)M9.setValue(y,"_gl_DrawID",lJ),EJ.render(mJ[lJ]/YJ,_0[lJ])}else EJ.renderMultiDraw(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount);else if(m.isInstancedMesh)EJ.renderInstances(T0,PJ,m.count);else if(d.isInstancedBufferGeometry){let mJ=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,_0=Math.min(d.instanceCount,mJ);EJ.renderInstances(T0,PJ,_0)}else EJ.render(T0,PJ)};function K8(z,v,d,p){if(w!==null&&z.isNodeMaterial)w.setObject(p,z);if(Y0===!0)c.setState(z,d,!1);if(z.transparent===!0&&z.side===AJ&&z.forceSinglePass===!1)z.side=cJ,z.needsUpdate=!0,C7(z,v,p),z.side=F7,z.needsUpdate=!0,C7(z,v,p),z.side=AJ;else C7(z,v,p)}this.compile=function(z,v,d=null){if(d===null)d=z;if(w!==null)w.renderStart(z,v,d);if(P=D0.get(d),P.init(v),R.push(P),d.traverseVisible(function(m){if(m.isLight&&m.layers.test(v.layers)){if(P.pushLight(m),m.castShadow)P.pushShadow(m)}}),z!==d)z.traverseVisible(function(m){if(m.isLight&&m.layers.test(v.layers)){if(P.pushLight(m),m.castShadow)P.pushShadow(m)}});if(P.setupLights(),w!==null)w.updateLights(P.state.lightsArray);if(q0=this.localClippingEnabled,Y0=c.init(this.clippingPlanes,q0),Y0===!0)c.setGlobalState(this.clippingPlanes,v);if(w!==null)a.render(P.state.shadowsArray,d,v);let p=new Set;if(z.traverse(function(m){if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite))return;let O0=m.material;if(O0)if(Array.isArray(O0))for(let C0=0;C0<O0.length;C0++){let R0=O0[C0];K8(R0,d,v,m),p.add(R0)}else K8(O0,d,v,m),p.add(O0)}),P=R.pop(),w!==null)w.renderEnd();return p},this.compileAsync=function(z,v,d=null){let p=this.compile(z,v,d);return new Promise((m)=>{function O0(){if(p.forEach(function(C0){let k0=g0.get(C0).currentProgram;if(k0===void 0||k0.isReady())p.delete(C0)}),p.size===0){m(z);return}setTimeout(O0,10)}if(i0.get("KHR_parallel_shader_compile")!==null)O0();else setTimeout(O0,10)})};let uQ=null;function gX(z){if(uQ)uQ(z)}function _Z(){R9.stop()}function AZ(){R9.start()}let R9=new tH;if(R9.setAnimationLoop(gX),typeof self<"u")R9.setContext(self);this.setAnimationLoop=function(z){uQ=z,P0.setAnimationLoop(z),z===null?R9.stop():R9.start()},P0.addEventListener("sessionstart",_Z),P0.addEventListener("sessionend",AZ),this.render=function(z,v){if(v!==void 0&&v.isCamera!==!0){p0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;if(w!==null)w.renderStart(z,v);let d=P0.enabled===!0&&P0.isPresenting===!0,p=B!==null&&(j===null||d)&&B.begin(A,j);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(P0.enabled===!0&&P0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(P0.cameraAutoUpdate===!0)P0.updateCamera(v);v=P0.getCamera()}if(z.isScene===!0)z.onBeforeRender(A,z,v,j);if(P=D0.get(z,R.length),P.init(v),P.state.textureUnits=n0.getTextureUnits(),R.push(P),z0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)K0.setFromArrayCamera(v);else t.setFromProjectionMatrix(z0,LW,v.reversedDepth);if(q0=this.localClippingEnabled,Y0=c.init(this.clippingPlanes,q0),L=U0.get(z,C.length),L.init(),C.push(L),this.info.render.frame++,P0.enabled===!0&&P0.isPresenting===!0){let C0=A.xr.getDepthSensingMesh();if(C0!==null)cQ(C0,v,-1/0,A.sortObjects)}if(cQ(z,v,0,A.sortObjects),L.finish(),w!==null)w.updateLights(P.state.lightsArray);if(A.sortObjects===!0)L.sort(H0,x0);if(e0=P0.enabled===!1||P0.isPresenting===!1||P0.hasDepthSensing()===!1,e0)N0.addToRenderList(L,z);if(this.info.autoReset===!0)this.info.reset();if(Y0===!0)c.beginShadows();let m=P.state.shadowsArray;if(a.render(m,z,v),Y0===!0)c.endShadows();if((p&&B.hasRenderPass())===!1){let{opaque:C0,transmissive:R0}=L;if(P.setupLights(),v.isArrayCamera){let k0=v.cameras;if(R0.length>0)for(let b0=0,u0=k0.length;b0<u0;b0++){let ZJ=k0[b0];wZ(C0,R0,z,ZJ)}if(e0)N0.render(z);for(let b0=0,u0=k0.length;b0<u0;b0++){let ZJ=k0[b0];TZ(L,z,ZJ,ZJ.viewport)}}else{if(R0.length>0)wZ(C0,R0,z,v);if(e0)N0.render(z);TZ(L,z,v)}}if(j!==null&&r===0)n0.updateMultisampleRenderTarget(j),n0.updateRenderTargetMipmap(j);if(p)B.end(A);if(z.isScene===!0)z.onAfterRender(A,z,v);if(X0.resetDefaultState(),n=-1,l=null,R.pop(),R.length>0){if(P=R[R.length-1],n0.setTextureUnits(P.state.textureUnits),Y0===!0)c.setGlobalState(A.clippingPlanes,P.state.camera)}else P=null;if(C.pop(),C.length>0)L=C[C.length-1];else L=null;if(w!==null)w.renderEnd()};function cQ(z,v,d,p){if(z.visible===!1)return;if(z.layers.test(v.layers)){if(z.isGroup)d=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(v)}else if(z.isLight){if(P.pushLight(z),z.castShadow)P.pushShadow(z)}else if(z.isSprite){let C0=v.isArrayCamera?K0:t;if(!z.frustumCulled||z.intersectsFrustum(C0)){if(p)v0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(z0);let R0=g.update(z),k0=z.material;if(k0.visible)L.push(z,R0,k0,d,v0.z,null,v)}}else if(z.isMesh||z.isLine||z.isPoints){let C0=v.isArrayCamera?K0:t;if(!z.frustumCulled||z.intersectsFrustum(C0)){let R0=g.update(z),k0=z.material;if(p){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();v0.copy(z.boundingSphere.center)}else{if(R0.boundingSphere===null)R0.computeBoundingSphere();v0.copy(R0.boundingSphere.center)}v0.applyMatrix4(z.matrixWorld).applyMatrix4(z0)}if(Array.isArray(k0)){let b0=R0.groups;for(let u0=0,ZJ=b0.length;u0<ZJ;u0++){let T0=b0[u0],$J=k0[T0.materialIndex];if($J&&$J.visible)L.push(z,R0,$J,d,v0.z,T0,v)}}else if(k0.visible)L.push(z,R0,k0,d,v0.z,null,v)}}}let O0=z.children;for(let C0=0,R0=O0.length;C0<R0;C0++)cQ(O0[C0],v,d,p)}function TZ(z,v,d,p){let{opaque:m,transmissive:O0,transparent:C0}=z;if(P.setupLightsView(d),Y0===!0)c.setGlobalState(A.clippingPlanes,d);if(p)F0.viewport(i.copy(p));if(m.length>0)O6(m,v,d);if(O0.length>0)O6(O0,v,d);if(C0.length>0)O6(C0,v,d);F0.buffers.depth.setTest(!0),F0.buffers.depth.setMask(!0),F0.buffers.color.setMask(!0),F0.setPolygonOffset(!1)}function wZ(z,v,d,p){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[p.id]===void 0){let T0=i0.has("EXT_color_buffer_half_float")||i0.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[p.id]=new nJ(1,1,{generateMipmaps:!0,type:T0?G8:k8,minFilter:X9,samples:Math.max(4,_J.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:KJ.workingColorSpace})}let O0=P.state.transmissionRenderTarget[p.id],C0=p.viewport||i;O0.setSize(C0.z*A.transmissionResolutionScale,C0.w*A.transmissionResolutionScale);let R0=A.getRenderTarget(),k0=A.getActiveCubeFace(),b0=A.getActiveMipmapLevel();if(A.setRenderTarget(O0),A.getClearColor(o),Q0=A.getClearAlpha(),Q0<1)A.setClearColor(16777215,0.5);if(A.clear(),e0)N0.render(d);let u0=A.toneMapping;A.toneMapping=S8;let ZJ=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(P.setupLightsView(p),Y0===!0)c.setGlobalState(A.clippingPlanes,p);if(O6(z,d,p),n0.updateMultisampleRenderTarget(O0),n0.updateRenderTargetMipmap(O0),i0.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let $J=0,PJ=v.length;$J<PJ;$J++){let DJ=v[$J],{object:EJ,geometry:mJ,material:_0,group:aJ}=DJ;if(_0.side===AJ&&EJ.layers.test(p.layers)){let YJ=_0.side;_0.side=cJ,_0.needsUpdate=!0,SZ(EJ,d,p,mJ,_0,aJ),_0.side=YJ,_0.needsUpdate=!0,T0=!0}}if(T0===!0)n0.updateMultisampleRenderTarget(O0),n0.updateRenderTargetMipmap(O0)}if(A.setRenderTarget(R0,k0,b0),A.setClearColor(o,Q0),ZJ!==void 0)p.viewport=ZJ;A.toneMapping=u0}function O6(z,v,d){let p=v.isScene===!0?v.overrideMaterial:null;for(let m=0,O0=z.length;m<O0;m++){let C0=z[m],{object:R0,geometry:k0,group:b0}=C0,u0=C0.material;if(u0.allowOverride===!0&&p!==null)u0=p;if(R0.layers.test(d.layers))SZ(R0,v,d,k0,u0,b0)}}function SZ(z,v,d,p,m,O0){if(w!==null&&m.isNodeMaterial)w.setObject(z,m);if(z.onBeforeRender(A,v,d,p,m,O0),z.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),m.onBeforeRender(A,v,d,p,z,O0),m.transparent===!0&&m.side===AJ&&m.forceSinglePass===!1)m.side=cJ,m.needsUpdate=!0,A.renderBufferDirect(d,v,p,m,z,O0),m.side=F7,m.needsUpdate=!0,A.renderBufferDirect(d,v,p,m,z,O0),m.side=AJ;else A.renderBufferDirect(d,v,p,m,z,O0);z.onAfterRender(A,v,d,p,m,O0)}function jZ(z){let v=0;for(let d of z)if(d.texture!==null)v++;return v}function C7(z,v,d){if(v.isScene!==!0)v=QJ;let p=g0.get(z),m=P.state.lights,O0=P.state.shadowsArray,C0=m.state.version,R0=$0.getParameters(z,m.state,O0,v,d,P.state.lightProbeGridArray),k0=$0.getProgramCacheKey(R0),b0=p.programs;p.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?v.environment:null,p.fog=v.fog;let u0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(p.envMap=jJ.get(z.envMap||p.environment,u0),p.envMapRotation=p.environment!==null&&z.envMap===null?v.environmentRotation:z.envMapRotation,b0===void 0)z.addEventListener("dispose",L0),b0=new Map,p.programs=b0,p.programVariants=new Map;let ZJ=b0.get(k0);if(ZJ!==void 0){if(p.currentProgram===ZJ&&p.lightsStateVersion===C0)return yZ(z,R0),ZJ}else{if(R0.uniforms=$0.getUniforms(z),w!==null&&z.isNodeMaterial)w.build(z,d,R0);z.onBeforeCompile(R0,A),ZJ=$0.acquireProgram(R0,k0),b0.set(k0,ZJ),p.uniforms=R0.uniforms}let T0=p.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)T0.clippingPlanes=c.uniform;if(yZ(z,R0),p.needsLights=dX(z),p.lightsStateVersion=C0,p.needsLights)T0.ambientLightColor.value=m.state.ambient,T0.sunLights.value=m.state.sun,T0.sunLightShadows.value=m.state.sunShadow,T0.directionalLights.value=m.state.directional,T0.directionalLightShadows.value=m.state.directionalShadow,T0.spotLights.value=m.state.spot,T0.spotLightShadows.value=m.state.spotShadow,T0.rectAreaLights.value=m.state.rectArea,T0.ltc_1.value=m.state.rectAreaLTC1,T0.ltc_2.value=m.state.rectAreaLTC2,T0.pointLights.value=m.state.point,T0.pointLightShadows.value=m.state.pointShadow,T0.hemisphereLights.value=m.state.hemi,T0.sunShadowMatrix.value=m.state.sunShadowMatrix,T0.sunShadowCascade.value=m.state.sunShadowCascade,T0.directionalShadowMatrix.value=m.state.directionalShadowMatrix,T0.spotLightMatrix.value=m.state.spotLightMatrix,T0.spotLightMap.value=m.state.spotLightMap,T0.pointShadowMatrix.value=m.state.pointShadowMatrix;return p.numLightProbeGrids=jZ(P.state.lightProbeGridArray),p.currentProgram=ZJ,p.uniformsList=null,ZJ}function pX(z,v,d,p,m){let O0=g0.get(z),C0=O0.currentProgram.id+","+p+","+m,R0=O0.programVariants.get(C0);if(R0===void 0)R0=C7(z,v,d),O0.programVariants.set(C0,R0);else O0.currentProgram=R0,O0.uniformsList=null,O0.outputColorSpace=p,O0.toneMapping=m;return R0}function vZ(z){if(z.uniformsList===null){let v=z.currentProgram.getUniforms();z.uniformsList=G6.seqWithValue(v.seq,z.uniforms)}return z.uniformsList}function yZ(z,v){let d=g0.get(z);d.outputColorSpace=v.outputColorSpace,d.batching=v.batching,d.batchingColor=v.batchingColor,d.instancing=v.instancing,d.instancingColor=v.instancingColor,d.instancingMorph=v.instancingMorph,d.skinning=v.skinning,d.morphTargets=v.morphTargets,d.morphNormals=v.morphNormals,d.morphColors=v.morphColors,d.morphTargetsCount=v.morphTargetsCount,d.numClippingPlanes=v.numClippingPlanes,d.numIntersection=v.numClipIntersection,d.vertexAlphas=v.vertexAlphas,d.vertexTangents=v.vertexTangents,d.toneMapping=v.toneMapping}function mX(z,v,d,p,m){if(v.isScene!==!0)v=QJ;n0.resetTextureUnits();let O0=v.fog,C0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?v.environment:null,R0=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:KJ.workingColorSpace,k0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,b0=jJ.get(p.envMap||C0,k0),u0=p.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,ZJ=!!d.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),T0=!!d.morphAttributes.position,$J=!!d.morphAttributes.normal,PJ=!!d.morphAttributes.color,DJ=S8;if(p.toneMapped){if(j===null||j.isXRRenderTarget===!0)DJ=A.toneMapping}let EJ=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,mJ=EJ!==void 0?EJ.length:0,_0=g0.get(p),aJ=P.state.lights;if(Y0===!0){if(q0===!0||z!==l){let RJ=z===l&&p.id===n;c.setState(p,z,RJ)}}let YJ=!1,M9=!1;if(p.version===_0.__version){if(_0.needsLights&&_0.lightsStateVersion!==aJ.state.version)YJ=!0;else if(m.isBatchedMesh&&_0.batching===!1)YJ=!0;else if(!m.isBatchedMesh&&_0.batching===!0)YJ=!0;else if(m.isBatchedMesh&&_0.batchingColor===!0&&m._colorsTexture===null)YJ=!0;else if(m.isBatchedMesh&&_0.batchingColor===!1&&m._colorsTexture!==null)YJ=!0;else if(m.isInstancedMesh&&_0.instancing===!1)YJ=!0;else if(!m.isInstancedMesh&&_0.instancing===!0)YJ=!0;else if(m.isSkinnedMesh&&_0.skinning===!1)YJ=!0;else if(!m.isSkinnedMesh&&_0.skinning===!0)YJ=!0;else if(m.isInstancedMesh&&_0.instancingColor===!0&&m.instanceColor===null)YJ=!0;else if(m.isInstancedMesh&&_0.instancingColor===!1&&m.instanceColor!==null)YJ=!0;else if(m.isInstancedMesh&&_0.instancingMorph===!0&&m.morphTexture===null)YJ=!0;else if(m.isInstancedMesh&&_0.instancingMorph===!1&&m.morphTexture!==null)YJ=!0;else if(_0.envMap!==b0)YJ=!0;else if(p.fog===!0&&_0.fog!==O0)YJ=!0;else if(_0.numClippingPlanes!==void 0&&(_0.numClippingPlanes!==c.numPlanes||_0.numIntersection!==c.numIntersection))YJ=!0;else if(_0.vertexAlphas!==u0)YJ=!0;else if(_0.vertexTangents!==ZJ)YJ=!0;else if(_0.morphTargets!==T0)YJ=!0;else if(_0.morphNormals!==$J)YJ=!0;else if(_0.morphColors!==PJ)YJ=!0;else if(_0.morphTargetsCount!==mJ)YJ=!0;else if(_0.numLightProbeGrids!==jZ(P.state.lightProbeGridArray))YJ=!0;else if(_0.outputColorSpace!==R0||_0.toneMapping!==DJ)M9=!0}else YJ=!0,_0.__version=p.version;let lJ=_0.currentProgram;if(YJ===!0||M9===!0){if(lJ=M9===!0?pX(p,v,m,R0,DJ):C7(p,v,m),w&&p.isNodeMaterial)w.onUpdateProgram(p,lJ,_0)}let R6=!1,J9=!1,L9=!1,HJ=lJ.getUniforms(),hJ=_0.uniforms;if(F0.useProgram(lJ.program))R6=!0,J9=!0,L9=!0;if(p.id!==n)n=p.id,J9=!0;if(R6||l!==z){if(F0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();HJ.setValue(y,"projectionMatrix",z.projectionMatrix),HJ.setValue(y,"viewMatrix",z.matrixWorldInverse);let vJ=HJ.map.cameraPosition;if(vJ!==void 0)vJ.setValue(y,S0.setFromMatrixPosition(z.matrixWorld));if(_J.logarithmicDepthBuffer)HJ.setValue(y,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)HJ.setValue(y,"isOrthographic",z.isOrthographicCamera===!0);if(l!==z)l=z,J9=!0,L9=!0}if(_0.needsLights){if(aJ.state.sunShadowMap.length>0)HJ.setValue(y,"sunShadowMap",aJ.state.sunShadowMap,n0);if(aJ.state.directionalShadowMap.length>0)HJ.setValue(y,"directionalShadowMap",aJ.state.directionalShadowMap,n0);if(aJ.state.spotShadowMap.length>0)HJ.setValue(y,"spotShadowMap",aJ.state.spotShadowMap,n0);if(aJ.state.pointShadowMap.length>0)HJ.setValue(y,"pointShadowMap",aJ.state.pointShadowMap,n0)}if(m.isSkinnedMesh){HJ.setOptional(y,m,"bindMatrix"),HJ.setOptional(y,m,"bindMatrixInverse");let RJ=m.skeleton;if(RJ){if(RJ.boneTexture===null)RJ.computeBoneTexture();HJ.setValue(y,"boneTexture",RJ.boneTexture,n0)}}if(m.isBatchedMesh){if(HJ.setOptional(y,m,"batchingTexture"),HJ.setValue(y,"batchingTexture",m._matricesTexture,n0),HJ.setOptional(y,m,"batchingIdTexture"),HJ.setValue(y,"batchingIdTexture",m._indirectTexture,n0),HJ.setOptional(y,m,"batchingColorTexture"),m._colorsTexture!==null)HJ.setValue(y,"batchingColorTexture",m._colorsTexture,n0)}let O8=d.morphAttributes;if(O8.position!==void 0||O8.normal!==void 0||O8.color!==void 0)h0.update(m,d,lJ);if(J9||_0.receiveShadow!==m.receiveShadow)_0.receiveShadow=m.receiveShadow,HJ.setValue(y,"receiveShadow",m.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&v.environment!==null)hJ.envMapIntensity.value=v.environmentIntensity;if(hJ.dfgLUT!==void 0)hJ.dfgLUT.value=X1();if(J9){if(HJ.setValue(y,"toneMappingExposure",A.toneMappingExposure),_0.needsLights)lX(hJ,L9);if(O0&&p.fog===!0)e.refreshFogUniforms(hJ,O0);if(e.refreshMaterialUniforms(hJ,p,A0,w0,P.state.transmissionRenderTarget[z.id]),_0.needsLights&&_0.numLightProbeGrids>0){let RJ=k,vJ=0;for(let C8 of P.state.lightProbeGridArray){if(C8.texture===null)continue;RJ.textures[vJ]=C8.texture,RJ.min[vJ]=C8.boundingBox.min,RJ.max[vJ]=C8.boundingBox.max,RJ.resolution[vJ]=C8.resolution,RJ.intensity[vJ]=C8.intensity,vJ++}for(let C8 in RJ)RJ[C8].length=vJ;hJ.probesSH.value=RJ.textures,hJ.probesMin.value=RJ.min,hJ.probesMax.value=RJ.max,hJ.probesResolution.value=RJ.resolution,hJ.probesIntensity.value=RJ.intensity}G6.upload(y,vZ(_0),hJ,n0)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)G6.upload(y,vZ(_0),hJ,n0),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)HJ.setValue(y,"center",m.center);if(HJ.setValue(y,"modelViewMatrix",m.modelViewMatrix),HJ.setValue(y,"normalMatrix",m.normalMatrix),HJ.setValue(y,"modelMatrix",m.matrixWorld),p.uniformsGroups!==void 0){let RJ=p.uniformsGroups;for(let vJ=0,C8=RJ.length;vJ<C8;vJ++){let hZ=RJ[vJ];M0.update(hZ,lJ),M0.bind(hZ,lJ)}}return lJ}function lX(z,v){z.ambientLightColor.needsUpdate=v,z.sunLights.needsUpdate=v,z.sunLightShadows.needsUpdate=v,z.directionalLights.needsUpdate=v,z.directionalLightShadows.needsUpdate=v,z.pointLights.needsUpdate=v,z.pointLightShadows.needsUpdate=v,z.spotLights.needsUpdate=v,z.spotLightShadows.needsUpdate=v,z.rectAreaLights.needsUpdate=v,z.hemisphereLights.needsUpdate=v}function dX(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return r},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(z,v,d){let p=g0.get(z);if(p.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;g0.get(z.texture).__webglTexture=v,g0.get(z.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:d,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,v){let d=g0.get(z);d.__webglFramebuffer=v,d.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(z,v=0,d=0){j=z,u=v,r=d;let p=null,m=!1,O0=!1;if(z){let R0=g0.get(z);if(R0.__useDefaultFramebuffer!==void 0){F0.bindFramebuffer(y.FRAMEBUFFER,R0.__webglFramebuffer),i.copy(z.viewport),E0.copy(z.scissor),Z0=z.scissorTest,F0.viewport(i),F0.scissor(E0),F0.setScissorTest(Z0),n=-1;return}else if(R0.__webglFramebuffer===void 0)n0.setupRenderTarget(z);else if(R0.__hasExternalTextures)n0.rebindTextures(z,g0.get(z.texture).__webglTexture,g0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let u0=z.depthTexture;if(R0.__boundDepthTexture!==u0){if(u0!==null&&g0.has(u0)&&(z.width!==u0.image.width||z.height!==u0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");n0.setupDepthRenderbuffer(z)}}let k0=z.texture;if(k0.isData3DTexture||k0.isDataArrayTexture||k0.isCompressedArrayTexture)O0=!0;let b0=g0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(b0[v]))p=b0[v][d];else p=b0[v];m=!0}else if(z.samples>0&&n0.useMultisampledRTT(z)===!1)p=g0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(b0))p=b0[d];else p=b0;i.copy(z.viewport),E0.copy(z.scissor),Z0=z.scissorTest}else i.copy(d0).multiplyScalar(A0).round(),E0.copy(y0).multiplyScalar(A0).round(),Z0=t0;if(d!==0)p=x;if(F0.bindFramebuffer(y.FRAMEBUFFER,p))F0.drawBuffers(z,p);if(F0.viewport(i),F0.scissor(E0),F0.setScissorTest(Z0),m){let R0=g0.get(z.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,R0.__webglTexture,d)}else if(O0){let R0=v;for(let k0=0;k0<z.textures.length;k0++){let b0=g0.get(z.textures[k0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+k0,b0.__webglTexture,d,R0)}}else if(z!==null&&d!==0){let R0=g0.get(z.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,R0.__webglTexture,d)}n=-1};function fZ(z){let v=g0.get(z);if(v.__readFormat!==z.format||v.__readType!==z.type)v.__readFormat=z.format,v.__readType=z.type,v.__formatReadable=_J.textureFormatReadable(z.format),v.__typeReadable=_J.textureTypeReadable(z.type);return v}if(this.readRenderTargetPixels=function(z,v,d,p,m,O0,C0,R0=0){if(!(z&&z.isWebGLRenderTarget)){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k0=g0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&C0!==void 0)k0=k0[C0];if(Array.isArray(k0))k0=k0[0];if(k0){let b0=F0.getBoundFramebuffer(y.READ_FRAMEBUFFER);F0.bindFramebuffer(y.READ_FRAMEBUFFER,k0);try{let u0=z.textures[R0],ZJ=u0.format,T0=u0.type;if(z.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+R0);let $J=fZ(u0);if($J.__formatReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($J.__typeReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=z.width-p&&(d>=0&&d<=z.height-m))y.readPixels(v,d,p,m,J0.convert(ZJ),J0.convert(T0),O0)}finally{F0.bindFramebuffer(y.READ_FRAMEBUFFER,b0)}}},this.readRenderTargetPixelsAsync=async function(z,v,d,p,m,O0,C0,R0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k0=g0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&C0!==void 0)k0=k0[C0];if(Array.isArray(k0))k0=k0[0];if(k0)if(v>=0&&v<=z.width-p&&(d>=0&&d<=z.height-m)){let b0=F0.getBoundFramebuffer(y.READ_FRAMEBUFFER);F0.bindFramebuffer(y.READ_FRAMEBUFFER,k0);let u0=z.textures[R0],ZJ=u0.format,T0=u0.type;if(z.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+R0);let $J=fZ(u0);if($J.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($J.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let PJ=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,PJ),y.bufferData(y.PIXEL_PACK_BUFFER,O0.byteLength,y.STREAM_READ),y.readPixels(v,d,p,m,J0.convert(ZJ),J0.convert(T0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),F0.bindFramebuffer(y.READ_FRAMEBUFFER,b0);let DJ=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await FH(y,DJ,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,PJ),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,O0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(PJ),y.deleteSync(DJ),O0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,v=null,d=0){let p=Math.pow(2,-d),m=Math.floor(z.image.width*p),O0=Math.floor(z.image.height*p),C0=v!==null?v.x:0,R0=v!==null?v.y:0;n0.setTexture2D(z,0),F0.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,d,0,0,C0,R0,m,O0),F0.unbindTexture()},this.copyTextureToTexture=function(z,v,d=null,p=null,m=0,O0=0){let C0,R0,k0,b0,u0,ZJ,T0,$J,PJ,DJ=z.isCompressedTexture?z.mipmaps[O0]:z.image;if(d!==null)C0=d.max.x-d.min.x,R0=d.max.y-d.min.y,k0=d.isBox3?d.max.z-d.min.z:1,b0=d.min.x,u0=d.min.y,ZJ=d.isBox3?d.min.z:0;else{let HJ=Math.pow(2,-m);if(C0=Math.floor(z.width*HJ),R0=Math.floor(z.height*HJ),z.isDataArrayTexture)k0=DJ.depth;else if(z.isData3DTexture)k0=Math.floor(DJ.depth*HJ);else k0=1;b0=0,u0=0,ZJ=0}if(p!==null)T0=p.x,$J=p.y,PJ=p.z;else T0=0,$J=0,PJ=0;let EJ=J0.convert(v.format),mJ=J0.convert(v.type),_0;if(v.isData3DTexture)n0.setTexture3D(v,0),_0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)n0.setTexture2DArray(v,0),_0=y.TEXTURE_2D_ARRAY;else n0.setTexture2D(v,0),_0=y.TEXTURE_2D;F0.activeTexture(y.TEXTURE0),F0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),F0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),F0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let aJ=F0.getParameter(y.UNPACK_ROW_LENGTH),YJ=F0.getParameter(y.UNPACK_IMAGE_HEIGHT),M9=F0.getParameter(y.UNPACK_SKIP_PIXELS),lJ=F0.getParameter(y.UNPACK_SKIP_ROWS),R6=F0.getParameter(y.UNPACK_SKIP_IMAGES);F0.pixelStorei(y.UNPACK_ROW_LENGTH,DJ.width),F0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,DJ.height),F0.pixelStorei(y.UNPACK_SKIP_PIXELS,b0),F0.pixelStorei(y.UNPACK_SKIP_ROWS,u0),F0.pixelStorei(y.UNPACK_SKIP_IMAGES,ZJ);let J9=z.isDataArrayTexture||z.isData3DTexture,L9=v.isDataArrayTexture||v.isData3DTexture;if(z.isDepthTexture){let HJ=g0.get(z),hJ=g0.get(v),O8=g0.get(HJ.__renderTarget),RJ=g0.get(hJ.__renderTarget);F0.bindFramebuffer(y.READ_FRAMEBUFFER,O8.__webglFramebuffer),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,RJ.__webglFramebuffer);for(let vJ=0;vJ<k0;vJ++){if(J9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,g0.get(z).__webglTexture,m,ZJ+vJ),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,g0.get(v).__webglTexture,O0,PJ+vJ);y.blitFramebuffer(b0,u0,b0+C0,u0+R0,T0,$J,T0+C0,$J+R0,y.DEPTH_BUFFER_BIT,y.NEAREST)}F0.bindFramebuffer(y.READ_FRAMEBUFFER,null),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(m!==0||z.isRenderTargetTexture||g0.has(z)){let HJ=g0.get(z),hJ=g0.get(v);F0.bindFramebuffer(y.READ_FRAMEBUFFER,b),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,f);for(let O8=0;O8<k0;O8++){if(J9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,HJ.__webglTexture,m,ZJ+O8);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,HJ.__webglTexture,m);if(L9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,hJ.__webglTexture,O0,PJ+O8);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,hJ.__webglTexture,O0);if(m!==0)y.blitFramebuffer(b0,u0,b0+C0,u0+R0,T0,$J,T0+C0,$J+R0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(L9)y.copyTexSubImage3D(_0,O0,T0,$J,PJ+O8,b0,u0,C0,R0);else y.copyTexSubImage2D(_0,O0,T0,$J,b0,u0,C0,R0)}F0.bindFramebuffer(y.READ_FRAMEBUFFER,null),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(L9)if(z.isDataTexture||z.isData3DTexture)y.texSubImage3D(_0,O0,T0,$J,PJ,C0,R0,k0,EJ,mJ,DJ.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(_0,O0,T0,$J,PJ,DJ.width,DJ.height,k0,EJ,DJ.data);else y.texSubImage3D(_0,O0,T0,$J,PJ,C0,R0,k0,EJ,mJ,DJ);else if(z.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,O0,T0,$J,C0,R0,EJ,mJ,DJ.data);else if(z.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,O0,T0,$J,DJ.width,DJ.height,EJ,DJ.data);else y.texSubImage2D(y.TEXTURE_2D,O0,T0,$J,C0,R0,EJ,mJ,DJ);if(F0.pixelStorei(y.UNPACK_ROW_LENGTH,aJ),F0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,YJ),F0.pixelStorei(y.UNPACK_SKIP_PIXELS,M9),F0.pixelStorei(y.UNPACK_SKIP_ROWS,lJ),F0.pixelStorei(y.UNPACK_SKIP_IMAGES,R6),O0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(_0);F0.unbindTexture()},this.initRenderTarget=function(z){if(g0.get(z).__webglFramebuffer===void 0)n0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)n0.setTextureCube(z,0);else if(z.isData3DTexture)n0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)n0.setTexture2DArray(z,0);else n0.setTexture2D(z,0);F0.unbindTexture()},this.resetState=function(){u=0,r=0,j=null,F0.reset(),X0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return LW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=KJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=KJ._getUnpackColorSpace()}}var Y1="float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }",U1="varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function l9(J,Q,$,W,Z=0.8){let K=new LJ(new zJ(J+W*2,Q+W*2),new z8({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{size:{value:new W0(J,Q)},spread:{value:W},round:{value:$},dark:{value:Z}},vertexShader:U1,fragmentShader:`uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${Y1}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`}));return K.rotation.x=-Math.PI/2,K.position.y=0.003,K.renderOrder=-1,K}function kQ(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,512,512),Q.fillStyle="#fff";for(let E=0;E<4;E++)for(let G=0;G<4;G++)Q.fillRect(112+E*76,96+G*82,68,74);Q.strokeStyle=Q.fillStyle="rgba(0,0,0,.62)",Q.lineCap="round";let $=7,W=()=>($=$*16807%2147483647)/2147483647,Z=(E,G,F,D,M)=>{let O=E+Math.cos(F)*D,q=G+Math.sin(F)*D;if(Q.lineWidth=M,Q.beginPath(),Q.moveTo(E,G),Q.lineTo(O,q),Q.stroke(),M<1.6)return;for(let V=0;V<4;V++){let k=0.25+W()*0.65;Q.save(),Q.translate(E+(O-E)*k,G+(q-G)*k),Q.rotate(F+(W()-0.5)*2.4),Q.beginPath(),Q.ellipse(9,0,10,3.8,0,0,7),Q.fill(),Q.restore()}Z(O,q,F+0.1+W()*0.5,D*0.78,M*0.72),Z(O,q,F-0.2-W()*0.6,D*0.72,M*0.66)};Z(436,470,-2.2,86,6),Z(430,250,-2.7,62,4.5);let K=Q.getImageData(0,0,512,512),H=512,X=new Float32Array(H*H),Y=new Float32Array(H*H);for(let E=0;E<H*H;E++)X[E]=K.data[E*4];let U=(E,G,F,D,M)=>{for(let O=0;O<H;O++)for(let q=0;q<H;q++){let V=0;for(let k=-M;k<=M;k++)V+=E[Math.min(H-1,Math.max(0,O+D*k))*H+Math.min(H-1,Math.max(0,q+F*k))];G[O*H+q]=V/(2*M+1)}};for(let E of[3,2])U(X,Y,1,0,E),U(Y,X,0,1,E);for(let E=0;E<H*H;E++)K.data[E*4]=K.data[E*4+1]=K.data[E*4+2]=X[E];Q.putImageData(K,0,0);let N=new W8(J);return N.colorSpace=i8,N}function d9(J,Q,$){let W=J.onBeforeCompile;return J.onBeforeCompile=(Z)=>{W?.call(J,Z),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; float rough_ = 1.; float h_(vec2 p){ return fract(sin(dot(p, vec2(41.31, 289.17))) * 45758.5453); } float n_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + 1.), f.x), f.y); } float m_(vec2 p){ return n_(p) * .5 + n_(p * 2.03 + 7.) * .28 + n_(p * 4.1 + 3.) * .15 + n_(p * 8.3) * .07; }`).replace("#include <color_fragment>",`#include <color_fragment>
${Q}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rough_, .05, 1.);`)},J.customProgramCacheKey=()=>$,J}var IQ=(J,Q="at_.xz",{pores:$=0.16,depth:W=1}={})=>`
  vec2 p = ${Q}; float b = p.y / ${J.toFixed(2)} + 40.5, id = floor(b), in_ = fract(b), own_ = h_(vec2(id, 3.)); p.x += own_ * 31.; float px = max(length(dFdx(p)), length(dFdy(p)));
  float bend = m_(vec2(p.x * .34, p.y * .9 + own_ * 9.)) - .5, ring = m_(vec2(p.x * .22 + own_ * 5., (p.y + bend * .8) * 4.4)), line = sin((p.y + bend * 1.05 + own_ * 3.) * 26.) * .5 + .5, vein = smoothstep(.55, 1., line) * smoothstep(.35, .75, ring);
  float fibre = m_(vec2(p.x * .9, p.y * 96.)) * (1. - smoothstep(.006, .022, px)) + .5 * smoothstep(.006, .022, px), pore = smoothstep(.70, .96, n_(vec2(p.x * 13., p.y * 260.))) * smoothstep(.35, .7, n_(p * vec2(2., 9.))) * (1. - smoothstep(.0015, .0045, px));
  float light_ = .80 + ${W.toFixed(2)} * (.30 * (own_ - .5) + .46 * (ring - .5) - .17 * vein + .20 * (fibre - .5) - ${$.toFixed(2)} * pore); float seam = min(in_, 1. - in_) * ${J.toFixed(2)}; light_ *= mix(1., .36, (1. - smoothstep(.005, .011 + px, seam)));
  diffuseColor.rgb *= light_ * mix(vec3(1.08, .93, .76), vec3(1.02, 1.0, .96), own_ * .5 + ring * .5); rough_ = .84 + .4 * pore + .25 * (ring - .5) + .22 * (fibre - .5);`;function t8(J,Q,$,W,Z=Math.min($*0.32,0.02),K=10){let H=new v8,X=J/2-Z,Y=Q/2-Z;W=Math.max(0.001,W-Z),H.moveTo(-X+W,-Y),H.lineTo(X-W,-Y),H.absarc(X-W,-Y+W,W,-Math.PI/2,0),H.lineTo(X,Y-W),H.absarc(X-W,Y-W,W,0,Math.PI/2),H.lineTo(-X+W,Y),H.absarc(-X+W,Y-W,W,Math.PI/2,Math.PI),H.lineTo(-X,-Y+W),H.absarc(-X+W,-Y+W,W,Math.PI,Math.PI*1.5);let U=new $6(H,{depth:$-Z*2,bevelEnabled:!0,bevelThickness:Z,bevelSize:Z,bevelSegments:4,curveSegments:K});return U.translate(0,0,-$/2+Z),U}var P8=(J,Q,$=[0,0,0],W=[0,0,0])=>{let Z=new LJ(J,Q);return Z.position.set(...$),Z.rotation.set(...W),Z},u9=(J,Q=!0)=>{return J.castShadow=!0,J.receiveShadow=Q,J};class ZZ{constructor(){this.eye=new bJ,this.target=new nJ(512,512,{type:G8,generateMipmaps:!0,minFilter:X9,samples:4}),this.matrix=new qJ;let J=new VJ({color:4138776,roughness:0.58,metalness:0,envMapIntensity:0.35});J.onBeforeCompile=(Q)=>{Q.uniforms.mirror={value:this.target.texture},Q.uniforms.mirrored={value:this.matrix},Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrored; varying vec4 seenAt;`).replace("#include <fog_vertex>",`#include <fog_vertex>
seenAt = mirrored * modelMatrix * vec4(transformed, 1.);`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mirror; varying vec4 seenAt;`).replace("#include <opaque_fragment>",`
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); float all = 0.; for (int i = 0; i < 13; i++) { float k = float(i) - 6., w = exp(-k * k * .07); back += texture2D(mirror, m + vec2(k * .0009, k * .0034), 1.9).rgb * w; all += w; } back /= all;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`)},d9(J,IQ(1.9,"at_.xy",{pores:0.22}),"desk"),this.mesh=P8(new zJ(17,20),J,[0,0,6.6],[-Math.PI/2,0,0]),this.mesh.receiveShadow=!0}reflect(J,Q,$,W){let{eye:Z}=this,K=$.getWorldPosition(new S),H=$.getWorldDirection(new S);Z.position.set(K.x,-K.y,K.z),Z.up.set(0,-1,0),Z.lookAt(K.x+H.x,-(K.y+H.y),K.z+H.z),Z.updateMatrixWorld(),Z.near=$.near,Z.far=$.far,Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrix.elements[8]*=-1,Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),this.matrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1).multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse);for(let X of W)X.visible=!1;J.setRenderTarget(this.target),J.clear(),J.render(Q,Z),J.setRenderTarget(null);for(let X of W)X.visible=!0}}function MX(J){J.wrapS=J.wrapT=O7,J.repeat.set(2.6,1.3),J.anisotropy=4;let Q=P8(new zJ(22,11),new VJ({color:4934992,roughness:1,bumpMap:J,bumpScale:1.6,envMapIntensity:0.22}),[0,4.4,-3.3]);return Q.receiveShadow=!0,d9(Q.material,"float up_ = max(0., at_.y + 4.4); diffuseColor.rgb *= mix(.05, 1., 1. - exp(-up_ * 5.5)) * mix(.72, 1., smoothstep(0., 1.4, up_));","wall"),Q}function KZ(){let J=document.createElement("canvas");J.width=1000,J.height=664;let W=J.getContext("2d"),Z=document.createElement("canvas");for(let[H,X]of[["clientWidth",940],["clientHeight",604]])Object.defineProperty(Z,H,{value:X});new RX(Z).draw({day:0.06,soft:0.04}),W.fillStyle="#efece4",W.fillRect(0,0,1000,664),W.drawImage(Z,30,30,940,604),W.fillStyle="#fff",W.font="600 118px Georgia, serif",W.letterSpacing="-4px",W.shadowColor="rgb(20 20 50 / .5)",W.shadowBlur=26,W.fillText("Paris",72,168);let K=new W8(J);return K.colorSpace=U9,K.anisotropy=12,K}function LX(){let J=new IJ,Q=new VJ({color:6042146,roughness:0.66,metalness:0}),$=new VJ({color:12169892,roughness:0.95});J.add(u9(P8(t8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.012,0],[-Math.PI/2,0,0]))),J.add(u9(P8(t8(0.93,1.31,0.075,0.03,0.004),$,[0.012,0.058,0],[-Math.PI/2,0,0]))),J.add(u9(P8(t8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.105,0],[-Math.PI/2,0,0]))),J.add(l9(0.94,1.3,0.04,0.16)),J.add(P8(new I8(0.034,0.125,1.375),new VJ({color:856600,roughness:0.7}),[0.34,0.0605,0]));let W=KZ(),Z=u9(P8(new I8(0.78,0.006,0.518),[$,$,new VJ({map:W,roughness:0.7,color:13224393}),$,$,$],[0.05,0.1195,0.02],[0,0.32,0]));return J.add(Z),J}function VX(){let J=new IJ,Q=new NJ({color:10132900,metalness:1,roughness:0.38,envMapIntensity:1.1}),$=new NJ({color:1382172,roughness:0.5,clearcoat:0.3,clearcoatRoughness:0.3}),Z=(N,E=72)=>new E9([...N].reverse().map((G)=>new W0(...G)),E);J.add(u9(P8(Z([[0,0.062],[0.36,0.062],[0.385,0.055],[0.4,0.038],[0.4,0.01],[0.392,0],[0,0]]),Q,[0,0,-0.2])));let K=l9(0.74,0.74,0.37,0.22);K.position.z=-0.2,J.add(K);let H=new Q6([[0,0.04,-0.36],[0,0.34,-0.385],[0,0.74,-0.345],[0,0.985,-0.225],[0,1.015,-0.12]].map((N)=>new S(...N)));J.add(u9(P8(new Z6(H,48,0.034,16),Q)));let X=new IJ;X.position.set(0,0.985,0),X.rotation.x=-0.235;let Y=(N,E,G,F,D=0.012)=>{let M=u9(P8(Z([[0,E],[N-D,E],[N,E-D],[N,D],[N-D,0],[0,0]]),F));M.rotation.x=Math.PI/2,M.position.z=G,X.add(M)};Y(0.31,0.06,-0.118,Q),Y(0.282,0.012,-0.06,$,0.004);let U=P8(new a8(0.206,0.236,64),new NJ({color:13159636,metalness:0.9,roughness:0.3}),[0,0,-0.0465]);return X.add(U),J.add(X),J}function kX(J,Q=!1){let $=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},X=J[0].morphTargetsRelative,Y=new MJ;Y.morphTargetsRelative=X;let U=0;for(let N=0;N<J.length;++N){let E=J[N],G=0,F=0;if($!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in E.attributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(K[D]===void 0)K[D]=[];K[D].push(E.attributes[D]),G++}if(G!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(X!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in E.morphAttributes){if(!Z.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[D].length!==J[0].morphAttributes[D].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have the same number of morph targets for the "'+D+'" morph attribute.'),null;if(H[D]===void 0)H[D]=[];H[D].push(E.morphAttributes[D]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let D;if($)D=E.index.count;else if(E.attributes.position!==void 0)D=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;Y.addGroup(U,D,N),U+=D}}if($){let N=0,E=[];for(let G=0;G<J.length;++G){let F=J[G].index;for(let D=0;D<F.count;++D)E.push(F.getX(D)+N);N+=J[G].attributes.position.count}Y.setIndex(E)}for(let N in K){let E=BX(K[N]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;Y.setAttribute(N,E)}for(let N in H){let E=H[N][0].length;if(E===0)continue;Y.morphAttributes=Y.morphAttributes||{},Y.morphAttributes[N]=[];for(let G=0;G<E;++G){let F=[];for(let M=0;M<H[N].length;++M)F.push(H[N][M][G]);let D=BX(F);if(!D)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;Y.morphAttributes[N].push(D)}}return Y}function BX(J){let Q,$,W,Z=-1,K=0;for(let U=0;U<J.length;++U){let N=J[U];if(Q===void 0)Q=N.array.constructor;if(Q!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=N.itemSize;if($!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=N.normalized;if(W!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let E=N.isInterleavedBufferAttribute?U8:N.gpuType;if(Z===-1)Z=E;if(Z!==E)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=N.count*$}let H=new Q(K),X=new B8(H,$,W),Y=0;for(let U=0;U<J.length;++U){let N=J[U];if(N.isInterleavedBufferAttribute){let E=Y/$;for(let G=0,F=N.count;G<F;G++)for(let D=0;D<$;D++){let M=N.getComponent(G,D);X.setComponent(G+E,D,M)}}else H.set(N.array,Y);Y+=N.count*$}if(Z!==void 0)X.gpuType=Z;return X}var G1=new Float64Array(1),sD=new Int32Array(G1.buffer);var f0=0.011;function iJ(J,Q,$,{corner:W=18,edge:Z=1,front:K=Z,circle:H=!1}={}){let X=Math.min(H?$:$*1.16,J/2,Q/2),Y=H?2:2.32,U=J/2,N=Q/2,E=[],G=(D,M,O)=>{for(let q=1;q<=O;q++)E.push([D[0]+(M[0]-D[0])*q/(O+1),D[1]+(M[1]-D[1])*q/(O+1)])},F=(D,M,O,q,V)=>{for(let k=0;k<=W;k++){let L=k/W*Math.PI/2,P=Math.pow(Math.abs(Math.cos(L)),2/Y),C=Math.pow(Math.abs(Math.sin(L)),2/Y),[R,B]=V?[C,P]:[P,C];E.push([D+O*X*R,M+q*X*B])}};return F(U-X,-N+X,1,-1,!0),G([U,-N+X],[U,N-X],Z),F(U-X,N-X,1,1,!1),G([U-X,N],[-U+X,N],Z),F(-U+X,N-X,-1,1,!0),G([-U,N-X],[-U,-N+X],Z),F(-U+X,-N+X,-1,-1,!1),G([-U+X,-N],[U-X,-N],K),E}function h8(J,Q,$,W,Z={}){let{dent:K}=Z,H=W.map((X)=>{let Y=[],U=[],N=X.map(([F,D])=>iJ(J-F*2,Q-F*2,Math.max(0.05,$-F),Z).map(([M,O])=>[M,K?K(M,O,D):O,D])),E=N[0].length;for(let F of N)for(let D of F)Y.push(...D);for(let F=0;F+1<N.length;F++)for(let D=0;D<E;D++){let M=F*E+D,O=F*E+(D+1)%E;U.push(M,O,M+E,O,O+E,M+E)}let G=new MJ;return G.setAttribute("position",new l0(Y,3)),G.setIndex(U),G.computeVertexNormals(),G.setAttribute("uv",new l0(new Float32Array(Y.length/3*2),2)),G.toNonIndexed()});return Z8(H)}function rJ(J,Q,$=[],W=!1){let Z=new v8(J.map(([H,X])=>new W0(H,X)));for(let H of $)Z.holes.push(new E7(H.map(([X,Y])=>new W0(X,Y))));let K=new h9(Z);if(W){let H=K.index.array;for(let X=0;X<H.length;X+=3)[H[X],H[X+1]]=[H[X+1],H[X]];K.computeVertexNormals()}return K.translate(0,0,Q),K.toNonIndexed()}var HZ=(J,Q,$)=>J.map(([W,Z])=>[W+Q,Z+$]);function Z8(J){let Q=kX(J.map(($)=>{$=$.index?$.toNonIndexed():$;for(let W of Object.keys($.attributes))if(!["position","normal","uv"].includes(W))$.deleteAttribute(W);return $}));for(let $ of J)$.dispose();return Q}var D9=(J,Q,$=1,W=7,Z=1)=>Array.from({length:W+1},(K,H)=>{let X=H/W*Math.PI/2;return[J*(1-Math.cos(X)),Q-$*J*Z*(1-Math.sin(X))]});function c9(J,Q,$,W,Z,K){return Z8([h8(J,Q,$,[[[0,0],[0,W-Z]],D9(Z,W,1,4)],K),rJ(iJ(J-Z*2,Q-Z*2,Math.max(0.05,$-Z),K),W)])}var b8=312.6,e8=221.2,O9=12.5,BJ=11.2,N6=1.3,E6={w:302.4,h:196.4},pJ={w:277.4,h:114.2,back:20.5},I7={w:130,h:80.5,front:3.4},n9=e8/2-pJ.back-pJ.h/2,IX=-e8/2+I7.front+I7.h/2,oJ=(J,Q,$=!1,W=!0)=>{J.scale(f0,f0,f0);let Z=new LJ(J,Q);return Z.castShadow=$,Z.receiveShadow=W,Z};function UZ(J=256,Q=150,$=215){let W=document.createElement("canvas");W.width=W.height=J;let Z=W.getContext("2d"),K=Z.createImageData(J,J),H=7,X=()=>(H=H*16807%2147483647)/2147483647;for(let U=0;U<K.data.length;U+=4)K.data[U]=K.data[U+1]=K.data[U+2]=Q+($-Q)*(X()+X())/2,K.data[U+3]=255;Z.putImageData(K,0,0);let Y=new W8(W);return Y.wrapS=Y.wrapT=O7,Y}var XZ=19.05,YZ=18.95,zQ=2.6,N1=[["esc*1.5","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","touch"],["~|`","!|1","@|2","#|3","$|4","%|5","^|6","&|7","*|8","(|9",")|0","_|-","+|=","delete*1.5"],["tab*1.5",..."QWERTYUIOP","{|[","}|]","||\\"],["caps lock*1.75",..."ASDFGHJKL",":|;",`"|'`,"return*1.75"],["shift*2.25",..."ZXCVBNM","<|,",">|.","?|/","shift*2.25"],["fn","control","option","command*1.25","space*5","command*1.25","option","left","updown","right"]];function E1(){let J=[],Q=[],$=pJ.h/2-(pJ.h-(YZ*6-zQ))/2,W=-(XZ*14.5-zQ)/2,Z=(K,H,X,Y)=>{let U=c9(X,Y,1.7,1.25,0.28,{corner:4});U.translate(K,H,0),Q.push(U)};return N1.forEach((K,H)=>{let X=W,Y=$-H*YZ,U=YZ-zQ;for(let N of K){let[E,G="1"]=N.length>1&&/\*[\d.]+$/.test(N)?N.split(/\*(?=[\d.]+$)/):[N],F=XZ*+G-zQ,D=X+F/2;if(E==="updown"){let M=(U-0.9)/2;Z(D,Y-M/2,F,M),Z(D,Y-U+M/2,F,M),J.push(["up",D,Y-M/2,F,M],["down",D,Y-U+M/2,F,M])}else if(E==="left"||E==="right"){let M=(U-0.9)/2;Z(D,Y-U+M/2,F,M),J.push([E,D,Y-U+M/2,F,M])}else Z(D,Y-U/2,F,U),J.push([E,D,Y-U/2,F,U,X<0?"left":"right"]);X+=XZ*+G}}),{tops:J,body:Z8(Q)}}function q1(J){let Q=document.createElement("canvas"),$=4096/pJ.w;Q.width=4096,Q.height=Math.round(pJ.h*$);let W=Q.getContext("2d");W.scale($,$),W.translate(pJ.w/2,pJ.h/2),W.fillStyle=W.strokeStyle="#fff",W.lineCap=W.lineJoin="round",W.textBaseline="middle";let Z=(G,F=400)=>W.font=`${F} ${G}px "SF Pro Text", -apple-system, "Helvetica Neue", Inter, sans-serif`,K=(G,F,D,M,O,q="center")=>{Z(M,O),W.textAlign=q,W.fillText(G,F,D)},H=(G,F,D,M=1,O=!1,q=0.32)=>{W.save(),W.translate(F,D),W.scale(M,M),W.lineWidth=q/M;let V=new Path2D(G);O?W.fill(V):W.stroke(V),W.restore()},X=(G,F,D,M)=>{W.lineWidth=0.32,W.beginPath(),W.arc(G,F,D,0,7),W.stroke();for(let O=0;O<8;O++){let q=O*Math.PI/4;W.beginPath(),W.moveTo(G+Math.cos(q)*(D+0.55),F+Math.sin(q)*(D+0.55)),W.lineTo(G+Math.cos(q)*(D+0.55+M),F+Math.sin(q)*(D+0.55+M)),W.stroke()}},Y=(G,F,D)=>{H("M-2 -.7H-1L.3 -1.8V1.8L-1 .7H-2Z",G-0.6,F,1,!0);for(let M=0;M<D;M++)W.lineWidth=0.32,W.beginPath(),W.arc(G-0.2,F,1.2+M*0.85,-0.75,0.75),W.stroke()},U={F1:(G,F)=>X(G,F,0.75,0.28),F2:(G,F)=>X(G,F,1,0.6),F3:(G,F)=>{W.lineWidth=0.3;for(let[D,M,O,q]of[[-2.2,-1.4,1.7,1.2],[-0.1,-1.4,2.3,1.2],[-2.2,0.3,2.3,1.2],[0.5,0.3,1.7,1.2]])W.strokeRect(G+D,F+M,O,q)},F4:(G,F)=>{W.lineWidth=0.36,W.beginPath(),W.arc(G-0.3,F-0.3,1.25,0,7),W.moveTo(G+0.65,F+0.65),W.lineTo(G+1.7,F+1.7),W.stroke()},F5:(G,F)=>{H("M-.7 -1.1A.7 .7 0 0 1 .7 -1.1V.1A.7 .7 0 0 1 -.7 .1Z",G,F-0.5,1),H("M-1.4 0A1.4 1.4 0 0 0 1.4 0M0 1.4V2.1",G,F-0.4,1)},F6:(G,F)=>H("M1.5 .9A1.9 1.9 0 1 1 -.6 -1.8A1.6 1.6 0 0 0 1.5 .9Z",G,F,1),F7:(G,F)=>H("M-.1 -1.1V1.1L-2 0ZM1.9 -1.1V1.1L0 0Z",G,F,1,!0),F8:(G,F)=>H("M-2 -1.1V1.1L-.1 0ZM.6 -1.1H1.1V1.1H.6ZM1.6 -1.1H2.1V1.1H1.6Z",G,F,1,!0),F9:(G,F)=>H("M.1 -1.1V1.1L2 0ZM-1.9 -1.1V1.1L0 0Z",G,F,1,!0),F10:(G,F)=>Y(G+0.5,F,0),F11:(G,F)=>Y(G,F,1),F12:(G,F)=>Y(G,F,2)},N={tab:1,"caps lock":1,shift:1,delete:1,return:1,esc:1};for(let[G,F,D,M,O,q]of J){let V=F,k=-D;if(U[G])U[G](V,k-1.4),K(G,V,k+4.6,2.1);else if(G==="touch"||G==="space")continue;else if(N[G]){let L=q==="right"&&G!=="esc";if(K(G,L?V+M/2-1.9:V-M/2+1.9,k+O/2-3,2.75,400,L?"right":"left"),G==="caps lock")W.beginPath(),W.arc(V-M/2+2.6,k-O/2+2.8,0.5,0,7),W.globalAlpha=0.3,W.fill(),W.globalAlpha=1}else if(G==="fn"){K("fn",V+M/2-1.8,k-O/2+3.2,2.75,400,"right"),W.lineWidth=0.3;let L=V-M/2+3.4,P=k+O/2-3.4;W.beginPath(),W.arc(L,P,1.6,0,7),W.moveTo(L-1.6,P),W.lineTo(L+1.6,P),W.ellipse(L,P,0.7,1.6,0,0,7),W.stroke()}else if(["control","option","command"].includes(G)){let L=V>0;K({control:"⌃",option:"⌥",command:"⌘"}[G],L?V-M/2+1.8:V+M/2-1.8,k-O/2+3.5,3.5,400,L?"left":"right"),K(G,L?V-M/2+1.8:V+M/2-1.8,k+O/2-2.9,2.5,400,L?"left":"right")}else if(["left","right","up","down"].includes(G))W.save(),W.translate(V,k),W.rotate({right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[G]),W.beginPath(),W.moveTo(-0.75,-1),W.lineTo(0.95,0),W.lineTo(-0.75,1),W.closePath(),W.fill(),W.restore();else if(G.includes("|")&&G.length===3){let[L,P]=[G[0],G[2]];K(L,V,k-3.1,3.7),K(P,V,k+3.1,3.9)}else K(G,V,k+0.1,4.9)}let E=new W8(Q);return E.anisotropy=16,E.colorSpace=U9,E}function F1(){let J=document.createElement("canvas");J.width=128,J.height=1408;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,128,1408),Q.fillStyle="#fff";for(let W=0;W<88;W++)for(let Z=0;Z<9;Z++)Q.beginPath(),Q.arc(8+Z*14+W%2*7,8+W*16,4.1,0,7),Q.fill();let $=new W8(J);return $.anisotropy=16,$}class GZ{constructor(J){let Q=UZ(),$=new NJ({color:12896204,metalness:1,roughness:0.52,roughnessMap:Q,envMapIntensity:1.15}),W=new VJ({color:328966,roughness:0.72,metalness:0.1,envMapIntensity:0.4}),Z=new NJ({color:131587,roughness:0.09,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:0.8});this.metal=$;let K=this.group=new IJ,H=this.low=new IJ;H.rotation.x=-Math.PI/2,H.position.y=N6*f0,K.add(H,l9(b8*f0*0.97,e8*f0*0.95,0.13,0.34,0.9));let X=27.5,Y=(H0,x0,d0)=>{if(x0>-e8/2+6)return x0;let y0=s7.smoothstep(X+1.6-Math.abs(H0),0,3.2),t0=s7.smoothstep(d0,BJ*0.42,BJ*0.62);return x0+2.9*y0*t0},U={corner:16,edge:1,front:150,dent:Y},N=4.6,E=[...D9(N,0,-1,9).reverse(),[0,BJ*0.4],[0,BJ*0.5],[0,BJ*0.6],[0,BJ*0.75],[0,BJ-0.55]],G=[[0,BJ-0.55],[0.12,BJ-0.2],[0.42,BJ]],F=iJ(b8-0.84,e8-0.84,O9-0.42,U).map(([H0,x0])=>[H0,Y(H0,x0,BJ)]),D=HZ(iJ(pJ.w,pJ.h,3.2,{corner:8}),0,n9),M=HZ(iJ(I7.w+0.5,I7.h+0.5,3.4,{corner:8}),0,IX);H.add(oJ(Z8([h8(b8,e8,O9,[E,G],U),rJ(F,BJ,[D,M]),rJ(iJ(b8-N*2,e8-N*2,O9-N,{corner:16}),0,[],!0)]),$,!0));let O=oJ(Z8([rJ(D,BJ-1.35),h8(pJ.w,pJ.h,3.2,[[[0,BJ],[0,BJ-1.35]]],{corner:8}).translate(0,n9,0)]),W);O.material=W,H.add(O);let{tops:q,body:V}=E1();V.translate(0,n9,BJ-1.35);let k=oJ(V,new VJ({color:657931,roughness:0.58,metalness:0,envMapIntensity:0.55}));H.add(k);let L=q1(q);this.letters=new N8({color:16777215,map:L,alphaMap:L,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});let P=oJ(new zJ(pJ.w,pJ.h),this.letters,!1,!1);P.position.set(0,n9*f0,(BJ-0.07)*f0),H.add(P),this.under=new N8({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});let C=oJ(new zJ(pJ.w-3,pJ.h-3),this.under,!1,!1);C.position.set(0,n9*f0,(BJ-1.3)*f0),H.add(C);let[,R,B]=q.find((H0)=>H0[0]==="touch"),A=oJ(new a8(5.1,5.5,48),new VJ({color:3815998,metalness:0.9,roughness:0.3}),!1);A.position.set(R*f0,(n9+B)*f0,(BJ-0.06)*f0),H.add(A);let h=oJ(rJ(M,BJ-0.5),W);H.add(h);let w=oJ(c9(I7.w,I7.h,3.2,0.5,0.1,{corner:8}),new NJ({color:12369861,metalness:1,roughness:0.56,envMapIntensity:1.1}));w.position.set(0,IX*f0,(BJ-0.53)*f0),H.add(w);let x=new VJ({color:1052690,alphaMap:F1(),transparent:!0,roughness:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let H0 of[-1,1]){let x0=oJ(new zJ(9.4,104),x,!1);x0.position.set(H0*(pJ.w/2+9.1)*f0,n9*f0,(BJ+0.02)*f0),H.add(x0)}for(let[H0,x0]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let d0=oJ(new E8(8,7.4,N6+0.4,32).rotateX(Math.PI/2),W,!1);d0.position.set(H0*(b8/2-24)*f0,x0*(e8/2-22)*f0,-N6/2*f0),H.add(d0)}let b=this.lid=new IJ,f=215.6,u=3.9,r=-e8/2*f0;this.top=(N6+BJ)*f0,b.position.set(0,this.top,r-0.6*f0),K.add(b);let j=oJ(new E8(3.3,3.3,268,24).rotateZ(Math.PI/2),W,!1);j.position.set(0,(N6+BJ-3)*f0,r+1.2*f0),K.add(j);let n=Z8([h8(b8,f,O9,[[...D9(2.6,-u,-1,7).reverse(),[0,-0.5]],[[0,-0.5],[0.15,-0.12],[0.5,0]]],{corner:16}),rJ(iJ(b8-5.2,f-5.2,O9-2.6,{corner:16}),-u,[],!0),rJ(iJ(b8-1,f-1,O9-0.5,{corner:16}),0,[iJ(b8-2.6,f-2.6,O9-1.3,{corner:16})])]);n.translate(0,f/2,0),b.add(oJ(n,$,!0,!1));let l=Z8([rJ(iJ(b8-2.6,f-2.6,O9-1.3,{corner:16}),-0.12)]);l.translate(0,f/2,0),b.add(oJ(l,Z,!0,!1)),this.face=oJ(new zJ(E6.w,E6.h),J,!1,!1),this.face.position.set(0,(f-5.2-E6.h/2)*f0,-0.02*f0),b.add(this.face);let i=new v8,E0=23,Z0=2;i.moveTo(0,E0),i.quadraticCurveTo(Z0,Z0,E0,0),i.quadraticCurveTo(Z0,-Z0,0,-E0),i.quadraticCurveTo(-Z0,-Z0,-E0,0),i.quadraticCurveTo(-Z0,Z0,0,E0),this.badge=new NJ({color:15265269,metalness:1,roughness:0.16,envMapIntensity:1.6,emissive:10274559,emissiveIntensity:0,side:AJ});let o=oJ(new h9(i,24),this.badge,!1);o.position.set(0,f*0.5*f0,-(u+0.1)*f0),o.rotation.y=Math.PI,b.add(o);let Q0=document.createElement("canvas");Q0.width=Q0.height=128;let I0=Q0.getContext("2d"),w0=I0.createRadialGradient(64,64,0,64,64,64);for(let[H0,x0]of[[0,1],[0.16,0.52],[0.38,0.17],[0.7,0.035],[1,0]])w0.addColorStop(H0,`rgb(255 255 255 / ${x0})`);I0.fillStyle=w0,I0.fillRect(0,0,128,128),this.aura=new N8({map:new W8(Q0),transparent:!0,opacity:0,depthWrite:!1,blending:m7,toneMapped:!1,side:AJ});let A0=oJ(new zJ(150,150),this.aura,!1);A0.position.set(0,f*0.5*f0,-(u+0.05)*f0),b.add(A0),this.open(1)}open(J){let Q=Math.min(1,J/0.12),{lid:$}=this;$.rotation.x=Math.PI/2-1.8158*J,$.position.y=this.top+(0.45-1.55*Q)*f0,$.scale.y=1+0.0252*(1-Math.min(1,J/0.5))}corners(){let J=E6.w*f0/2,Q=E6.h*f0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,W])=>this.face.localToWorld(new S($,W,0.001)))}}var PQ=71.9,q6=150,_Q=8.75,NZ=12.9,CQ={w:66.59217391304348,h:144.78},z7=(J,Q,$=!1,W=!1)=>{J.scale(f0,f0,f0);let Z=new LJ(J,Q);return Z.castShadow=$,Z.receiveShadow=W,Z};class EZ{constructor(J){let Q=this.group=new IJ,$=new NJ({color:4724513,metalness:1,roughness:0.46,roughnessMap:UZ(256,160,225),envMapIntensity:1.5}),W=new NJ({color:65794,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:0.9});$.onBeforeCompile=(F)=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <color_fragment>",`#include <color_fragment>
float line_ = 1. - smoothstep(${(0.42*f0).toFixed(5)}, ${(0.62*f0).toFixed(5)}, abs(abs(at_.y) - ${(61.8*f0).toFixed(5)})); diffuseColor.rgb *= 1. - .45 * line_;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - .8 * line_;`)};let Z={corner:22},K=_Q/2,H=[...D9(2.9,-K,-1,9).reverse(),...D9(2.9,K,1,9).slice(0,7)];Q.add(z7(Z8([h8(PQ,q6,NZ,[H],Z),rJ(iJ(PQ-5.8,q6-5.8,NZ-2.9,Z),-K,[],!0)]),$,!0));let X=D9(2.9,K,1,9)[6],Y=PQ-X[0]*2,U=q6-X[0]*2,N=NZ-X[0];Q.add(z7(Z8([h8(Y,U,N,[[[0,X[1]],[0.12,K-0.38],[0.42,K-0.12],[0.95,K]]],Z),rJ(iJ(Y-1.9,U-1.9,N-0.95,Z),K)]),W,!0)),this.face=z7(rJ(iJ(CQ.w,CQ.h,9.6,Z),0),J),this.face.position.z=(K+0.03)*f0,Q.add(this.face);let E=z7(c9(13.5,0.55,0.27,0.05,0.02,{corner:4}),new VJ({color:1513242,roughness:0.9}));E.position.set(0,(q6/2-1.75)*f0,(K-0.02)*f0),Q.add(E);let G=(F,D,M,O=0.55,q=3.3)=>{let V=M-D,k=c9(V,q,q/2,O+0.5,0.3,{corner:8});k.rotateZ(Math.PI/2),k.rotateY(F*Math.PI/2);let L=z7(k,$,!0);L.position.set(F*(PQ/2-0.5)*f0,(q6/2-(D+M)/2)*f0,0),Q.add(L)};G(-1,30.6,37.6),G(-1,42.9,53.6),G(-1,57,67.7),G(1,46.6,64.2),G(1,88.5,105.5,0.08,3.6),this.back(Q,$,Z)}back(J,Q,$){let W=(U,N,E=0,G=0,F=0)=>{U.rotateY(Math.PI);let D=z7(U,N,!0,!0);return D.position.set(E*f0,G*f0,F*f0),J.add(D),D},Z=-_Q/2,K=new NJ({color:2821396,metalness:0.4,roughness:0.42,envMapIntensity:1.1}),H=new NJ({color:197380,roughness:0.12,clearcoat:1,clearcoatRoughness:0.03}),X=new NJ({color:790564,roughness:0.04,metalness:0.4,clearcoat:1,envMapIntensity:1.6}),Y=Array.from({length:9},(U,N)=>{let E=N/8,G=E*E*(3-2*E);return[E*3.2,G*2.5]});W(Z8([h8(66.5,42.5,11.2,[Y],$),rJ(iJ(60.1,36.1,8,$),2.5)]),Q,0,50.4,Z+0.1),W(c9(63,90,9.4,0.28,0.16,$),K,0,-21.4,Z+0.1);for(let[U,N]of[[-19.6,60.2],[-19.6,41.2],[-2.6,50.7]])W(Z8([h8(17.2,17.2,8.6,[[[0,0],[0,1.5]],[[0,1.5],[0.18,1.8],[0.5,1.95],[1.25,1.95]],[[1.25,1.95],[1.4,1.5]]],{corner:14,circle:!0})]),Q,-U,N,Z-2.3),W(new E8(7.3,7.3,1.5,48).rotateX(Math.PI/2),H,-U,N,Z-3.1),W(new j8(3.4,40),X,-U,N,Z-3.87),W(new a8(3.4,3.75,40),new VJ({color:2829107,metalness:0.8,roughness:0.3}),-U,N,Z-3.88);W(new j8(3.3,40),new NJ({color:15262418,roughness:0.35,clearcoat:1}),-21.5,60.4,Z-2.46),W(new j8(3.3,40),H,-21.5,41.2,Z-2.46),W(new j8(0.62,20),H,-21.5,50.6,Z-2.46)}corners(){let J=CQ.w*f0/2,Q=CQ.h*f0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,W])=>this.face.localToWorld(new S($,W,0.001)))}}var qZ=(J,Q,$)=>J+(Q-J)*$,AQ=(J,Q,$=1.62,W,Z)=>d9(new NJ({color:J,roughness:0.5,clearcoat:0.22,clearcoatRoughness:0.42,envMapIntensity:0.5}),IQ($,W,Z),Q),zX=(J,Q)=>d9(new NJ({color:J,roughness:0.38,clearcoat:0.55,clearcoatRoughness:0.22,envMapIntensity:0.8}),"float px = length(fwidth(at_)); vec2 q = at_.xz * 26. + at_.y * 17.; float s_ = step(.955, h_(floor(q))) * smoothstep(.34, .22, length(fract(q) - .5)); diffuseColor.rgb *= 1. - .5 * s_ * (1. - smoothstep(.01, .03, px)) - .10 * (m_(at_.xz * 2.4) - .5); rough_ = 1. + .5 * (m_(at_.xz * 5.) - .5);",Q),CJ=(J,Q,$,[W,Z,K]=[0,0,0],[H,X,Y]=[0,0,0],U=!0)=>{let N=new LJ(Q,$);return N.position.set(W,Z,K),N.rotation.set(H,X,Y),N.castShadow=U,N.receiveShadow=!0,J.add(N),N},FZ=(J,Q=96)=>new E9(new R7(J.map(($)=>new W0(...$))).getPoints(J.length*7),Q),D1=(J,Q=96)=>new E9(J.map(($)=>new W0(...$)),Q),PX=(J,Q,$)=>{let W=document.createElement("canvas");W.width=J,W.height=Q,$(W.getContext("2d"),J,Q);let Z=new W8(W);return Z.colorSpace=U9,Z.anisotropy=8,Z};function O1(){let J=new IJ,Q=zX(14275528,"clay");CJ(J,FZ([[0,0.035],[0.42,0.035],[0.62,0.055],[0.8,0.115],[0.835,0.135],[0.815,0.15],[0.6,0.09],[0.4,0.07],[0,0.07]]),Q),CJ(J,FZ([[0,0.08],[0.24,0.08],[0.27,0.1],[0.36,0.24],[0.425,0.46],[0.44,0.66],[0.432,0.685],[0.418,0.67],[0.4,0.5],[0.33,0.27],[0.2,0.15],[0,0.14]]),Q);let $=new M7(0.155,0.042,16,40,Math.PI*1.16);CJ(J,$,Q,[0.43,0.43,0],[0,0,-Math.PI*0.58]);let W=PX(512,512,(U,N)=>{let E=U.createRadialGradient(256,256,40,256,256,256);E.addColorStop(0,"#a5672f"),E.addColorStop(0.72,"#8a4d1e"),E.addColorStop(0.93,"#6b3812"),E.addColorStop(1,"#3c1d09"),U.fillStyle=E,U.fillRect(0,0,N,N),U.filter="blur(3px)",U.strokeStyle="#f0dcbd",U.lineCap="round";for(let G=0;G<6;G++){let F=372-G*42,D=150-G*21;U.lineWidth=19-G*1.4,U.beginPath(),U.moveTo(256-D,F-34+G*3),U.quadraticCurveTo(256-D*0.55,F+44-G*4,256,F),U.quadraticCurveTo(256+D*0.55,F+44-G*4,256+D,F-34+G*3),U.stroke()}U.fillStyle="#f3e2c6",U.beginPath(),U.moveTo(256,150),U.bezierCurveTo(206,96,186,146,256,196),U.bezierCurveTo(326,146,306,96,256,150),U.fill(),U.strokeStyle="#8a4d1e",U.lineWidth=7,U.beginPath(),U.moveTo(256,120),U.lineTo(256,410),U.stroke(),U.filter="none"});CJ(J,new j8(0.408,64),new NJ({map:W,roughness:0.26,clearcoat:0.5,clearcoatRoughness:0.12,envMapIntensity:0.7}),[0,0.59,0],[-Math.PI/2,0,0.5],!1);let Z=new NJ({color:13225169,metalness:1,roughness:0.2,envMapIntensity:1.2}),K=new IJ,H=new b9(0.12,32,16,0,7,Math.PI*0.5,Math.PI*0.5);H.scale(1.5,0.42,1);let X=CJ(K,H,Z,[-0.42,0.06,0]);X.material.side=AJ;let Y=new e7(0.022,0.78,6,16);return Y.rotateZ(Math.PI/2),Y.scale(1,0.6,1.2),CJ(K,Y,Z,[0.14,0.062,0]),K.position.set(0.08,0.085,-0.56),K.rotation.y=-0.16,J.add(K),J}function R1(){let $=[],W=[],Z=[],K=(Y)=>(Math.sin(Y*127.1)*43758.5453%1+1)%1,H=(Y,U)=>Math.sin(Y*31+U*7)*0.4+Math.sin(Y*83-U*13)*0.3+Math.sin(Y*19+U*23)*0.3;for(let Y=0;Y<=150;Y++){let U=Y/150*2-1,N=U*1.72,E=Math.abs(U)*3.9+0.5,G=E%1,F=(0.285*Math.pow(Math.max(0,1-Math.abs(U)**2.1),0.62)+0.024)*(1.1-0.17*G),D=Math.sin(N)*0.66,M=-Math.cos(N)*0.66+0.34;for(let O=0;O<=44;O++){let q=O/44*Math.PI*2,V=1+0.022*H(U*1.6,q),k=F*V,L=Math.max(-0.2,Math.sin(q)*k*0.92),P=Math.cos(q)*k;$.push(D+Math.sin(N)*P,L+0.2,M-Math.cos(N)*P);let C=Math.max(0,Math.sin(q)),R=Math.exp(-(1-G)*7)+0.6*Math.exp(-G*9),B=0.3+0.55*C+0.35*R*C+0.1*(K(Y*7+O)-0.5)+0.12*H(U*3,q*2);W.push(qZ(0.7,0.27,B),qZ(0.4,0.082,B),qZ(0.15,0.016,B))}}for(let Y=0;Y<150;Y++)for(let U=0;U<44;U++){let N=Y*45+U,E=N+44+1;Z.push(N,N+1,E,E,N+1,E+1)}let X=new MJ;return X.setAttribute("position",new l0($,3)),X.setAttribute("color",new l0(W,3)),X.setIndex(Z),X.computeVertexNormals(),new LJ(X,new NJ({vertexColors:!0,roughness:0.46,clearcoat:0.35,clearcoatRoughness:0.4,side:AJ,envMapIntensity:0.7}))}function M1(){let J=new IJ,Q=zX(12897228,"clay2");CJ(J,FZ([[0,0.03],[0.8,0.03],[0.94,0.05],[1.3,0.16],[1.46,0.2],[1.475,0.215],[1.455,0.228],[1.28,0.19],[0.98,0.085],[0.85,0.07],[0,0.068]],128),Q);let $=R1();$.position.set(0.16,0.07,0.3),$.rotation.y=0.9,$.castShadow=$.receiveShadow=!0,J.add($);let W=new W6(0.016,0),Z=new VJ({color:11760698,roughness:0.9}),K=5,H=()=>(K=K*16807%2147483647)/2147483647;for(let X=0;X<46;X++){let Y=H()*6.3,U=0.3+H()*0.75;CJ(J,W,Z,[Math.cos(Y)*U+0.1,0.075,Math.sin(Y)*U],[H()*3,H()*3,0]).scale.set(0.5+H()*1.4,0.35+H()*0.5,0.5+H()*1.2)}return J}function L1(){let J=new IJ,Q=d9(new VJ({color:9147552,roughness:0.96,side:AJ,envMapIntensity:0.35}),"float px = length(fwidth(at_.xy)); vec2 q = at_.xy * 88.; float w_ = (sin(q.x * 3.14159) * sin(q.y * 3.14159)) * .5 + .5; diffuseColor.rgb *= .88 + .10 * m_(at_.xy * vec2(3., 40.)) + .10 * m_(at_.xy * vec2(40., 3.)) + (w_ - .5) * .34 * (1. - smoothstep(.005, .016, px)); float hem = min(min(at_.x + 1.25, 1.25 - at_.x), min(at_.y + .92, .92 - at_.y)); diffuseColor.rgb *= 1. - .16 * smoothstep(.012, .0, abs(hem - .085));","linen");for(let[$,W,Z,K,H,X]of[[2.5,1.84,0.014,0,0,1],[2.46,1.8,0.034,0.02,-0.03,2]]){let Y=new zJ($,W,90,70),U=Y.attributes.position;for(let N=0;N<U.count;N++){let E=U.getX(N),G=U.getY(N),F=Math.min($/2-Math.abs(E),W/2-Math.abs(G));U.setZ(N,0.01*Math.sin(E*2.1+X)*Math.sin(G*2.7+X*2)+0.006*Math.sin(E*6+G*4+X)-(F<0.03?0.012:0))}Y.computeVertexNormals(),CJ(J,Y,Q,[K,Z,H],[-Math.PI/2,0,0])}return J}function V1(){let J=new IJ,Q=PX(560,800,(Y,U,N)=>{Y.fillStyle="#0a1d4e",Y.fillRect(0,0,U,N);let E=3,G=()=>(E=E*16807%2147483647)/2147483647;for(let F=0;F<16000;F++)Y.fillStyle=`rgb(${G()>0.5?"255 255 255":"0 0 0"} / ${G()*0.05})`,Y.fillRect(G()*U,G()*N,1+G()*3,1+G()*2);Y.fillStyle=Y.strokeStyle="#cda65a",Y.textAlign="center",Y.font="600 50px Georgia, serif",Y.letterSpacing="7px",Y.fillText("PASSPORT",U/2+3,690),Y.save(),Y.translate(U/2-102,250),Y.scale(6,6),Y.fill(new Path2D(TQ)),Y.restore(),Y.lineWidth=5,Y.beginPath(),Y.arc(U/2,352,146,0,7),Y.stroke(),Y.lineWidth=2,Y.beginPath(),Y.arc(U/2,352,158,0,7),Y.stroke()}),$=new NJ({color:529984,roughness:0.62,clearcoat:0.15}),W=new VJ({color:13222578,roughness:0.95}),Z=[-Math.PI/2,0,0];CJ(J,t8(0.965,1.365,0.012,0.055,0.004),$,[0,0.008,0],Z),CJ(J,t8(0.93,1.33,0.036,0.05,0.004),W,[-0.008,0.03,0],Z),CJ(J,t8(0.965,1.365,0.012,0.055,0.004),$,[0,0.053,0],Z);let K=CJ(J,new zJ(0.94,1.34),new NJ({map:Q,roughness:0.58,clearcoat:0.2,clearcoatRoughness:0.5,transparent:!0}),[0,0.0598,0],Z,!1);K.renderOrder=1;let H=new VJ({color:14210508,roughness:0.8}),X=CJ(J,new I8(1.32,0.006,0.876),[H,H,new NJ({map:KZ(),roughness:0.7,color:12170928}),H,H,H],[0.1,0.069,0.62],[0.004,0.16,0]);return X.castShadow=!0,J}function B1(){let J=new IJ,Q=AQ(3942168,"chair",9),$=new VJ({color:2106925,roughness:0.97});CJ(J,t8(4.5,4.3,0.3,0.9,0.12),Q,[0,-3.3,0],[-Math.PI/2,0,0]),CJ(J,t8(4.2,4,0.34,0.85,0.16),$,[0,-3.06,0],[-Math.PI/2,0,0]);let W=new E8(3.4,3.4,0.85,48,1,!0,-0.68,1.36),Z=new M7(3.4,0.16,14,60,1.5);CJ(J,W,new NJ({color:3350543,roughness:0.5,side:AJ,clearcoat:0.2}),[0,0.35,-1.15]),Z.rotateX(Math.PI/2),Z.rotateY(-Math.PI/2+0.75),CJ(J,Z,Q,[0,0.8,-1.15]);for(let K of[-1.95,1.95])CJ(J,new E8(0.15,0.17,4.6,16),Q,[K,-1.5,1.68],[-0.05,0,0]);return J}class DZ{constructor(J){let Q=this.scene=new G9;Q.environment=J,Q.environmentIntensity=0.34;let $=AQ(4860951,"table",1.62,"at_.xz",{pores:0.08});CJ(Q,D1([[0,0],[6,0],[6.14,-0.02],[6.22,-0.09],[6.24,-0.2],[6.2,-0.32],[6,-0.4],[0,-0.42]],160),$),CJ(Q,new E8(0.75,0.9,8,32),AQ(2825234,"leg",9),[0,-4.6,0],[0,0,0],!1);let W=AQ(1905936,"floor",2.1),Z=new zJ(60,60);Z.rotateX(-Math.PI/2),CJ(Q,Z,W,[0,-8.2,0],[0,0,0],!1);for(let[Y,U]of[[0.42,7.4],[2.25,7.9],[3.65,7.2],[5.35,7.8]]){let N=B1();N.position.set(Math.sin(Y)*U,0,-Math.cos(Y)*U),N.rotation.y=-Y,Q.add(N)}let K=(Y,U,N,E,G=0)=>{return Y.position.set(U,G,N),Y.rotation.y=E,Q.add(Y),Y};this.things={linen:K(L1(),-1.3,-1.62,0.22),plate:K(M1(),-1.04,-1.68,0.55,0.04),cup:K(O1(),1.02,-1.14,-0.55),passport:K(V1(),1.06,0.78,-0.13)},this.things.plate.scale.setScalar(0.66),this.things.cup.scale.setScalar(0.74),this.dark=l9(0.8,1.66,0.14,0.11,0.85),this.dark.position.y=0.003,this.dark.rotation.z=0.055,Q.add(this.dark);let H=this.lamp=new q9(16761470,0,0,0.44,1,1.5);H.position.set(-1.5,8.8,-2.3),H.target.position.set(0.1,0,-0.1),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=3,H.shadow.camera.far=22,H.shadow.radius=11,H.shadow.blurSamples=20,H.shadow.bias=-0.0006,H.shadow.normalBias=0.03;let X=this.moon=new q9(11125493,16,0,0.52,0.3,1.6);X.position.set(9.5,8.6,5.2),X.target.position.set(-0.4,0,-0.2),X.map=kQ(),this.sky=new L7(8359856,3811868,0.14),this.small=new F9(10274559,0,2.6,1.8),this.small.position.set(0,0.45,0),this.shine=new F9(10274559,0,5,1.8),Q.add(H,H.target,X,X.target,this.sky,this.small,this.shine)}look({light:J,star:Q,lies:$}){if(this.lamp.intensity=78,this.small.color.copy(J),this.small.intensity=0.5*$,this.dark.material.uniforms.dark.value=0.85*$,Q)this.shine.position.copy(Q.at),this.shine.intensity=Q.much*4,this.shine.color.copy(Q.light);else this.shine.intensity=0}}var wQ=(J,Q,$)=>jQ((J-Q)/($-Q)),CX=(J)=>J*J*J*(J*(J*6-15)+10),wX=20,_X=Math.tan(wX*Math.PI/360),SQ=()=>new bJ(wX,1,0.5,90),k1=new S(0,1.28,-1.3),I1=new S(0,0.06,0);class vQ{constructor(J,Q,$){this.box=Q,this.light=new c0(0.55,0.8,1),this.shade={desk:2,table:2};let W=()=>new N8({color:0,toneMapped:!1});this.mac=new GZ(W()),this.phone=new EZ(W()),this.stand=VX();let Z=this.scene=new G9;if(Z.background=this.dark=new c0(329484),this.camera=SQ(),this.still={desk:SQ(),table:SQ()},Z.add(this.mac.group,this.stand,this.phone.group),this.mac.open(1),this.home=new gJ,this.home.rotation.order="YXZ",this.lies=new gJ,this.lies.position.set(0,(_Q/2+0.4)*f0,0),this.lies.rotation.set(-Math.PI/2,0,0.055),Z.add(this.home),this.veil=new N8({color:1777705,colorWrite:!1,depthWrite:!1,side:AJ}),this.veils=[],J){let K=this.renderer=new $Z({canvas:J,antialias:!0,powerPreference:"high-performance"});K.toneMapping=l7,K.toneMappingExposure=1.3,K.shadowMap.enabled=!0,K.shadowMap.type=K9,K.shadowMap.autoUpdate=!1,K.autoClear=!1,Z.environment=this.softboxes(K),Z.environmentIntensity=0.62,this.desk=new ZZ,this.papers=LX(),Z.add(this.desk.mesh,MX($.plaster),this.papers);let H=this.moon=new q9(12176885,430,0,0.46,0.2,1.7);H.position.set(-6.2,6.4,7.4),H.target.position.set(1,1.25,-2.4),H.map=kQ(),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=4,H.shadow.camera.far=20,H.shadow.radius=7,H.shadow.blurSamples=20,H.shadow.bias=-0.0002,H.shadow.normalBias=0.02,this.sky=new L7(8359856,4863268,0.26),this.glow=new q9(10274559,0,7,1.15,1,1.6),this.glow.position.set(0,1.35,-1.25),this.glow.target.position.set(0,-0.1,0.9);let X=new F9(16757372,8,0,1.7);X.position.set(6.4,1.7,1.6),this.shine=new F9(10274559,0,5,1.8),Z.add(H,H.target,this.sky,this.glow,this.glow.target,X,this.shine),this.table=new DZ(Z.environment),this.table.scene.background=this.dusk=new c0(328710),this.phone.group.traverse((Y)=>Y.layers.enable(1));for(let Y of[Z,this.table.scene])Y.traverse((U)=>{if(U.isLight)U.layers.enable(1)})}else this.table={scene:new G9,things:[],bare:!0};this.table.camera=SQ(),this.table.scene.add(this.lies),this.at={},this.resize()}softboxes(J){let Q=new G9,$=(K,H,X,Y,U,N,E)=>{let G=new LJ(new zJ(K,H),new N8({color:new c0(N).multiplyScalar(E),side:AJ}));G.position.set(X,Y,U),G.lookAt(0,0,0),Q.add(G)};Q.add(new LJ(new b9(20,32,16),new N8({color:724760,side:cJ}))),$(3,9,-9,4,5,12374783,9),$(12,1.6,1,9,-3,13622517,7),$(1.2,8,10,3,1,10467560,4),$(9,3,0,3,11,6122892,0.8),$(15,6,2,6.5,-10,9415126,1.15);let W=new V7(J),Z=W.fromScene(Q,0.03).texture;return W.dispose(),Z}resize(){let J=this.w=this.box.clientWidth,Q=this.h=this.box.clientHeight;if(this.tall=AX(J,Q),this.shade={desk:2,table:2},this.settle(),!this.renderer)return;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.most??1.75)),this.renderer.setSize(J,Q,!1);let $=this.renderer.getDrawingBufferSize(new W0);this.desk.target.setSize(Math.ceil($.x/3),Math.ceil($.y/3))}settle(){let J=this.tall,Q=J?[-2.16,0.7,0.28]:[-2.28,0.62,0.3];if(this.stand.position.set(Q[0],0,Q[1]),this.stand.rotation.y=Q[2],this.home.rotation.set(-0.235,Q[2],0),this.home.position.set(Q[0],0.985,Q[1]),this.papers)this.papers.position.set(J?1.55:2.62,0,J?1.95:1.02),this.papers.rotation.y=J?-0.36:-0.4;this.home.updateMatrixWorld(),this.lies.updateMatrixWorld()}async ready(){let{renderer:J,table:Q}=this;if(!J)return;this.aim({split:1,share:0.42,lean:[0,0],free:[76,150]}),Q.scene.updateMatrixWorld(),await J.compileAsync(Q.scene,Q.camera);let $=new nJ(16,16);J.shadowMap.needsUpdate=!0,J.setRenderTarget($),J.render(Q.scene,Q.camera),J.setRenderTarget(null),$.dispose(),this.shade={desk:2,table:2},this.box.dispatchEvent(new Event("again"))}cast(){let J=new LJ(new zJ(1,1),this.veil);return J.castShadow=!0,J.visible=!1,this.scene.add(J),this.veils.push(J),J}aim(J,Q=!0){let $=TX(this.w,this.h,J),{w:W,h:Z}=this,K=Q?J.lean:[0,0],H=(X,Y,{x:U,y:N,u:E},G,F)=>{let D=Z/(2*E*_X);X.position.set(Y.x+D*Math.sin(G)*Math.cos(F),Y.y+D*Math.sin(F),Y.z+D*Math.cos(G)*Math.cos(F)),X.lookAt(Y),X.aspect=W/Z,X.setViewOffset(W,Z,W/2-U,Z/2-N,W,Z),X.updateProjectionMatrix(),X.updateMatrixWorld()};if(H(Q?this.camera:this.still.desk,k1,$.desk,K[0]*0.062-0.035*J.split,0.185+K[1]*0.018),J.split>0||!Q)H(Q?this.table.camera:this.still.table,I1,{...$.table,u:$.table.u*F6(0.8,1,P7(J.split))},K[0]*0.05-0.05,(this.tall?1.28:1.17)+K[1]*0.03);return $}look(J){let{mac:Q,phone:$,light:W}=this,{split:Z,carry:K,night:H}=J;this.split=Z,this.carry=K;let X=this.laid=this.aim(J);this.edge=X.edge;let Y=K>0&&K<1,U=K<0.5?"desk":"table",N=U==="desk"?this.scene:this.table.scene;if($.group.parent!==N)N.add($.group),this.shade.desk=this.shade.table=2;if(Y||K!==this.carried)this.shade[U]=2,this.carried=K;if(this.hold(K,U),this.room=U,Q.face.material.color.copy(W).multiplyScalar(0.1),Q.badge.emissive.copy(W),Q.badge.emissiveIntensity=0.5,Q.aura.color.copy(W),Q.aura.opacity=0.1,$.face.material.color.copy(W).multiplyScalar(0.1),this.renderer){this.moon.intensity=130+300*H,this.glow.color.copy(W),this.glow.intensity=5,Q.letters.opacity=0.86,Q.letters.color.setRGB(0.93,0.96,1),Q.under.opacity=0.05,Q.under.color.copy(W);let E=J.star,G=E&&E.room==="table";if(this.shine.intensity=0,E&&!G)this.shine.position.copy(E.at),this.shine.intensity=E.much*6,this.shine.color.copy(E.light);if(Z>0)this.table.look({...J,light:W,star:G?E:null,lies:P7(wQ(K,0.8,1))})}if(this.scene.updateMatrixWorld(),Z>0||U==="table")this.table.scene.updateMatrixWorld();return{mac:this.flat(Q.corners()),phone:this.flat($.corners(),U)}}hold(J,Q){let $=this.phone.group;if(J<=0||J>=1){let M=J<=0?this.home:this.lies;$.position.copy(M.position),$.quaternion.copy(M.quaternion);return}let W=(M,O)=>{let q=M.position.clone().applyMatrix4(O.matrixWorldInverse),V=O.quaternion.clone().invert().multiply(M.quaternion),k=M.position.clone().project(O);return{x:(k.x+1)/2*this.w,y:(1-k.y)/2*this.h,k:1/-q.z,q:V}},Z=W(this.home,this.camera),K=W(this.lies,this.table.camera),H=P7(wQ(J,0,0.22))*(1-CX(wQ(J,0.55,1))),X=CX(wQ(J,0.06,0.97)),Y=Math.sin(Math.PI*X),U=F6(Z.k,K.k,X)*(1+0.1*H+0.2*Y),N=Q==="desk"?this.camera:this.table.camera,E=F6(Z.x,K.x,X),G=F6(Z.y,K.y,X)-this.h*(0.035*H+0.055*Y),F=Z.q.clone().slerp(K.q,X),D=new $8().setFromEuler(new J8(-0.2*H-0.12*Y,0.42*Y,-0.1*H+0.16*Y));$.position.copy(this.under(E,G,1/U,N)),$.quaternion.copy(N.quaternion).multiply(D).multiply(F)}draw(){let{renderer:J,split:Q,w:$,h:W,tall:Z}=this;if(!J)return;let K=Math.round(this.edge),H=Q>0&&K>0,X=(Y,U,N,E,G,F,D)=>{if(this.shade[N]>0)J.shadowMap.needsUpdate=!0,this.shade[N]--;if(H)J.setScissorTest(!0),J.setScissor(E,W-G-D,F,D);if(J.clear(),J.render(Y,U),H)J.setScissorTest(!1)};if(this.veil.colorWrite=!0,this.desk.reflect(J,this.scene,this.camera,[this.desk.mesh]),this.veil.colorWrite=!1,Z?X(this.scene,this.camera,"desk",0,K,$,W-K):X(this.scene,this.camera,"desk",K,0,$-K,W),H)Z?X(this.table.scene,this.table.camera,"table",0,0,$,K):X(this.table.scene,this.table.camera,"table",0,0,K,W);if(this.carry>0&&this.carry<1){let Y=this.room==="table",U=Y?this.table.scene:this.scene,N=Y?this.table.camera:this.camera;U.background=null,N.layers.set(1),J.clearDepth(),J.render(U,N),N.layers.set(0),U.background=Y?this.dusk:this.dark}}cameraOf(J){return J==="table"?this.table.camera:this.camera}under(J,Q,$,W=this.camera){let Z=new S(J/this.w*2-1,1-Q/this.h*2,0.5).unproject(W).sub(W.position).normalize(),K=W.getWorldDirection(new S);return Z.multiplyScalar($/Z.dot(K)).add(W.position)}unit(J){return this.h/(2*J*_X)}flat(J,Q="desk"){let $=this.cameraOf(Q);return J.map((W)=>{let Z=W.clone().project($);return[(Z.x+1)/2*this.w,(1-Z.y)/2*this.h]})}}function yQ(J,Q,[$,W,Z,K]){let H=W[0]-Z[0],X=K[0]-Z[0],Y=$[0]-W[0]+Z[0]-K[0],U=W[1]-Z[1],N=K[1]-Z[1],E=$[1]-W[1]+Z[1]-K[1],G=H*N-X*U,F=(Y*N-X*E)/G,D=(H*E-Y*U)/G;return`matrix3d(${[(W[0]-$[0]+F*W[0])/J,(W[1]-$[1]+F*W[1])/J,0,F/J,(K[0]-$[0]+D*K[0])/Q,(K[1]-$[1]+D*K[1])/Q,0,D/Q,0,0,1,0,$[0],$[1],0,1].map((O)=>+O.toFixed(9)).join()})`}var fQ=([J,Q,$])=>(Q[0]-J[0])*($[1]-Q[1])-(Q[1]-J[1])*($[0]-Q[0])>60;function hQ(J,Q,[$,W,Z,K]){let H=W[0]-Z[0],X=K[0]-Z[0],Y=$[0]-W[0]+Z[0]-K[0],U=W[1]-Z[1],N=K[1]-Z[1],E=$[1]-W[1]+Z[1]-K[1],G=H*N-X*U,F=(Y*N-X*E)/G,D=(H*E-Y*U)/G,M=W[0]-$[0]+F*W[0],O=K[0]-$[0]+D*K[0],q=$[0],V=W[1]-$[1]+F*W[1],k=K[1]-$[1]+D*K[1],L=$[1];return{to:(P,C)=>{let R=P/J,B=C/Q,A=F*R+D*B+1;return[(M*R+O*B+q)/A,(V*R+k*B+L)/A]},from:(P,C)=>{let R=M-P*F,B=O-P*D,A=P-q,h=V-C*F,w=k-C*D,x=C-L,b=R*w-B*h;return[(A*w-B*x)/b*J,(R*x-A*h)/b*Q]}}}class s9 extends Error{constructor(){super("stopped");this.name="Stopped"}}class OZ{constructor(){this.now=0,this.waits=[],this.speed=1,this.runs=!0}nap(J,Q){return new Promise(($,W)=>{if(Q?.aborted)return W(new s9);let Z={at:this.now+J,ok:$};if(Q){let K=()=>{this.waits=this.waits.filter((H)=>H!==Z),W(new s9)};Q.addEventListener("abort",K,{once:!0}),Z.free=()=>Q.removeEventListener("abort",K)}if(this.speed===1/0)Z.free?.(),$();else this.waits.push(Z)})}tick(J){if(!this.runs||this.speed===1/0)return;this.now+=J*1000*this.speed;for(let Q of this.waits.filter(($)=>$.at<=this.now))this.waits.splice(this.waits.indexOf(Q),1),Q.free?.(),Q.ok()}}class bQ{constructor(J,Q){this.clock=J,this.at=this.to=Q}go(J,Q,$=0){if(this.from=this.at,this.to=J,this.start=this.clock.now+$,this.long=Q,this.clock.speed===1/0||!Q)this.at=J}step(){if(this.at===this.to)return!1;let J=Math.min(1,Math.max(0,(this.clock.now-this.start)/this.long));return this.at=J>=1?this.to:this.from+(this.to-this.from)*J,!0}}var z1=(J)=>Math.min(1,Math.max(0,J)),SX=new Path2D(TQ);class RZ{constructor(J,Q,$){this.clock=$,this.way=[],this.flash=0,this.canvas=J,this.pen=J.getContext("2d"),this.box=Q,this.at=null,this.bits=[],this.much=0,this.calm=!1}resize(){let J=this.canvas;this.dots=Math.min(2,devicePixelRatio||1),J.width=this.box.clientWidth*this.dots,J.height=this.box.clientHeight*this.dots}spot(J){if(typeof J==="function")return J();let Q=J.getBoundingClientRect(),$=this.box.getBoundingClientRect();return[Q.left+Q.width/2-$.left,Q.top+Q.height/2-$.top]}show(J){this.at=this.spot(J),this.on=J,this.want=1}hide(){this.want=0}go(J,Q=430,$=0.16){if(!this.at||!this.want)this.at=this.at&&this.much>0.1?this.at:this.spot(J);this.want=1,this.path={from:[...this.at],to:J,start:performance.now(),long:Q,arc:$}}async touch(J,Q,{press:$=!0,long:W=480,arc:Z=0.2}={}){if(!J)return;let{clock:K}=this;if(K.speed===1/0){this.at=null,this.on=J;return}if(this.go(J,this.calm?1:W/K.speed,Z),await K.nap(this.calm?60:W+10,Q),this.flash=1,!$)return;this.ring=performance.now(),J.classList.add("pressed"),setTimeout(()=>J.classList.remove("pressed"),300),await K.nap(this.calm?40:150,Q)}draw(J,Q){let{pen:$,bits:W,dots:Z,box:K}=this;if(this.much+=((this.want??0)-this.much)*(1-Math.exp(-Q*11)),this.much<0.01&&!this.want&&!W.length){if(this.used)$.setTransform(1,0,0,1,0,0),$.clearRect(0,0,this.canvas.width,this.canvas.height),this.used=!1;return null}if(!this.at)return null;this.used=!0,$.setTransform(Z,0,0,Z,0,0),$.clearRect(0,0,K.clientWidth,K.clientHeight),$.globalCompositeOperation="lighter";let H=x8[i9.theme].light,X=(D)=>`rgb(${H.map((M)=>Math.round(M*255)).join(" ")} / ${D})`,Y=this.path,U=0;if(Y){let D=z1((J-Y.start)/Y.long),M=D<0.5?4*D**3:1-(2-2*D)**3/2,O=Y.from,q=this.spot(Y.to),V=Math.hypot(q[0]-O[0],q[1]-O[1]),k=[(O[0]+q[0])/2,(O[1]+q[1])/2-V*Y.arc],L=(P)=>(1-M)**2*O[P]+2*M*(1-M)*k[P]+M*M*q[P];if(this.at=[L(0),L(1)],U=Math.sin(Math.PI*D)*Math.min(1,V/260),D>=1)this.on=Y.to,this.path=null}else if(this.on){let D=this.spot(this.on);this.at=[this.at[0]+(D[0]-this.at[0])*Math.min(1,Q*18),this.at[1]+(D[1]-this.at[1])*Math.min(1,Q*18)]}let[N,E]=this.at;this.flash*=Math.exp(-Q*4.2);let G=(15+17*U+15*this.flash)*(0.4+0.6*this.much);this.way.push({x:N,y:E,t:J});while(this.way.length&&J-this.way[0].t>420)this.way.shift();if(this.way.length>2&&!this.calm){$.lineCap="round";for(let D=1;D<this.way.length;D++){let M=this.way[D-1],O=this.way[D],q=D/this.way.length;if(Math.hypot(O.x-M.x,O.y-M.y)<0.3)continue;for(let[V,k]of[[9,0.1],[1.8,0.85]])$.strokeStyle=X(k*q*q*this.much),$.lineWidth=V*q,$.beginPath(),$.moveTo(M.x,M.y),$.lineTo(O.x,O.y),$.stroke()}}if(this.flash>0.03){$.globalAlpha=this.flash*this.much;for(let[D,M]of[[G*7.5,1.5],[1.3,G*3.6]]){let O=$.createRadialGradient(0,0,0,0,0,1);O.addColorStop(0,X(0.95)),O.addColorStop(1,X(0)),$.save(),$.translate(N,E),$.scale(D,M),$.fillStyle=O,$.beginPath(),$.arc(0,0,1,0,7),$.fill(),$.restore()}}if(U>0.05)for(let D=0;D<1+U*2.4;D++)W.push({x:N+(Math.random()-0.5)*7,y:E+(Math.random()-0.5)*7,vx:(Math.random()-0.5)*34,vy:(Math.random()-0.3)*40,life:1,size:0.5+Math.random()*1.6});$.globalAlpha=this.much;let F=$.createRadialGradient(N,E,0,N,E,G*3.4);if(F.addColorStop(0,X(0.55)),F.addColorStop(0.25,X(0.18)),F.addColorStop(1,X(0)),$.fillStyle=F,$.beginPath(),$.arc(N,E,G*3.4,0,7),$.fill(),this.ring){let D=(J-this.ring)/480;if(D>1)this.ring=0;else $.strokeStyle=X((1-D)*0.9),$.lineWidth=1.6*(1-D)+0.4,$.beginPath(),$.arc(N,E,7+24*(1-(1-D)**3),0,7),$.stroke()}$.globalCompositeOperation="source-over",$.save(),$.translate(N,E),$.rotate(U*0.5),$.scale(G/17,G/17),$.translate(-17,-17),$.fillStyle="#fff",$.shadowColor="rgb(8 18 44 / .75)",$.shadowBlur=5*Z,$.fill(SX),$.shadowColor=X(1),$.shadowBlur=13*Z,$.fill(SX),$.restore(),$.globalCompositeOperation="lighter",$.globalAlpha=1;for(let D=W.length-1;D>=0;D--){let M=W[D];if(M.life-=Q*1.5,M.life<=0){W.splice(D,1);continue}M.x+=M.vx*Q,M.y+=M.vy*Q,M.vy+=46*Q,$.fillStyle=X(M.life*0.9),$.beginPath(),$.arc(M.x,M.y,M.size*M.life,0,7),$.fill()}return{x:N,y:E,much:(0.3+0.7*Math.max(U,this.flash))*this.much}}}var xQ=["x","y","z","rx","ry","rz","s","t","a","d"],MZ={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:0.0036,t:1,a:1,d:0},jX={s:0.000004,a:0.003,d:0.003},P1=new J8(0,0,0,"YXZ"),vX=new $8;class gQ{constructor(J,Q,$,{room:W="desk",mesh:Z=null}={}){this.el=J,this.w=Q,this.h=$,this.room=W,this.mesh=Z,this.now={...MZ},this.want={...MZ},this.speed=Object.fromEntries(xQ.map((K)=>[K,0])),this.soft=0.5,this.wait=0,this.moves=!0,J.classList.add("float"),this.size(Q,$)}size(J,Q){if(this.w=J,this.h=Q,this.el.style.width=J+"px",this.el.style.height=Q?Q+"px":"auto",!Q)this.h=this.el.offsetHeight;this.moves=!0}set(J){Object.assign(this.now,MZ,J),Object.assign(this.want,this.now);for(let Q of xQ)this.speed[Q]=0;return this.moves=!0,this}to(J,{soft:Q=0.5,wait:$=0,then:W=null}={}){if(this.next=J,this.wait=$,this.soft_=Q,this.then=W,!$)this.go();return this}go(){Object.assign(this.want,C1(this.next)),this.next=null,this.soft=this.soft_,this.moves=!0}step(J,Q){if(this.next){if(this.wait-=J,this.wait>0&&!Q)return!1;this.go()}if(!this.moves)return!1;let $=!1,W=6.283/Math.max(0.05,this.soft)*0.78,Z=Math.exp(-W*J);for(let K of xQ){let H=this.now[K]-this.want[K],X=(this.speed[K]+W*H)*J;if(Q){this.now[K]=this.want[K],this.speed[K]=0;continue}if(this.speed[K]=(this.speed[K]-W*X)*Z,this.now[K]=this.want[K]+(H+X)*Z,Math.abs(H)>(jX[K]??0.0012)||Math.abs(this.speed[K])>(jX[K]??0.0012)*8)$=!0}if(!$){Object.assign(this.now,this.want);for(let H of xQ)this.speed[H]=0;this.moves=!1;let K=this.then;this.then=null,K?.()}return!0}corners(){let{x:J,y:Q,z:$,rx:W,ry:Z,rz:K,s:H,t:X}=this.now,Y=this.w*H/2,U=this.h*H*X/2;return vX.setFromEuler(P1.set(W,Z,K)),[[-Y,U],[Y,U],[Y,-U],[-Y,-U]].map(([N,E])=>new S(N,E,0).applyQuaternion(vX).add({x:J,y:Q,z:$}))}lay(J){let{el:Q,now:$,mesh:W}=this,Z=$.a>0.004;if(Z!==this.seen){if(this.seen=Z,Q.style.visibility=Z?"visible":"hidden",W)W.visible=!1}if(!Z)return;let K=J.flat(this.corners(),this.room);if(!fQ(K)){Q.style.visibility="hidden",this.seen=void 0;return}this.map=hQ(this.w,this.h,K),Q.style.transform=yQ(this.w,this.h,K),Q.style.opacity=$.a>0.996?"":$.a.toFixed(3),Q.style.setProperty("--dark",$.d.toFixed(3));let H=J.cameraOf(this.room).position,X=Math.hypot($.x-H.x,$.y-H.y,$.z-H.z);if(this.far=X,Q.style.zIndex=Math.round((40-X)*100),W)W.visible=$.a>0.5,W.position.set($.x,$.y,$.z),W.rotation.set($.rx,$.ry,$.rz,"YXZ"),W.scale.set(this.w*$.s,this.h*$.s*$.t,1)}}var C1=(J)=>({rx:0,ry:0,rz:0,t:1,a:1,d:0,...J});class LZ{constructor(J,Q){this.stage=J,this.layer=Q,this.all=new Map,this.casts=[],this.now=null}spot(J,Q){let{w:$,h:W,tall:Z}=this.stage,K=this.plan.desk,H=W/(2*K.u*Math.tan(Math.PI/18)),X,Y;if(Z){let{split:U,free:N}=this.target,E=K.top+(U?8:0)+Math.max(0,(N[2]??0)+14-K.top)*(1-U);X=Math.min(($-24)/J.w,K.room*(U?0.66:0.6)/J.h,(K.top+K.room-E)*0.94/J.h,1.2),Y=E+J.h*X/2}else X=Math.min(K.u*3.5/J.w,K.u*2.36/J.h,J.most??1.5),Y=K.y-1.1*K.u+J.h*X/2;return Q?{x:Z?$*0.5:K.x,y:Y,k:X,far:H-2}:{x:K.x,y:K.y,k:Math.min(K.u*2.5/J.w,X*0.8),far:H-0.12}}pose(J,Q){let{stage:$}=this,W=this.spot(J.card,Q),Z=$.under(W.x,W.y,W.far,$.still.desk);return{x:Z.x,y:Z.y,z:Z.z,rx:Q?-0.17:-0.11,ry:0,s:W.k/$.unit(W.far),a:Q?1:0,d:0}}deal(J){for(let[Q,$]of this.all)$.leaves=!0,$.float.to({...$.float.want,s:$.float.want.s*0.86,a:0},{soft:0.3,then:()=>{if($.float.el.remove(),$.float.mesh)$.float.mesh.visible=!1,this.casts.push($.float.mesh);$.gone=!0}}),this.all.delete(Q),(this.old??=[]).push($);this.now=null;for(let[Q,[$]]of Object.entries(J)){let W=new gQ($.el,$.w,$.h,{mesh:this.casts.pop()??this.stage.cast()}),Z={key:Q,card:$,float:W};this.layer.append($.el),this.all.set(Q,Z),W.set(this.pose(Z,0))}}focus(J){if(J===this.now)return;this.now=J,this.go(0.42)}ask(J){if(!J){if(this.asks?.float.to({...this.asks.float.want,a:0,s:this.asks.float.want.s*0.94},{soft:0.24}),this.asks)this.asks.off=!0;return}if(!this.asks)this.asks={card:{w:400,h:0,most:1.12},float:new gQ(J,400,0)},this.layer.append(J);this.asks.float.size(400,0),this.asks.card.h=this.asks.float.h,this.asks.off=!1;let Q=this.pose(this.asks,1);this.asks.float.set({...Q,s:Q.s*0.94,a:0}).to(Q,{soft:0.34})}state(J){return J===this.asks||J.key===this.now?1:0}aim(J){this.target=J,this.plan=this.stage.aim(J,!1);for(let Q of this.all.values())this.carry(Q);if(this.asks)this.carry(this.asks)}carry(J){let{float:Q}=J,$=this.pose(J,this.state(J));for(let W of["x","y","z","s"])if(Q.now[W]+=$[W]-Q.want[W],Q.want[W]=$[W],Q.next)Q.next[W]=$[W];Q.moves=!0}go(J){if(!this.plan)return;for(let Q of this.all.values())Q.float.to(this.pose(Q,this.state(Q)),{soft:J});if(this.asks&&!this.asks.off)this.asks.float.to(this.pose(this.asks,1),{soft:J})}step(J,Q){let $=!1;for(let W of this.each())$=W.float.step(J,Q)||$;if(this.old)this.old=this.old.filter((W)=>!W.gone);return $}lay(){for(let J of this.each())J.float.lay(this.stage)}*each(){if(yield*this.all.values(),this.asks)yield this.asks;if(this.old)yield*this.old}}class kZ{constructor({clock:J,star:Q,phone:$,screen:W,pill:Z,deck:K,spots:H}){Object.assign(this,{clock:J,star:Q,phone:$,screen:W,pill:Z,deck:K,spots:H}),this.state={phase:"rest",act:VZ[0],lines:[],at:-1,words:"",under:"",heard:"",step:"",where:"mac"},this.ears=[],this.away=!1,this.calm=!1,this.split=new bQ(J,0),this.carry=new bQ(J,0),this.share=0.42,this.card=WJ("div.asks2.desk",{role:"group"})}tell(J){Object.assign(this.state,J),this.state.calm=this.calm||this.clock.speed===1/0;for(let Q of this.ears)Q(this.state)}nap(J){return this.clock.nap(this.calm?Math.min(J,420):J,this.stop?.signal)}get pace(){return this.act?.fast?1.7:2}real(J){return this.calm?0:J*this.pace}async start(J,Q=-1){this.stop?.abort(),this.stop=new AbortController;let $=this.act=VZ[J];this.i=J,this.clock.speed=Q>=0?1/0:this.pace,this.clock.runs=!0,this.star.hide(),this.deck.ask(null),this.answer=null;try{await this.run($,Q)}catch(W){if(!(W instanceof s9))throw W}}async rest(){if(this.state.phase==="rest")return;this.stop?.abort(),this.stop=new AbortController,this.clock.speed=this.pace,this.star.hide(),this.deck.ask(null),this.deck.focus(null),this.answer=null,this.tell({phase:"rest",lines:[],at:-1,words:"",under:"",heard:"",step:"",where:"mac"});try{if(this.away)await this.bring(!0)}catch(J){if(!(J instanceof s9))throw J}}async run(J,Q){let $=this.world={said:{},phone:this.phone,nap:(U)=>this.nap(U),touch:(U,N)=>this.star.touch(U,this.stop.signal,N),type:async(U,N,E=22)=>{if(this.calm||this.clock.speed===1/0)return N(U);for(let G=1;G<=U.length;G++)N(U.slice(0,G)),await this.nap(E)}};this.phone.reset();let W=J.cards();for(let[U,[N]]of Object.entries(W))$[U]=N;this.deck.deal(W);let Z=J.steps.map((U)=>({app:U.app,words:"",state:"wait",see:""}));if(this.tell({phase:"hear",act:J,lines:[],at:-1,heard:"",words:"I'm listening",under:J.from==="mac"?"You talk to your Mac":"You talk to your iPhone",where:J.from,step:""}),J.away)await this.take();else if(this.away)await this.bring();else await this.nap(260);let K=J.said.split(" ");this.want(J.away?0.47:this.share),this.tell({phase:"hear",words:"I'm listening",under:J.from==="mac"?"You talk to your Mac":"You talk to your iPhone"});for(let U=1;U<=K.length;U++)this.tell({heard:K.slice(0,U).join(" ")}),await this.nap(110);await this.nap(420),this.tell({phase:"think",lines:Z,at:-1,words:J.fast?"I know this one":"Thinking once",under:J.fast?"No AI, no waiting":`${Z.length} steps`}),await this.nap(J.fast?520:1250),this.star.show(this.spots.task(this.i));let H="done",X=0,Y="";for(let U=0;U<J.steps.length;U++){if(U===Q)this.clock.speed=this.pace,this.star.hide(),this.star.show(this.spots.task(this.i));let N=J.steps[U],E=Z[U];if(X>0){X--,E.state="skipped",E.words=pQ(N.words,$);continue}if(N.take&&!this.away)await this.take();if(E.words=pQ(N.words,$),E.state=N.ask?"asks":"going",N.ask){if(await this.ask(N,E,U,$)===!1){if(X=N.ask.no.skip,X>90)H="stopped",Y=N.ask.no.words}}else await this.do_(N,E,U,$,J);if(this.clock.speed===1/0&&Q===U)this.clock.speed=this.pace}if(this.clock.speed=this.pace,this.star.hide(),this.deck.focus(null),this.tell({phase:H,at:Z.length-1,words:Y||J.end($),under:H==="stopped"?"Friday stopped where you said no":`${Z.filter((U)=>U.state==="done").length} steps, each one checked`,step:""}),this.away)await this.nap(this.real(1900)),await this.bring(!0)}async do_(J,Q,$,W,Z){let K=J.on==="phone",H=Z.fast?0.52:1;if(this.want(K?0.47:0.4),!K){if(this.deck.focus(J.on),this.phone.now!=="friday"&&this.phone.now)this.phone.open("friday")}if(this.tell({phase:"work",at:$,words:Q.words,step:Q.words,where:K?"phone":"mac",under:`Step ${$+1} of ${this.state.lines.length}`}),!K)await this.star.touch(W[J.on].el.querySelector("header"),this.stop.signal,{press:!1,long:(this.last===J.on?260:600)*(Z.fast?0.7:1),arc:this.last===J.on?0.1:0.24});else if(this.last!=="phone")await this.star.touch(this.spots.phone,this.stop.signal,{press:!1,long:760,arc:0.12});this.last=J.on,await J.act(W),Q.see=pQ(J.see,W),Q.state="done",this.tell({under:Q.see}),await this.nap((J.long?420:330)*H)}async ask(J,Q,$,W){let Z=J.ask,K=this.away,{signal:H}=this.stop;this.want(0.47);let X=new Promise((E,G)=>{this.answer=(F)=>{this.answer=null,E(F)},H.addEventListener("abort",()=>G(new s9),{once:!0})});X.catch(()=>{}),this.deck.focus(null);let Y=K?BZ(this.phone.card,Z,W,(E)=>this.answer?.(E)):BZ(this.card,Z,W,(E)=>this.answer?.(E));if(!K)this.deck.ask(this.card);this.tell({phase:"asks",at:$,words:Q.words,step:Q.words,where:K?"phone":"mac",under:K?"Your turn: answer on the iPhone":"Your turn: press an answer",asked:Z.line}),this.last="phone";let U=(K?this.phone.card:this.card).querySelector(".over");await this.star.touch(U,this.stop.signal,{press:!1,long:820,arc:0.12}),this.star.hide();let N=this.clock.speed===1/0?Z.options?Z.options[0][0]:!0:await X;if(this.answer=null,Z.key)W.said[Z.key]=N;if(Q.see=J.see(N),Q.state=N===!1?"skipped":"done",N===!1)Q.words=Z.no.words;if(!K)this.deck.ask(null);return this.star.show(Y),this.tell({phase:"work",under:Q.see,words:N===!1?Z.no.words:Q.words,step:Q.words}),await this.nap(420),N}want(J){if(this.away&&this.shared!==J)this.shared=J,this.aims?.()}async take(){this.away=!0,this.shared=0.47,this.star.hide(),this.deck.focus(null),this.tell({phase:this.state.phase==="hear"?"hear":"moves",words:"Taking your iPhone",under:"To the kitchen",step:""}),this.aims?.(),this.split.go(1,this.real(1500)),this.carry.go(1,this.real(1950),this.real(240)),await this.nap(this.real(2250))}async bring(J){if(this.star.hide(),this.deck.focus(null),!J)this.tell({phase:"hear",words:"You come back to your desk",under:"With your iPhone"});this.carry.go(0,this.real(1900)),this.split.go(0,this.real(1450),this.real(620)),this.away=!1,this.aims?.(),await this.nap(this.real(2150))}pause(J=this.clock.runs){this.clock.runs=!J}}class IZ{constructor({stop:J}){this.canvas=WJ("canvas.spark",{"aria-hidden":"true"}),this.sky=new lQ(this.canvas,96,76),this.sky.at={x:48,y:38,size:50},this.sky.dots=3,this.sky.sparks=!1,this.icon=WJ("i.icon"),this.words=WJ("b"),this.under=WJ("small"),this.line=new dQ({w:330,h:54,gap:11.4,high:9.5,size:8.2,big:25}),this.halt=WJ("button.halt",{onclick:J,"aria-label":"Stop, and back to the tasks"},D6("cross")),this.el=WJ("div.pill",{"data-state":"rest"},this.canvas,this.icon,WJ("span.tells",{},this.words,this.under),this.line.whole,this.halt)}fit(J){let Q=J<=700,$=Q?J-64:J<1100?250:338;this.line.gap=Q?Math.max(15,($-60)/27):11.4,this.line.fit($)}show(J){this.state=J.phase;let Q=J.lines[J.at],$=`${J.phase} ${J.words} ${Q?.app}`;if(this.sky.light=J.phase==="asks"?D8.asks:J.phase==="done"?D8.done:J.phase==="stopped"?D8.stopped:x8[i9.theme].light,this.sky.energy={hear:1,think:0.7,asks:0.6,moves:0.7}[J.phase]??0.45,this.el.dataset.state=J.phase,$!==this.mark){if(this.mark=$,this.words.textContent=J.phase==="rest"?"What should I do?":J.words,!J.calm&&J.phase!=="hear")this.words.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.23,1,.32,1)"});let W=["work","asks"].includes(J.phase)?Q?.app:J.phase==="hear"?J.act.from==="mac"?"mac":"iphone":J.phase==="moves"?"iphone":"friday";if(W!==this.app)this.app=W,this.el.dataset.app=W,this.icon.replaceChildren(mQ(W))}this.under.textContent=J.phase==="rest"?"Pick a task":J.under,this.halt.inert=J.phase==="rest",this.line.show(J.lines,Math.max(0,J.at),J.calm)}draw(J){this.sky.draw(J),this.line.draw(J)}}var zZ=1000,hX=649.4,_1=()=>{let J=new Date().getHours();return J>=5&&J<12?"Good morning":J>=12&&J<18?"Good afternoon":"Good evening"};class PZ{constructor(){let J=x8[i9.theme];this.wall=fX(zZ,650,J.light,J.deep,7,1.5),this.wall.className="wall",this.canvas=WJ("canvas.sky"),this.sky=new lQ(this.canvas,860,480),this.sky.at={x:430,y:190,size:200},this.sky.dots=1.5,this.sky.weather="none",this.line=new dQ({w:790,h:104,gap:27.5,high:22,size:17,big:50,dots:1.6}),this.clock=WJ("span"),this.said=WJ("p.said2"),this.count=WJ("p.count2"),this.win=WJ("section.fwin",{},this.canvas,WJ("i.lights3",{},WJ("i"),WJ("i"),WJ("i")),WJ("div.in",{},this.said,this.count,this.line.whole)),this.el=WJ("div.os",{},this.wall,WJ("div.menu2",{},D6("star"),WJ("b",{},"Friday"),WJ("span",{},"File"),WJ("span",{},"Edit"),WJ("span",{},"Window"),WJ("i.gap"),D6("wifi"),WJ("i.battery",{},WJ("i")),this.clock),WJ("i.notch"),this.win,WJ("div.dock2",{},["files","browser","calendar","notes","reminders","whatsapp","terminal","friday"].map(($)=>mQ($))));let Q=()=>this.clock.textContent=new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});Q(),setInterval(Q,5000),this.el.style.setProperty("--light",yX(J.light))}show(J){let Q=J.lines.length>0&&!["hear"].includes(J.phase),$=J.act?.from==="mac";this.win.dataset.state=J.phase,this.win.classList.toggle("lists",Q),this.said.textContent=J.phase==="rest"?_1():J.phase==="hear"?J.heard:`“${J.act.said}”`;let W=J.lines.filter((K)=>K.state==="done").length,Z=J.lines.length;if(this.count.textContent=J.phase==="rest"?"What can I do for you?":J.phase==="hear"?$?"I'm listening":"From your iPhone":J.phase==="think"?J.act.fast?"I know this one":`${Z} steps`:J.phase==="done"||J.phase==="stopped"?J.words:`${W} of ${Z} done`,this.sky.light=J.phase==="asks"?D8.asks:J.phase==="done"?D8.done:J.phase==="stopped"?D8.stopped:x8[i9.theme].light,this.sky.at=Q?{x:430,y:74,size:96}:{x:430,y:170,size:230},this.sky.energy={hear:1,think:0.7}[J.phase]??0.45,J.phase==="done"&&this.was!=="done")this.sky.burst();this.was=J.phase,this.line.show(J.lines,Math.max(0,J.at),J.calm)}draw(J){if(this.sky.draw(J),this.win.classList.contains("lists"))this.line.draw(J)}}var T1=(J)=>new Promise((Q,$)=>new qQ().load(J,Q,void 0,$));async function oO(J){let Q=(j)=>document.querySelector(j),{calm:$,tasks:W,room:Z}=J,K=Q(".stage"),H=(j,n,l)=>{if(j[n]!==l)j[n]=l,j.style.setProperty(n,l)};class X{constructor(j,n){this.at=this.want=j,this.long=n}step(j){if(this.at===this.want)return;if(this.at+=(this.want-this.at)*($?1:1-Math.exp(-j*4.6/this.long)),Math.abs(this.at-this.want)<0.0008)this.at=this.want}}let Y=new OZ,U=new RZ(Q("#star"),K,Y),N=new PZ,E=new xX,G=new X(0.42,0.75);U.calm=E.calm=$;let F={mac:{el:WJ("div.lay.on-mac",{"aria-hidden":"true"},N.el),w:zZ,h:hX},phone:{el:WJ("div.lay.on-phone",{},E.el),w:CZ,h:bX}},D=WJ("div.room.hand"),M=WJ("div.around");for(let j of Object.values(F))j.el.style.width=j.w+"px",j.el.style.height=j.h+"px";Z.prepend(F.mac.el),Z.append(M),D.append(F.phone.el),Q(".screens").append(D);let O=new IZ({stop:()=>L.rest()});Q(".bar").append(O.el);let q;try{if(J.ask.has("flat"))throw 0;q=new vQ(Q("#room"),K,{plaster:await T1("assets/plaster.webp")})}catch(j){if(j)console.info("No 3D here:",j.message);q=new vQ(null,K),document.documentElement.classList.add("flat")}let V=new LZ(q,M),k=(j,n,l)=>()=>j.map?j.map.to(n,l):[innerWidth/2,innerHeight/2],L=new kZ({clock:Y,star:U,phone:E,screen:N,pill:O,deck:V,spots:{pill:O.canvas,phone:k(F.phone,CZ/2,40),task:(j)=>{let{el:n}=W.cards[j],l=n.querySelector(".play");return l.getClientRects().length?l:n}}});L.calm=$;let P=Q(".truth"),C=Q(".said"),R=P.textContent;L.ears.push((j)=>{N.show(j),E.show(j),O.show(j);let n=j.lines.length,l=j.phase==="rest",i=n?j.lines.filter((o)=>o.state==="done"||o.state==="skipped").length/n:0;if(W.show(l?-1:L.i,i,j.phase),K.dataset.phase!==j.phase)K.dataset.phase=j.phase;let E0=l?R:j.act.truth;if(P.textContent!==E0)P.textContent=E0;let Z0=j.phase==="asks"?j.asked:j.phase==="done"||j.phase==="stopped"?j.words:"";if(Z0&&C.textContent!==Z0)C.textContent=Z0});let B=()=>{let j=(L.shared??0.42)>0.43;return q.tall?j?0.6:0.4:j?0.45:0.385};L.aims=()=>{G.want=B()};let A="",h=0,w={split:0,share:G.at},x=new c0(...x8.midnight.light),b=new c0,f={};function u(j,n){Y.tick(n),G.step(n),L.split.step(),L.carry.step();let{free:l}=J,{phase:i}=L.state;if(b.setRGB(...i==="asks"?D8.asks:i==="done"?D8.done:i==="stopped"?D8.stopped:x8.midnight.light),x.lerp(b,1-Math.exp(-n*4)),Math.abs(x.r-b.r)+Math.abs(x.b-b.b)<0.004)x.copy(b);let E0=L.split.at,Z0=E0*E0*E0*(E0*(E0*6-15)+10),o=L.carry.at,Q0=U.draw(j,n),I0=`${Z0} ${G.at} ${l}`;if(I0!==f.shape)f.shape=I0,V.aim({split:Z0,share:G.at,free:l,lean:[0,0]});let w0=V.step(n,$);H(K,"--words",(1-P7(jQ(Z0*2.2))).toFixed(3));let A0=[Z0,l,o,G.at,J.lean.map((x0)=>x0.toFixed(3)),x.getHexString(),q.w,q.h,q.shade.desk>0||Z0&&q.shade.table>0||w0||Q0?j:0].join();if(A0!==A){A=A0,h=0;let x0=Q0&&Z0>0&&(q.tall?Q0.y:Q0.x)<q.edge,d0=x0?"table":"desk",y0=Q0&&q.cameraOf(d0),t0=q.look({split:Z0,carry:o,share:G.at,free:l,lean:J.lean,night:1,light:x,star:Q0&&{room:d0,at:q.under(Q0.x,Q0.y,y0.position.length()*(x0?0.92:0.8),y0),much:Q0.much,light:x}});q.draw();for(let[Y0,q0]of Object.entries(F)){let z0=t0[Y0],S0=fQ(z0);if(S0!==q0.seen)q0.seen=S0,q0.el.classList.toggle("there",S0);if(S0)q0.map=hQ(q0.w,q0.h,z0),q0.el.style.transform=yQ(q0.w,q0.h,z0)}V.lay();let t=Math.round(q.edge);if(t!==f.edge||q.tall!==f.tall)f.edge=t,f.tall=q.tall,H(K,"--edge",t+"px"),K.classList.toggle("split",Z0>0),Z.style.clipPath=Z0>0?q.tall?`inset(${t}px 0 0 0)`:`inset(0 0 0 ${t}px)`:"";let K0=o>0;if(K0!==f.up)f.up=K0,D.classList.toggle("up",K0)}else h+=n;let H0=h<0.14;if(H0!==f.moving)f.moving=H0,K.classList.toggle("moving",H0);return N.draw(n),E.draw(n),O.draw(n),w.split=Z0,w.share=G.at,w}let r=()=>{U.resize(),O.fit(J.w),q.resize(),G.want=B(),f.shape="",A=""};return V.aim({split:0,share:G.at,free:J.free,lean:[0,0]}),q.look({split:0,carry:0,share:G.at,free:J.free,lean:[0,0],night:1,light:x}),L.tell({}),r(),Object.assign(J,{clock:Y,show:L,star:U,stage:q,deck:V,phone:E,screen:N,pill:O}),setTimeout(()=>q.ready(),700),addEventListener("keydown",(j)=>{if(j.key==="Escape")L.rest()}),{frame:u,resize:r,pick:(j)=>L.i===j&&!["rest","done","stopped"].includes(L.state.phase)?L.rest():L.start(j)}}export{oO as open};
