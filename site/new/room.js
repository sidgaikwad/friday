var GU=Object.defineProperty;var EU=(J)=>J;function NU(J,Q){this[J]=EU.bind(null,Q)}var qU=(J,Q)=>{for(var $ in Q)GU(J,$,{get:Q[$],enumerable:!0,configurable:!0,set:NU.bind(Q,$)})};var yW="188";var fW=0,iQ=1,hW=2;var q6=1,xW=2,i8=3,n9=0,pJ=1,iJ=2,D9=0,F6=1,D6=2,oQ=3,aQ=4,j7=5;var s9=100,bW=101,gW=102,pW=103,mW=104,dW=200,O6=201,lW=202,uW=203,cW=204,nW=205,sW=206,iW=207,oW=208,aW=209,rW=210,tW=211,eW=212,JK=213,QK=214,$K=0,ZK=1,WK=2,rQ=3,KK=4,HK=5,UK=6,YK=7,XK=0,GK=1,EK=2,k8=0,tQ=1,eQ=2,J$=3,Q$=4,$$=5,R6=6,Z$=7;var O9=301,o8=302,M6=303,L6=304,V6=1000,v7=1001,NK=1002,eJ=1003,y7=1004;var W$=1005;var W8=1006,qK=1007;var z8=1008;var O8=1009,FK=1010,DK=1011,B6=1012,K$=1013,a8=1014,K8=1015,oJ=1016,H$=1017,U$=1018,R9=1020,OK=35902,RK=35899,MK=1021,LK=1022,f8=1023,M9=1026,h8=1027,VK=1028,Y$=1029,L9=1030,X$=1031;var G$=1033,f7=33776,h7=33777,x7=33778,b7=33779,E$=35840,N$=35841,q$=35842,F$=35843,D$=36196,O$=37492,R$=37496,M$=37488,L$=37489,g7=37490,V$=37491,B$=37808,k$=37809,z$=37810,I$=37811,P$=37812,C$=37813,_$=37814,A$=37815,T$=37816,w$=37817,S$=37818,j$=37819,v$=37820,y$=37821,f$=36492,h$=36494,x$=36495,b$=36283,g$=36284,p7=36285,p$=36286;var m$=0,BK=1,x8="",r8="srgb",d$="srgb-linear",l$="linear",NJ="srgb";var kK=512,zK=513,IK=514,u$=515,PK=516,CK=517,c$=518,n$=519;var s$="300 es",i$=2000;function FU(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var DU={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")DU.Float16Array=Float16Array;function OU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function l9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function _K(){let J=l9("canvas");return J.style.display="block",J}var eZ={},u9=null;function o$(...J){let Q="THREE."+J.shift();if(u9)u9("log",Q,...J);else console.log(Q,...J)}function AK(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function p0(...J){J=AK(J);let Q="THREE."+J.shift();if(u9)u9("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function g0(...J){J=AK(J);let Q="THREE."+J.shift();if(u9)u9("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Z8(...J){let Q=J.join(" ");if(Q in eZ)return;eZ[Q]=!0,p0(...J)}function TK(J,Q,$){return new Promise(function(Z,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:Z()}}setTimeout(K,$)})}var wK={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class b8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,K=Z.length;W<K;W++)Z[W].call(this,J);J.target=null}}}var xJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var MQ=Math.PI/180,X6=180/Math.PI;function i9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(xJ[J&255]+xJ[J>>8&255]+xJ[J>>16&255]+xJ[J>>24&255]+"-"+xJ[Q&255]+xJ[Q>>8&255]+"-"+xJ[Q>>16&15|64]+xJ[Q>>24&255]+"-"+xJ[$&63|128]+xJ[$>>8&255]+"-"+xJ[$>>16&255]+xJ[$>>24&255]+xJ[Z&255]+xJ[Z>>8&255]+xJ[Z>>16&255]+xJ[Z>>24&255]).toLowerCase()}function s0(J,Q,$){return Math.max(Q,Math.min($,J))}function RU(J,Q){return(J%Q+Q)%Q}function LQ(J,Q,$){return(1-$)*J+$*Q}function m7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function a$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function MU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=a$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function LU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=a$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class $0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*$-K*Z+J.x,this.y=W*Z+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class g8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,K,H){let U=$[Z+0],Y=$[Z+1],X=$[Z+2],G=$[Z+3],N=W[K+0],E=W[K+1],q=W[K+2],R=W[K+3];if(G!==R||U!==N||Y!==E||X!==q){let L=U*N+Y*E+X*q+G*R;if(L<0)N=-N,E=-E,q=-q,R=-R,L=-L;let D=1-H;if(L<0.9995){let O=Math.acos(L),I=Math.sin(O);D=Math.sin(D*O)/I,H=Math.sin(H*O)/I,U=U*D+N*H,Y=Y*D+E*H,X=X*D+q*H,G=G*D+R*H}else{U=U*D+N*H,Y=Y*D+E*H,X=X*D+q*H,G=G*D+R*H;let O=1/Math.sqrt(U*U+Y*Y+X*X+G*G);U*=O,Y*=O,X*=O,G*=O}}J[Q]=U,J[Q+1]=Y,J[Q+2]=X,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,Z,W,K){let H=$[Z],U=$[Z+1],Y=$[Z+2],X=$[Z+3],G=W[K],N=W[K+1],E=W[K+2],q=W[K+3];return J[Q]=H*q+X*G+U*E-Y*N,J[Q+1]=U*q+X*N+Y*G-H*E,J[Q+2]=Y*q+X*E+H*N-U*G,J[Q+3]=X*q-H*G-U*N-Y*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:K}=J,H=Math.cos,U=Math.sin,Y=H($/2),X=H(Z/2),G=H(W/2),N=U($/2),E=U(Z/2),q=U(W/2);switch(K){case"XYZ":this._x=N*X*G+Y*E*q,this._y=Y*E*G-N*X*q,this._z=Y*X*q+N*E*G,this._w=Y*X*G-N*E*q;break;case"YXZ":this._x=N*X*G+Y*E*q,this._y=Y*E*G-N*X*q,this._z=Y*X*q-N*E*G,this._w=Y*X*G+N*E*q;break;case"ZXY":this._x=N*X*G-Y*E*q,this._y=Y*E*G+N*X*q,this._z=Y*X*q+N*E*G,this._w=Y*X*G-N*E*q;break;case"ZYX":this._x=N*X*G-Y*E*q,this._y=Y*E*G+N*X*q,this._z=Y*X*q-N*E*G,this._w=Y*X*G+N*E*q;break;case"YZX":this._x=N*X*G+Y*E*q,this._y=Y*E*G+N*X*q,this._z=Y*X*q-N*E*G,this._w=Y*X*G-N*E*q;break;case"XZY":this._x=N*X*G-Y*E*q,this._y=Y*E*G-N*X*q,this._z=Y*X*q+N*E*G,this._w=Y*X*G+N*E*q;break;default:p0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],K=Q[1],H=Q[5],U=Q[9],Y=Q[2],X=Q[6],G=Q[10],N=$+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(X-U)*E,this._y=(W-Y)*E,this._z=(K-Z)*E}else if($>H&&$>G){let E=2*Math.sqrt(1+$-H-G);this._w=(X-U)/E,this._x=0.25*E,this._y=(Z+K)/E,this._z=(W+Y)/E}else if(H>G){let E=2*Math.sqrt(1+H-$-G);this._w=(W-Y)/E,this._x=(Z+K)/E,this._y=0.25*E,this._z=(U+X)/E}else{let E=2*Math.sqrt(1+G-$-H);this._w=(K-Z)/E,this._x=(W+Y)/E,this._y=(U+X)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(s0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=Q._x,U=Q._y,Y=Q._z,X=Q._w;return this._x=$*X+K*H+Z*Y-W*U,this._y=Z*X+K*U+W*H-$*Y,this._z=W*X+K*Y+$*U-Z*H,this._w=K*X-$*H-Z*U-W*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,W=-W,K=-K,H=-H;let U=1-Q;if(H<0.9995){let Y=Math.acos(H),X=Math.sin(Y);U=Math.sin(U*Y)/X,Q=Math.sin(Q*Y)/X,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+W*Q,this._w=this._w*U+K*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+W*Q,this._w=this._w*U+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(JW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(JW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*K,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*K,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,K=J.y,H=J.z,U=J.w,Y=2*(K*Z-H*$),X=2*(H*Q-W*Z),G=2*(W*$-K*Q);return this.x=Q+U*Y+K*G-H*X,this.y=$+U*X+H*Y-W*G,this.z=Z+U*G+W*X-K*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,K=Q.x,H=Q.y,U=Q.z;return this.x=Z*U-W*H,this.y=W*K-$*U,this.z=$*H-Z*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return VQ.copy(this).projectOnVector(J),this.sub(VQ)}reflect(J){return this.sub(VQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var VQ=new j,JW=new g8;class l0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,W,K,H,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,U,Y)}set(J,Q,$,Z,W,K,H,U,Y){let X=this.elements;return X[0]=J,X[1]=Z,X[2]=H,X[3]=Q,X[4]=W,X[5]=U,X[6]=$,X[7]=K,X[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[3],U=$[6],Y=$[1],X=$[4],G=$[7],N=$[2],E=$[5],q=$[8],R=Z[0],L=Z[3],D=Z[6],O=Z[1],I=Z[4],z=Z[7],B=Z[2],C=Z[5],P=Z[8];return W[0]=K*R+H*O+U*B,W[3]=K*L+H*I+U*C,W[6]=K*D+H*z+U*P,W[1]=Y*R+X*O+G*B,W[4]=Y*L+X*I+G*C,W[7]=Y*D+X*z+G*P,W[2]=N*R+E*O+q*B,W[5]=N*L+E*I+q*C,W[8]=N*D+E*z+q*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],U=J[6],Y=J[7],X=J[8];return Q*K*X-Q*H*Y-$*W*X+$*H*U+Z*W*Y-Z*K*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],U=J[6],Y=J[7],X=J[8],G=X*K-H*Y,N=H*U-X*W,E=Y*W-K*U,q=Q*G+$*N+Z*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/q;return J[0]=G*R,J[1]=(Z*Y-X*$)*R,J[2]=(H*$-Z*K)*R,J[3]=N*R,J[4]=(X*Q-Z*U)*R,J[5]=(Z*W-H*Q)*R,J[6]=E*R,J[7]=($*U-Y*Q)*R,J[8]=(K*Q-$*W)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,K,H){let U=Math.cos(W),Y=Math.sin(W);return this.set($*U,$*Y,-$*(U*K+Y*H)+K+J,-Z*Y,Z*U,-Z*(-Y*K+U*H)+H+Q,0,0,1),this}scale(J,Q){return Z8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(BQ.makeScale(J,Q)),this}rotate(J){return Z8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(BQ.makeRotation(-J)),this}translate(J,Q){return Z8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(BQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var BQ=new l0,QW=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),$W=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function VU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,H){if(this.enabled===!1||K===H||!K||!H)return W;if(this.spaces[K].transfer==="srgb")W.r=v8(W.r),W.g=v8(W.g),W.b=v8(W.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")W.r=d9(W.r),W.g=d9(W.g),W.b=d9(W.b);return W},workingToColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},colorSpaceToWorking:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,H){return W.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:QW,fromXYZ:$W,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:QW,fromXYZ:$W,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var QJ=VU();function v8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function d9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var A9;class r${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(A9===void 0)A9=l9("canvas");A9.width=J.width,A9.height=J.height;let Z=A9.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=A9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=l9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let K=0;K<W.length;K++)W[K]=v8(W[K]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(v8(Q[$]/255)*255);else Q[$]=v8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return p0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var BU=0;class k6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BU++}),this.uuid=i9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let K=0,H=Z.length;K<H;K++)if(Z[K].isDataTexture)W.push(kQ(Z[K].image));else W.push(kQ(Z[K]))}else W=kQ(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function kQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return r$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return p0("Texture: Unable to serialize Texture."),{}}var kU=0,zQ=new j;class vJ extends b8{constructor(J=vJ.DEFAULT_IMAGE,Q=vJ.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,K=1008,H=1023,U=1009,Y=vJ.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:kU++}),this.uuid=i9(),this.name="",this.source=new k6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=K,this.anisotropy=Y,this.format=H,this.internalFormat=null,this.type=U,this.offset=new $0(0,0),this.repeat=new $0(1,1),this.center=new $0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zQ).x}get height(){return this.source.getSize(zQ).y}get depth(){return this.source.getSize(zQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){p0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){p0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}vJ.DEFAULT_IMAGE=null;vJ.DEFAULT_MAPPING=300;vJ.DEFAULT_ANISOTROPY=1;class DJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z+K[12]*W,this.y=K[1]*Q+K[5]*$+K[9]*Z+K[13]*W,this.z=K[2]*Q+K[6]*$+K[10]*Z+K[14]*W,this.w=K[3]*Q+K[7]*$+K[11]*Z+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=s0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,K=0.01,H=0.1,U=J.elements,Y=U[0],X=U[4],G=U[8],N=U[1],E=U[5],q=U[9],R=U[2],L=U[6],D=U[10];if(Math.abs(X-N)<0.01&&Math.abs(G-R)<0.01&&Math.abs(q-L)<0.01){if(Math.abs(X+N)<0.1&&Math.abs(G+R)<0.1&&Math.abs(q+L)<0.1&&Math.abs(Y+E+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(Y+1)/2,z=(E+1)/2,B=(D+1)/2,C=(X+N)/4,P=(G+R)/4,F=(q+L)/4;if(I>z&&I>B)if(I<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(I),Z=C/$,W=P/$;else if(z>B)if(z<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(z),$=C/Z,W=F/Z;else if(B<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(B),$=P/W,Z=F/W;return this.set($,Z,W,Q),this}let O=Math.sqrt((L-q)*(L-q)+(G-R)*(G-R)+(N-X)*(N-X));if(Math.abs(O)<0.001)O=1;return this.x=(L-q)/O,this.y=(G-R)/O,this.z=(N-X)/O,this.w=Math.acos((Y+E+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this.w=s0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this.w=s0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t$ extends b8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new DJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new DJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let W=0;W<Z;W++)this.textures[W]=new vJ({width:J,height:Q,depth:$.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,K=this.textures.length;W<K;W++){let H=this.textures[W],U=H.images?H.images[0]:H.image;if(U.width=J,U.height=Q,U.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new k6(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mJ extends t${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class d7 extends vJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class e$ extends vJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class GJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,W,K,H,U,Y,X,G,N,E,q,R,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,U,Y,X,G,N,E,q,R,L)}set(J,Q,$,Z,W,K,H,U,Y,X,G,N,E,q,R,L){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=W,D[5]=K,D[9]=H,D[13]=U,D[2]=Y,D[6]=X,D[10]=G,D[14]=N,D[3]=E,D[7]=q,D[11]=R,D[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new GJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/T9.setFromMatrixColumn(J,0).length(),W=1/T9.setFromMatrixColumn(J,1).length(),K=1/T9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,K=Math.cos($),H=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),X=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let N=K*X,E=K*G,q=H*X,R=H*G;Q[0]=U*X,Q[4]=-U*G,Q[8]=Y,Q[1]=E+q*Y,Q[5]=N-R*Y,Q[9]=-H*U,Q[2]=R-N*Y,Q[6]=q+E*Y,Q[10]=K*U}else if(J.order==="YXZ"){let N=U*X,E=U*G,q=Y*X,R=Y*G;Q[0]=N+R*H,Q[4]=q*H-E,Q[8]=K*Y,Q[1]=K*G,Q[5]=K*X,Q[9]=-H,Q[2]=E*H-q,Q[6]=R+N*H,Q[10]=K*U}else if(J.order==="ZXY"){let N=U*X,E=U*G,q=Y*X,R=Y*G;Q[0]=N-R*H,Q[4]=-K*G,Q[8]=q+E*H,Q[1]=E+q*H,Q[5]=K*X,Q[9]=R-N*H,Q[2]=-K*Y,Q[6]=H,Q[10]=K*U}else if(J.order==="ZYX"){let N=K*X,E=K*G,q=H*X,R=H*G;Q[0]=U*X,Q[4]=q*Y-E,Q[8]=N*Y+R,Q[1]=U*G,Q[5]=R*Y+N,Q[9]=E*Y-q,Q[2]=-Y,Q[6]=H*U,Q[10]=K*U}else if(J.order==="YZX"){let N=K*U,E=K*Y,q=H*U,R=H*Y;Q[0]=U*X,Q[4]=R-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=K*X,Q[9]=-H*X,Q[2]=-Y*X,Q[6]=E*G+q,Q[10]=N-R*G}else if(J.order==="XZY"){let N=K*U,E=K*Y,q=H*U,R=H*Y;Q[0]=U*X,Q[4]=-G,Q[8]=Y*X,Q[1]=N*G+R,Q[5]=K*X,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=H*X,Q[10]=R*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(zU,J,IU)}lookAt(J,Q,$){let Z=this.elements;if(aJ.subVectors(J,Q),aJ.lengthSq()===0)aJ.z=1;if(aJ.normalize(),u8.crossVectors($,aJ),u8.lengthSq()===0){if(Math.abs($.z)===1)aJ.x+=0.0001;else aJ.z+=0.0001;aJ.normalize(),u8.crossVectors($,aJ)}return u8.normalize(),J7.crossVectors(aJ,u8),Z[0]=u8.x,Z[4]=J7.x,Z[8]=aJ.x,Z[1]=u8.y,Z[5]=J7.y,Z[9]=aJ.y,Z[2]=u8.z,Z[6]=J7.z,Z[10]=aJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[4],U=$[8],Y=$[12],X=$[1],G=$[5],N=$[9],E=$[13],q=$[2],R=$[6],L=$[10],D=$[14],O=$[3],I=$[7],z=$[11],B=$[15],C=Z[0],P=Z[4],F=Z[8],k=Z[12],T=Z[1],w=Z[5],S=Z[9],p=Z[13],h=Z[2],f=Z[6],u=Z[10],d=Z[14],x=Z[3],r=Z[7],n=Z[11],o=Z[15];return W[0]=K*C+H*T+U*h+Y*x,W[4]=K*P+H*w+U*f+Y*r,W[8]=K*F+H*S+U*u+Y*n,W[12]=K*k+H*p+U*d+Y*o,W[1]=X*C+G*T+N*h+E*x,W[5]=X*P+G*w+N*f+E*r,W[9]=X*F+G*S+N*u+E*n,W[13]=X*k+G*p+N*d+E*o,W[2]=q*C+R*T+L*h+D*x,W[6]=q*P+R*w+L*f+D*r,W[10]=q*F+R*S+L*u+D*n,W[14]=q*k+R*p+L*d+D*o,W[3]=O*C+I*T+z*h+B*x,W[7]=O*P+I*w+z*f+B*r,W[11]=O*F+I*S+z*u+B*n,W[15]=O*k+I*p+z*d+B*o,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],K=J[1],H=J[5],U=J[9],Y=J[13],X=J[2],G=J[6],N=J[10],E=J[14],q=J[3],R=J[7],L=J[11],D=J[15],O=U*E-Y*N,I=H*E-Y*G,z=H*N-U*G,B=K*E-Y*X,C=K*N-U*X,P=K*G-H*X;return Q*(R*O-L*I+D*z)-$*(q*O-L*B+D*C)+Z*(q*I-R*B+D*P)-W*(q*z-R*C+L*P)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[1],K=J[5],H=J[9],U=J[2],Y=J[6],X=J[10];return Q*(K*X-H*Y)-$*(W*X-H*U)+Z*(W*Y-K*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],U=J[6],Y=J[7],X=J[8],G=J[9],N=J[10],E=J[11],q=J[12],R=J[13],L=J[14],D=J[15],O=Q*H-$*K,I=Q*U-Z*K,z=Q*Y-W*K,B=$*U-Z*H,C=$*Y-W*H,P=Z*Y-W*U,F=X*R-G*q,k=X*L-N*q,T=X*D-E*q,w=G*L-N*R,S=G*D-E*R,p=N*D-E*L,h=O*p-I*S+z*w+B*T-C*k+P*F;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/h;return J[0]=(H*p-U*S+Y*w)*f,J[1]=(Z*S-$*p-W*w)*f,J[2]=(R*P-L*C+D*B)*f,J[3]=(N*C-G*P-E*B)*f,J[4]=(U*T-K*p-Y*k)*f,J[5]=(Q*p-Z*T+W*k)*f,J[6]=(L*z-q*P-D*I)*f,J[7]=(X*P-N*z+E*I)*f,J[8]=(K*S-H*T+Y*F)*f,J[9]=($*T-Q*S-W*F)*f,J[10]=(q*C-R*z+D*O)*f,J[11]=(G*z-X*C-E*O)*f,J[12]=(H*k-K*w-U*F)*f,J[13]=(Q*w-$*k+Z*F)*f,J[14]=(R*I-q*B-L*O)*f,J[15]=(X*B-G*I+N*O)*f,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,K=J.x,H=J.y,U=J.z,Y=W*K,X=W*H;return this.set(Y*K+$,Y*H-Z*U,Y*U+Z*H,0,Y*H+Z*U,X*H+$,X*U-Z*K,0,Y*U-Z*H,X*U+Z*K,W*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,K){return this.set(1,$,W,0,J,1,K,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,K=Q._y,H=Q._z,U=Q._w,Y=W+W,X=K+K,G=H+H,N=W*Y,E=W*X,q=W*G,R=K*X,L=K*G,D=H*G,O=U*Y,I=U*X,z=U*G,B=$.x,C=$.y,P=$.z;return Z[0]=(1-(R+D))*B,Z[1]=(E+z)*B,Z[2]=(q-I)*B,Z[3]=0,Z[4]=(E-z)*C,Z[5]=(1-(N+D))*C,Z[6]=(L+O)*C,Z[7]=0,Z[8]=(q+I)*P,Z[9]=(L-O)*P,Z[10]=(1-(N+R))*P,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let W=this.determinantAffine();if(W===0)return $.set(1,1,1),Q.identity(),this;let K=T9.set(Z[0],Z[1],Z[2]).length(),H=T9.set(Z[4],Z[5],Z[6]).length(),U=T9.set(Z[8],Z[9],Z[10]).length();if(W<0)K=-K;N8.copy(this);let Y=1/K,X=1/H,G=1/U;return N8.elements[0]*=Y,N8.elements[1]*=Y,N8.elements[2]*=Y,N8.elements[4]*=X,N8.elements[5]*=X,N8.elements[6]*=X,N8.elements[8]*=G,N8.elements[9]*=G,N8.elements[10]*=G,Q.setFromRotationMatrix(N8),$.x=K,$.y=H,$.z=U,this}makePerspective(J,Q,$,Z,W,K,H=2000,U=!1){let Y=this.elements,X=2*W/(Q-J),G=2*W/($-Z),N=(Q+J)/(Q-J),E=($+Z)/($-Z),q,R;if(U)q=W/(K-W),R=K*W/(K-W);else if(H===2000)q=-(K+W)/(K-W),R=-2*K*W/(K-W);else if(H===2001)q=-K/(K-W),R=-K*W/(K-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=X,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=G,Y[9]=E,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=R,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,W,K,H=2000,U=!1){let Y=this.elements,X=2/(Q-J),G=2/($-Z),N=-(Q+J)/(Q-J),E=-($+Z)/($-Z),q,R;if(U)q=1/(K-W),R=K/(K-W);else if(H===2000)q=-2/(K-W),R=-(K+W)/(K-W);else if(H===2001)q=-1/(K-W),R=-W/(K-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=X,Y[4]=0,Y[8]=0,Y[12]=N,Y[1]=0,Y[5]=G,Y[9]=0,Y[13]=E,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=R,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var T9=new j,N8=new GJ,zU=new j(0,0,0),IU=new j(1,1,1),u8=new j,J7=new j,aJ=new j,ZW=new GJ,WW=new g8;class y8{constructor(J=0,Q=0,$=0,Z=y8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],K=Z[4],H=Z[8],U=Z[1],Y=Z[5],X=Z[9],G=Z[2],N=Z[6],E=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(s0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,E),this._z=Math.atan2(-K,W);else this._x=Math.atan2(N,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(s0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,Y);else this._y=0,this._z=Math.atan2(U,W);break;case"ZYX":if(this._y=Math.asin(-s0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(U,W);else this._x=0,this._z=Math.atan2(-K,Y);break;case"YZX":if(this._z=Math.asin(s0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-X,Y),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-s0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,Y),this._y=Math.atan2(H,W);else this._x=Math.atan2(-X,E),this._y=0;break;default:p0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return ZW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(ZW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return WW.setFromEuler(this),this.setFromQuaternion(WW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}y8.DEFAULT_ORDER="XYZ";class l7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var PU=0,KW=new j,w9=new g8,_8=new GJ,Q7=new j,$6=new j,CU=new j,_U=new g8,HW=new j(1,0,0),UW=new j(0,1,0),YW=new j(0,0,1),XW={type:"added"},AU={type:"removed"},S9={type:"childadded",child:null},IQ={type:"childremoved",child:null},PQ=!0,CQ=!0;class sJ extends b8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:PU++}),this.uuid=i9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sJ.DEFAULT_UP.clone();let J=new j,Q=new y8,$=new g8,Z=new j(1,1,1);function W(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new GJ},normalMatrix:{value:new l0}}),this.matrix=new GJ,this.matrixWorld=new GJ,this.matrixAutoUpdate=PQ,this.matrixWorldAutoUpdate=CQ,this.matrixWorldNeedsUpdate=!1,this.layers=new l7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return w9.setFromAxisAngle(J,Q),this.quaternion.multiply(w9),this}rotateOnWorldAxis(J,Q){return w9.setFromAxisAngle(J,Q),this.quaternion.premultiply(w9),this}rotateX(J){return this.rotateOnAxis(HW,J)}rotateY(J){return this.rotateOnAxis(UW,J)}rotateZ(J){return this.rotateOnAxis(YW,J)}translateOnAxis(J,Q){return KW.copy(J).applyQuaternion(this.quaternion),this.position.add(KW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(HW,J)}translateY(J){return this.translateOnAxis(UW,J)}translateZ(J){return this.translateOnAxis(YW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(_8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)Q7.copy(J);else Q7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),$6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)_8.lookAt($6,Q7,this.up);else _8.lookAt(Q7,$6,this.up);if(this.quaternion.setFromRotationMatrix(_8),Z)_8.extractRotation(Z.matrixWorld),w9.setFromRotationMatrix(_8),this.quaternion.premultiply(w9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return g0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XW),S9.child=J,this.dispatchEvent(S9),S9.child=null;else g0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(AU),IQ.child=J,this.dispatchEvent(IQ),IQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),_8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),_8.multiply(J.parent.matrixWorld);return J.applyMatrix4(_8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XW),S9.child=J,this.dispatchEvent(S9),S9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,K=Z.length;W<K;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($6,J,CU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($6,_U,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*Z,W[13]+=$-W[1]*Q-W[5]*$-W[9]*Z,W[14]+=Z-W[2]*Q-W[6]*$-W[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let W=this.children;for(let K=0,H=W.length;K<H;K++)W[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(H,U){if(H[U.uuid]===void 0)H[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let U=H.shapes;if(Array.isArray(U))for(let Y=0,X=U.length;Y<X;Y++){let G=U[Y];W(J.shapes,G)}else W(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let U=0,Y=this.material.length;U<Y;U++)H.push(W(J.materials,this.material[U]));Z.material=H}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let U=this.animations[H];Z.animations.push(W(J.animations,U))}}if(Q){let H=K(J.geometries),U=K(J.materials),Y=K(J.textures),X=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),q=K(J.nodes);if(H.length>0)$.geometries=H;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(X.length>0)$.images=X;if(G.length>0)$.shapes=G;if(N.length>0)$.skeletons=N;if(E.length>0)$.animations=E;if(q.length>0)$.nodes=q}return $.object=Z,$;function K(H){let U=[];for(let Y in H){let X=H[Y];delete X.metadata,U.push(X)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Z8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),PQ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Z8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),PQ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Z8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CQ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Z8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CQ=J}}sJ.DEFAULT_UP=new j(0,1,0);class gJ extends sJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var TU={type:"move"};class z6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new gJ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new gJ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new gJ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,W=null,K=null,H=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){K=!0;for(let R of J.hand.values()){let L=Q.getJointPose(R,$),D=this._getHandJoint(Y,R);if(L!==null)D.matrix.fromArray(L.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=L.radius;D.visible=L!==null}let X=Y.joints["index-finger-tip"],G=Y.joints["thumb-tip"],N=X.position.distanceTo(G.position),E=0.02,q=0.005;if(Y.inputState.pinching&&N>E+q)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&N<=E-q)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(U.matrix.fromArray(W.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,W.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(W.linearVelocity);else U.hasLinearVelocity=!1;if(W.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(W.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&W!==null)Z=W;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(TU)}}}if(H!==null)H.visible=Z!==null;if(U!==null)U.visible=W!==null;if(Y!==null)Y.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new gJ;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var SK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},q8={h:0,s:0,l:0},U9={h:0,s:0,l:0};function _Q(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class h0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,QJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=QJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,QJ.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=QJ.workingColorSpace){if(J=RU(J,1),Q=s0(Q,0,1),$=s0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-W;this.r=_Q(K,W,J+0.3333333333333333),this.g=_Q(K,W,J),this.b=_Q(K,W,J-0.3333333333333333)}return QJ.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)p0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=Z[1],H=Z[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:p0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else p0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=SK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else p0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=v8(J.r),this.g=v8(J.g),this.b=v8(J.b),this}copyLinearToSRGB(J){return this.r=d9(J.r),this.g=d9(J.g),this.b=d9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return QJ.workingToColorSpace(bJ.copy(this),J),Math.round(s0(bJ.r*255,0,255))*65536+Math.round(s0(bJ.g*255,0,255))*256+Math.round(s0(bJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=QJ.workingColorSpace){QJ.workingToColorSpace(bJ.copy(this),Q);let{r:$,g:Z,b:W}=bJ,K=Math.max($,Z,W),H=Math.min($,Z,W),U,Y,X=(H+K)/2;if(H===K)U=0,Y=0;else{let G=K-H;switch(Y=X<=0.5?G/(K+H):G/(2-K-H),K){case $:U=(Z-W)/G+(Z<W?6:0);break;case Z:U=(W-$)/G+2;break;case W:U=($-Z)/G+4;break}U/=6}return J.h=U,J.s=Y,J.l=X,J}getRGB(J,Q=QJ.workingColorSpace){return QJ.workingToColorSpace(bJ.copy(this),Q),J.r=bJ.r,J.g=bJ.g,J.b=bJ.b,J}getStyle(J="srgb"){QJ.workingToColorSpace(bJ.copy(this),J);let{r:Q,g:$,b:Z}=bJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(q8),this.setHSL(q8.h+J,q8.s+Q,q8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(q8),J.getHSL(U9),q8.s===0)q8.h=U9.h;if(U9.s===0)U9.h=q8.h;let $=LQ(q8.h,U9.h,Q),Z=LQ(q8.s,U9.s,Q),W=LQ(q8.l,U9.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bJ=new h0;h0.NAMES=SK;class I6 extends sJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new y8,this.environmentIntensity=1,this.environmentRotation=new y8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var F8=new j,A8=new j,AQ=new j,T8=new j,j9=new j,v9=new j,GW=new j,TQ=new j,wQ=new j,SQ=new j,jQ=new DJ,vQ=new DJ,yQ=new DJ;class j8{constructor(J=new j,Q=new j,$=new j){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),F8.subVectors(J,Q),Z.cross(F8);let W=Z.lengthSq();if(W>0)return Z.multiplyScalar(1/Math.sqrt(W));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,W){F8.subVectors(Z,Q),A8.subVectors($,Q),AQ.subVectors(J,Q);let K=F8.dot(F8),H=F8.dot(A8),U=F8.dot(AQ),Y=A8.dot(A8),X=A8.dot(AQ),G=K*Y-H*H;if(G===0)return W.set(0,0,0),null;let N=1/G,E=(Y*U-H*X)*N,q=(K*X-H*U)*N;return W.set(1-E-q,q,E)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,T8)===null)return!1;return T8.x>=0&&T8.y>=0&&T8.x+T8.y<=1}static getInterpolation(J,Q,$,Z,W,K,H,U){if(this.getBarycoord(J,Q,$,Z,T8)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(W,T8.x),U.addScaledVector(K,T8.y),U.addScaledVector(H,T8.z),U}static getInterpolatedAttribute(J,Q,$,Z,W,K){return jQ.setScalar(0),vQ.setScalar(0),yQ.setScalar(0),jQ.fromBufferAttribute(J,Q),vQ.fromBufferAttribute(J,$),yQ.fromBufferAttribute(J,Z),K.setScalar(0),K.addScaledVector(jQ,W.x),K.addScaledVector(vQ,W.y),K.addScaledVector(yQ,W.z),K}static isFrontFacing(J,Q,$,Z){return F8.subVectors($,Q),A8.subVectors(J,Q),F8.cross(A8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return F8.subVectors(this.c,this.b),A8.subVectors(this.a,this.b),F8.cross(A8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return j8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return j8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,W){return j8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,W)}containsPoint(J){return j8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return j8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,W=this.c,K,H;j9.subVectors(Z,$),v9.subVectors(W,$),TQ.subVectors(J,$);let U=j9.dot(TQ),Y=v9.dot(TQ);if(U<=0&&Y<=0)return Q.copy($);wQ.subVectors(J,Z);let X=j9.dot(wQ),G=v9.dot(wQ);if(X>=0&&G<=X)return Q.copy(Z);let N=U*G-X*Y;if(N<=0&&U>=0&&X<=0&&U-X>0)return K=U/(U-X),Q.copy($).addScaledVector(j9,K);SQ.subVectors(J,W);let E=j9.dot(SQ),q=v9.dot(SQ);if(q>=0&&E<=q)return Q.copy(W);let R=E*Y-U*q;if(R<=0&&Y>=0&&q<=0)return H=Y/(Y-q),Q.copy($).addScaledVector(v9,H);let L=X*q-E*G;if(L<=0&&G-X>=0&&E-q>=0)return GW.subVectors(W,Z),H=(G-X)/(G-X+(E-q)),Q.copy(Z).addScaledVector(GW,H);let D=1/(L+R+N);return K=R*D,H=N*D,Q.copy($).addScaledVector(j9,K).addScaledVector(v9,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class V9{constructor(J=new j(1/0,1/0,1/0),Q=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(D8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(D8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=D8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=W.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,D8);else D8.fromBufferAttribute(W,K);D8.applyMatrix4(J.matrixWorld),this.expandByPoint(D8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();$7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();$7.copy($.boundingBox)}$7.applyMatrix4(J.matrixWorld),this.union($7)}}let Z=J.children;for(let W=0,K=Z.length;W<K;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,D8),D8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(Z6),Z7.subVectors(this.max,Z6),y9.subVectors(J.a,Z6),f9.subVectors(J.b,Z6),h9.subVectors(J.c,Z6),!fQ(wU,y9,f9,h9,Z7))return!1;c8.subVectors(f9,y9),n8.subVectors(h9,f9),Y9.subVectors(y9,h9);let Q=[0,-c8.z,c8.y,0,-n8.z,n8.y,0,-Y9.z,Y9.y,c8.z,0,-c8.x,n8.z,0,-n8.x,Y9.z,0,-Y9.x,-c8.y,c8.x,0,-n8.y,n8.x,0,-Y9.y,Y9.x,0];if(!fQ(Q,y9,f9,h9,Z7))return!1;return W7.crossVectors(c8,n8),Q=[W7.x,W7.y,W7.z],fQ(Q,y9,f9,h9,Z7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,D8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(D8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return w8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),w8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),w8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),w8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),w8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),w8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),w8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),w8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(w8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var w8=[new j,new j,new j,new j,new j,new j,new j,new j],D8=new j,$7=new V9,y9=new j,f9=new j,h9=new j,c8=new j,n8=new j,Y9=new j,Z6=new j,Z7=new j,W7=new j,X9=new j,wU=[1,0,0,0,1,0,0,0,1];function fQ(J,Q,$,Z,W){for(let K=0,H=J.length-3;K<=H;K+=3){X9.fromArray(J,K);let U=W.x*Math.abs(X9.x)+W.y*Math.abs(X9.y)+W.z*Math.abs(X9.z),Y=Q.dot(X9),X=$.dot(X9),G=Z.dot(X9);if(Math.max(-Math.max(Y,X,G),Math.min(Y,X,G))>U)return!1}return!0}var BJ=new j,K7=new $0,SU=0;class tJ extends b8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SU++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?a$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)K7.fromBufferAttribute(this,Q),K7.applyMatrix3(J),this.setXY(Q,K7.x,K7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)BJ.fromBufferAttribute(this,Q),BJ.applyMatrix3(J),this.setXYZ(Q,BJ.x,BJ.y,BJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)BJ.fromBufferAttribute(this,Q),BJ.applyMatrix4(J),this.setXYZ(Q,BJ.x,BJ.y,BJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)BJ.fromBufferAttribute(this,Q),BJ.applyNormalMatrix(J),this.setXYZ(Q,BJ.x,BJ.y,BJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)BJ.fromBufferAttribute(this,Q),BJ.transformDirection(J),this.setXYZ(Q,BJ.x,BJ.y,BJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):MU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):LU(J,this.array)}}class P6 extends tJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class C6 extends tJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class XJ extends tJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var jU=new V9,W6=new j,hQ=new j;class o9{constructor(J=new j,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else jU.setFromPoints(J).getCenter($);let Z=0;for(let W=0,K=J.length;W<K;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;W6.subVectors(J,this.center);let Q=W6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(W6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else hQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(W6.copy(J.center).add(hQ)),this.expandByPoint(W6.copy(J.center).sub(hQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var vU=0,$8=new GJ,xQ=new sJ,x9=new j,rJ=new V9,K6=new V9,L8=new j,H7=new j,U7=new j;class CJ extends b8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vU++}),this.uuid=i9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((FU(J))?C6:P6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new l0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return $8.makeRotationFromQuaternion(J),this.applyMatrix4($8),this}rotateX(J){return $8.makeRotationX(J),this.applyMatrix4($8),this}rotateY(J){return $8.makeRotationY(J),this.applyMatrix4($8),this}rotateZ(J){return $8.makeRotationZ(J),this.applyMatrix4($8),this}translate(J,Q,$){return $8.makeTranslation(J,Q,$),this.applyMatrix4($8),this}scale(J,Q,$){return $8.makeScale(J,Q,$),this.applyMatrix4($8),this}lookAt(J){return xQ.lookAt(J),xQ.updateMatrix(),this.applyMatrix4(xQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(x9).negate(),this.translate(x9.x,x9.y,x9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new XJ($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)p0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new V9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(rJ.setFromBufferAttribute(W),this.morphTargetsRelative)H7.addVectors(this.boundingBox.min,rJ.min),U7.addVectors(this.boundingBox.max,rJ.max),this.boundingBox.expandByPoint(H7),this.boundingBox.expandByPoint(U7);else this.boundingBox.expandByPoint(rJ.min),this.boundingBox.expandByPoint(rJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))g0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new o9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(J){let $=this.boundingSphere.center;if(rJ.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W];if(K6.setFromBufferAttribute(H),this.morphTargetsRelative)H7.addVectors(rJ.min,K6.min),U7.addVectors(rJ.max,K6.max),rJ.expandByPoint(H7),rJ.expandByPoint(U7);else rJ.expandByPoint(K6.min),rJ.expandByPoint(K6.max)}rJ.getCenter($);let Z=0;for(let W=0,K=J.count;W<K;W++)L8.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(L8));if(Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W],U=this.morphTargetsRelative;for(let Y=0,X=H.count;Y<X;Y++){if(L8.fromBufferAttribute(H,Y),U)x9.fromBufferAttribute(J,Y),L8.add(x9);Z=Math.max(Z,$.distanceToSquared(L8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))g0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){g0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new tJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],U=[],Y=new Uint8Array($.count);for(let k=0;k<$.count;k++)H[k]=new j,U[k]=new j;let X=new j,G=new j,N=new j,E=new $0,q=new $0,R=new $0,L=new j,D=new j;function O(k,T,w){Y[k]=Y[T]=Y[w]=1,X.fromBufferAttribute($,k),G.fromBufferAttribute($,T),N.fromBufferAttribute($,w),E.fromBufferAttribute(W,k),q.fromBufferAttribute(W,T),R.fromBufferAttribute(W,w),G.sub(X),N.sub(X),q.sub(E),R.sub(E);let S=1/(q.x*R.y-R.x*q.y);if(!isFinite(S))return;L.copy(G).multiplyScalar(R.y).addScaledVector(N,-q.y).multiplyScalar(S),D.copy(N).multiplyScalar(q.x).addScaledVector(G,-R.x).multiplyScalar(S),H[k].add(L),H[T].add(L),H[w].add(L),U[k].add(D),U[T].add(D),U[w].add(D)}let I=this.groups;if(I.length===0)I=[{start:0,count:J.count}];for(let k=0,T=I.length;k<T;++k){let w=I[k],S=w.start,p=w.count;for(let h=S,f=Math.min(J.count,S+p);h<f;h+=3)O(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let z=new j,B=new j,C=new j,P=new j;function F(k){C.fromBufferAttribute(Z,k),P.copy(C);let T=H[k];if(z.copy(T),z.sub(C.multiplyScalar(C.dot(T))).normalize(),z.lengthSq()===0){if(Math.abs(P.x)<0.9)z.set(1,0,0);else z.set(0,1,0);z.crossVectors(P,z).normalize()}B.crossVectors(P,T);let S=B.dot(U[k])<0?-1:1;K.setXYZW(k,z.x,z.y,z.z,S)}for(let k=0,T=$.count;k<T;++k)if(Y[k])F(k);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new tJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,E=$.count;N<E;N++)$.setXYZ(N,0,0,0);let Z=new j,W=new j,K=new j,H=new j,U=new j,Y=new j,X=new j,G=new j;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),R=J.getX(N+1),L=J.getX(N+2);Z.fromBufferAttribute(Q,q),W.fromBufferAttribute(Q,R),K.fromBufferAttribute(Q,L),X.subVectors(K,W),G.subVectors(Z,W),X.cross(G),H.fromBufferAttribute($,q),U.fromBufferAttribute($,R),Y.fromBufferAttribute($,L),H.add(X),U.add(X),Y.add(X),$.setXYZ(q,H.x,H.y,H.z),$.setXYZ(R,U.x,U.y,U.z),$.setXYZ(L,Y.x,Y.y,Y.z)}else for(let N=0,E=Q.count;N<E;N+=3)Z.fromBufferAttribute(Q,N+0),W.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),X.subVectors(K,W),G.subVectors(Z,W),X.cross(G),$.setXYZ(N+0,X.x,X.y,X.z),$.setXYZ(N+1,X.x,X.y,X.z),$.setXYZ(N+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)L8.fromBufferAttribute(J,Q),L8.normalize(),J.setXYZ(Q,L8.x,L8.y,L8.z)}toNonIndexed(){function J(H,U){let{array:Y,itemSize:X,normalized:G}=H,N=new Y.constructor(U.length*X),E=0,q=0;for(let R=0,L=U.length;R<L;R++){if(H.isInterleavedBufferAttribute)E=U[R]*H.data.stride+H.offset;else E=U[R]*X;for(let D=0;D<X;D++)N[q++]=Y[E++]}return new tJ(N,X,G)}if(this.index===null)return p0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new CJ,$=this.index.array,Z=this.attributes;for(let H in Z){let U=Z[H],Y=J(U,$);Q.setAttribute(H,Y)}let W=this.morphAttributes;for(let H in W){let U=[],Y=W[H];for(let X=0,G=Y.length;X<G;X++){let N=Y[X],E=J(N,$);U.push(E)}Q.morphAttributes[H]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,U=K.length;H<U;H++){let Y=K[H];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},W=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],X=[];for(let G=0,N=Y.length;G<N;G++){let E=Y[G];X.push(E.toJSON(J.data))}if(X.length>0)Z[U]=X,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let X=Z[Y];this.setAttribute(Y,X.clone(Q))}let W=J.morphAttributes;for(let Y in W){let X=[],G=W[Y];for(let N=0,E=G.length;N<E;N++)X.push(G[N].clone(Q));this.morphAttributes[Y]=X}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let Y=0,X=K.length;Y<X;Y++){let G=K[Y];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var bQ=new j,yU=new j,fU=new l0;class B8{constructor(J=new j(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=bQ.subVectors($,Q).cross(yU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(bQ),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/W;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(Z,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||fU.getNormalMatrix(J),Z=this.coplanarPoint(bQ).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var hU=0;class t8 extends b8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:hU++}),this.uuid=i9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new h0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){p0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){p0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(W){let K=[];for(let H in W){let U=W[H];delete U.metadata,K.push(U)}return K}if(Q){let W=Z(J.textures),K=Z(J.images);if(W.length>0)$.textures=W;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new h0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new B8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new $0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new $0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let W=0;W!==Z;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var S8=new j,gQ=new j,Y7=new j,X7=new j;class u7{constructor(J=new j,Q=new j(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,S8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=S8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return S8.copy(this.origin).addScaledVector(this.direction,Q),S8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){gQ.copy(J).add(Q).multiplyScalar(0.5),Y7.copy(Q).sub(J).normalize(),X7.copy(this.origin).sub(gQ);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(Y7),H=X7.dot(this.direction),U=-X7.dot(Y7),Y=X7.lengthSq(),X=Math.abs(1-K*K),G,N,E,q;if(X>0)if(G=K*U-H,N=K*H-U,q=W*X,G>=0)if(N>=-q)if(N<=q){let R=1/X;G*=R,N*=R,E=G*(G+K*N+2*H)+N*(K*G+N+2*U)+Y}else N=W,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*U)+Y;else N=-W,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*U)+Y;else if(N<=-q)G=Math.max(0,-(-K*W+H)),N=G>0?-W:Math.min(Math.max(-W,-U),W),E=-G*G+N*(N+2*U)+Y;else if(N<=q)G=0,N=Math.min(Math.max(-W,-U),W),E=N*(N+2*U)+Y;else G=Math.max(0,-(K*W+H)),N=G>0?W:Math.min(Math.max(-W,-U),W),E=-G*G+N*(N+2*U)+Y;else N=K>0?-W:W,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(gQ).addScaledVector(Y7,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;S8.subVectors(J.center,this.origin);let $=S8.dot(this.direction),Z=S8.dot(S8)-$*$,W=J.radius*J.radius;if(Z>W)return null;let K=Math.sqrt(W-Z),H=$-K,U=$+K;if(U<0)return null;if(H<0)return this.at(U,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,W,K,H,U,Y=1/this.direction.x,X=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(Y>=0)$=(J.min.x-N.x)*Y,Z=(J.max.x-N.x)*Y;else $=(J.max.x-N.x)*Y,Z=(J.min.x-N.x)*Y;if(X>=0)W=(J.min.y-N.y)*X,K=(J.max.y-N.y)*X;else W=(J.max.y-N.y)*X,K=(J.min.y-N.y)*X;if($>K||W>Z)return null;if(W>$||isNaN($))$=W;if(K<Z||isNaN(Z))Z=K;if(G>=0)H=(J.min.z-N.z)*G,U=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,U=(J.min.z-N.z)*G;if($>U||H>Z)return null;if(H>$||$!==$)$=H;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,S8)!==null}intersectTriangle(J,Q,$,Z,W){let K=this.origin,H=this.direction,U=H.x,Y=H.y,X=H.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,q=Q.x-K.x,R=Q.y-K.y,L=Q.z-K.z,D=$.x-K.x,O=$.y-K.y,I=$.z-K.z,z=Math.abs(U),B=Math.abs(Y),C=Math.abs(X),P,F,k,T,w,S,p,h,f,u,d,x;if(z>=B&&z>=C)if(k=U,S=G,f=q,x=D,U>=0)P=Y,F=X,T=N,w=E,p=R,h=L,u=O,d=I;else P=X,F=Y,T=E,w=N,p=L,h=R,u=I,d=O;else if(B>=C)if(k=Y,S=N,f=R,x=O,Y>=0)P=X,F=U,T=E,w=G,p=L,h=q,u=I,d=D;else P=U,F=X,T=G,w=E,p=q,h=L,u=D,d=I;else if(k=X,S=E,f=L,x=I,X>=0)P=U,F=Y,T=G,w=N,p=q,h=R,u=D,d=O;else P=Y,F=U,T=N,w=G,p=R,h=q,u=O,d=D;if(k===0)return null;let r=P/k,n=F/k,o=1/k,V0=T-r*S,F0=w-n*S,a=p-r*f,Z0=h-n*f,z0=u-r*x,A0=d-n*x,j0=z0*Z0-A0*a,B0=V0*A0-F0*z0,ZJ=a*F0-Z0*V0;if(Z){if(j0<0||B0<0||ZJ<0)return null}else if((j0<0||B0<0||ZJ<0)&&(j0>0||B0>0||ZJ>0))return null;let n0=j0+B0+ZJ;if(n0===0)return null;let x0=o*(j0*S+B0*f+ZJ*x);if(n0>0?x0<0:x0>0)return null;return this.at(x0/n0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class p8 extends t8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new h0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var EW=new GJ,G9=new u7,G7=new o9,NW=new j,E7=new j,N7=new j,q7=new j,qW=new j,FW=new j,DW=new j,F7=new $0,D7=new $0,O7=new $0,pQ=new DJ,R7=new DJ,OW=new j,M7=new j;class kJ extends sJ{constructor(J=new CJ,Q=new p8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,W=Z.attributes[J],K=Z.morphAttributes[J],H=Z.morphTargetsRelative;$.fromBufferAttribute(W,Q);let U=this.morphTargetInfluences;if(K&&U){R7.setScalar(0);for(let Y=0,X=K.length;Y<X;Y++){let G=U[Y];if(G===0)continue;if(pQ.fromBufferAttribute(K[Y],Q),H)R7.addScaledVector(pQ,G);else R7.addScaledVector(pQ.sub($),G)}$.add(R7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(G7.copy($.boundingSphere),G7.applyMatrix4(W),G9.copy(J.ray).recast(J.near),G7.containsPoint(G9.origin)===!1){if(G9.intersectSphere(G7,NW)===null)return;if(G9.origin.distanceToSquared(NW)>(J.far-J.near)**2)return}if(EW.copy(W).invert(),G9.copy(J.ray).applyMatrix4(EW),$.boundingBox!==null){if(G9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,G9)}_computeIntersections(J,Q,$){let Z,W=this.geometry,K=this.material,H=W.index,U=W.attributes.position,Y=W.attributes.uv,X=W.attributes.uv1,G=W.attributes.normal,N=W.groups,E=W.drawRange;if(H!==null)if(Array.isArray(K))for(let q=0,R=N.length;q<R;q++){let L=N[q],D=K[L.materialIndex],O=Math.max(L.start,E.start),I=Math.min(H.count,Math.min(L.start+L.count,E.start+E.count));for(let z=O,B=I;z<B;z+=3){let C=H.getX(z),P=H.getX(z+1),F=H.getX(z+2);if(Z=L7(this,D,J,$,Y,X,G,C,P,F),Z)Z.faceIndex=Math.floor(z/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let q=Math.max(0,E.start),R=Math.min(H.count,E.start+E.count);for(let L=q,D=R;L<D;L+=3){let O=H.getX(L),I=H.getX(L+1),z=H.getX(L+2);if(Z=L7(this,K,J,$,Y,X,G,O,I,z),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(K))for(let q=0,R=N.length;q<R;q++){let L=N[q],D=K[L.materialIndex],O=Math.max(L.start,E.start),I=Math.min(U.count,Math.min(L.start+L.count,E.start+E.count));for(let z=O,B=I;z<B;z+=3){let C=z,P=z+1,F=z+2;if(Z=L7(this,D,J,$,Y,X,G,C,P,F),Z)Z.faceIndex=Math.floor(z/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let q=Math.max(0,E.start),R=Math.min(U.count,E.start+E.count);for(let L=q,D=R;L<D;L+=3){let O=L,I=L+1,z=L+2;if(Z=L7(this,K,J,$,Y,X,G,O,I,z),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}}}function xU(J,Q,$,Z,W,K,H,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(H,K,W,!0,U);else Y=Z.intersectTriangle(W,K,H,Q.side===0,U);if(Y===null)return null;M7.copy(U),M7.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(M7);if(X<$.near||X>$.far)return null;return{distance:X,point:M7.clone(),object:J}}function L7(J,Q,$,Z,W,K,H,U,Y,X){J.getVertexAttribute("position",U,E7),J.getVertexAttribute("position",Y,N7),J.getVertexAttribute("position",X,q7);let G=xU(J,Q,$,Z,E7,N7,q7,OW);if(G){let N=new j;if(j8.getBarycoord(OW,E7,N7,q7,N),W)J.getVertexAttribute("uv",U,F7),J.getVertexAttribute("uv",Y,D7),J.getVertexAttribute("uv",X,O7),G.uv=new $0().addScaledVector(F7,N.x).addScaledVector(D7,N.y).addScaledVector(O7,N.z);if(K)J.getVertexAttribute("uv1",U,F7),J.getVertexAttribute("uv1",Y,D7),J.getVertexAttribute("uv1",X,O7),G.uv1=new $0().addScaledVector(F7,N.x).addScaledVector(D7,N.y).addScaledVector(O7,N.z);if(H){if(J.getVertexAttribute("normal",U,qW),J.getVertexAttribute("normal",Y,FW),J.getVertexAttribute("normal",X,DW),G.normal=new j().addScaledVector(qW,N.x).addScaledVector(FW,N.y).addScaledVector(DW,N.z),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let E={a:U,b:Y,c:X,normal:new j,materialIndex:0};j8.getNormal(E7,N7,q7,E.normal),G.face=E,G.barycoord=N}return G}class JZ extends vJ{constructor(J=null,Q=1,$=1,Z,W,K,H,U,Y=1003,X=1003,G,N){super(null,K,H,U,Y,X,Z,W,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var E9=new o9,bU=new $0(0.5,0.5),V7=new j;class q9{constructor(J=new B8,Q=new B8,$=new B8,Z=new B8,W=new B8,K=new B8){this.planes=[J,Q,$,Z,W,K]}set(J,Q,$,Z,W,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(W),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,W=J.elements,K=W[0],H=W[1],U=W[2],Y=W[3],X=W[4],G=W[5],N=W[6],E=W[7],q=W[8],R=W[9],L=W[10],D=W[11],O=W[12],I=W[13],z=W[14],B=W[15];if(Z[0].setComponents(Y-K,E-X,D-q,B-O).normalize(),Z[1].setComponents(Y+K,E+X,D+q,B+O).normalize(),Z[2].setComponents(Y+H,E+G,D+R,B+I).normalize(),Z[3].setComponents(Y-H,E-G,D-R,B-I).normalize(),$)Z[4].setComponents(U,N,L,z).normalize(),Z[5].setComponents(Y-U,E-N,D-L,B-z).normalize();else if(Z[4].setComponents(Y-U,E-N,D-L,B-z).normalize(),Q===2000)Z[5].setComponents(Y+U,E+N,D+L,B+z).normalize();else if(Q===2001)Z[5].setComponents(U,N,L,z).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();E9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();E9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(E9)}intersectsSprite(J){E9.center.set(0,0,0);let Q=bU.distanceTo(J.center);return E9.radius=0.7071067811865476+Q,E9.applyMatrix4(J.matrixWorld),this.intersectsSphere(E9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(V7.x=Z.normal.x>0?J.max.x:J.min.x,V7.y=Z.normal.y>0?J.max.y:J.min.y,V7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(V7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var RW=new GJ;class c7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let W=Q[Z];if(RW.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$[Z]===void 0)$[Z]=new q9;$[Z].setFromProjectionMatrix(RW,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new q9;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new c7().copy(this)}}class QZ extends t8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var MW=new GJ,cQ=new u7,B7=new o9,k7=new j;class n7 extends sJ{constructor(J=new CJ,Q=new QZ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(B7.copy($.boundingSphere),B7.applyMatrix4(Z),B7.radius+=W,J.ray.intersectsSphere(B7)===!1)return;MW.copy(Z).invert(),cQ.copy(J.ray).applyMatrix4(MW);let H=W/Z.getMaxScaleOnAxis(),U=H*H,Y=$.index,G=$.attributes.position;if(Y!==null){let N=Math.max(0,K.start),E=Math.min(Y.count,K.start+K.count);for(let q=N,R=E;q<R;q++){let L=Y.getX(q);k7.fromBufferAttribute(G,L),LW(k7,L,U,Z,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let q=N,R=E;q<R;q++)k7.fromBufferAttribute(G,q),LW(k7,q,U,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}}function LW(J,Q,$,Z,W,K,H){let U=cQ.distanceSqToPoint(J);if(U<$){let Y=new j;cQ.closestPointToPoint(J,Y),Y.applyMatrix4(Z);let X=W.ray.origin.distanceTo(Y);if(X<W.near||X>W.far)return;K.push({distance:X,distanceToRay:Math.sqrt(U),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class s7 extends vJ{constructor(J=[],Q=301,$,Z,W,K,H,U,Y,X){super(J,Q,$,Z,W,K,H,U,Y,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class m8 extends vJ{constructor(J,Q,$,Z,W,K,H,U,Y){super(J,Q,$,Z,W,K,H,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class e8 extends vJ{constructor(J,Q,$=1014,Z,W,K,H=1003,U=1003,Y,X=1026,G=1){if(X!==1026&&X!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,Z,W,K,H,U,X,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new k6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class i7 extends e8{constructor(J,Q=1014,$=301,Z,W,K=1003,H=1003,U,Y=1026){let X={width:J,height:J,depth:1},G=[X,X,X,X,X,X];super(J,J,Q,$,Z,W,K,H,U,Y);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class o7 extends vJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class d8 extends CJ{constructor(J=1,Q=1,$=1,Z=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:W,depthSegments:K};let H=this;Z=Math.floor(Z),W=Math.floor(W),K=Math.floor(K);let U=[],Y=[],X=[],G=[],N=0,E=0;q("z","y","x",-1,-1,$,Q,J,K,W,0),q("z","y","x",1,-1,$,Q,-J,K,W,1),q("x","z","y",1,1,J,$,Q,Z,K,2),q("x","z","y",1,-1,J,$,-Q,Z,K,3),q("x","y","z",1,-1,J,Q,$,Z,W,4),q("x","y","z",-1,-1,J,Q,-$,Z,W,5),this.setIndex(U),this.setAttribute("position",new XJ(Y,3)),this.setAttribute("normal",new XJ(X,3)),this.setAttribute("uv",new XJ(G,2));function q(R,L,D,O,I,z,B,C,P,F,k){let T=z/P,w=B/F,S=z/2,p=B/2,h=C/2,f=P+1,u=F+1,d=0,x=0,r=new j;for(let n=0;n<u;n++){let o=n*w-p;for(let V0=0;V0<f;V0++){let F0=V0*T-S;r[R]=F0*O,r[L]=o*I,r[D]=h,Y.push(r.x,r.y,r.z),r[R]=0,r[L]=0,r[D]=C>0?1:-1,X.push(r.x,r.y,r.z),G.push(V0/P),G.push(1-n/F),d+=1}}for(let n=0;n<F;n++)for(let o=0;o<P;o++){let V0=N+o+f*n,F0=N+o+f*(n+1),a=N+(o+1)+f*(n+1),Z0=N+(o+1)+f*n;U.push(V0,F0,Z0),U.push(F0,a,Z0),x+=6}H.addGroup(E,x,k),E+=x,N+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class _6 extends CJ{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let W=[],K=[],H=[],U=[],Y=new j,X=new $0;K.push(0,0,0),H.push(0,0,1),U.push(0.5,0.5);for(let G=0,N=3;G<=Q;G++,N+=3){let E=$+G/Q*Z;Y.x=J*Math.cos(E),Y.y=J*Math.sin(E),K.push(Y.x,Y.y,Y.z),H.push(0,0,1),X.x=(K[N]/J+1)/2,X.y=(K[N+1]/J+1)/2,U.push(X.x,X.y)}for(let G=1;G<=Q;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new XJ(K,3)),this.setAttribute("normal",new XJ(H,3)),this.setAttribute("uv",new XJ(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class A6 extends CJ{constructor(J=1,Q=1,$=1,Z=32,W=1,K=!1,H=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:W,openEnded:K,thetaStart:H,thetaLength:U};let Y=this;Z=Math.floor(Z),W=Math.floor(W);let X=[],G=[],N=[],E=[],q=0,R=[],L=$/2,D=0;if(O(),K===!1){if(J>0)I(!0);if(Q>0)I(!1)}this.setIndex(X),this.setAttribute("position",new XJ(G,3)),this.setAttribute("normal",new XJ(N,3)),this.setAttribute("uv",new XJ(E,2));function O(){let z=new j,B=new j,C=0,P=(Q-J)/$;for(let F=0;F<=W;F++){let k=[],T=F/W,w=T*(Q-J)+J;for(let S=0;S<=Z;S++){let p=S/Z,h=p*U+H,f=Math.sin(h),u=Math.cos(h);B.x=w*f,B.y=-T*$+L,B.z=w*u,G.push(B.x,B.y,B.z),z.set(f,P,u).normalize(),N.push(z.x,z.y,z.z),E.push(p,1-T),k.push(q++)}R.push(k)}for(let F=0;F<Z;F++)for(let k=0;k<W;k++){let T=R[k][F],w=R[k+1][F],S=R[k+1][F+1],p=R[k][F+1];if(J>0||k!==0)X.push(T,w,p),C+=3;if(Q>0||k!==W-1)X.push(w,S,p),C+=3}Y.addGroup(D,C,0),D+=C}function I(z){let B=q,C=new $0,P=new j,F=0,k=z===!0?J:Q,T=z===!0?1:-1;for(let S=1;S<=Z;S++)G.push(0,L*T,0),N.push(0,T,0),E.push(0.5,0.5),q++;let w=q;for(let S=0;S<=Z;S++){let h=S/Z*U+H,f=Math.cos(h),u=Math.sin(h);P.x=k*u,P.y=L*T,P.z=k*f,G.push(P.x,P.y,P.z),N.push(0,T,0),C.x=f*0.5+0.5,C.y=u*0.5*T+0.5,E.push(C.x,C.y),q++}for(let S=0;S<Z;S++){let p=B+S,h=w+S;if(z===!0)X.push(h,h+1,p);else X.push(h+1,h,p);F+=3}Y.addGroup(D,F,z===!0?1:2),D+=F}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class H8{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){p0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),W=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),W+=$.distanceTo(Z),Q.push(W),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,W=$.length,K;if(Q)K=Q;else K=J*$[W-1];let H=0,U=W-1,Y;while(H<=U)if(Z=Math.floor(H+(U-H)/2),Y=$[Z]-K,Y<0)H=Z+1;else if(Y>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===K)return Z/(W-1);let X=$[Z],N=$[Z+1]-X,E=(K-X)/N;return(Z+E)/(W-1)}getTangent(J,Q){let Z=J-0.0001,W=J+0.0001;if(Z<0)Z=0;if(W>1)W=1;let K=this.getPoint(Z),H=this.getPoint(W),U=Q||(K.isVector2?new $0:new j);return U.copy(H).sub(K).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new j,Z=[],W=[],K=[],H=new j,U=new GJ;for(let E=0;E<=J;E++){let q=E/J;Z[E]=this.getTangentAt(q,new j)}W[0]=new j,K[0]=new j;let Y=Number.MAX_VALUE,X=Math.abs(Z[0].x),G=Math.abs(Z[0].y),N=Math.abs(Z[0].z);if(X<=Y)Y=X,$.set(1,0,0);if(G<=Y)Y=G,$.set(0,1,0);if(N<=Y)$.set(0,0,1);H.crossVectors(Z[0],$).normalize(),W[0].crossVectors(Z[0],H),K[0].crossVectors(Z[0],W[0]);for(let E=1;E<=J;E++){if(W[E]=W[E-1].clone(),K[E]=K[E-1].clone(),H.crossVectors(Z[E-1],Z[E]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(s0(Z[E-1].dot(Z[E]),-1,1));W[E].applyMatrix4(U.makeRotationAxis(H,q))}K[E].crossVectors(Z[E],W[E])}if(Q===!0){let E=Math.acos(s0(W[0].dot(W[J]),-1,1));if(E/=J,Z[0].dot(H.crossVectors(W[0],W[J]))>0)E=-E;for(let q=1;q<=J;q++)W[q].applyMatrix4(U.makeRotationAxis(Z[q],E*q)),K[q].crossVectors(Z[q],W[q])}return{tangents:Z,normals:W,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class T6 extends H8{constructor(J=0,Q=0,$=1,Z=1,W=0,K=Math.PI*2,H=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=W,this.aEndAngle=K,this.aClockwise=H,this.aRotation=U}getPoint(J,Q=new $0){let $=Q,Z=Math.PI*2,W=this.aEndAngle-this.aStartAngle,K=Math.abs(W)<Number.EPSILON;while(W<0)W+=Z;while(W>Z)W-=Z;if(W<Number.EPSILON)if(K)W=0;else W=Z;if(this.aClockwise===!0&&!K)if(W===Z)W=-Z;else W=W-Z;let H=this.aStartAngle+J*W,U=this.aX+this.xRadius*Math.cos(H),Y=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let X=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=U-this.aX,E=Y-this.aY;U=N*X-E*G+this.aX,Y=N*G+E*X+this.aY}return $.set(U,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class $Z extends T6{constructor(J,Q,$,Z,W,K){super(J,Q,$,$,Z,W,K);this.isArcCurve=!0,this.type="ArcCurve"}}function ZZ(){let J=0,Q=0,$=0,Z=0;function W(K,H,U,Y){J=K,Q=U,$=-3*K+3*H-2*U-Y,Z=2*K-2*H+U+Y}return{initCatmullRom:function(K,H,U,Y,X){W(H,U,X*(U-K),X*(Y-H))},initNonuniformCatmullRom:function(K,H,U,Y,X,G,N){let E=(H-K)/X-(U-K)/(X+G)+(U-H)/G,q=(U-H)/G-(Y-H)/(G+N)+(Y-U)/N;E*=G,q*=G,W(H,U,E,q)},calc:function(K){let H=K*K,U=H*K;return J+Q*K+$*H+Z*U}}}var VW=new j,BW=new j,mQ=new ZZ,dQ=new ZZ,lQ=new ZZ;class w6 extends H8{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new j){let $=Q,Z=this.points,W=Z.length,K=(W-(this.closed?0:1))*J,H=Math.floor(K),U=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/W)+1)*W;else if(U===0&&H===W-1)H=W-2,U=1;let Y,X;if(this.closed||H>0)Y=Z[(H-1)%W];else BW.subVectors(Z[0],Z[1]).add(Z[0]),Y=BW;let G=Z[H%W],N=Z[(H+1)%W];if(this.closed||H+2<W)X=Z[(H+2)%W];else VW.subVectors(Z[W-1],Z[W-2]).add(Z[W-1]),X=VW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(Y.distanceToSquared(G),E),R=Math.pow(G.distanceToSquared(N),E),L=Math.pow(N.distanceToSquared(X),E);if(R<0.0001)R=1;if(q<0.0001)q=R;if(L<0.0001)L=R;mQ.initNonuniformCatmullRom(Y.x,G.x,N.x,X.x,q,R,L),dQ.initNonuniformCatmullRom(Y.y,G.y,N.y,X.y,q,R,L),lQ.initNonuniformCatmullRom(Y.z,G.z,N.z,X.z,q,R,L)}else if(this.curveType==="catmullrom")mQ.initCatmullRom(Y.x,G.x,N.x,X.x,this.tension),dQ.initCatmullRom(Y.y,G.y,N.y,X.y,this.tension),lQ.initCatmullRom(Y.z,G.z,N.z,X.z,this.tension);return $.set(mQ.calc(U),dQ.calc(U),lQ.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new j().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function kW(J,Q,$,Z,W){let K=(Z-Q)*0.5,H=(W-$)*0.5,U=J*J,Y=J*U;return(2*$-2*Z+K+H)*Y+(-3*$+3*Z-2*K-H)*U+K*J+$}function gU(J,Q){let $=1-J;return $*$*Q}function pU(J,Q){return 2*(1-J)*J*Q}function mU(J,Q){return J*J*Q}function U6(J,Q,$,Z){return gU(J,Q)+pU(J,$)+mU(J,Z)}function dU(J,Q){let $=1-J;return $*$*$*Q}function lU(J,Q){let $=1-J;return 3*$*$*J*Q}function uU(J,Q){return 3*(1-J)*J*J*Q}function cU(J,Q){return J*J*J*Q}function Y6(J,Q,$,Z,W){return dU(J,Q)+lU(J,$)+uU(J,Z)+cU(J,W)}class a7 extends H8{constructor(J=new $0,Q=new $0,$=new $0,Z=new $0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new $0){let $=Q,Z=this.v0,W=this.v1,K=this.v2,H=this.v3;return $.set(Y6(J,Z.x,W.x,K.x,H.x),Y6(J,Z.y,W.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class WZ extends H8{constructor(J=new j,Q=new j,$=new j,Z=new j){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new j){let $=Q,Z=this.v0,W=this.v1,K=this.v2,H=this.v3;return $.set(Y6(J,Z.x,W.x,K.x,H.x),Y6(J,Z.y,W.y,K.y,H.y),Y6(J,Z.z,W.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class r7 extends H8{constructor(J=new $0,Q=new $0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new $0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new $0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class KZ extends H8{constructor(J=new j,Q=new j){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new j){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new j){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class t7 extends H8{constructor(J=new $0,Q=new $0,$=new $0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new $0){let $=Q,Z=this.v0,W=this.v1,K=this.v2;return $.set(U6(J,Z.x,W.x,K.x),U6(J,Z.y,W.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class e7 extends H8{constructor(J=new j,Q=new j,$=new j){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new j){let $=Q,Z=this.v0,W=this.v1,K=this.v2;return $.set(U6(J,Z.x,W.x,K.x),U6(J,Z.y,W.y,K.y),U6(J,Z.z,W.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a9 extends H8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new $0){let $=Q,Z=this.points,W=(Z.length-1)*J,K=Math.floor(W),H=W-K,U=Z[K===0?K:K-1],Y=Z[K],X=Z[K>Z.length-2?Z.length-1:K+1],G=Z[K>Z.length-3?Z.length-1:K+2];return $.set(kW(H,U.x,Y.x,X.x,G.x),kW(H,U.y,Y.y,X.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new $0().fromArray(Z))}return this}}var w7=Object.freeze({__proto__:null,ArcCurve:$Z,CatmullRomCurve3:w6,CubicBezierCurve:a7,CubicBezierCurve3:WZ,EllipseCurve:T6,LineCurve:r7,LineCurve3:KZ,QuadraticBezierCurve:t7,QuadraticBezierCurve3:e7,SplineCurve:a9});class HZ extends H8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new w7[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),W=0;while(W<Z.length){if(Z[W]>=$){let K=Z[W]-$,H=this.curves[W],U=H.getLength(),Y=U===0?0:1-K/U;return H.getPointAt(Y,Q)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,W=this.curves;Z<W.length;Z++){let K=W[Z],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,U=K.getPoints(H);for(let Y=0;Y<U.length;Y++){let X=U[Y];if($&&$.equals(X))continue;Q.push(X),$=X}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new w7[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class S7 extends HZ{constructor(J){super();if(this.type="Path",this.currentPoint=new $0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new r7(this.currentPoint.clone(),new $0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let W=new t7(this.currentPoint.clone(),new $0(J,Q),new $0($,Z));return this.curves.push(W),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,W,K){let H=new a7(this.currentPoint.clone(),new $0(J,Q),new $0($,Z),new $0(W,K));return this.curves.push(H),this.currentPoint.set(W,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new a9(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,W,K){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+H,Q+U,$,Z,W,K),this}absarc(J,Q,$,Z,W,K){return this.absellipse(J,Q,$,$,Z,W,K),this}ellipse(J,Q,$,Z,W,K,H,U){let Y=this.currentPoint.x,X=this.currentPoint.y;return this.absellipse(J+Y,Q+X,$,Z,W,K,H,U),this}absellipse(J,Q,$,Z,W,K,H,U){let Y=new T6(J,Q,$,Z,W,K,H,U);if(this.curves.length>0){let G=Y.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(Y);let X=Y.getPoint(1);return this.currentPoint.copy(X),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class S6 extends S7{constructor(J){super(J);this.uuid=i9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new S7().fromJSON(Z))}return this}}function nU(J,Q,$=2){let Z=Q&&Q.length,W=Z?Q[0]*$:J.length,K=jK(J,0,W,$,!0),H=[];if(!K||K.next===K.prev)return H;let U,Y,X;if(Z)K=rU(J,Q,K,$);if(J.length>80*$){U=J[0],Y=J[1];let G=U,N=Y;for(let E=$;E<W;E+=$){let q=J[E],R=J[E+1];if(q<U)U=q;if(R<Y)Y=R;if(q>G)G=q;if(R>N)N=R}X=Math.max(G-U,N-Y),X=X!==0?32767/X:0}return G6(K,H,$,U,Y,X,0),H}function jK(J,Q,$,Z,W){let K;if(W===YY(J,Q,$,Z)>0)for(let H=Q;H<$;H+=Z)K=zW(H/Z|0,J[H],J[H+1],K);else for(let H=$-Z;H>=Q;H-=Z)K=zW(H/Z|0,J[H],J[H+1],K);if(K&&c9(K,K.next))N6(K),K=K.next;return K}function F9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(c9($,$.next)||RJ($.prev,$,$.next)===0)){if(N6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function G6(J,Q,$,Z,W,K,H){if(!J)return;if(!H&&K)$Y(J,Z,W,K);let U=J;while(J.prev!==J.next){let{prev:Y,next:X}=J;if(K?iU(J,Z,W,K):sU(J)){Q.push(Y.i,J.i,X.i),N6(J),J=X.next,U=X.next;continue}if(J=X,J===U){if(!H)G6(F9(J),Q,$,Z,W,K,1);else if(H===1)J=oU(F9(J),Q),G6(J,Q,$,Z,W,K,2);else if(H===2)aU(J,Q,$,Z,W,K);break}}}function sU(J){let Q=J.prev,$=J,Z=J.next;if(RJ(Q,$,Z)>=0)return!1;let W=Q.x,K=$.x,H=Z.x,U=Q.y,Y=$.y,X=Z.y,G=Math.min(W,K,H),N=Math.min(U,Y,X),E=Math.max(W,K,H),q=Math.max(U,Y,X),R=Z.next;while(R!==Q){if(R.x>=G&&R.x<=E&&R.y>=N&&R.y<=q&&H6(W,U,K,Y,H,X,R.x,R.y)&&RJ(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function iU(J,Q,$,Z){let W=J.prev,K=J,H=J.next;if(RJ(W,K,H)>=0)return!1;let U=W.x,Y=K.x,X=H.x,G=W.y,N=K.y,E=H.y,q=Math.min(U,Y,X),R=Math.min(G,N,E),L=Math.max(U,Y,X),D=Math.max(G,N,E),O=nQ(q,R,Q,$,Z),I=nQ(L,D,Q,$,Z),z=J.prevZ,B=J.nextZ;while(z&&z.z>=O&&B&&B.z<=I){if(z.x>=q&&z.x<=L&&z.y>=R&&z.y<=D&&z!==W&&z!==H&&H6(U,G,Y,N,X,E,z.x,z.y)&&RJ(z.prev,z,z.next)>=0)return!1;if(z=z.prevZ,B.x>=q&&B.x<=L&&B.y>=R&&B.y<=D&&B!==W&&B!==H&&H6(U,G,Y,N,X,E,B.x,B.y)&&RJ(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(z&&z.z>=O){if(z.x>=q&&z.x<=L&&z.y>=R&&z.y<=D&&z!==W&&z!==H&&H6(U,G,Y,N,X,E,z.x,z.y)&&RJ(z.prev,z,z.next)>=0)return!1;z=z.prevZ}while(B&&B.z<=I){if(B.x>=q&&B.x<=L&&B.y>=R&&B.y<=D&&B!==W&&B!==H&&H6(U,G,Y,N,X,E,B.x,B.y)&&RJ(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function oU(J,Q){let $=J;do{let Z=$.prev,W=$.next.next;if(!c9(Z,W)&&yK(Z,$,$.next,W)&&E6(Z,W)&&E6(W,Z))Q.push(Z.i,$.i,W.i),N6($),N6($.next),$=J=W;$=$.next}while($!==J);return F9($)}function aU(J,Q,$,Z,W,K){let H=J;do{let U=H.next.next;while(U!==H.prev){if(H.i!==U.i&&KY(H,U)){let Y=fK(H,U);H=F9(H,H.next),Y=F9(Y,Y.next),G6(H,Q,$,Z,W,K,0),G6(Y,Q,$,Z,W,K,0);return}U=U.next}H=H.next}while(H!==J)}function rU(J,Q,$,Z){let W=[];for(let K=0,H=Q.length;K<H;K++){let U=Q[K]*Z,Y=K<H-1?Q[K+1]*Z:J.length,X=jK(J,U,Y,Z,!1);if(X===X.next)X.steiner=!0;W.push(WY(X))}W.sort(tU);for(let K=0;K<W.length;K++)$=eU(W[K],$);return $}function tU(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),W=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-W}}return $}function eU(J,Q){let $=JY(J,Q);if(!$)return Q;let Z=fK($,J);return F9(Z,Z.next),F9($,$.next)}function JY(J,Q){let $=Q,Z=J.x,W=J.y,K=-1/0,H;if(c9(J,$))return $;do{if(c9(J,$.next))return $.next;else if(W<=$.y&&W>=$.next.y&&$.next.y!==$.y){let N=$.x+(W-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=Z&&N>K){if(K=N,H=$.x<$.next.x?$:$.next,N===Z)return H}}$=$.next}while($!==Q);if(!H)return null;let U=H,Y=H.x,X=H.y,G=1/0;$=H;do{if(Z>=$.x&&$.x>=Y&&Z!==$.x&&vK(W<X?Z:K,W,Y,X,W<X?K:Z,W,$.x,$.y)){let N=Math.abs(W-$.y)/(Z-$.x);if(E6($,J)&&(N<G||N===G&&($.x>H.x||$.x===H.x&&QY(H,$))))H=$,G=N}$=$.next}while($!==U);return H}function QY(J,Q){return RJ(J.prev,J,Q.prev)<0&&RJ(Q.next,J,J.next)<0}function $Y(J,Q,$,Z){let W=J;do{if(W.z===0)W.z=nQ(W.x,W.y,Q,$,Z);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,ZY(W)}function ZY(J){let Q,$=1;do{let Z=J,W;J=null;let K=null;Q=0;while(Z){Q++;let H=Z,U=0;for(let X=0;X<$;X++)if(U++,H=H.nextZ,!H)break;let Y=$;while(U>0||Y>0&&H){if(U!==0&&(Y===0||!H||Z.z<=H.z))W=Z,Z=Z.nextZ,U--;else W=H,H=H.nextZ,Y--;if(K)K.nextZ=W;else J=W;W.prevZ=K,K=W}Z=H}K.nextZ=null,$*=2}while(Q>1);return J}function nQ(J,Q,$,Z,W){return J=(J-$)*W|0,Q=(Q-Z)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function WY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function vK(J,Q,$,Z,W,K,H,U){return(W-H)*(Q-U)>=(J-H)*(K-U)&&(J-H)*(Z-U)>=($-H)*(Q-U)&&($-H)*(K-U)>=(W-H)*(Z-U)}function H6(J,Q,$,Z,W,K,H,U){return!(J===H&&Q===U)&&vK(J,Q,$,Z,W,K,H,U)}function KY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!HY(J,Q)&&(E6(J,Q)&&E6(Q,J)&&UY(J,Q)&&(RJ(J.prev,J,Q.prev)||RJ(J,Q.prev,Q))||c9(J,Q)&&RJ(J.prev,J,J.next)>0&&RJ(Q.prev,Q,Q.next)>0)}function RJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function c9(J,Q){return J.x===Q.x&&J.y===Q.y}function yK(J,Q,$,Z){let W=I7(RJ(J,Q,$)),K=I7(RJ(J,Q,Z)),H=I7(RJ($,Z,J)),U=I7(RJ($,Z,Q));if(W!==K&&H!==U)return!0;if(W===0&&z7(J,$,Q))return!0;if(K===0&&z7(J,Z,Q))return!0;if(H===0&&z7($,J,Z))return!0;if(U===0&&z7($,Q,Z))return!0;return!1}function z7(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function I7(J){return J>0?1:J<0?-1:0}function HY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&yK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function E6(J,Q){return RJ(J.prev,J,J.next)<0?RJ(J,Q,J.next)>=0&&RJ(J,J.prev,Q)>=0:RJ(J,Q,J.prev)<0||RJ(J,J.next,Q)<0}function UY(J,Q){let $=J,Z=!1,W=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&W<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function fK(J,Q){let $=sQ(J.i,J.x,J.y),Z=sQ(Q.i,Q.x,Q.y),W=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=W,W.prev=$,Z.next=$,$.prev=Z,K.next=Z,Z.prev=K,Z}function zW(J,Q,$,Z){let W=sQ(J,Q,$);if(!Z)W.prev=W,W.next=W;else W.next=Z.next,W.prev=Z,Z.next.prev=W,Z.next=W;return W}function N6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function sQ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function YY(J,Q,$,Z){let W=0;for(let K=Q,H=$-Z;K<$;K+=Z)W+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return W}class hK{static triangulate(J,Q,$=2){return nU(J,Q,$)}}class N9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,W=0;W<Q;Z=W++)$+=J[Z].x*J[W].y-J[W].x*J[Z].y;return $*0.5}static isClockWise(J){return N9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],W=[];IW(J),PW($,J);let K=J.length;Q.forEach(IW);for(let U=0;U<Q.length;U++)Z.push(K),K+=Q[U].length,PW($,Q[U]);let H=hK.triangulate($,Z);for(let U=0;U<H.length;U+=3)W.push(H.slice(U,U+3));return W}}function IW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function PW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class j6 extends CJ{constructor(J=new S6([new $0(0.5,0.5),new $0(-0.5,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],W=[];for(let H=0,U=J.length;H<U;H++){let Y=J[H];K(Y)}this.setAttribute("position",new XJ(Z,3)),this.setAttribute("uv",new XJ(W,2)),this.computeVertexNormals();function K(H){let U=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,X=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,q=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,R=Q.bevelOffset!==void 0?Q.bevelOffset:0,L=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:XY,I,z=!1,B,C,P,F;if(D){I=D.getSpacedPoints(X),z=!0,N=!1;let e=D.isCatmullRomCurve3?D.closed:!1;B=D.computeFrenetFrames(X,e),C=new j,P=new j,F=new j}if(!N)L=0,E=0,q=0,R=0;let k=H.extractPoints(Y),T=k.shape,w=k.holes;if(!N9.isClockWise(T))T=T.reverse();for(let e=0,K0=w.length;e<K0;e++){let U0=w[e];if(N9.isClockWise(U0))w[e]=U0.reverse()}function p(e){let k0=e[0];for(let I0=1;I0<=e.length;I0++){let v0=I0%e.length,S0=e[v0],t0=S0.x-k0.x,o0=S0.y-k0.y,KJ=t0*t0+o0*o0,y=Math.max(Math.abs(S0.x),Math.abs(S0.y),Math.abs(k0.x),Math.abs(k0.y)),zJ=0.000000000000000000010000000000000001*y*y;if(KJ<=zJ){e.splice(v0,1),I0--;continue}k0=S0}}p(T),w.forEach(p);let h=w.length,f=T;for(let e=0;e<h;e++){let K0=w[e];T=T.concat(K0)}function u(e,K0,U0){if(!K0)g0("ExtrudeGeometry: vec does not exist");return e.clone().addScaledVector(K0,U0)}let d=T.length;function x(e,K0,U0){let k0,I0,v0,S0=e.x-K0.x,t0=e.y-K0.y,o0=U0.x-e.x,KJ=U0.y-e.y,y=S0*S0+t0*t0,zJ=S0*KJ-t0*o0;if(Math.abs(zJ)>Number.EPSILON){let u0=Math.sqrt(y),LJ=Math.sqrt(o0*o0+KJ*KJ),G0=K0.x-t0/u0,UJ=K0.y+S0/u0,b0=U0.x-KJ/LJ,d0=U0.y+o0/LJ,IJ=((b0-G0)*KJ-(d0-UJ)*o0)/(S0*KJ-t0*o0);k0=G0+S0*IJ-e.x,I0=UJ+t0*IJ-e.y;let _=k0*k0+I0*I0;if(_<=2)return new $0(k0,I0);else v0=Math.sqrt(_/2)}else{let u0=!1;if(S0>Number.EPSILON){if(o0>Number.EPSILON)u0=!0}else if(S0<-Number.EPSILON){if(o0<-Number.EPSILON)u0=!0}else if(Math.sign(t0)===Math.sign(KJ))u0=!0;if(u0)k0=-t0,I0=S0,v0=Math.sqrt(y);else k0=S0,I0=t0,v0=Math.sqrt(y/2)}return new $0(k0/v0,I0/v0)}let r=[];for(let e=0,K0=f.length,U0=K0-1,k0=e+1;e<K0;e++,U0++,k0++){if(U0===K0)U0=0;if(k0===K0)k0=0;r[e]=x(f[e],f[U0],f[k0])}let n=[],o,V0=r.concat();for(let e=0,K0=h;e<K0;e++){let U0=w[e];o=[];for(let k0=0,I0=U0.length,v0=I0-1,S0=k0+1;k0<I0;k0++,v0++,S0++){if(v0===I0)v0=0;if(S0===I0)S0=0;o[k0]=x(U0[k0],U0[v0],U0[S0])}n.push(o),V0=V0.concat(o)}let F0;if(L===0)F0=N9.triangulateShape(f,w);else{let e=[],K0=[];for(let U0=0;U0<L;U0++){let k0=U0/L,I0=E*Math.cos(k0*Math.PI/2),v0=q*Math.sin(k0*Math.PI/2)+R;for(let S0=0,t0=f.length;S0<t0;S0++){let o0=u(f[S0],r[S0],v0);if(B0(o0.x,o0.y,-I0),k0===0)e.push(o0)}for(let S0=0,t0=h;S0<t0;S0++){let o0=w[S0];o=n[S0];let KJ=[];for(let y=0,zJ=o0.length;y<zJ;y++){let u0=u(o0[y],o[y],v0);if(B0(u0.x,u0.y,-I0),k0===0)KJ.push(u0)}if(k0===0)K0.push(KJ)}}F0=N9.triangulateShape(e,K0)}let a=F0.length,Z0=q+R;for(let e=0;e<d;e++){let K0=N?u(T[e],V0[e],Z0):T[e];if(!z)B0(K0.x,K0.y,0);else P.copy(B.normals[0]).multiplyScalar(K0.x),C.copy(B.binormals[0]).multiplyScalar(K0.y),F.copy(I[0]).add(P).add(C),B0(F.x,F.y,F.z)}for(let e=1;e<=X;e++)for(let K0=0;K0<d;K0++){let U0=N?u(T[K0],V0[K0],Z0):T[K0];if(!z)B0(U0.x,U0.y,G/X*e);else P.copy(B.normals[e]).multiplyScalar(U0.x),C.copy(B.binormals[e]).multiplyScalar(U0.y),F.copy(I[e]).add(P).add(C),B0(F.x,F.y,F.z)}for(let e=L-1;e>=0;e--){let K0=e/L,U0=E*Math.cos(K0*Math.PI/2),k0=q*Math.sin(K0*Math.PI/2)+R;for(let I0=0,v0=f.length;I0<v0;I0++){let S0=u(f[I0],r[I0],k0);B0(S0.x,S0.y,G+U0)}for(let I0=0,v0=w.length;I0<v0;I0++){let S0=w[I0];o=n[I0];for(let t0=0,o0=S0.length;t0<o0;t0++){let KJ=u(S0[t0],o[t0],k0);if(!z)B0(KJ.x,KJ.y,G+U0);else B0(KJ.x,KJ.y+I[X-1].y,I[X-1].x+U0)}}}z0(),A0();function z0(){let e=Z.length/3;if(N){let K0=0,U0=d*K0;for(let k0=0;k0<a;k0++){let I0=F0[k0];ZJ(I0[2]+U0,I0[1]+U0,I0[0]+U0)}K0=X+L*2,U0=d*K0;for(let k0=0;k0<a;k0++){let I0=F0[k0];ZJ(I0[0]+U0,I0[1]+U0,I0[2]+U0)}}else{for(let K0=0;K0<a;K0++){let U0=F0[K0];ZJ(U0[2],U0[1],U0[0])}for(let K0=0;K0<a;K0++){let U0=F0[K0];ZJ(U0[0]+d*X,U0[1]+d*X,U0[2]+d*X)}}$.addGroup(e,Z.length/3-e,0)}function A0(){let e=Z.length/3,K0=0;j0(f,K0),K0+=f.length;for(let U0=0,k0=w.length;U0<k0;U0++){let I0=w[U0];j0(I0,K0),K0+=I0.length}$.addGroup(e,Z.length/3-e,1)}function j0(e,K0){let U0=e.length;while(--U0>=0){let k0=U0,I0=U0-1;if(I0<0)I0=e.length-1;for(let v0=0,S0=X+L*2;v0<S0;v0++){let t0=d*v0,o0=d*(v0+1),KJ=K0+k0+t0,y=K0+I0+t0,zJ=K0+I0+o0,u0=K0+k0+o0;n0(KJ,y,zJ,u0)}}}function B0(e,K0,U0){U.push(e),U.push(K0),U.push(U0)}function ZJ(e,K0,U0){x0(e),x0(K0),x0(U0);let k0=Z.length/3,I0=O.generateTopUV($,Z,k0-3,k0-2,k0-1);$J(I0[0]),$J(I0[1]),$J(I0[2])}function n0(e,K0,U0,k0){x0(e),x0(K0),x0(k0),x0(K0),x0(U0),x0(k0);let I0=Z.length/3,v0=O.generateSideWallUV($,Z,I0-6,I0-3,I0-2,I0-1);$J(v0[0]),$J(v0[1]),$J(v0[3]),$J(v0[1]),$J(v0[2]),$J(v0[3])}function x0(e){Z.push(U[e*3+0]),Z.push(U[e*3+1]),Z.push(U[e*3+2])}function $J(e){W.push(e.x),W.push(e.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return GY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let W=0,K=J.shapes.length;W<K;W++){let H=Q[J.shapes[W]];$.push(H)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new w7[Z.type]().fromJSON(Z);return new j6($,J.options)}}var XY={generateTopUV:function(J,Q,$,Z,W){let K=Q[$*3],H=Q[$*3+1],U=Q[Z*3],Y=Q[Z*3+1],X=Q[W*3],G=Q[W*3+1];return[new $0(K,H),new $0(U,Y),new $0(X,G)]},generateSideWallUV:function(J,Q,$,Z,W,K){let H=Q[$*3],U=Q[$*3+1],Y=Q[$*3+2],X=Q[Z*3],G=Q[Z*3+1],N=Q[Z*3+2],E=Q[W*3],q=Q[W*3+1],R=Q[W*3+2],L=Q[K*3],D=Q[K*3+1],O=Q[K*3+2];if(Math.abs(U-G)<Math.abs(H-X))return[new $0(H,1-Y),new $0(X,1-N),new $0(E,1-R),new $0(L,1-O)];else return[new $0(U,1-Y),new $0(G,1-N),new $0(q,1-R),new $0(D,1-O)]}};function GY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class v6 extends CJ{constructor(J=[new $0(0,-0.5),new $0(0.5,0),new $0(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=s0(Z,0,Math.PI*2);let W=[],K=[],H=[],U=[],Y=[],X=1/Q,G=new j,N=new $0,E=new j,q=new j,R=new j,L=0,D=0;for(let O=0;O<=J.length-1;O++)switch(O){case 0:L=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,E.x=D*1,E.y=-L,E.z=D*0,R.copy(E),E.normalize(),U.push(E.x,E.y,E.z);break;case J.length-1:R.normalize(),U.push(R.x,R.y,R.z);break;default:L=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,E.x=D*1,E.y=-L,E.z=D*0,q.copy(E),E.x+=R.x,E.y+=R.y,E.z+=R.z,E.normalize(),U.push(E.x,E.y,E.z),R.copy(q)}for(let O=0;O<=Q;O++){let I=$+O*X*Z,z=Math.sin(I),B=Math.cos(I);for(let C=0;C<=J.length-1;C++){G.x=J[C].x*z,G.y=J[C].y,G.z=J[C].x*B,K.push(G.x,G.y,G.z),N.x=O/Q,N.y=C/(J.length-1),H.push(N.x,N.y);let P=U[3*C+0]*z,F=U[3*C+1],k=U[3*C+0]*B;Y.push(P,F,k)}}for(let O=0;O<Q;O++)for(let I=0;I<J.length-1;I++){let z=I+O*J.length,B=z,C=z+J.length,P=z+J.length+1,F=z+1;W.push(B,C,F),W.push(P,F,C)}this.setIndex(W),this.setAttribute("position",new XJ(K,3)),this.setAttribute("uv",new XJ(H,2)),this.setAttribute("normal",new XJ(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v6(J.points,J.segments,J.phiStart,J.phiLength)}}class _J extends CJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let W=J/2,K=Q/2,H=Math.floor($),U=Math.floor(Z),Y=H+1,X=U+1,G=J/H,N=Q/U,E=[],q=[],R=[],L=[];for(let D=0;D<X;D++){let O=D*N-K;for(let I=0;I<Y;I++){let z=I*G-W;q.push(z,-O,0),R.push(0,0,1),L.push(I/H),L.push(1-D/U)}}for(let D=0;D<U;D++)for(let O=0;O<H;O++){let I=O+Y*D,z=O+Y*(D+1),B=O+1+Y*(D+1),C=O+1+Y*D;E.push(I,z,C),E.push(z,B,C)}this.setIndex(E),this.setAttribute("position",new XJ(q,3)),this.setAttribute("normal",new XJ(R,3)),this.setAttribute("uv",new XJ(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _J(J.width,J.height,J.widthSegments,J.heightSegments)}}class y6 extends CJ{constructor(J=1,Q=32,$=16,Z=0,W=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:W,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(K+H,Math.PI),Y=0,X=[],G=new j,N=new j,E=[],q=[],R=[],L=[];for(let D=0;D<=$;D++){let O=[],I=D/$,z=K+I*H,B=J*Math.cos(z),C=Math.sqrt(J*J-B*B),P=0;if(D===0&&K===0)P=0.5/Q;else if(D===$&&U===Math.PI)P=-0.5/Q;for(let F=0;F<=Q;F++){let k=F/Q,T=Z+k*W;G.x=-C*Math.cos(T),G.y=B,G.z=C*Math.sin(T),q.push(G.x,G.y,G.z),N.copy(G).normalize(),R.push(N.x,N.y,N.z),L.push(k+P,1-I),O.push(Y++)}X.push(O)}for(let D=0;D<$;D++)for(let O=0;O<Q;O++){let I=X[D][O+1],z=X[D][O],B=X[D+1][O],C=X[D+1][O+1];if(D!==0||K>0)E.push(I,z,C);if(D!==$-1||U<Math.PI)E.push(z,B,C)}this.setIndex(E),this.setAttribute("position",new XJ(q,3)),this.setAttribute("normal",new XJ(R,3)),this.setAttribute("uv",new XJ(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class f6 extends CJ{constructor(J=new e7(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),Q=64,$=1,Z=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:W};let K=J.computeFrenetFrames(Q,W);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new j,U=new j,Y=new $0,X=new j,G=[],N=[],E=[],q=[];R(),this.setIndex(q),this.setAttribute("position",new XJ(G,3)),this.setAttribute("normal",new XJ(N,3)),this.setAttribute("uv",new XJ(E,2));function R(){for(let I=0;I<Q;I++)L(I);L(W===!1?Q:0),O(),D()}function L(I){X=J.getPointAt(I/Q,X);let z=K.normals[I],B=K.binormals[I];for(let C=0;C<=Z;C++){let P=C/Z*Math.PI*2,F=Math.sin(P),k=-Math.cos(P);U.x=k*z.x+F*B.x,U.y=k*z.y+F*B.y,U.z=k*z.z+F*B.z,U.normalize(),N.push(U.x,U.y,U.z),H.x=X.x+$*U.x,H.y=X.y+$*U.y,H.z=X.z+$*U.z,G.push(H.x,H.y,H.z)}}function D(){for(let I=1;I<=Q;I++)for(let z=1;z<=Z;z++){let B=(Z+1)*(I-1)+(z-1),C=(Z+1)*I+(z-1),P=(Z+1)*I+z,F=(Z+1)*(I-1)+z;q.push(B,C,F),q.push(C,P,F)}}function O(){for(let I=0;I<=Q;I++)for(let z=0;z<=Z;z++)Y.x=I/Q,Y.y=z/Z,E.push(Y.x,Y.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new f6(new w7[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function B9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(CW(W))if(W.isRenderTargetTexture)p0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))if(CW(W[0])){let K=[];for(let H=0,U=W.length;H<U;H++)K[H]=W[H].clone();Q[$][Z]=K}else Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function dJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=B9(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function CW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function EY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function UZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return QJ.workingColorSpace}var xK={clone:B9,merge:dJ},NY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lJ extends t8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NY,this.fragmentShader=qY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=B9(J.uniforms),this.uniformsGroups=EY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)Q.uniforms[Z]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[Z]={type:"m4",value:K.toArray()};else Q.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new h0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new $0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new j().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new DJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new l0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new GJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class YZ extends lJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class J8 extends t8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new h0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new h0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class U8 extends J8{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new h0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new h0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new h0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return s0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return Z8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){Z8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class XZ extends t8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class GZ extends t8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function b9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function P7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class k9{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];$:{J:{let K;Q:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(W=Z,Z=Q[++$],J<Z)break J}K=Q.length;break Q}if(!(J>=W)){let H=Q[1];if(J<H)$=2,W=H;for(let U=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=W,W=Q[--$-1],J>=W)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let K=0;K!==Z;++K)Q[K]=$[W+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class EZ extends k9{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,K=J+1,H=Z[W],U=Z[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,H=2*Q-$;break;case 2402:W=Z.length-2,H=Q+Z[W]-Z[W+1];break;default:W=J,H=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,U=2*$-Q;break;case 2402:K=1,U=$+Z[1]-Z[0];break;default:K=J-1,U=Q}let Y=($-Q)*0.5,X=this.valueSize;this._weightPrev=Y/(Q-H),this._weightNext=Y/(U-$),this._offsetPrev=W*X,this._offsetNext=K*X}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=($-Q)/(Z-Q),R=q*q,L=R*q,D=-N*L+2*N*R-N*q,O=(1+N)*L+(-1.5-2*N)*R+(-0.5+N)*q+1,I=(-1-E)*L+(1.5+E)*R+0.5*q,z=E*L-E*R;for(let B=0;B!==H;++B)W[B]=D*K[X+B]+O*K[Y+B]+I*K[U+B]+z*K[G+B];return W}}class NZ extends k9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=($-Q)/(Z-Q),G=1-X;for(let N=0;N!==H;++N)W[N]=K[Y+N]*G+K[U+N]*X;return W}}class qZ extends k9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class FZ extends k9{interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=this.inTangents,G=this.outTangents;if(!X||!G){let q=($-Q)/(Z-Q),R=1-q;for(let L=0;L!==H;++L)W[L]=K[Y+L]*R+K[U+L]*q;return W}let N=H*2,E=J-1;for(let q=0;q!==H;++q){let R=K[Y+q],L=K[U+q],D=E*N+q*2,O=G[D],I=G[D+1],z=J*N+q*2,B=X[z],C=X[z+1],P=DY($,Q,O,B,Z);W[q]=bK(P,R,I,C,L)}return W}}function bK(J,Q,$,Z,W){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*Z+J*J*J*W}function FY(J,Q,$,Z,W){let K=1-J;return 3*K*K*($-Q)+6*K*J*(Z-$)+3*J*J*(W-Z)}function DY(J,Q,$,Z,W){let K=(J-Q)/(W-Q);for(let H=0;H<8;H++){let U=bK(K,Q,$,Z,W)-J;if(Math.abs(U)<0.0000000001)break;let Y=FY(K,Q,$,Z,W);if(Math.abs(Y)<0.0000000001)break;K=Math.max(0,Math.min(1,K-U/Y))}return K}class Y8{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=b9(Q,this.TimeBufferType),this.values=b9($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:b9(J.times,Array),values:b9(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(P7(J.settings))$.settings={inTangents:b9(J.settings.inTangents,Array),outTangents:b9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new qZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new NZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new EZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new FZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return p0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(P7(this.settings))_W(this.settings.inTangents,J),_W(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(P7(this.settings))AW(this.settings.inTangents,J),AW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,K=Z-1;while(W!==Z&&$[W]<J)++W;while(K!==-1&&$[K]>Q)--K;if(++K,W!==0||K!==Z){if(W>=K)K=Math.max(K,1),W=K-1;let H=this.getValueSize();this.times=$.slice(W,K),this.values=this.values.slice(W*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)g0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)g0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==W;H++){let U=$[H];if(typeof U==="number"&&isNaN(U)){g0("KeyframeTrack: Time is not a valid number.",this,H,U),J=!1;break}if(K!==null&&K>U){g0("KeyframeTrack: Out of order keys.",this,H,U,K),J=!1;break}K=U}if(Z!==void 0){if(OU(Z))for(let H=0,U=Z.length;H!==U;++H){let Y=Z[H];if(isNaN(Y)){g0("KeyframeTrack: Value is not a valid number.",this,H,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,K=1;for(let H=1;H<W;++H){let U=!1,Y=J[H],X=J[H+1];if(Y!==X&&(H!==1||Y!==J[0]))if(!Z){let G=H*$,N=G-$,E=G+$;for(let q=0;q!==$;++q){let R=Q[G+q];if(R!==Q[N+q]||R!==Q[E+q]){U=!0;break}}}else U=!0;if(U){if(H!==K){J[K]=J[H];let G=H*$,N=K*$;for(let E=0;E!==$;++E)Q[N+E]=Q[G+E]}++K}}if(W>0){J[K]=J[W];for(let H=W*$,U=K*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[H+Y];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,P7(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function _W(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function AW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}Y8.prototype.ValueTypeName="";Y8.prototype.TimeBufferType=Float32Array;Y8.prototype.ValueBufferType=Float32Array;Y8.prototype.DefaultInterpolation=2301;class z9 extends Y8{constructor(J,Q,$){super(J,Q,$)}}z9.prototype.ValueTypeName="bool";z9.prototype.ValueBufferType=Array;z9.prototype.DefaultInterpolation=2300;z9.prototype.InterpolantFactoryMethodLinear=void 0;z9.prototype.InterpolantFactoryMethodSmooth=void 0;class DZ extends Y8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}DZ.prototype.ValueTypeName="color";class OZ extends Y8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}OZ.prototype.ValueTypeName="number";class RZ extends k9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,U=($-Q)/(Z-Q),Y=J*H;for(let X=Y+H;Y!==X;Y+=4)g8.slerpFlat(W,0,K,Y-H,K,Y,U);return W}}class JQ extends Y8{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new RZ(this.times,this.values,this.getValueSize(),J)}}JQ.prototype.ValueTypeName="quaternion";JQ.prototype.InterpolantFactoryMethodSmooth=void 0;class I9 extends Y8{constructor(J,Q,$){super(J,Q,$)}}I9.prototype.ValueTypeName="string";I9.prototype.ValueBufferType=Array;I9.prototype.DefaultInterpolation=2300;I9.prototype.InterpolantFactoryMethodLinear=void 0;I9.prototype.InterpolantFactoryMethodSmooth=void 0;class MZ extends Y8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}MZ.prototype.ValueTypeName="vector";var T7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(TW(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(TW(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function TW(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class LZ{constructor(J,Q,$){let Z=this,W=!1,K=0,H=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(X){if(H++,W===!1){if(Z.onStart!==void 0)Z.onStart(X,K,H)}W=!0},this.itemEnd=function(X){if(K++,Z.onProgress!==void 0)Z.onProgress(X,K,H);if(K===H){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(X){if(Z.onError!==void 0)Z.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),U)return U(X);return X},this.setURLModifier=function(X){return U=X,this},this.addHandler=function(X,G){return Y.push(X,G),this},this.removeHandler=function(X){let G=Y.indexOf(X);if(G!==-1)Y.splice(G,2);return this},this.getHandler=function(X){for(let G=0,N=Y.length;G<N;G+=2){let E=Y[G],q=Y[G+1];if(E.global)E.lastIndex=0;if(E.test(X))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var gK=new LZ;class h6{constructor(J){if(this.manager=J!==void 0?J:gK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}h6.DEFAULT_MATERIAL_NAME="__DEFAULT";var g9=new WeakMap;class VZ extends h6{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,K=T7.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);W.manager.itemEnd(J)},0);else{let G=g9.get(K);if(G===void 0)G=[],g9.set(K,G);G.push({onLoad:Q,onError:Z})}return K}let H=l9("img");function U(){if(X(),Q)Q(this);let G=g9.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}g9.delete(this),W.manager.itemEnd(J)}function Y(G){if(X(),Z)Z(G);T7.remove(`image:${J}`);let N=g9.get(this)||[];for(let E=0;E<N.length;E++){let q=N[E];if(q.onError)q.onError(G)}g9.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function X(){H.removeEventListener("load",U,!1),H.removeEventListener("error",Y,!1)}if(H.addEventListener("load",U,!1),H.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return T7.add(`image:${J}`,H),W.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class QQ extends h6{constructor(J){super(J)}load(J,Q,$,Z){let W=new vJ,K=new VZ(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(W.image=H,W.needsUpdate=!0,Q!==void 0)Q(W)},$,Z),W}}class x6 extends sJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new h0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class $Q extends x6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new h0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var uQ=new GJ,wW=new j,SW=new j;class ZQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new GJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new q9,this._frameExtents=new $0(1,1),this._viewportCount=1,this._viewports=[new DJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;wW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(wW),SW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(SW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){uQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(uQ,J.coordinateSystem,J.reversedDepth);let W=this._frameExtents,K=Z?Z.z/W.x:1,H=Z?Z.w/W.y:1,U=Z?Z.x/W.x:0,Y=Z?Z.y/W.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+U,0,0.5*H,0,0.5*H+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+U,0,0.5*H,0,0.5*H+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(uQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var C7=new j,_7=new g8,V8=new j;class WQ extends sJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new GJ,this.projectionMatrix=new GJ,this.projectionMatrixInverse=new GJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(C7,_7,V8),V8.x===1&&V8.y===1&&V8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(C7,_7,V8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(C7,_7,V8),V8.x===1&&V8.y===1&&V8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(C7,_7,V8.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var s8=new j,jW=new $0,vW=new $0;class jJ extends WQ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=X6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(MQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return X6*2*Math.atan(Math.tan(MQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){s8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(s8.x,s8.y).multiplyScalar(-J/s8.z),s8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(s8.x,s8.y).multiplyScalar(-J/s8.z)}getViewSize(J,Q){return this.getViewBounds(J,jW,vW),Q.subVectors(vW,jW)}setViewOffset(J,Q,$,Z,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(MQ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,W=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=K;W+=K.offsetX*Z/U,Q-=K.offsetY*$/Y,Z*=K.width/U,$*=K.height/Y}let H=this.filmOffset;if(H!==0)W+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class pK extends ZQ{constructor(){super(new jJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=X6*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height*this.aspect,W=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||W!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=W,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class b6 extends x6{constructor(J,Q,$=0,Z=Math.PI/3,W=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sJ.DEFAULT_UP),this.updateMatrix(),this.target=new sJ,this.distance=$,this.angle=Z,this.penumbra=W,this.decay=K,this.map=null,this.shadow=new pK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class mK extends ZQ{constructor(){super(new jJ(90,1,0.5,500));this.isPointLightShadow=!0}}class g6 extends x6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new mK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class BZ extends WQ{constructor(J=-1,Q=1,$=1,Z=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,W=$-J,K=$+J,H=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=Y*this.view.offsetX,K=W+Y*this.view.width,H-=X*this.view.offsetY,U=H-X*this.view.height}this.projectionMatrix.makeOrthographic(W,K,H,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var p9=-90,m9=1;class p6 extends sJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new jJ(p9,m9,J,Q);Z.layers=this.layers,this.add(Z);let W=new jJ(p9,m9,J,Q);W.layers=this.layers,this.add(W);let K=new jJ(p9,m9,J,Q);K.layers=this.layers,this.add(K);let H=new jJ(p9,m9,J,Q);H.layers=this.layers,this.add(H);let U=new jJ(p9,m9,J,Q);U.layers=this.layers,this.add(U);let Y=new jJ(p9,m9,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,W,K,H,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,H,U,Y,X]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,1,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=R,J.setRenderTarget($,5,Z),L&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(G,N,E),J.xr.enabled=q,$.texture.needsPMREMUpdate=!0}}class kZ extends jJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var zZ="\\[\\]\\.:\\/",OY=new RegExp("["+zZ+"]","g"),IZ="[^"+zZ+"]",RY="[^"+zZ.replace("\\.","")+"]",MY=/((?:WC+[\/:])*)/.source.replace("WC",IZ),LY=/(WCOD+)?/.source.replace("WCOD",RY),VY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",IZ),BY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",IZ),kY=new RegExp("^"+MY+LY+VY+BY+"$"),zY=["material","materials","bones","map"],A7=["__proto__","constructor","prototype"];class dK{constructor(J,Q,$){let Z=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(OY,"")}static parseTrackName(J){let Q=kY.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(zY.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let K=0;K<W.length;K++){let H=W[K];if(H.name===Q||H.uuid===Q)return H;let U=$(H.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){p0("PropertyBinding: No target node found for track: "+this.path+".");return}if(A7.includes($)||A7.includes(Q.objectIndex)||A7.includes(Z)||A7.includes(W)){g0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){g0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){g0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===Y){Y=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){g0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){g0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){g0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let K=J[Z];if(K===void 0){let Y=Q.nodeName;g0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}if(K[W]===void 0){g0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))U=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=dK;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mN=new Float32Array(1);class lK{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=Z,this}}function PZ(J,Q,$,Z){let W=IY(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function IY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)p0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function EH(){let J=null,Q=!1,$=null,Z=null;function W(K,H){Z=J.requestAnimationFrame(W),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function jY(J){let Q=new WeakMap;function $(Y,X){let{array:G,usage:N}=Y,E=G.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,G,N),Y.onUploadCallback();let R;if(G instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)R=J.HALF_FLOAT;else if(G instanceof Uint16Array)R=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)R=J.SHORT;else if(G instanceof Uint32Array)R=J.UNSIGNED_INT;else if(G instanceof Int32Array)R=J.INT;else if(G instanceof Int8Array)R=J.BYTE;else if(G instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:q,type:R,bytesPerElement:G.BYTES_PER_ELEMENT,version:Y.version,size:E}}function Z(Y,X,G){let{array:N,updateRanges:E}=X;if(J.bindBuffer(G,Y),E.length===0)J.bufferSubData(G,0,N);else{E.sort(W);let q=0;for(let R=1;R<E.length;R++){let L=E[q],D=E[R];if(D.start<=L.start+L.count+1)L.count=Math.max(L.count,D.start+D.count-L.start);else++q,E[q]=D}E.length=q+1;for(let R=0,L=E.length;R<L;R++){let D=E[R];J.bufferSubData(G,D.start*N.BYTES_PER_ELEMENT,N,D.start,D.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W(Y,X){return Y.start-X.start}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function U(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let G=Q.get(Y);if(G===void 0)Q.set(Y,$(Y,X));else if(G.version<Y.version){if(G.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(G.buffer,Y,X),G.version=Y.version}}return{get:K,remove:H,update:U}}var vY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yY=`#ifdef USE_ALPHAHASH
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
#endif`,fY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gY=`#ifdef USE_AOMAP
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
#endif`,pY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mY=`#ifdef USE_BATCHING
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
#endif`,dY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nY=`#ifdef USE_IRIDESCENCE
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
#endif`,sY=`#ifdef USE_BUMPMAP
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
#endif`,iY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,JX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$X=`#define PI 3.141592653589793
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
} // validated`,ZX=`vec3 transformedNormal = objectNormal;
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
#endif`,WX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YX="gl_FragColor = linearToOutputTexel( gl_FragColor );",XX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GX=`#ifdef USE_ENVMAP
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
#endif`,EX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NX=`#ifdef USE_ENVMAP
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
#endif`,qX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FX=`#ifdef USE_ENVMAP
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
#endif`,DX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LX=`#ifdef USE_GRADIENTMAP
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
}`,VX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zX=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,IX=`#ifdef USE_ANISOTROPY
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
#endif`,PX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_X=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TX=`PhysicalMaterial material;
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
#endif`,wX=`uniform sampler2D dfgLUT;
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
}`,SX=`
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
#endif`,jX=`#if defined( RE_IndirectDiffuse )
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
#endif`,vX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yX=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dX=`#if defined( USE_POINTS_UV )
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
#endif`,lX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nX=`#if defined( USE_MORPHCOLORS )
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
#endif`,sX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iX=`#ifdef USE_MORPHTARGETS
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
#endif`,oX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QG=`#ifdef USE_NORMALMAP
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
#endif`,$G=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KG=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HG=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UG=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YG=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XG=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GG=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EG=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NG=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qG=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OG=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RG=`float getShadowMask() {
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
}`,MG=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LG=`#ifdef USE_SKINNING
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
#endif`,VG=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BG=`#ifdef USE_SKINNING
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
#endif`,kG=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zG=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IG=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PG=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CG=`#ifdef USE_TRANSMISSION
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
#endif`,_G=`#ifdef USE_TRANSMISSION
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
#endif`,AG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SG=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jG=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vG=`uniform sampler2D t2D;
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
}`,yG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fG=`uniform float backgroundBlurriness;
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
}`,hG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xG=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bG=`#include <common>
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
}`,gG=`#if DEPTH_PACKING == 3200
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
}`,pG=`#define DISTANCE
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
}`,mG=`#define DISTANCE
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
}`,dG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lG=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uG=`uniform float scale;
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
}`,cG=`uniform vec3 diffuse;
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
}`,nG=`#include <common>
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
}`,sG=`uniform vec3 diffuse;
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
}`,iG=`#define LAMBERT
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
}`,oG=`#define LAMBERT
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
}`,aG=`#define MATCAP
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
}`,rG=`#define MATCAP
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
}`,tG=`#define NORMAL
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
}`,eG=`#define NORMAL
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
}`,J5=`#define PHONG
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
}`,Q5=`#define PHONG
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
}`,$5=`#define STANDARD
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
}`,Z5=`#define STANDARD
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
}`,W5=`#define TOON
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
}`,K5=`#define TOON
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
}`,H5=`uniform float size;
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
}`,U5=`uniform vec3 diffuse;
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
}`,Y5=`#include <common>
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
}`,X5=`uniform vec3 color;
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
}`,G5=`uniform float rotation;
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
}`,E5=`uniform vec3 diffuse;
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
}`,i0={alphahash_fragment:vY,alphahash_pars_fragment:yY,alphamap_fragment:fY,alphamap_pars_fragment:hY,alphatest_fragment:xY,alphatest_pars_fragment:bY,aomap_fragment:gY,aomap_pars_fragment:pY,batching_pars_vertex:mY,batching_vertex:dY,begin_vertex:lY,beginnormal_vertex:uY,bsdfs:cY,iridescence_fragment:nY,bumpmap_pars_fragment:sY,clipping_planes_fragment:iY,clipping_planes_pars_fragment:oY,clipping_planes_pars_vertex:aY,clipping_planes_vertex:rY,color_fragment:tY,color_pars_fragment:eY,color_pars_vertex:JX,color_vertex:QX,common:$X,defaultnormal_vertex:ZX,displacementmap_pars_vertex:WX,displacementmap_vertex:KX,emissivemap_fragment:HX,emissivemap_pars_fragment:UX,colorspace_fragment:YX,colorspace_pars_fragment:XX,envmap_fragment:GX,envmap_common_pars_fragment:EX,envmap_pars_fragment:NX,envmap_pars_vertex:qX,envmap_physical_pars_fragment:IX,envmap_vertex:FX,fog_vertex:DX,fog_pars_vertex:OX,fog_fragment:RX,fog_pars_fragment:MX,gradientmap_pars_fragment:LX,lightmap_pars_fragment:VX,lights_lambert_fragment:BX,lights_lambert_pars_fragment:kX,lights_pars_begin:zX,lights_toon_fragment:PX,lights_toon_pars_fragment:CX,lights_phong_fragment:_X,lights_phong_pars_fragment:AX,lights_physical_fragment:TX,lights_physical_pars_fragment:wX,lights_fragment_begin:SX,lights_fragment_maps:jX,lights_fragment_end:vX,lightprobes_pars_fragment:yX,logdepthbuf_fragment:fX,logdepthbuf_pars_fragment:hX,logdepthbuf_pars_vertex:xX,logdepthbuf_vertex:bX,map_fragment:gX,map_pars_fragment:pX,map_particle_fragment:mX,map_particle_pars_fragment:dX,metalnessmap_fragment:lX,metalnessmap_pars_fragment:uX,morphinstance_vertex:cX,morphcolor_vertex:nX,morphnormal_vertex:sX,morphtarget_pars_vertex:iX,morphtarget_vertex:oX,normal_fragment_begin:aX,normal_fragment_maps:rX,normal_pars_fragment:tX,normal_pars_vertex:eX,normal_vertex:JG,normalmap_pars_fragment:QG,clearcoat_normal_fragment_begin:$G,clearcoat_normal_fragment_maps:ZG,clearcoat_pars_fragment:WG,iridescence_pars_fragment:KG,opaque_fragment:HG,packing:UG,premultiplied_alpha_fragment:YG,project_vertex:XG,dithering_fragment:GG,dithering_pars_fragment:EG,roughnessmap_fragment:NG,roughnessmap_pars_fragment:qG,shadowmap_pars_fragment:FG,shadowmap_pars_vertex:DG,shadowmap_vertex:OG,shadowmask_pars_fragment:RG,skinbase_vertex:MG,skinning_pars_vertex:LG,skinning_vertex:VG,skinnormal_vertex:BG,specularmap_fragment:kG,specularmap_pars_fragment:zG,tonemapping_fragment:IG,tonemapping_pars_fragment:PG,transmission_fragment:CG,transmission_pars_fragment:_G,uv_pars_fragment:AG,uv_pars_vertex:TG,uv_vertex:wG,worldpos_vertex:SG,background_vert:jG,background_frag:vG,backgroundCube_vert:yG,backgroundCube_frag:fG,cube_vert:hG,cube_frag:xG,depth_vert:bG,depth_frag:gG,distance_vert:pG,distance_frag:mG,equirect_vert:dG,equirect_frag:lG,linedashed_vert:uG,linedashed_frag:cG,meshbasic_vert:nG,meshbasic_frag:sG,meshlambert_vert:iG,meshlambert_frag:oG,meshmatcap_vert:aG,meshmatcap_frag:rG,meshnormal_vert:tG,meshnormal_frag:eG,meshphong_vert:J5,meshphong_frag:Q5,meshphysical_vert:$5,meshphysical_frag:Z5,meshtoon_vert:W5,meshtoon_frag:K5,points_vert:H5,points_frag:U5,shadow_vert:Y5,shadow_frag:X5,sprite_vert:G5,sprite_frag:E5};class YQ extends mJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new s7(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new d8(5,5,5),W=new lJ({name:"CubemapFromEquirect",uniforms:B9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:pJ,blending:D9});W.uniforms.tEquirect.value=Q;let K=new kJ(Z,W),H=Q.minFilter;if(Q.minFilter===z8)Q.minFilter=W8;return new p6(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,Z);J.setRenderTarget(W)}}class TZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new p6(1,10,null),this._boxMesh=new kJ(new d8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===O9||J.mapping===o8){if(this._cubemapMaterial===null)this._cubemapMaterial=cK(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=uK(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,W=this._cubeCamera;Z.material=$,W.renderTarget=J,W.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),W.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=cK(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uK(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function UQ(J,Q,$){return new YQ(J,{minFilter:z8,generateMipmaps:Q,type:oJ,colorSpace:d$,depthBuffer:$})}function t9(J,Q,$){return new lJ({name:J,uniforms:Q,vertexShader:i0.cube_vert,fragmentShader:$,side:pJ,blending:D9,depthTest:!1,depthWrite:!1})}function uK(J){return t9(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cK(J){return t9(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N5=256,nK=256,q5=512;class NH{constructor(J){this._cubeMapGenerator=new TZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,W=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,K=Math.min(Math.max(m7(6/W),16),N5),H=Math.min(2*K,nK),U=2/H,Y=2/K,X=Math.max(Math.sqrt(Math.max(W*W-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=UQ(K,!1,!1),$.texture.minFilter=W8;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=F5();let N=this._blurMaterial.uniforms;return N.envMap.value=G.texture,N.falloff.value=-0.5/(X*X),N.level.value=Math.log2(G.width/H),N.sourceSize.value=H,N.radius.value=K>16?Math.ceil(4*X/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===O9||J.mapping===o8?Q[0].width||Q[0].image.width:Q.width/8,W=Math.min(Math.max(m7(Z),nK),q5);if(this._sourceTarget!==null&&this._sourceTarget.width!==W)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=UQ(W,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function F5(){return t9("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var R0={common:{diffuse:{value:new h0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new $0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new h0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new h0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new h0(16777215)},opacity:{value:1},center:{value:new $0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},P8={basic:{uniforms:dJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.fog]),vertexShader:i0.meshbasic_vert,fragmentShader:i0.meshbasic_frag},lambert:{uniforms:dJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new h0(0)},envMapIntensity:{value:1}}]),vertexShader:i0.meshlambert_vert,fragmentShader:i0.meshlambert_frag},phong:{uniforms:dJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new h0(0)},specular:{value:new h0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:i0.meshphong_vert,fragmentShader:i0.meshphong_frag},standard:{uniforms:dJ([R0.common,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.roughnessmap,R0.metalnessmap,R0.fog,R0.lights,{emissive:{value:new h0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag},toon:{uniforms:dJ([R0.common,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.gradientmap,R0.fog,R0.lights,{emissive:{value:new h0(0)}}]),vertexShader:i0.meshtoon_vert,fragmentShader:i0.meshtoon_frag},matcap:{uniforms:dJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,{matcap:{value:null}}]),vertexShader:i0.meshmatcap_vert,fragmentShader:i0.meshmatcap_frag},points:{uniforms:dJ([R0.points,R0.fog]),vertexShader:i0.points_vert,fragmentShader:i0.points_frag},dashed:{uniforms:dJ([R0.common,R0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:i0.linedashed_vert,fragmentShader:i0.linedashed_frag},depth:{uniforms:dJ([R0.common,R0.displacementmap]),vertexShader:i0.depth_vert,fragmentShader:i0.depth_frag},normal:{uniforms:dJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,{opacity:{value:1}}]),vertexShader:i0.meshnormal_vert,fragmentShader:i0.meshnormal_frag},sprite:{uniforms:dJ([R0.sprite,R0.fog]),vertexShader:i0.sprite_vert,fragmentShader:i0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:i0.background_vert,fragmentShader:i0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:i0.backgroundCube_vert,fragmentShader:i0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:i0.cube_vert,fragmentShader:i0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:i0.equirect_vert,fragmentShader:i0.equirect_frag},distance:{uniforms:dJ([R0.common,R0.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:i0.distance_vert,fragmentShader:i0.distance_frag},shadow:{uniforms:dJ([R0.lights,R0.fog,{color:{value:new h0(0)},opacity:{value:1}}]),vertexShader:i0.shadow_vert,fragmentShader:i0.shadow_frag}};P8.physical={uniforms:dJ([P8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new $0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new h0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new $0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new h0(0)},specularColor:{value:new h0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new $0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag};var KQ={r:0,b:0,g:0},D5=new GJ,qH=new l0;qH.set(-1,0,0,0,1,0,0,0,1);function O5(J,Q,$,Z,W,K){let H=new h0(0),U=W===!0?0:1,Y,X,G=null,N=0,E=null,q=new WeakMap,R=null;function L(C){let P=C.isScene===!0?C.background:null;if(P&&P.isTexture){let F=P.mapping;if((F===O9||F===o8||F===M6||F===L6)&&C.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=D(C);else P=Q.get(P)}return P}function D(C){let P=C.background,F=q.get(C);if(F===void 0)F={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){F.texture.removeEventListener("dispose",F.onTextureDispose),F.texture=null,F.renderTarget.dispose(),F.renderTarget=null}},q.set(C,F);let k=C.backgroundBlurriness;if(F.texture!==P||F.version!==P.pmremVersion||F.blurriness!==k){let T=P.image;if(!(T&&(P.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(R===null)R=new NH(J);if(F.renderTarget=R.fromTexture(P,k,F.renderTarget),F.texture!==P){if(F.texture!==null)F.texture.removeEventListener("dispose",F.onTextureDispose);P.addEventListener("dispose",F.onTextureDispose),F.texture=P}F.version=P.pmremVersion,F.blurriness=k}return F.renderTarget.texture}function O(C){let P=!1,F=L(C);if(F===null)z(H,U);else if(F&&F.isColor)z(F,1),P=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||P)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(C,P){let F=L(P);if(F&&F.isCubeTexture){if(X===void 0)X=new kJ(new d8(1,1,1),new lJ({name:"BackgroundCubeMaterial",uniforms:B9(P8.backgroundCube.uniforms),vertexShader:P8.backgroundCube.vertexShader,fragmentShader:P8.backgroundCube.fragmentShader,side:pJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(k,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(X.material.uniforms.envMap.value=F,X.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(D5.makeRotationFromEuler(P.backgroundRotation)).transpose(),F.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(qH);if(X.material.toneMapped=QJ.getTransfer(F.colorSpace)!==NJ,G!==F||N!==F.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=F,N=F.version,E=J.toneMapping;X.layers.enableAll(),C.unshift(X,X.geometry,X.material,0,0,null)}else if(F&&F.isTexture){if(Y===void 0)Y=new kJ(new _J(2,2),new lJ({name:"BackgroundMaterial",uniforms:B9(P8.background.uniforms),vertexShader:P8.background.vertexShader,fragmentShader:P8.background.fragmentShader,side:n9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=F,Y.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,Y.material.toneMapped=QJ.getTransfer(F.colorSpace)!==NJ,F.matrixAutoUpdate===!0)F.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(F.matrix),G!==F||N!==F.version||E!==J.toneMapping)Y.material.needsUpdate=!0,G=F,N=F.version,E=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}}function z(C,P){C.getRGB(KQ,UZ(J)),$.buffers.color.setClear(KQ.r,KQ.g,KQ.b,P,K)}function B(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(q=new WeakMap,R!==null)R.dispose(),R=null}return{getClearColor:function(){return H},setClearColor:function(C,P=1){H.set(C),U=P,z(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(C){U=C,z(H,U)},render:O,addToRenderList:I,dispose:B}}function R5(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},W=E(null),K=W,H=!1;function U(S,p,h,f,u){let d=!1,x=N(S,f,h,p);if(K!==x)K=x,X(K.object);if(d=q(S,f,h,u),d)R(S,f,h,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(d||H){if(H=!1,B(S,p,h,f),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function Y(){return J.createVertexArray()}function X(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function N(S,p,h,f){let u=f.wireframe===!0,d=Z[p.id];if(d===void 0)d={},Z[p.id]=d;let x=S.isInstancedMesh===!0?S.id:0,r=d[x];if(r===void 0)r={},d[x]=r;let n=r[h.id];if(n===void 0)n={},r[h.id]=n;let o=n[u];if(o===void 0)o=E(Y()),n[u]=o;return o}function E(S){let p=[],h=[],f=[];for(let u=0;u<$;u++)p[u]=0,h[u]=0,f[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:h,attributeDivisors:f,object:S,attributes:{},index:null}}function q(S,p,h,f){let u=K.attributes,d=p.attributes,x=0,r=h.getAttributes();for(let n in r)if(r[n].location>=0){let V0=u[n],F0=d[n];if(F0===void 0){if(n==="instanceMatrix"&&S.instanceMatrix)F0=S.instanceMatrix;if(n==="instanceColor"&&S.instanceColor)F0=S.instanceColor}if(V0===void 0)return!0;if(V0.attribute!==F0)return!0;if(F0&&V0.data!==F0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==f)return!0;return!1}function R(S,p,h,f){let u={},d=p.attributes,x=0,r=h.getAttributes();for(let n in r)if(r[n].location>=0){let V0=d[n];if(V0===void 0){if(n==="instanceMatrix"&&S.instanceMatrix)V0=S.instanceMatrix;if(n==="instanceColor"&&S.instanceColor)V0=S.instanceColor}let F0={};if(F0.attribute=V0,V0&&V0.data)F0.data=V0.data;u[n]=F0,x++}K.attributes=u,K.attributesNum=x,K.index=f}function L(){let S=K.newAttributes;for(let p=0,h=S.length;p<h;p++)S[p]=0}function D(S){O(S,0)}function O(S,p){let{newAttributes:h,enabledAttributes:f,attributeDivisors:u}=K;if(h[S]=1,f[S]===0)J.enableVertexAttribArray(S),f[S]=1;if(u[S]!==p)J.vertexAttribDivisor(S,p),u[S]=p}function I(){let{newAttributes:S,enabledAttributes:p}=K;for(let h=0,f=p.length;h<f;h++)if(p[h]!==S[h])J.disableVertexAttribArray(h),p[h]=0}function z(S,p,h,f,u,d,x){if(x===!0)J.vertexAttribIPointer(S,p,h,u,d);else J.vertexAttribPointer(S,p,h,f,u,d)}function B(S,p,h,f){L();let u=f.attributes,d=h.getAttributes(),x=p.defaultAttributeValues;for(let r in d){let n=d[r];if(n.location>=0){let o=u[r];if(o===void 0){if(r==="instanceMatrix"&&S.instanceMatrix)o=S.instanceMatrix;if(r==="instanceColor"&&S.instanceColor)o=S.instanceColor}if(o!==void 0){let{normalized:V0,itemSize:F0}=o,a=Q.get(o);if(a===void 0)continue;let{buffer:Z0,type:z0,bytesPerElement:A0}=a,j0=z0===J.INT||z0===J.UNSIGNED_INT||o.gpuType===K$;if(o.isInterleavedBufferAttribute){let B0=o.data,ZJ=B0.isInterleavedBuffer===!0?B0.stride:B0.itemSize,n0=o.offset;if(B0.isInstancedInterleavedBuffer||B0.isInstancedBufferAttribute){for(let x0=0;x0<n.locationSize;x0++)O(n.location+x0,B0.meshPerAttribute);if(S.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let x0=0;x0<n.locationSize;x0++)D(n.location+x0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let x0=0;x0<n.locationSize;x0++)z(n.location+x0,F0/n.locationSize,z0,V0,ZJ*A0,(n0+F0/n.locationSize*x0)*A0,j0)}else{if(o.isInstancedBufferAttribute){for(let B0=0;B0<n.locationSize;B0++)O(n.location+B0,o.meshPerAttribute);if(S.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=o.meshPerAttribute*o.count}else for(let B0=0;B0<n.locationSize;B0++)D(n.location+B0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let B0=0;B0<n.locationSize;B0++)z(n.location+B0,F0/n.locationSize,z0,V0,F0*A0,F0/n.locationSize*B0*A0,j0)}}else if(x!==void 0){let V0=x[r];if(V0!==void 0)switch(V0.length){case 2:J.vertexAttrib2fv(n.location,V0);break;case 3:J.vertexAttrib3fv(n.location,V0);break;case 4:J.vertexAttrib4fv(n.location,V0);break;default:J.vertexAttrib1fv(n.location,V0)}}}}I()}function C(){T();for(let S in Z){let p=Z[S];for(let h in p){let f=p[h];for(let u in f){let d=f[u];for(let x in d)G(d[x].object),delete d[x];delete f[u]}}delete Z[S]}}function P(S){if(Z[S.id]===void 0)return;let p=Z[S.id];for(let h in p){let f=p[h];for(let u in f){let d=f[u];for(let x in d)G(d[x].object),delete d[x];delete f[u]}}delete Z[S.id]}function F(S){for(let p in Z){let h=Z[p];for(let f in h){let u=h[f];if(u[S.id]===void 0)continue;let d=u[S.id];for(let x in d)G(d[x].object),delete d[x];delete u[S.id]}}}function k(S){for(let p in Z){let h=Z[p],f=S.isInstancedMesh===!0?S.id:0,u=h[f];if(u===void 0)continue;for(let d in u){let x=u[d];for(let r in x)G(x[r].object),delete x[r];delete u[d]}if(delete h[f],Object.keys(h).length===0)delete Z[p]}}function T(){if(w(),H=!0,K===W)return;K=W,X(K.object)}function w(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:U,reset:T,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:k,releaseStatesOfProgram:F,initAttributes:L,enableAttribute:D,disableUnusedAttributes:I}}function M5(J,Q,$){let Z;function W(Y){Z=Y}function K(Y,X){J.drawArrays(Z,Y,X),$.update(X,Z,1)}function H(Y,X,G){if(G===0)return;J.drawArraysInstanced(Z,Y,X,G),$.update(X,Z,G)}function U(Y,X,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,X,0,G);let E=0;for(let q=0;q<G;q++)E+=X[q];$.update(E,Z,1)}this.setMode=W,this.render=K,this.renderInstances=H,this.renderMultiDraw=U}function L5(J,Q,$,Z){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let F=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function H(F){if(F!==f8&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(F){let k=F===oJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(F!==O8&&F!==K8&&!k&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(F){if(F==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",G=Y(X);if(G!==X)p0("WebGLRenderer:",X,"not supported, using",G,"instead."),X=G;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)p0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)p0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),z=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Y,textureFormatReadable:H,textureTypeReadable:U,precision:X,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:q,maxVertexTextures:R,maxTextureSize:L,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:I,maxVaryings:z,maxFragmentUniforms:B,maxSamples:C,samples:P}}function V5(J){let Q=this,$=null,Z=0,W=!1,K=!1,H=new B8,U=new l0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||Z!==0||W;return W=E,Z=N.length,q},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){$=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:R,clipIntersection:L,clipShadows:D}=N,O=J.get(N);if(!W||R===null||R.length===0||K&&!D)if(K)G(null);else X();else{let I=K?0:Z,z=I*4,B=O.clippingState||null;Y.value=B,B=G(R,E,z,q);for(let C=0;C!==z;++C)B[C]=$[C];O.clippingState=B,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=I}};function X(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function G(N,E,q,R){let L=N!==null?N.length:0,D=null;if(L!==0){if(D=Y.value,R!==!0||D===null){let O=q+L*4,I=E.matrixWorldInverse;if(U.getNormalMatrix(I),D===null||D.length<O)D=new Float32Array(O);for(let z=0,B=q;z!==L;++z,B+=4)H.copy(N[z]).applyMatrix4(I,U),H.normal.toArray(D,B),D[B+3]=H.constant}Y.value=D,Y.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,D}}var sK=256,B5=3,k5=20,FH=256,DH=16,z5=3,I5=new j,P5=new h0;class r9{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new TZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,W={}){let{size:K=256,position:H=I5}=W,U=this._renderer;this._setSize(K);let Y=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:q}=U,R=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,R===null)J.background=U.getClearColor(P5);let L=new p6($,Z,X);if(L.position.copy(H),L.update(U,J),U.autoClear=G,U.autoClearColor=N,U.autoClearDepth=E,U.autoClearStencil=q,J.background=R,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(sK,m7(J))}_fromTexture(J,Q){if(J.mapping===O9||J.mapping===o8)this._setSize(J.image.length===0?sK:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=UQ(J,!1,!1),$=Math.log2(J)-B5;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=UQ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=C5(),this._integrationMaterial=_5();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/DH);for(let K=0;K<=$;K++){let H=r9.lodToRoughness(K,$);if(K>$-z5)W.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let U=H>0?Math.log2(Q)+0.5*Math.log2(6/(FH*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=U,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=A5();let $=this._blurMaterial,Z=$.uniforms,W=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=W.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(W,0,$)}}function C5(){return t9("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${FH}u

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
	`)}function _5(){return t9("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:DH}},`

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
	`)}function A5(){return t9("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k5}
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
	`)}function T5(J){let Q=new WeakMap,$=new WeakMap,Z=null;function W(E,q=!1){if(E===null||E===void 0)return null;if(q)return H(E);return K(E)}function K(E){if(E&&E.isTexture){let q=E.mapping;if(q===M6||q===L6)if(Q.has(E)){let R=Q.get(E).texture;return U(R,E.mapping)}else{let R=E.image;if(R&&R.height>0){let L=new YQ(R.height);return L.fromEquirectangularTexture(J,E),Q.set(E,L),E.addEventListener("dispose",X),U(L.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let q=E.mapping,R=q===M6||q===L6,L=q===O9||q===o8;if(R||L){let D=$.get(E),O=D!==void 0?D.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==O){if(Z===null)Z=new r9(J);return D=R?Z.fromEquirectangular(E,D):Z.fromCubemap(E,D),D.texture.pmremVersion=E.pmremVersion,$.set(E,D),D.texture}else if(D!==void 0)return D.texture;else{let I=E.image;if(R&&I&&I.height>0||L&&I&&Y(I)){if(Z===null)Z=new r9(J);return D=R?Z.fromEquirectangular(E):Z.fromCubemap(E),D.texture.pmremVersion=E.pmremVersion,$.set(E,D),E.addEventListener("dispose",G),D.texture}else return null}}}return E}function U(E,q){if(q===M6)E.mapping=O9;else if(q===L6)E.mapping=o8;return E}function Y(E){let q=0,R=6;for(let L=0;L<R;L++)if(E[L]!==void 0)q++;return q===R}function X(E){let q=E.target;q.removeEventListener("dispose",X);let R=Q.get(q);if(R!==void 0)Q.delete(q),R.dispose()}function G(E){let q=E.target;q.removeEventListener("dispose",G);let R=$.get(q);if(R!==void 0)$.delete(q),R.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:N}}function w5(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let W=J.getExtension(Z);return Q[Z]=W,W}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let W=$(Z);if(W===null)Z8("WebGLRenderer: "+Z+" extension not supported.");return W}}}function S5(J,Q,$,Z){let W={},K=new WeakMap,H=new FinalizationRegistry((R)=>delete W[R]);function U(R){Y(R.target)}function Y(R){if(R.index!==null)Q.remove(R.index);for(let D in R.attributes)Q.remove(R.attributes[D]);R.removeEventListener("dispose",U),delete W[R.id],H.unregister(R);let L=K.get(R);if(L)Q.remove(L),K.delete(R);if(Z.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;$.memory.geometries--}function X(R,L){if(W[L.id]!==void 0)return L;return L.addEventListener("dispose",U),W[L.id]=new WeakRef(L),H.register(L,L.id,L),$.memory.geometries++,L}function G(R){let L=R.attributes;for(let D in L)Q.update(L[D],J.ARRAY_BUFFER)}function N(R){let L=R.index,D=R.attributes.position,O=0;if(D===void 0)return;let I=L!==null?L.count:D.count-1,B=new(D.count>=65535?C6:P6)(Math.ceil(I/3)*6,1),C=B.array;if(L!==null){let F=L.array;O=L.version;for(let k=0,T=0;k<I;k+=3){let w=F[k+0],S=F[k+1],p=F[k+2];C[T++]=w,C[T++]=S,C[T++]=S,C[T++]=p,C[T++]=p,C[T++]=w}}else{O=D.version;for(let F=0,k=0;F<I;F+=3){let T=F+0,w=F+1,S=F+2;C[k++]=T,C[k++]=w,C[k++]=w,C[k++]=S,C[k++]=S,C[k++]=T}}B.version=O;let P=K.get(R);if(P)Q.remove(P);K.set(R,B)}function E(R){let L=K.get(R);if(L){let D=R.index;if(D!==null){if(L.version<D.version)N(R)}}else N(R);return K.get(R)}function q(){for(let R in W){let L=W[R].deref();if(L!==void 0)Y(L)}}return{get:X,update:G,getWireframeAttribute:E,dispose:q}}function j5(J,Q,$){let Z;function W(N){Z=N}let K,H;function U(N){K=N.type,H=N.bytesPerElement}function Y(N,E){J.drawElements(Z,E,K,N*H),$.update(E,Z,1)}function X(N,E,q){if(q===0)return;J.drawElementsInstanced(Z,E,K,N*H,q),$.update(E,Z,q)}function G(N,E,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,E,0,K,N,0,q);let L=0;for(let D=0;D<q;D++)L+=E[D];$.update(L,Z,1)}this.setMode=W,this.setIndex=U,this.render=Y,this.renderInstances=X,this.renderMultiDraw=G}function v5(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,H,U){switch($.calls++,H){case J.TRIANGLES:$.triangles+=U*(K/3);break;case J.LINES:$.lines+=U*(K/2);break;case J.LINE_STRIP:$.lines+=U*(K-1);break;case J.LINE_LOOP:$.lines+=U*K;break;case J.POINTS:$.points+=U*K;break;default:g0("WebGLInfo: Unknown draw mode:",H);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:Z}}function y5(J,Q,$){let Z=new WeakMap,W=new DJ;function K(H,U,Y){let X=H.morphTargetInfluences,G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,N=G!==void 0?G.length:0,E=Z.get(U);if(E===void 0||E.count!==N){let T=function(){F.dispose(),Z.delete(U),U.removeEventListener("dispose",T)};if(E!==void 0)E.texture.dispose();let q=U.morphAttributes.position!==void 0,R=U.morphAttributes.normal!==void 0,L=U.morphAttributes.color!==void 0,D=U.morphAttributes.position||[],O=U.morphAttributes.normal||[],I=U.morphAttributes.color||[],z=0;if(q===!0)z=1;if(R===!0)z=2;if(L===!0)z=3;let B=U.attributes.position.count*z,C=1;if(B>Q.maxTextureSize)C=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let P=new Float32Array(B*C*4*N),F=new d7(P,B,C,N);F.type=K8,F.needsUpdate=!0;let k=z*4;for(let w=0;w<N;w++){let S=D[w],p=O[w],h=I[w],f=B*C*4*w;for(let u=0;u<S.count;u++){let d=u*k;if(q===!0)W.fromBufferAttribute(S,u),P[f+d+0]=W.x,P[f+d+1]=W.y,P[f+d+2]=W.z,P[f+d+3]=0;if(R===!0)W.fromBufferAttribute(p,u),P[f+d+4]=W.x,P[f+d+5]=W.y,P[f+d+6]=W.z,P[f+d+7]=0;if(L===!0)W.fromBufferAttribute(h,u),P[f+d+8]=W.x,P[f+d+9]=W.y,P[f+d+10]=W.z,P[f+d+11]=h.itemSize===4?W.w:1}}E={count:N,texture:F,size:new $0(B,C)},Z.set(U,E),U.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let q=0;for(let L=0;L<X.length;L++)q+=X[L];let R=U.morphTargetsRelative?1:1-q;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",R),Y.getUniforms().setValue(J,"morphTargetInfluences",X)}Y.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function f5(J,Q,$,Z,W){let K=new WeakMap;function H(X){let G=W.render.frame,N=X.geometry,E=Q.get(X,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(X.isInstancedMesh){if(X.hasEventListener("dispose",Y)===!1)X.addEventListener("dispose",Y);if(K.get(X)!==G){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);K.set(X,G)}}if(X.isSkinnedMesh){let q=X.skeleton;if(K.get(q)!==G)q.update(),K.set(q,G)}return E}function U(){K=new WeakMap}function Y(X){let G=X.target;if(G.removeEventListener("dispose",Y),Z.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:U}}var h5={[tQ]:"LINEAR_TONE_MAPPING",[eQ]:"REINHARD_TONE_MAPPING",[J$]:"CINEON_TONE_MAPPING",[Q$]:"ACES_FILMIC_TONE_MAPPING",[R6]:"AGX_TONE_MAPPING",[Z$]:"NEUTRAL_TONE_MAPPING",[$$]:"CUSTOM_TONE_MAPPING"};function x5(J,Q,$,Z,W,K){let H=new mJ(Q,$,{type:J,depthBuffer:W,stencilBuffer:K,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,X=null,G=new CJ;G.setAttribute("position",new XJ([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new XJ([0,2,0,0,2,0],2));let N=new YZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new kJ(G,N),q=new BZ(-1,1,1,-1,0,1),R=null,L=null,D=!1,O,I=null,z=[],B=!1,C=performance.now();this.setSize=function(P,F){if(H.setSize(P,F),U!==null)U.setSize(P,F);if(Y!==null)Y.setSize(P,F);for(let k=0;k<z.length;k++){let T=z[k];if(T.setSize)T.setSize(P,F)}},this.setEffects=function(P){z=P,B=z.length>0&&z[0].isRenderPass===!0;let{width:F,height:k}=H;if(z.length>0&&U===null)U=new mJ(F,k,{type:oJ,depthBuffer:!1,stencilBuffer:!1}),Y=new mJ(F,k,{type:oJ,depthBuffer:!1,stencilBuffer:!1});let T=W===!0&&z.some((w)=>w.needsDepthTexture===!0);if(T!==(H.depthTexture!==null)){if(T===!0&&X===null){if(X=new e8(F,k),K===!0)X.format=h8,X.type=R9}H.dispose(),H.depthTexture=T?X:null,H.resolveDepthBuffer=T,H.storeMultisampledDepthBuffer=T}for(let w=0;w<z.length;w++){let S=z[w];if(S.setSize)S.setSize(F,k);if(T&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(X)}},this.begin=function(P,F){if(D)return!1;if(P.toneMapping===k8&&z.length===0)return!1;if(I=F,F!==null){let{width:k,height:T}=F;if(H.width!==k||H.height!==T)this.setSize(k,T)}if(B===!1)P.setRenderTarget(H);return O=P.toneMapping,P.toneMapping=k8,!0},this.hasRenderPass=function(){return B},this.end=function(P){P.toneMapping=O,D=!0;let F=performance.now(),k=(F-C)/1000;C=F;let T=H,w=U;for(let S=0;S<z.length;S++){let p=z[S];if(p.enabled===!1)continue;if(p.render(P,w,T,k),p.needsSwap!==!1)T=w,w=w===U?Y:U}if(R!==P.outputColorSpace||L!==P.toneMapping){if(R=P.outputColorSpace,L=P.toneMapping,N.defines={},QJ.getTransfer(R)===NJ)N.defines.SRGB_TRANSFER="";let S=h5[L];if(S)N.defines[S]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=T.texture,P.setRenderTarget(I),P.render(E,q),I=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var OH=new vJ,RH=new e8(1,1),MH=new i7(1),LH=new d7,VH=new e$,BH=new s7,iK=[],oK=[],aK=new Float32Array(16),rK=new Float32Array(9),tK=new Float32Array(4);function e9(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let W=Q*$,K=iK[W];if(K===void 0)K=new Float32Array(W),iK[W]=K;if(Q!==0){Z.toArray(K,0);for(let H=1,U=0;H!==Q;++H)U+=$,J[H].toArray(K,U)}return K}function AJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function TJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function XQ(J,Q){let $=oK[Q];if($===void 0)$=new Int32Array(Q),oK[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function b5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function g5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2fv(this.addr,Q),TJ($,Q)}}function p5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(AJ($,Q))return;J.uniform3fv(this.addr,Q),TJ($,Q)}}function m5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4fv(this.addr,Q),TJ($,Q)}}function d5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(AJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),TJ($,Q)}else{if(AJ($,Z))return;tK.set(Z),J.uniformMatrix2fv(this.addr,!1,tK),TJ($,Z)}}function l5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(AJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),TJ($,Q)}else{if(AJ($,Z))return;rK.set(Z),J.uniformMatrix3fv(this.addr,!1,rK),TJ($,Z)}}function u5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(AJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),TJ($,Q)}else{if(AJ($,Z))return;aK.set(Z),J.uniformMatrix4fv(this.addr,!1,aK),TJ($,Z)}}function c5(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function n5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2iv(this.addr,Q),TJ($,Q)}}function s5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(AJ($,Q))return;J.uniform3iv(this.addr,Q),TJ($,Q)}}function i5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4iv(this.addr,Q),TJ($,Q)}}function o5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function a5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2uiv(this.addr,Q),TJ($,Q)}}function r5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(AJ($,Q))return;J.uniform3uiv(this.addr,Q),TJ($,Q)}}function t5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4uiv(this.addr,Q),TJ($,Q)}}function GQ(J){if(J.version===0)J.compareFunction=n$,J.needsUpdate=!0;return J}function e5(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=GQ(RH);else K=OH;$.setTexture2D(Q||K,W)}function JE(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture3D(Q||VH,W)}function QE(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=GQ(MH);else K=BH;$.setTextureCube(Q||K,W)}function $E(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture2DArray(Q||LH,W)}function ZE(J){switch(J){case 5126:return b5;case 35664:return g5;case 35665:return p5;case 35666:return m5;case 35674:return d5;case 35675:return l5;case 35676:return u5;case 5124:case 35670:return c5;case 35667:case 35671:return n5;case 35668:case 35672:return s5;case 35669:case 35673:return i5;case 5125:return o5;case 36294:return a5;case 36295:return r5;case 36296:return t5;case 35678:case 36198:case 36298:case 36306:case 35682:return e5;case 35679:case 36299:case 36307:return JE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return $E}}function WE(J,Q){J.uniform1fv(this.addr,Q)}function KE(J,Q){let $=e9(Q,this.size,2);J.uniform2fv(this.addr,$)}function HE(J,Q){let $=e9(Q,this.size,3);J.uniform3fv(this.addr,$)}function UE(J,Q){let $=e9(Q,this.size,4);J.uniform4fv(this.addr,$)}function YE(J,Q){let $=e9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function XE(J,Q){let $=e9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function GE(J,Q){let $=e9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function EE(J,Q){J.uniform1iv(this.addr,Q)}function NE(J,Q){J.uniform2iv(this.addr,Q)}function qE(J,Q){J.uniform3iv(this.addr,Q)}function FE(J,Q){J.uniform4iv(this.addr,Q)}function DE(J,Q){J.uniform1uiv(this.addr,Q)}function OE(J,Q){J.uniform2uiv(this.addr,Q)}function RE(J,Q){J.uniform3uiv(this.addr,Q)}function ME(J,Q){J.uniform4uiv(this.addr,Q)}function LE(J,Q,$){let Z=this.cache,W=Q.length,K=XQ($,W);if(!AJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=GQ(RH);else H=OH;for(let U=0;U!==W;++U)$.setTexture2D(Q[U]||H,K[U])}function VE(J,Q,$){let Z=this.cache,W=Q.length,K=XQ($,W);if(!AJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);for(let H=0;H!==W;++H)$.setTexture3D(Q[H]||VH,K[H])}function BE(J,Q,$){let Z=this.cache,W=Q.length,K=XQ($,W);if(!AJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=GQ(MH);else H=BH;for(let U=0;U!==W;++U)$.setTextureCube(Q[U]||H,K[U])}function kE(J,Q,$){let Z=this.cache,W=Q.length,K=XQ($,W);if(!AJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);for(let H=0;H!==W;++H)$.setTexture2DArray(Q[H]||LH,K[H])}function zE(J){switch(J){case 5126:return WE;case 35664:return KE;case 35665:return HE;case 35666:return UE;case 35674:return YE;case 35675:return XE;case 35676:return GE;case 5124:case 35670:return EE;case 35667:case 35671:return NE;case 35668:case 35672:return qE;case 35669:case 35673:return FE;case 5125:return DE;case 36294:return OE;case 36295:return RE;case 36296:return ME;case 35678:case 36198:case 36298:case 36306:case 35682:return LE;case 35679:case 36299:case 36307:return VE;case 35680:case 36300:case 36308:case 36293:return BE;case 36289:case 36303:case 36311:case 36292:return kE}}class kH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=ZE(Q.type)}}class zH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=zE(Q.type)}}class IH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let W=0,K=Z.length;W!==K;++W){let H=Z[W];H.setValue(J,Q[H.id],$)}}}var CZ=/(\w+)(\])?(\[|\.)?/g;function eK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function IE(J,Q,$){let Z=J.name,W=Z.length;CZ.lastIndex=0;while(!0){let K=CZ.exec(Z),H=CZ.lastIndex,U=K[1],Y=K[2]==="]",X=K[3];if(Y)U=U|0;if(X===void 0||X==="["&&H+2===W){eK($,X===void 0?new kH(U,J,Q):new zH(U,J,Q));break}else{let N=$.map[U];if(N===void 0)N=new IH(U),eK($,N);$=N}}}class l6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),U=J.getUniformLocation(Q,H.name);IE(H,U,this)}let Z=[],W=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(K);else W.push(K);if(Z.length>0)this.seq=Z.concat(W)}setValue(J,Q,$,Z){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let W=0,K=Q.length;W!==K;++W){let H=Q[W],U=$[H.id];if(U.needsUpdate!==!1)H.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,W=J.length;Z!==W;++Z){let K=J[Z];if(K.id in Q)$.push(K)}return $}}function JH(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var PE=37297,CE=0;function _E(J,Q){let $=J.split(`
`),Z=[],W=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=W;H<K;H++){let U=H+1;Z.push(`${U===Q?">":" "} ${U}: ${$[H]}`)}return Z.join(`
`)}var QH=new l0;function AE(J){QJ._getMatrix(QH,QJ.workingColorSpace,J);let Q=`mat3( ${QH.elements.map(($)=>$.toFixed(4))} )`;switch(QJ.getTransfer(J)){case l$:return[Q,"LinearTransferOETF"];case NJ:return[Q,"sRGBTransferOETF"];default:return p0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function $H(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(Z&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let U=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+_E(J.getShaderSource(Q),U)}else return K}function TE(J,Q){let $=AE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wE={[tQ]:"Linear",[eQ]:"Reinhard",[J$]:"Cineon",[Q$]:"ACESFilmic",[R6]:"AgX",[Z$]:"Neutral",[$$]:"Custom"};function SE(J,Q){let $=wE[Q];if($===void 0)return p0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var HQ=new j;function jE(){QJ.getLuminanceCoefficients(HQ);let J=HQ.x.toFixed(4),Q=HQ.y.toFixed(4),$=HQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function vE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d6).join(`
`)}function yE(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function fE(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Z;W++){let K=J.getActiveAttrib(Q,W),H=K.name,U=1;if(K.type===J.FLOAT_MAT2)U=2;if(K.type===J.FLOAT_MAT3)U=3;if(K.type===J.FLOAT_MAT4)U=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:U}}return $}function d6(J){return J!==""}function ZH(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function WH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var hE=/^[ \t]*#include +<([\w\d./]+)>/gm;function AZ(J){return J.replace(hE,xE)}function xE(J,Q){let $=i0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return AZ($)}var bE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function KH(J){return J.replace(bE,gE)}function gE(J,Q,$,Z){let W="";for(let K=parseInt(Q);K<parseInt($);K++)W+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function HH(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var pE={[q6]:"SHADOWMAP_TYPE_PCF",[i8]:"SHADOWMAP_TYPE_VSM"};function mE(J){return pE[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dE={[o8]:"ENVMAP_MODE_REFRACTION"};function lE(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return dE[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uE={[XK]:"ENVMAP_BLENDING_MULTIPLY",[GK]:"ENVMAP_BLENDING_MIX",[EK]:"ENVMAP_BLENDING_ADD"};function cE(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return uE[J.combine]||"ENVMAP_BLENDING_NONE"}function nE(J,Q,$,Z){let W=J.getContext(),K=$.defines,H=$.vertexShader,U=$.fragmentShader,Y=mE($),X=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=lE($),N=cE($),E=vE($),q=yE(K),R=W.createProgram(),L,D,O=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(d6).join(`
`),L.length>0)L+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(d6).join(`
`),D.length>0)D+=`
`}else L=[HH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(d6).join(`
`),D=[HH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==k8?"#define TONE_MAPPING":"",$.toneMapping!==k8?i0.tonemapping_pars_fragment:"",$.toneMapping!==k8?SE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",i0.colorspace_pars_fragment,TE("linearToOutputTexel",$.outputColorSpace),jE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(d6).join(`
`);if(H=AZ(H),H=ZH(H,$),H=WH(H,$),U=AZ(U),U=ZH(U,$),U=WH(U,$),H=KH(H),U=KH(U),$.isRawShaderMaterial!==!0)O=`#version 300 es
`,L=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,D=["#define varying in",$.glslVersion===s$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===s$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let I=O+L+H,z=O+D+U,B=JH(W,W.VERTEX_SHADER,I),C=JH(W,W.FRAGMENT_SHADER,z);if(W.attachShader(R,B),W.attachShader(R,C),$.index0AttributeName!==void 0)W.bindAttribLocation(R,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(w){if(J.debug.checkShaderErrors){let S=W.getProgramInfoLog(R)||"",p=W.getShaderInfoLog(B)||"",h=W.getShaderInfoLog(C)||"",f=S.trim(),u=p.trim(),d=h.trim(),x=!0,r=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,B,C);else{let n=$H(W,B,"vertex"),o=$H(W,C,"fragment");g0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+f+`
`+n+`
`+o)}else if(f!=="")p0("WebGLProgram: Program Info Log:",f);else if(u===""||d==="")r=!1;if(r)w.diagnostics={runnable:x,programLog:f,vertexShader:{log:u,prefix:L},fragmentShader:{log:d,prefix:D}}}W.deleteShader(B),W.deleteShader(C),F=new l6(W,R),k=fE(W,R)}let F;this.getUniforms=function(){if(F===void 0)P(this);return F};let k;this.getAttributes=function(){if(k===void 0)P(this);return k};let T=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=W.getProgramParameter(R,PE);return T},this.destroy=function(){Z.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=CE++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=C,this}var sE=0;class PH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new CH(J),Q.set(J,$);return $}}class CH{constructor(J){this.id=sE++,this.code=J,this.usedTimes=0}}function iE(J){return J===L9||J===g7||J===p7}function oE(J,Q,$,Z,W,K){let H=new l7,U=new PH,Y=new Set,X=[],G=new Map,N=Z.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(F){if(Y.add(F),F===0)return"uv";return`uv${F}`}function R(F,k,T,w,S,p){let h=w.fog,f=S.geometry,u=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?w.environment:null,d=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,x=Q.get(F.envMap||u,d),r=E[F.type],n=Z.precision;if(F.precision!==null){if(n=Z.getMaxPrecision(F.precision),n!==F.precision)p0("WebGLProgram.getParameters:",F.precision,"not supported, using",n,"instead.")}let o=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,V0=o!==void 0?o.length:0,F0=0;if(f.morphAttributes.position!==void 0)F0=1;if(f.morphAttributes.normal!==void 0)F0=2;if(f.morphAttributes.color!==void 0)F0=3;let a,Z0,z0,A0;if(r){let O0=P8[r];a=O0.vertexShader,Z0=O0.fragmentShader}else{a=F.vertexShader,Z0=F.fragmentShader;let O0=U.getVertexShaderStage(F),a0=U.getFragmentShaderStage(F);U.update(F,O0,a0),z0=O0.id,A0=a0.id}let j0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),ZJ=S.isInstancedMesh===!0,n0=S.isBatchedMesh===!0,x0=!!F.map,$J=!!F.matcap,e=!!x,K0=e&&x.isPMREMTexture===!0,U0=!!F.aoMap,k0=!!F.lightMap,I0=!!F.bumpMap&&F.wireframe===!1,v0=!!F.normalMap,S0=!!F.displacementMap,t0=!!F.emissiveMap,o0=!!F.metalnessMap,KJ=!!F.roughnessMap,y=F.anisotropy>0,zJ=F.clearcoat>0,u0=F.diffuseRoughness>0,LJ=F.dispersion>0,G0=F.retroreflectivity>0,UJ=F.iridescence>0,b0=F.sheen>0,d0=F.transmission>0,IJ=y&&!!F.anisotropyMap,_=zJ&&!!F.clearcoatMap,M=zJ&&!!F.clearcoatNormalMap,b=zJ&&!!F.clearcoatRoughnessMap,Q0=u0&&!!F.diffuseRoughnessMap,t=UJ&&!!F.iridescenceMap,H0=UJ&&!!F.iridescenceThicknessMap,E0=b0&&!!F.sheenColorMap,c=b0&&!!F.sheenRoughnessMap,i=!!F.specularMap,X0=!!F.specularColorMap,y0=!!F.specularIntensityMap,A=d0&&!!F.transmissionMap,s=d0&&!!F.thicknessMap,J0=!!F.gradientMap,W0=!!F.alphaMap,D0=F.alphaTest>0,M0=!!F.alphaHash,P0=!!F.extensions,Y0=k8;if(F.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)Y0=J.toneMapping}let c0=K0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,w0={shaderID:r,shaderType:F.type,shaderName:F.name,vertexShader:a,fragmentShader:Z0,defines:F.defines,customVertexShaderID:z0,customFragmentShaderID:A0,isRawShaderMaterial:F.isRawShaderMaterial===!0,glslVersion:F.glslVersion,precision:n,batching:n0,batchingColor:n0&&S._colorsTexture!==null,instancing:ZJ,instancingColor:ZJ&&S.instanceColor!==null,instancingMorph:ZJ&&S.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:QJ.workingColorSpace,alphaToCoverage:!!F.alphaToCoverage,map:x0,matcap:$J,envMap:e,envMapMode:e&&x.mapping,envMapPMREM:K0,envMapMaxLod:K0?c0.length-1:null,envMapSize:K0?c0[0].width:null,aoMap:U0,lightMap:k0,bumpMap:I0,normalMap:v0,displacementMap:S0,emissiveMap:t0,normalMapObjectSpace:v0&&F.normalMapType===BK,normalMapTangentSpace:v0&&F.normalMapType===m$,packedNormalMap:v0&&F.normalMapType===m$&&iE(F.normalMap.format),metalnessMap:o0,roughnessMap:KJ,anisotropy:y,anisotropyMap:IJ,clearcoat:zJ,clearcoatMap:_,clearcoatNormalMap:M,clearcoatRoughnessMap:b,diffuseRoughness:u0,diffuseRoughnessMap:Q0,dispersion:LJ,retroreflection:G0,iridescence:UJ,iridescenceMap:t,iridescenceThicknessMap:H0,sheen:b0,sheenColorMap:E0,sheenRoughnessMap:c,specularMap:i,specularColorMap:X0,specularIntensityMap:y0,transmission:d0,transmissionMap:A,thicknessMap:s,gradientMap:J0,opaque:F.transparent===!1&&F.blending===F6&&F.alphaToCoverage===!1,alphaMap:W0,alphaTest:D0,alphaHash:M0,combine:F.combine,mapUv:x0&&q(F.map.channel),aoMapUv:U0&&q(F.aoMap.channel),lightMapUv:k0&&q(F.lightMap.channel),bumpMapUv:I0&&q(F.bumpMap.channel),normalMapUv:v0&&q(F.normalMap.channel),displacementMapUv:S0&&q(F.displacementMap.channel),emissiveMapUv:t0&&q(F.emissiveMap.channel),metalnessMapUv:o0&&q(F.metalnessMap.channel),roughnessMapUv:KJ&&q(F.roughnessMap.channel),anisotropyMapUv:IJ&&q(F.anisotropyMap.channel),clearcoatMapUv:_&&q(F.clearcoatMap.channel),clearcoatNormalMapUv:M&&q(F.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&q(F.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q0&&q(F.diffuseRoughnessMap.channel),iridescenceMapUv:t&&q(F.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&q(F.iridescenceThicknessMap.channel),sheenColorMapUv:E0&&q(F.sheenColorMap.channel),sheenRoughnessMapUv:c&&q(F.sheenRoughnessMap.channel),specularMapUv:i&&q(F.specularMap.channel),specularColorMapUv:X0&&q(F.specularColorMap.channel),specularIntensityMapUv:y0&&q(F.specularIntensityMap.channel),transmissionMapUv:A&&q(F.transmissionMap.channel),thicknessMapUv:s&&q(F.thicknessMap.channel),alphaMapUv:W0&&q(F.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(v0||y),vertexNormals:!!f.attributes.normal,vertexColors:F.vertexColors,vertexAlphas:F.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!f.attributes.uv&&(x0||W0),fog:!!h,useFog:F.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:F.wireframe===!1&&(F.flatShading===!0||f.attributes.normal===void 0&&v0===!1&&(F.isMeshLambertMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isMeshPhysicalMaterial)),sizeAttenuation:F.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:B0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:V0,morphTextureStride:F0,numSunLights:k.sun.length,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numSunLightShadows:k.sunShadowMap.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbeGrids:p.filter((O0)=>O0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:F.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:Y0,decodeVideoTexture:x0&&F.map.isVideoTexture===!0&&QJ.getTransfer(F.map.colorSpace)===NJ,decodeVideoTextureEmissive:t0&&F.emissiveMap.isVideoTexture===!0&&QJ.getTransfer(F.emissiveMap.colorSpace)===NJ,premultipliedAlpha:F.premultipliedAlpha,doubleSided:F.side===iJ,flipSided:F.side===pJ,useDepthPacking:F.depthPacking>=0,depthPacking:F.depthPacking||0,index0AttributeName:F.index0AttributeName,extensionClipCullDistance:P0&&F.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P0&&F.extensions.multiDraw===!0||n0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:F.customProgramCacheKey()};return w0.vertexUv1s=Y.has(1),w0.vertexUv2s=Y.has(2),w0.vertexUv3s=Y.has(3),Y.clear(),w0}function L(F){let k=[];if(F.shaderID)k.push(F.shaderID);else k.push(F.customVertexShaderID),k.push(F.customFragmentShaderID);if(F.defines!==void 0)for(let T in F.defines)k.push(T),k.push(F.defines[T]);if(F.isRawShaderMaterial===!1)D(k,F),O(k,F);return k.push(F.customProgramCacheKey),k.join()}function D(F,k){F.push(k.precision),F.push(k.outputColorSpace),F.push(k.envMapMode),F.push(k.envMapPMREM),F.push(k.envMapMaxLod),F.push(k.envMapSize),F.push(k.mapUv),F.push(k.alphaMapUv),F.push(k.lightMapUv),F.push(k.aoMapUv),F.push(k.bumpMapUv),F.push(k.normalMapUv),F.push(k.displacementMapUv),F.push(k.emissiveMapUv),F.push(k.metalnessMapUv),F.push(k.roughnessMapUv),F.push(k.anisotropyMapUv),F.push(k.clearcoatMapUv),F.push(k.clearcoatNormalMapUv),F.push(k.clearcoatRoughnessMapUv),F.push(k.diffuseRoughnessMapUv),F.push(k.iridescenceMapUv),F.push(k.iridescenceThicknessMapUv),F.push(k.sheenColorMapUv),F.push(k.sheenRoughnessMapUv),F.push(k.specularMapUv),F.push(k.specularColorMapUv),F.push(k.specularIntensityMapUv),F.push(k.transmissionMapUv),F.push(k.thicknessMapUv),F.push(k.combine),F.push(k.fogExp2),F.push(k.sizeAttenuation),F.push(k.morphTargetsCount),F.push(k.numSunLights),F.push(k.numDirLights),F.push(k.numPointLights),F.push(k.numSpotLights),F.push(k.numSpotLightMaps),F.push(k.numHemiLights),F.push(k.numRectAreaLights),F.push(k.numSunLightShadows),F.push(k.numDirLightShadows),F.push(k.numPointLightShadows),F.push(k.numSpotLightShadows),F.push(k.numSpotLightShadowsWithMaps),F.push(k.numLightProbeGrids),F.push(k.shadowMapType),F.push(k.toneMapping),F.push(k.numClippingPlanes),F.push(k.numClipIntersection),F.push(k.depthPacking)}function O(F,k){if(H.disableAll(),k.instancing)H.enable(0);if(k.instancingColor)H.enable(1);if(k.instancingMorph)H.enable(2);if(k.matcap)H.enable(3);if(k.envMap)H.enable(4);if(k.normalMapObjectSpace)H.enable(5);if(k.normalMapTangentSpace)H.enable(6);if(k.clearcoat)H.enable(7);if(k.iridescence)H.enable(8);if(k.alphaTest)H.enable(9);if(k.vertexColors)H.enable(10);if(k.vertexAlphas)H.enable(11);if(k.vertexUv1s)H.enable(12);if(k.vertexUv2s)H.enable(13);if(k.vertexUv3s)H.enable(14);if(k.vertexTangents)H.enable(15);if(k.anisotropy)H.enable(16);if(k.alphaHash)H.enable(17);if(k.batching)H.enable(18);if(k.dispersion)H.enable(19);if(k.retroreflection)H.enable(24);if(k.diffuseRoughness)H.enable(25);if(k.batchingColor)H.enable(20);if(k.gradientMap)H.enable(21);if(k.packedNormalMap)H.enable(22);if(k.vertexNormals)H.enable(23);if(F.push(H.mask),H.disableAll(),k.fog)H.enable(0);if(k.useFog)H.enable(1);if(k.flatShading)H.enable(2);if(k.logarithmicDepthBuffer)H.enable(3);if(k.reversedDepthBuffer)H.enable(4);if(k.skinning)H.enable(5);if(k.morphTargets)H.enable(6);if(k.morphNormals)H.enable(7);if(k.morphColors)H.enable(8);if(k.premultipliedAlpha)H.enable(9);if(k.shadowMapEnabled)H.enable(10);if(k.doubleSided)H.enable(11);if(k.flipSided)H.enable(12);if(k.useDepthPacking)H.enable(13);if(k.dithering)H.enable(14);if(k.transmission)H.enable(15);if(k.sheen)H.enable(16);if(k.opaque)H.enable(17);if(k.pointsUvs)H.enable(18);if(k.decodeVideoTexture)H.enable(19);if(k.decodeVideoTextureEmissive)H.enable(20);if(k.alphaToCoverage)H.enable(21);if(k.numLightProbeGrids>0)H.enable(22);if(k.hasPositionAttribute)H.enable(23);F.push(H.mask)}function I(F){let k=E[F.type],T;if(k){let w=P8[k];T=xK.clone(w.uniforms)}else T=F.uniforms;return T}function z(F,k){let T=G.get(k);if(T!==void 0)++T.usedTimes;else T=new nE(J,k,F,W),X.push(T),G.set(k,T);return T}function B(F){if(--F.usedTimes===0){let k=X.indexOf(F);X[k]=X[X.length-1],X.pop(),G.delete(F.cacheKey),F.destroy()}}function C(F){U.remove(F)}function P(){U.dispose()}return{getParameters:R,getProgramCacheKey:L,getUniforms:I,acquireProgram:z,releaseProgram:B,releaseShaderCache:C,programs:X,dispose:P}}function aE(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let U=J.get(H);if(U===void 0)U={},J.set(H,U);return U}function Z(H){J.delete(H)}function W(H,U,Y){J.get(H)[U]=Y}function K(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:W,dispose:K}}function rE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function UH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function YH(){let J=[],Q=0,$=[],Z=[],W=[];function K(){Q=0,$.length=0,Z.length=0,W.length=0}function H(E){let q=0;if(E.isInstancedMesh)q+=2;if(E.isSkinnedMesh)q+=1;return q}function U(E,q,R,L,D,O){let I=J[Q];if(I===void 0)I={id:E.id,object:E,geometry:q,material:R,materialVariant:H(E),groupOrder:L,renderOrder:E.renderOrder,z:D,group:O},J[Q]=I;else I.id=E.id,I.object=E,I.geometry=q,I.material=R,I.materialVariant=H(E),I.groupOrder=L,I.renderOrder=E.renderOrder,I.z=D,I.group=O;return Q++,I}function Y(E,q,R,L,D,O,I){if(I.reversedDepth===!0)D=-D;let z=U(E,q,R,L,D,O);if(R.transmission>0)Z.push(z);else if(R.transparent===!0)W.push(z);else $.push(z)}function X(E,q,R,L,D,O){let I=U(E,q,R,L,D,O);if(R.transmission>0)Z.unshift(I);else if(R.transparent===!0)W.unshift(I);else $.unshift(I)}function G(E,q){if($.length>1)$.sort(E||rE);if(Z.length>1)Z.sort(q||UH);if(W.length>1)W.sort(q||UH)}function N(){for(let E=Q,q=J.length;E<q;E++){let R=J[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:$,transmissive:Z,transparent:W,init:K,push:Y,unshift:X,finish:N,sort:G}}function tE(){let J=new WeakMap;function Q(Z,W){let K=J.get(Z),H;if(K===void 0)H=new YH,J.set(Z,[H]);else if(W>=K.length)H=new YH,K.push(H);else H=K[W];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function eE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new j,color:new h0};break;case"SpotLight":$={position:new j,direction:new j,color:new h0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new j,color:new h0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new j,skyColor:new h0,groundColor:new h0};break;case"RectAreaLight":$={color:new h0,position:new j,halfWidth:new j,halfHeight:new j};break}return J[Q.id]=$,$}}}function JN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var QN=0;function $N(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function ZN(J){let Q=new eE,$=JN(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},W=new j,K=new GJ,H=new GJ;function U(X){let G=0,N=0,E=0,q=0,R=0,L=0,D=0,O=0,I=0,z=0,B=0,C=0,P=0,F=0,k=0,T=0;X.sort($N);for(let S=0,p=X.length;S<p;S++){let h=X[S],f=h.color,u=h.intensity,d=h.distance,x=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===L9)x=h.shadow.map.texture;else x=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)G+=f.r*u,N+=f.g*u,E+=f.b*u;else if(h.isSunLight){let r=Q.get(h);if(r.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let n=h.shadow,o=$.get(h);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),Z.sunShadow[R]=o,Z.sunShadowMap[R]=x;let V0=n.getViewportCount();for(let F0=0;F0<V0;F0++)Z.sunShadowMatrix[L+F0]=n.getMatrix(F0),Z.sunShadowCascade[L+F0]=n._cascadeData[F0];L+=V0,R++}Z.sun[q]=r,q++}else if(h.isDirectionalLight){let r=Q.get(h);if(r.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let n=h.shadow,o=$.get(h);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,Z.directionalShadow[D]=o,Z.directionalShadowMap[D]=x,Z.directionalShadowMatrix[D]=h.shadow.matrix,C++}Z.directional[D]=r,D++}else if(h.isSpotLight){let r=Q.get(h);r.position.setFromMatrixPosition(h.matrixWorld),r.color.copy(f).multiplyScalar(u),r.distance=d,r.coneCos=Math.cos(h.angle),r.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),r.decay=h.decay,Z.spot[I]=r;let n=h.shadow;if(h.map){if(Z.spotLightMap[k]=h.map,k++,n.updateMatrices(h),h.castShadow)T++}if(Z.spotLightMatrix[I]=n.matrix,h.castShadow){let o=$.get(h);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,Z.spotShadow[I]=o,Z.spotShadowMap[I]=x,F++}I++}else if(h.isRectAreaLight){let r=Q.get(h);r.color.copy(f).multiplyScalar(u),r.halfWidth.set(h.width*0.5,0,0),r.halfHeight.set(0,h.height*0.5,0),Z.rectArea[z]=r,z++}else if(h.isPointLight){let r=Q.get(h);if(r.color.copy(h.color).multiplyScalar(h.intensity),r.distance=h.distance,r.decay=h.decay,h.castShadow){let n=h.shadow,o=$.get(h);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,o.shadowCameraNear=n.camera.near,o.shadowCameraFar=n.camera.far,Z.pointShadow[O]=o,Z.pointShadowMap[O]=x,Z.pointShadowMatrix[O]=h.shadow.matrix,P++}Z.point[O]=r,O++}else if(h.isHemisphereLight){let r=Q.get(h);r.skyColor.copy(h.color).multiplyScalar(u),r.groundColor.copy(h.groundColor).multiplyScalar(u),Z.hemi[B]=r,B++}}if(z>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=R0.LTC_FLOAT_1,Z.rectAreaLTC2=R0.LTC_FLOAT_2;else Z.rectAreaLTC1=R0.LTC_HALF_1,Z.rectAreaLTC2=R0.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=N,Z.ambient[2]=E;let w=Z.hash;if(w.sunLength!==q||w.directionalLength!==D||w.pointLength!==O||w.spotLength!==I||w.rectAreaLength!==z||w.hemiLength!==B||w.numSunShadows!==R||w.numDirectionalShadows!==C||w.numPointShadows!==P||w.numSpotShadows!==F||w.numSpotMaps!==k)Z.sun.length=q,Z.directional.length=D,Z.spot.length=I,Z.rectArea.length=z,Z.point.length=O,Z.hemi.length=B,Z.sunShadow.length=R,Z.sunShadowMap.length=R,Z.sunShadowMatrix.length=L,Z.sunShadowCascade.length=L,Z.directionalShadow.length=C,Z.directionalShadowMap.length=C,Z.directionalShadowMatrix.length=C,Z.pointShadow.length=P,Z.pointShadowMap.length=P,Z.pointShadowMatrix.length=P,Z.spotShadow.length=F,Z.spotShadowMap.length=F,Z.spotLightMatrix.length=F+k-T,Z.spotLightMap.length=k,Z.numSpotLightShadowsWithMaps=T,w.sunLength=q,w.directionalLength=D,w.pointLength=O,w.spotLength=I,w.rectAreaLength=z,w.hemiLength=B,w.numSunShadows=R,w.numDirectionalShadows=C,w.numPointShadows=P,w.numSpotShadows=F,w.numSpotMaps=k,Z.version=QN++}function Y(X,G){let N=0,E=0,q=0,R=0,L=0,D=0,O=G.matrixWorldInverse;for(let I=0,z=X.length;I<z;I++){let B=X[I];if(B.isSunLight){let C=Z.sun[N];C.direction.setFromMatrixPosition(B.matrixWorld),C.direction.transformDirection(O),N++}else if(B.isDirectionalLight){let C=Z.directional[E];C.direction.setFromMatrixPosition(B.matrixWorld),W.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(O),E++}else if(B.isSpotLight){let C=Z.spot[R];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),C.direction.setFromMatrixPosition(B.matrixWorld),W.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(O),R++}else if(B.isRectAreaLight){let C=Z.rectArea[L];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),H.identity(),K.copy(B.matrixWorld),K.premultiply(O),H.extractRotation(K),C.halfWidth.set(B.width*0.5,0,0),C.halfHeight.set(0,B.height*0.5,0),C.halfWidth.applyMatrix4(H),C.halfHeight.applyMatrix4(H),L++}else if(B.isPointLight){let C=Z.point[q];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),q++}else if(B.isHemisphereLight){let C=Z.hemi[D];C.direction.setFromMatrixPosition(B.matrixWorld),C.direction.transformDirection(O),D++}}}return{setup:U,setupView:Y,state:Z}}function XH(J){let Q=new ZN(J),$=[],Z=[],W=[];function K(N){G.camera=N,$.length=0,Z.length=0,W.length=0}function H(N){if(N.isLightProbeGrid)W.push(N);else $.push(N)}function U(N){Z.push(N)}function Y(){Q.setup($),W.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function X(N){Q.setupView($,N)}let G={lightsArray:$,shadowsArray:Z,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:Y,setupLightsView:X,pushLight:H,pushShadow:U}}function WN(J){let Q=new WeakMap;function $(W,K=0){let H=Q.get(W),U;if(H===void 0)U=new XH(J),Q.set(W,[U]);else if(K>=H.length)U=new XH(J),H.push(U);else U=H[K];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var KN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HN=`uniform sampler2D shadow_pass;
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
}`,UN=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],YN=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],GH=new GJ,m6=new j,_Z=new j;function XN(J,Q,$){let Z=new q9,W=new $0,K=new $0,H=new DJ,U=new XZ,Y=new GZ,X={},G=$.maxTextureSize,N={[n9]:pJ,[pJ]:n9,[iJ]:iJ},E=new lJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $0},radius:{value:4}},vertexShader:KN,fragmentShader:HN}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let R=new CJ;R.setAttribute("position",new tJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new kJ(R,E),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q6;let O=this.type;this.render=function(P,F,k){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(P.length===0)return;if(this.type===xW)p0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=q6;let T=J.getRenderTarget(),w=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(D9),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=O!==this.type;if(h)F.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((u)=>u.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,u=P.length;f<u;f++){let d=P[f],x=d.shadow;if(x===void 0){p0("WebGLShadowMap:",d,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let r=x.getFrameExtents();if(W.multiply(r),K.copy(x.mapSize),W.x>G||W.y>G){if(W.x>G)K.x=Math.floor(G/r.x),W.x=K.x*r.x,x.mapSize.x=K.x;if(W.y>G)K.y=Math.floor(G/r.y),W.y=K.y*r.y,x.mapSize.y=K.y}let n=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=n,x.map===null||h===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===i8){if(d.isPointLight){p0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new mJ(W.x,W.y,{format:L9,type:oJ,minFilter:W8,magFilter:W8,generateMipmaps:!1}),x.map.texture.name=d.name+".shadowMap",x.map.depthTexture=new e8(W.x,W.y,K8),x.map.depthTexture.name=d.name+".shadowMapDepth",x.map.depthTexture.format=M9,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=eJ,x.map.depthTexture.magFilter=eJ}else{if(d.isPointLight)x.map=new YQ(W.x),x.map.depthTexture=new i7(W.x,a8);else x.map=new mJ(W.x,W.y),x.map.depthTexture=new e8(W.x,W.y,a8);if(x.map.depthTexture.name=d.name+".shadowMap",x.map.depthTexture.format=M9,this.type===q6)x.map.depthTexture.compareFunction=n?c$:u$,x.map.depthTexture.minFilter=W8,x.map.depthTexture.magFilter=W8;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=eJ,x.map.depthTexture.magFilter=eJ}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==W.x||x.map.height!==W.y))x.map.setSize(W.x,W.y);let o=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(d.isPointLight!==!0)x.updateMatrices(d,k);let V0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:k.layers;for(let F0=0;F0<o;F0++){let a=x.getCamera(F0);if(d.isPointLight){let{camera:Z0,matrix:z0}=x,A0=d.distance||Z0.far;if(A0!==Z0.far)Z0.far=A0,Z0.updateProjectionMatrix();m6.setFromMatrixPosition(d.matrixWorld),Z0.position.copy(m6),_Z.copy(Z0.position),_Z.add(UN[F0]),Z0.up.copy(YN[F0]),Z0.lookAt(_Z),Z0.updateMatrixWorld(),z0.makeTranslation(-m6.x,-m6.y,-m6.z),GH.multiplyMatrices(Z0.projectionMatrix,Z0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(GH,Z0.coordinateSystem,Z0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,F0),J.clear();else{if(F0===0)J.setRenderTarget(x.map),J.clear();let Z0=x.getViewport(F0);H.set(K.x*Z0.x,K.y*Z0.y,K.x*Z0.z,K.y*Z0.w),p.viewport(H)}Z=x.getFrustum(F0),B(F,k,a,d,V0,this.type)}if(x.isPointLightShadow!==!0&&this.type===i8)I(x,k);x.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(T,w,S)};function I(P,F){let k=Q.update(L);if(E.defines.VSM_SAMPLES!==P.blurSamples)E.defines.VSM_SAMPLES=P.blurSamples,q.defines.VSM_SAMPLES=P.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new mJ(W.x,W.y,{format:L9,type:oJ});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);E.uniforms.shadow_pass.value=P.map.depthTexture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(F,null,k,E,L,null),q.uniforms.shadow_pass.value=P.mapPass.texture,q.uniforms.resolution.value.set(P.map.width,P.map.height),q.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(F,null,k,q,L,null)}function z(P,F,k,T){let w=null,S=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)w=S;else if(w=k.isPointLight===!0?Y:U,J.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let p=w.uuid,h=F.uuid,f=X[p];if(f===void 0)f={},X[p]=f;let u=f[h];if(u===void 0)u=w.clone(),f[h]=u,F.addEventListener("dispose",C);w=u}if(w.visible=F.visible,w.wireframe=F.wireframe,T===i8)w.side=F.shadowSide!==null?F.shadowSide:F.side;else w.side=F.shadowSide!==null?F.shadowSide:N[F.side];if(w.alphaMap=F.alphaMap,w.alphaTest=F.alphaToCoverage===!0?0.5:F.alphaTest,w.map=F.map,w.clipShadows=F.clipShadows,w.clippingPlanes=F.clippingPlanes,w.clipIntersection=F.clipIntersection,w.displacementMap=F.displacementMap,w.displacementScale=F.displacementScale,w.displacementBias=F.displacementBias,w.wireframeLinewidth=F.wireframeLinewidth,w.linewidth=F.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let p=J.properties.get(w);p.light=k}return w}function B(P,F,k,T,w,S){if(P.visible===!1)return;if(P.layers.test(w)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&S===i8)&&(!P.frustumCulled||P.intersectsFrustum(Z))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let f=Q.update(P),u=P.material;if(Array.isArray(u)){let d=f.groups;for(let x=0,r=d.length;x<r;x++){let n=d[x],o=u[n.materialIndex];if(o&&o.visible){let V0=z(P,o,T,S);P.onBeforeShadow(J,P,F,k,f,V0,n),J.renderBufferDirect(k,null,f,V0,P,n),P.onAfterShadow(J,P,F,k,f,V0,n)}}}else if(u.visible){let d=z(P,u,T,S);P.onBeforeShadow(J,P,F,k,f,d,null),J.renderBufferDirect(k,null,f,d,P,null),P.onAfterShadow(J,P,F,k,f,d,null)}}}let h=P.children;for(let f=0,u=h.length;f<u;f++)B(h[f],F,k,T,w,S)}function C(P){P.target.removeEventListener("dispose",C);for(let k in X){let T=X[k],w=P.target.uuid;if(w in T)T[w].dispose(),delete T[w]}}}function GN(J,Q){function $(){let A=!1,s=new DJ,J0=null,W0=new DJ(0,0,0,0);return{setMask:function(D0){if(J0!==D0&&!A)J.colorMask(D0,D0,D0,D0),J0=D0},setLocked:function(D0){A=D0},setClear:function(D0,M0,P0,Y0,c0){if(c0===!0)D0*=Y0,M0*=Y0,P0*=Y0;if(s.set(D0,M0,P0,Y0),W0.equals(s)===!1)J.clearColor(D0,M0,P0,Y0),W0.copy(s)},reset:function(){A=!1,J0=null,W0.set(-1,0,0,0)}}}function Z(){let A=!1,s=!1,J0=null,W0=null,D0=null;return{setReversed:function(M0){if(s!==M0){let P0=Q.get("EXT_clip_control");if(M0)P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.ZERO_TO_ONE_EXT);else P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.NEGATIVE_ONE_TO_ONE_EXT);s=M0;let Y0=D0;D0=null,this.setClear(Y0)}},getReversed:function(){return s},setTest:function(M0){if(M0)B0(J.DEPTH_TEST);else ZJ(J.DEPTH_TEST)},setMask:function(M0){if(J0!==M0&&!A)J.depthMask(M0),J0=M0},setFunc:function(M0){if(s)M0=wK[M0];if(W0!==M0){switch(M0){case $K:J.depthFunc(J.NEVER);break;case ZK:J.depthFunc(J.ALWAYS);break;case WK:J.depthFunc(J.LESS);break;case rQ:J.depthFunc(J.LEQUAL);break;case KK:J.depthFunc(J.EQUAL);break;case HK:J.depthFunc(J.GEQUAL);break;case UK:J.depthFunc(J.GREATER);break;case YK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=M0}},setLocked:function(M0){A=M0},setClear:function(M0){if(D0!==M0){if(D0=M0,s)M0=1-M0;J.clearDepth(M0)}},reset:function(){A=!1,J0=null,W0=null,D0=null,s=!1}}}function W(){let A=!1,s=null,J0=null,W0=null,D0=null,M0=null,P0=null,Y0=null,c0=null;return{setTest:function(w0){if(!A)if(w0)B0(J.STENCIL_TEST);else ZJ(J.STENCIL_TEST)},setMask:function(w0){if(s!==w0&&!A)J.stencilMask(w0),s=w0},setFunc:function(w0,O0,a0){if(J0!==w0||W0!==O0||D0!==a0)J.stencilFunc(w0,O0,a0),J0=w0,W0=O0,D0=a0},setOp:function(w0,O0,a0){if(M0!==w0||P0!==O0||Y0!==a0)J.stencilOp(w0,O0,a0),M0=w0,P0=O0,Y0=a0},setLocked:function(w0){A=w0},setClear:function(w0){if(c0!==w0)J.clearStencil(w0),c0=w0},reset:function(){A=!1,s=null,J0=null,W0=null,D0=null,M0=null,P0=null,Y0=null,c0=null}}}let K=new $,H=new Z,U=new W,Y={},X=new WeakMap,G={},N={},E={},q=new WeakMap,R=[],L=null,D=!1,O=null,I=null,z=null,B=null,C=null,P=null,F=null,k=new h0(0,0,0),T=0,w=!1,S=null,p=null,h=null,f=null,u=null,d=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,r=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(n)[1]),x=r>=1;else if(n.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),x=r>=2;let o=null,V0={},F0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),Z0=new DJ().fromArray(F0),z0=new DJ().fromArray(a);function A0(A,s,J0,W0){let D0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(A,M0),J.texParameteri(A,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(A,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let P0=0;P0<J0;P0++)if(A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,D0);else J.texImage2D(s+P0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,D0);return M0}let j0={};j0[J.TEXTURE_2D]=A0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=A0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=A0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=A0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),U.setClear(0),B0(J.DEPTH_TEST),H.setFunc(rQ),v0(!1),S0(iQ),B0(J.CULL_FACE),k0(D9);function B0(A){if(G[A]!==!0)J.enable(A),G[A]=!0}function ZJ(A){if(G[A]!==!1)J.disable(A),G[A]=!1}function n0(A,s){if(A===J.FRAMEBUFFER){if(E[J.DRAW_FRAMEBUFFER]===s&&E[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),E[J.DRAW_FRAMEBUFFER]=s,E[J.READ_FRAMEBUFFER]=s,!0}if(E[A]===s)return!1;return J.bindFramebuffer(A,s),E[A]=s,!0}function x0(A){if(A===J.FRAMEBUFFER)A=J.DRAW_FRAMEBUFFER;return E[A]||null}function $J(A,s){let J0=R,W0=!1;if(A){if(J0=q.get(s),J0===void 0)J0=[],q.set(s,J0);let D0=A.textures;if(J0.length!==D0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,P0=D0.length;M0<P0;M0++)J0[M0]=J.COLOR_ATTACHMENT0+M0;J0.length=D0.length,W0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(J0)}function e(A){if(L!==A)return J.useProgram(A),L=A,!0;return!1}let K0={[s9]:J.FUNC_ADD,[bW]:J.FUNC_SUBTRACT,[gW]:J.FUNC_REVERSE_SUBTRACT};K0[pW]=J.MIN,K0[mW]=J.MAX;let U0={[dW]:J.ZERO,[O6]:J.ONE,[lW]:J.SRC_COLOR,[cW]:J.SRC_ALPHA,[rW]:J.SRC_ALPHA_SATURATE,[oW]:J.DST_COLOR,[sW]:J.DST_ALPHA,[uW]:J.ONE_MINUS_SRC_COLOR,[nW]:J.ONE_MINUS_SRC_ALPHA,[aW]:J.ONE_MINUS_DST_COLOR,[iW]:J.ONE_MINUS_DST_ALPHA,[tW]:J.CONSTANT_COLOR,[eW]:J.ONE_MINUS_CONSTANT_COLOR,[JK]:J.CONSTANT_ALPHA,[QK]:J.ONE_MINUS_CONSTANT_ALPHA};function k0(A,s,J0,W0,D0,M0,P0,Y0,c0,w0){if(A===D9){if(D===!0)ZJ(J.BLEND),D=!1;return}if(D===!1)B0(J.BLEND),D=!0;if(A!==j7){if(A!==O||w0!==w){if(I!==s9||C!==s9)J.blendEquation(J.FUNC_ADD),I=s9,C=s9;if(w0)switch(A){case F6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D6:J.blendFunc(J.ONE,J.ONE);break;case oQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case aQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:g0("WebGLState: Invalid blending: ",A);break}else switch(A){case F6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case oQ:g0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case aQ:g0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:g0("WebGLState: Invalid blending: ",A);break}z=null,B=null,P=null,F=null,k.set(0,0,0),T=0,O=A,w=w0}return}if(D0=D0||s,M0=M0||J0,P0=P0||W0,s!==I||D0!==C)J.blendEquationSeparate(K0[s],K0[D0]),I=s,C=D0;if(J0!==z||W0!==B||M0!==P||P0!==F)J.blendFuncSeparate(U0[J0],U0[W0],U0[M0],U0[P0]),z=J0,B=W0,P=M0,F=P0;if(Y0.equals(k)===!1||c0!==T)J.blendColor(Y0.r,Y0.g,Y0.b,c0),k.copy(Y0),T=c0;O=A,w=!1}function I0(A,s){A.side===iJ?ZJ(J.CULL_FACE):B0(J.CULL_FACE);let J0=A.side===pJ;if(s)J0=!J0;v0(J0),A.blending===F6&&A.transparent===!1?k0(D9):k0(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),H.setFunc(A.depthFunc),H.setTest(A.depthTest),H.setMask(A.depthWrite),K.setMask(A.colorWrite);let W0=A.stencilWrite;if(U.setTest(W0),W0)U.setMask(A.stencilWriteMask),U.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),U.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass);o0(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):ZJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function v0(A){if(S!==A){if(A)J.frontFace(J.CW);else J.frontFace(J.CCW);S=A}}function S0(A){if(A!==fW){if(B0(J.CULL_FACE),A!==p)if(A===iQ)J.cullFace(J.BACK);else if(A===hW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else ZJ(J.CULL_FACE);p=A}function t0(A){if(A!==h){if(x)J.lineWidth(A);h=A}}function o0(A,s,J0){if(A){if(B0(J.POLYGON_OFFSET_FILL),f!==s||u!==J0){if(f=s,u=J0,H.getReversed())s=-s,J0=-J0;J.polygonOffset(s,J0)}}else ZJ(J.POLYGON_OFFSET_FILL)}function KJ(A){if(A)B0(J.SCISSOR_TEST);else ZJ(J.SCISSOR_TEST)}function y(A){if(A===void 0)A=J.TEXTURE0+d-1;if(o!==A)J.activeTexture(A),o=A}function zJ(A,s,J0){if(J0===void 0)if(o===null)J0=J.TEXTURE0+d-1;else J0=o;let W0=V0[J0];if(W0===void 0)W0={type:void 0,texture:void 0},V0[J0]=W0;if(W0.type!==A||W0.texture!==s){if(o!==J0)J.activeTexture(J0),o=J0;J.bindTexture(A,s||j0[A]),W0.type=A,W0.texture=s}}function u0(){let A=V0[o];if(A!==void 0&&A.type!==void 0)J.bindTexture(A.type,null),A.type=void 0,A.texture=void 0}function LJ(){try{J.compressedTexImage2D(...arguments)}catch(A){g0("WebGLState:",A)}}function G0(){try{J.compressedTexImage3D(...arguments)}catch(A){g0("WebGLState:",A)}}function UJ(){try{J.texSubImage2D(...arguments)}catch(A){g0("WebGLState:",A)}}function b0(){try{J.texSubImage3D(...arguments)}catch(A){g0("WebGLState:",A)}}function d0(){try{J.compressedTexSubImage2D(...arguments)}catch(A){g0("WebGLState:",A)}}function IJ(){try{J.compressedTexSubImage3D(...arguments)}catch(A){g0("WebGLState:",A)}}function _(){try{J.texStorage2D(...arguments)}catch(A){g0("WebGLState:",A)}}function M(){try{J.texStorage3D(...arguments)}catch(A){g0("WebGLState:",A)}}function b(){try{J.texImage2D(...arguments)}catch(A){g0("WebGLState:",A)}}function Q0(){try{J.texImage3D(...arguments)}catch(A){g0("WebGLState:",A)}}function t(A){if(N[A]!==void 0)return N[A];else return J.getParameter(A)}function H0(A,s){if(N[A]!==s)J.pixelStorei(A,s),N[A]=s}function E0(A){if(Z0.equals(A)===!1)J.scissor(A.x,A.y,A.z,A.w),Z0.copy(A)}function c(A){if(z0.equals(A)===!1)J.viewport(A.x,A.y,A.z,A.w),z0.copy(A)}function i(A,s){let J0=X.get(s);if(J0===void 0)J0=new WeakMap,X.set(s,J0);let W0=J0.get(A);if(W0===void 0)W0=J.getUniformBlockIndex(s,A.name),J.uniformBlockBinding(s,W0,W0),J0.set(A,W0)}function X0(A,s,J0){let D0=X.get(s).get(A);if(Y[D0]!==J0)J.bindBufferBase(J.UNIFORM_BUFFER,D0,J0),Y[D0]=J0}function y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},o=null,V0={},E={},Y={},q=new WeakMap,R=[],L=null,D=!1,O=null,I=null,z=null,B=null,C=null,P=null,F=null,k=new h0(0,0,0),T=0,w=!1,S=null,p=null,h=null,f=null,u=null,Z0.set(0,0,J.canvas.width,J.canvas.height),z0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),U.reset()}return{buffers:{color:K,depth:H,stencil:U},enable:B0,disable:ZJ,bindFramebuffer:n0,getBoundFramebuffer:x0,drawBuffers:$J,useProgram:e,setBlending:k0,setMaterial:I0,setFlipSided:v0,setCullFace:S0,setLineWidth:t0,setPolygonOffset:o0,setScissorTest:KJ,activeTexture:y,bindTexture:zJ,unbindTexture:u0,compressedTexImage2D:LJ,compressedTexImage3D:G0,texImage2D:b,texImage3D:Q0,pixelStorei:H0,getParameter:t,updateUBOMapping:i,uniformBlockBinding:X0,texStorage2D:_,texStorage3D:M,texSubImage2D:UJ,texSubImage3D:b0,compressedTexSubImage2D:d0,compressedTexSubImage3D:IJ,scissor:E0,viewport:c,reset:y0}}function EN(J,Q,$,Z,W,K,H){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new $0,G=new WeakMap,N=new Set,E,q=new WeakMap,R=new Set,L=new FinalizationRegistry((_)=>R.delete(_)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function O(_,M){return D?new OffscreenCanvas(_,M):l9("canvas")}function I(_,M,b){let Q0=1,t=IJ(_);if(t.width>b||t.height>b)Q0=b/Math.max(t.width,t.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let H0=Math.floor(Q0*t.width),E0=Math.floor(Q0*t.height);if(E===void 0)E=O(H0,E0);let c=M?O(H0,E0):E;return c.width=H0,c.height=E0,c.getContext("2d").drawImage(_,0,0,H0,E0),p0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+H0+"x"+E0+")."),c}else{if("data"in _)p0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return _}return _}function z(_){if(_.type===K8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function B(_){J.generateMipmap(_)}function C(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(_,M,b,Q0,t,H0=!1){if(_!==null){if(J[_]!==void 0)return J[_];p0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let E0;if(Q0){if(E0=Q.get("EXT_texture_norm16"),!E0)p0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let c=M;if(M===J.RED){if(b===J.FLOAT)c=J.R32F;if(b===J.HALF_FLOAT)c=J.R16F;if(b===J.UNSIGNED_BYTE)c=J.R8;if(b===J.UNSIGNED_SHORT&&E0)c=E0.R16_EXT;if(b===J.SHORT&&E0)c=E0.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)c=J.R8UI;if(b===J.UNSIGNED_SHORT)c=J.R16UI;if(b===J.UNSIGNED_INT)c=J.R32UI;if(b===J.BYTE)c=J.R8I;if(b===J.SHORT)c=J.R16I;if(b===J.INT)c=J.R32I}if(M===J.RG){if(b===J.FLOAT)c=J.RG32F;if(b===J.HALF_FLOAT)c=J.RG16F;if(b===J.UNSIGNED_BYTE)c=J.RG8;if(b===J.UNSIGNED_SHORT&&E0)c=E0.RG16_EXT;if(b===J.SHORT&&E0)c=E0.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)c=J.RG8UI;if(b===J.UNSIGNED_SHORT)c=J.RG16UI;if(b===J.UNSIGNED_INT)c=J.RG32UI;if(b===J.BYTE)c=J.RG8I;if(b===J.SHORT)c=J.RG16I;if(b===J.INT)c=J.RG32I}if(M===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)c=J.RGB8UI;if(b===J.UNSIGNED_SHORT)c=J.RGB16UI;if(b===J.UNSIGNED_INT)c=J.RGB32UI;if(b===J.BYTE)c=J.RGB8I;if(b===J.SHORT)c=J.RGB16I;if(b===J.INT)c=J.RGB32I}if(M===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(b===J.UNSIGNED_INT)c=J.RGBA32UI;if(b===J.BYTE)c=J.RGBA8I;if(b===J.SHORT)c=J.RGBA16I;if(b===J.INT)c=J.RGBA32I}if(M===J.RGB){if(b===J.UNSIGNED_SHORT&&E0)c=E0.RGB16_EXT;if(b===J.SHORT&&E0)c=E0.RGB16_SNORM_EXT;if(b===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(b===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(M===J.RGBA){let i=H0?l$:QJ.getTransfer(t);if(b===J.FLOAT)c=J.RGBA32F;if(b===J.HALF_FLOAT)c=J.RGBA16F;if(b===J.UNSIGNED_BYTE)c=i===NJ?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT&&E0)c=E0.RGBA16_EXT;if(b===J.SHORT&&E0)c=E0.RGBA16_SNORM_EXT;if(b===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function F(_,M){let b;if(_){if(M===null||M===a8||M===R9)b=J.DEPTH24_STENCIL8;else if(M===K8)b=J.DEPTH32F_STENCIL8;else if(M===B6)b=J.DEPTH24_STENCIL8,p0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===a8||M===R9)b=J.DEPTH_COMPONENT24;else if(M===K8)b=J.DEPTH_COMPONENT32F;else if(M===B6)b=J.DEPTH_COMPONENT16;return b}function k(_,M){if(z(_)===!0||_.isFramebufferTexture&&_.minFilter!==eJ&&_.minFilter!==W8)return Math.log2(Math.max(M.width,M.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return M.mipmaps.length;else return 1}function T(_){let M=new WeakRef(_);Z.get(_).__ref=M,R.add(M),L.register(_,M,M)}function w(_){let M=Z.get(_).__ref;if(M===void 0)return;R.delete(M),L.unregister(M)}function S(_){h(_.target)}function p(_){f(_.target)}function h(_){if(_.removeEventListener("dispose",S),w(_),d(_),_.isVideoTexture)G.delete(_);if(_.isHTMLTexture)N.delete(_)}function f(_){_.removeEventListener("dispose",p),w(_),r(_)}function u(){for(let _ of R){let M=_.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)f(M);else h(M)}R.clear(),N.clear()}function d(_){let M=Z.get(_);if(M.__webglInit===void 0)return;let b=_.source,Q0=q.get(b);if(Q0){let t=Q0[M.__cacheKey];if(t.usedTimes--,t.usedTimes===0)x(_);if(Object.keys(Q0).length===0)q.delete(b)}Z.remove(_)}function x(_){let M=Z.get(_);J.deleteTexture(M.__webglTexture);let b=_.source,Q0=q.get(b);delete Q0[M.__cacheKey],H.memory.textures--}function r(_){let M=Z.get(_);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let b=_.depthTexture;if(b&&b.renderTarget===_)h(b);if(_.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(M.__webglFramebuffer[t]))for(let H0=0;H0<M.__webglFramebuffer[t].length;H0++)J.deleteFramebuffer(M.__webglFramebuffer[t][H0]);else J.deleteFramebuffer(M.__webglFramebuffer[t]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[t])}else{if(Array.isArray(M.__webglFramebuffer))for(let t=0;t<M.__webglFramebuffer.length;t++)J.deleteFramebuffer(M.__webglFramebuffer[t]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let t=0;t<M.__webglColorRenderbuffer.length;t++)if(M.__webglColorRenderbuffer[t])J.deleteRenderbuffer(M.__webglColorRenderbuffer[t])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q0=_.textures;for(let t=0,H0=Q0.length;t<H0;t++){let E0=Z.get(Q0[t]);if(E0.__webglTexture)J.deleteTexture(E0.__webglTexture),H.memory.textures--;Z.remove(Q0[t])}Z.remove(_)}let n=0;function o(){n=0}function V0(){return n}function F0(_){n=_}function a(){let _=n;if(_>=W.maxTextures)p0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+W.maxTextures);return n+=1,_}function Z0(_){let M=[];return M.push(_.wrapS),M.push(_.wrapT),M.push(_.wrapR||0),M.push(_.magFilter),M.push(_.minFilter),M.push(_.anisotropy),M.push(_.internalFormat),M.push(_.format),M.push(_.type),M.push(_.generateMipmaps),M.push(_.mipmapsAutoUpdate),M.push(_.premultiplyAlpha),M.push(_.flipY),M.push(_.unpackAlignment),M.push(_.colorSpace),M.join()}function z0(_,M){let b=Z.get(_);if(_.isVideoTexture)b0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&b.__version!==_.version){let Q0=_.image;if(Q0===null)p0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)p0("WebGLRenderer: Texture marked for update but image is incomplete");else{k0(b,_,M);return}}else if(_.isExternalTexture)b.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+M)}function A0(_,M){let b=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&b.__version!==_.version){k0(b,_,M);return}else if(_.isExternalTexture)b.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+M)}function j0(_,M){let b=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&b.__version!==_.version){k0(b,_,M);return}$.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+M)}function B0(_,M){let b=Z.get(_);if(_.version>0&&b.__version!==_.version){I0(b,_,M);return}$.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+M)}let ZJ={[V6]:J.REPEAT,[v7]:J.CLAMP_TO_EDGE,[NK]:J.MIRRORED_REPEAT},n0={[eJ]:J.NEAREST,[y7]:J.NEAREST_MIPMAP_NEAREST,[W$]:J.NEAREST_MIPMAP_LINEAR,[W8]:J.LINEAR,[qK]:J.LINEAR_MIPMAP_NEAREST,[z8]:J.LINEAR_MIPMAP_LINEAR},x0={[kK]:J.NEVER,[n$]:J.ALWAYS,[zK]:J.LESS,[u$]:J.LEQUAL,[IK]:J.EQUAL,[c$]:J.GEQUAL,[PK]:J.GREATER,[CK]:J.NOTEQUAL};function $J(_,M){let{magFilter:b,minFilter:Q0}=M;if(M.type===K8&&M.format!==M9&&M.format!==h8&&Q.has("OES_texture_float_linear")===!1){if(b!==eJ||Q0!==eJ&&Q0!==y7)Z8("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");b=eJ,Q0=Q0!==eJ&&Q0!==W8&&M.mipmaps.length>0?y7:eJ}if(J.texParameteri(_,J.TEXTURE_WRAP_S,ZJ[M.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,ZJ[M.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,ZJ[M.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,n0[b]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,n0[Q0]),M.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,x0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===eJ)return;if(M.minFilter!==W$&&M.minFilter!==z8)return;if(M.type===K8&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||Z.get(M).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,W.getMaxAnisotropy())),Z.get(M).__currentAnisotropy=M.anisotropy}}}function e(_,M){let b=!1;if(_.__webglInit===void 0)_.__webglInit=!0,M.addEventListener("dispose",S),T(M);let Q0=M.source,t=q.get(Q0);if(t===void 0)t={},q.set(Q0,t);let H0=Z0(M);if(H0!==_.__cacheKey){if(t[H0]===void 0)t[H0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,b=!0;t[H0].usedTimes++;let E0=t[_.__cacheKey];if(E0!==void 0){if(t[_.__cacheKey].usedTimes--,E0.usedTimes===0)x(M)}_.__cacheKey=H0,_.__webglTexture=t[H0].texture}return b}function K0(_,M,b){return Math.floor(Math.floor(_/b)/M)}function U0(_,M,b,Q0){let H0=_.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,b,Q0,M.data);else{H0.sort((y0,A)=>y0.start-A.start);let E0=0;for(let y0=1;y0<H0.length;y0++){let A=H0[E0],s=H0[y0],J0=A.start+A.count,W0=K0(s.start,M.width,4),D0=K0(A.start,M.width,4);if(s.start<=J0+1&&W0===D0&&K0(s.start+s.count-1,M.width,4)===W0)A.count=Math.max(A.count,s.start+s.count-A.start);else++E0,H0[E0]=s}H0.length=E0+1;let c=$.getParameter(J.UNPACK_ROW_LENGTH),i=$.getParameter(J.UNPACK_SKIP_PIXELS),X0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let y0=0,A=H0.length;y0<A;y0++){let s=H0[y0],J0=Math.floor(s.start/4),W0=Math.ceil(s.count/4),D0=J0%M.width,M0=Math.floor(J0/M.width),P0=W0,Y0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,D0),$.pixelStorei(J.UNPACK_SKIP_ROWS,M0),$.texSubImage2D(J.TEXTURE_2D,0,D0,M0,P0,1,b,Q0,M.data)}_.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,c),$.pixelStorei(J.UNPACK_SKIP_PIXELS,i),$.pixelStorei(J.UNPACK_SKIP_ROWS,X0)}}function k0(_,M,b){let Q0=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)Q0=J.TEXTURE_3D;let t=e(_,M),H0=M.source;$.bindTexture(Q0,_.__webglTexture,J.TEXTURE0+b);let E0=Z.get(H0);if(H0.version!==E0.__version||t===!0){if($.activeTexture(J.TEXTURE0+b),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Y0=QJ.getPrimaries(QJ.workingColorSpace),c0=M.colorSpace===x8?null:QJ.getPrimaries(M.colorSpace),w0=M.colorSpace===x8||Y0===c0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let i=I(M.image,!1,W.maxTextureSize);i=d0(M,i);let X0=K.convert(M.format,M.colorSpace),y0=K.convert(M.type),A=P(M.internalFormat,X0,y0,M.normalized,M.colorSpace,M.isVideoTexture);$J(Q0,M);let s,J0=M.mipmaps,W0=M.isVideoTexture!==!0,D0=E0.__version===void 0||t===!0,M0=H0.dataReady,P0=k(M,i);if(M.isDepthTexture){if(A=F(M.format===h8,M.type),D0)if(W0)$.texStorage2D(J.TEXTURE_2D,1,A,i.width,i.height);else $.texImage2D(J.TEXTURE_2D,0,A,i.width,i.height,0,X0,y0,null)}else if(M.isDataTexture)if(J0.length>0){if(W0&&D0)$.texStorage2D(J.TEXTURE_2D,P0,A,J0[0].width,J0[0].height);for(let Y0=0,c0=J0.length;Y0<c0;Y0++)if(s=J0[Y0],W0){if(M0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,X0,y0,s.data)}else $.texImage2D(J.TEXTURE_2D,Y0,A,s.width,s.height,0,X0,y0,s.data);M.generateMipmaps=!1}else if(W0){if(D0)$.texStorage2D(J.TEXTURE_2D,P0,A,i.width,i.height);if(M0)U0(M,i,X0,y0)}else $.texImage2D(J.TEXTURE_2D,0,A,i.width,i.height,0,X0,y0,i.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(W0&&D0)$.texStorage3D(J.TEXTURE_2D_ARRAY,P0,A,J0[0].width,J0[0].height,i.depth);for(let Y0=0,c0=J0.length;Y0<c0;Y0++)if(s=J0[Y0],M.format!==f8)if(X0!==null)if(W0){if(M0)if(M.layerUpdates.size>0){let w0=PZ(s.width,s.height,M.format,M.type);for(let O0 of M.layerUpdates){let a0=s.data.subarray(O0*w0/s.data.BYTES_PER_ELEMENT,(O0+1)*w0/s.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,O0,s.width,s.height,1,X0,a0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,s.width,s.height,i.depth,X0,s.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,A,s.width,s.height,i.depth,0,s.data,0,0);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(M0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,s.width,s.height,i.depth,X0,y0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Y0,A,s.width,s.height,i.depth,0,X0,y0,s.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(W0&&D0)$.texStorage2D(J.TEXTURE_2D,P0,A,J0[0].width,J0[0].height);for(let Y0=0,c0=J0.length;Y0<c0;Y0++)if(s=J0[Y0],M.format!==f8)if(X0!==null)if(W0){if(M0)$.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,X0,s.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Y0,A,s.width,s.height,0,s.data);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(M0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,X0,y0,s.data)}else $.texImage2D(J.TEXTURE_2D,Y0,A,s.width,s.height,0,X0,y0,s.data)}else if(M.isDataArrayTexture)if(W0){if(D0)$.texStorage3D(J.TEXTURE_2D_ARRAY,P0,A,i.width,i.height,i.depth);if(M0)if(M.layerUpdates.size>0){let Y0=PZ(i.width,i.height,M.format,M.type);for(let c0 of M.layerUpdates){let w0=i.data.subarray(c0*Y0/i.data.BYTES_PER_ELEMENT,(c0+1)*Y0/i.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,c0,i.width,i.height,1,X0,y0,w0)}M.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,X0,y0,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,A,i.width,i.height,i.depth,0,X0,y0,i.data);else if(M.isData3DTexture)if(W0){if(D0)$.texStorage3D(J.TEXTURE_3D,P0,A,i.width,i.height,i.depth);if(M0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,X0,y0,i.data)}else $.texImage3D(J.TEXTURE_3D,0,A,i.width,i.height,i.depth,0,X0,y0,i.data);else if(M.isFramebufferTexture){if(D0)if(W0)$.texStorage2D(J.TEXTURE_2D,P0,A,i.width,i.height);else{let{width:Y0,height:c0}=i;for(let w0=0;w0<P0;w0++)$.texImage2D(J.TEXTURE_2D,w0,A,Y0,c0,0,X0,y0,null),Y0>>=1,c0>>=1}}else if(M.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let Y0=J.canvas;if(Y0.getAttribute("content")!=="drawable")Y0.setAttribute("content","drawable");if(!i.hasAttribute("drawable"))i.setAttribute("drawable","");if(i.parentNode!==Y0){Y0.appendChild(i),N.add(M),Y0.onpaint=(a0)=>{let VJ=a0.changedElements;for(let Q8 of N)if(VJ.includes(Q8.image))Q8.needsUpdate=!0},Y0.requestPaint();return}let c0;try{c0=Y0.getElementImageDefaultSize(i)}catch(a0){if(a0.name!=="InvalidStateError")throw a0;Y0.requestPaint();return}let w0=Math.ceil(c0.width),O0=Math.ceil(c0.height);if(w0===0||O0===0)return;if(D0||_.__width!==w0||_.__height!==O0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,O0,0,J.RGBA,J.UNSIGNED_BYTE,null),_.__width=w0,_.__height=O0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,i,{width:w0,height:O0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if(W0&&D0){let Y0=IJ(J0[0]);$.texStorage2D(J.TEXTURE_2D,P0,A,Y0.width,Y0.height)}for(let Y0=0,c0=J0.length;Y0<c0;Y0++)if(s=J0[Y0],W0){if(M0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,X0,y0,s)}else $.texImage2D(J.TEXTURE_2D,Y0,A,X0,y0,s);M.generateMipmaps=!1}else if(W0){if(D0){let Y0=IJ(i);$.texStorage2D(J.TEXTURE_2D,P0,A,Y0.width,Y0.height)}if(M0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,X0,y0,i)}else $.texImage2D(J.TEXTURE_2D,0,A,X0,y0,i);if(z(M)&&M.mipmapsAutoUpdate===!0)B(Q0);if(E0.__version=H0.version,M.onUpdate)M.onUpdate(M)}_.__version=M.version}function I0(_,M,b){if(M.image.length!==6)return;let Q0=e(_,M),t=M.source;$.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+b);let H0=Z.get(t);if(t.version!==H0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+b);let E0=QJ.getPrimaries(QJ.workingColorSpace),c=M.colorSpace===x8?null:QJ.getPrimaries(M.colorSpace),i=M.colorSpace===x8||E0===c?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,i);let X0=M.isCompressedTexture||M.image[0].isCompressedTexture,y0=M.image[0]&&M.image[0].isDataTexture,A=[];for(let O0=0;O0<6;O0++){if(!X0&&!y0)A[O0]=I(M.image[O0],!0,W.maxCubemapSize);else A[O0]=y0?M.image[O0].image:M.image[O0];A[O0]=d0(M,A[O0])}let s=A[0],J0=K.convert(M.format,M.colorSpace),W0=K.convert(M.type),D0=P(M.internalFormat,J0,W0,M.normalized,M.colorSpace),M0=M.isVideoTexture!==!0,P0=H0.__version===void 0||Q0===!0,Y0=t.dataReady,c0=k(M,s);$J(J.TEXTURE_CUBE_MAP,M);let w0;if(M.isDepthTexture){if(D0=F(M.format===h8,M.type),P0)if(M0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,D0,s.width,s.height);else for(let O0=0;O0<6;O0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,D0,s.width,s.height,0,J0,W0,null)}else if(X0){if(M0&&P0)$.texStorage2D(J.TEXTURE_CUBE_MAP,c0,D0,s.width,s.height);for(let O0=0;O0<6;O0++){w0=A[O0].mipmaps;for(let a0=0;a0<w0.length;a0++){let VJ=w0[a0];if(M.format!==f8)if(J0!==null)if(M0){if(Y0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0,0,0,VJ.width,VJ.height,J0,VJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0,D0,VJ.width,VJ.height,0,VJ.data);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(M0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0,0,0,VJ.width,VJ.height,J0,W0,VJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0,D0,VJ.width,VJ.height,0,J0,W0,VJ.data)}}}else{if(w0=M.mipmaps,M0&&P0){if(w0.length>0)c0++;let O0=IJ(A[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,c0,D0,O0.width,O0.height)}for(let O0=0;O0<6;O0++)if(y0){if(M0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,A[O0].width,A[O0].height,J0,W0,A[O0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,D0,A[O0].width,A[O0].height,0,J0,W0,A[O0].data);for(let a0=0;a0<w0.length;a0++){let Q8=w0[a0].image[O0].image;if(M0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0+1,0,0,Q8.width,Q8.height,J0,W0,Q8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0+1,D0,Q8.width,Q8.height,0,J0,W0,Q8.data)}}else{if(M0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,J0,W0,A[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,D0,J0,W0,A[O0]);for(let a0=0;a0<w0.length;a0++){let VJ=w0[a0];if(M0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0+1,0,0,J0,W0,VJ.image[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,a0+1,D0,J0,W0,VJ.image[O0])}}}if(z(M)&&M.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(H0.__version=t.version,M.onUpdate)M.onUpdate(M)}_.__version=M.version}function v0(_,M,b,Q0,t,H0){let E0=K.convert(b.format,b.colorSpace),c=K.convert(b.type),i=P(b.internalFormat,E0,c,b.normalized,b.colorSpace),X0=Z.get(M),y0=Z.get(b);if(y0.__renderTarget=M,!X0.__hasExternalTextures){let A=Math.max(1,M.width>>H0),s=Math.max(1,M.height>>H0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,H0,i,A,s,M.depth,0,E0,c,null);else $.texImage2D(t,H0,i,A,s,0,E0,c,null)}if($.bindFramebuffer(J.FRAMEBUFFER,_),UJ(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,t,y0.__webglTexture,0,G0(M));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,t,y0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function S0(_,M,b){if(J.bindRenderbuffer(J.RENDERBUFFER,_),M.depthBuffer){let Q0=M.depthTexture,t=Q0&&Q0.isDepthTexture?Q0.type:null,H0=F(M.stencilBuffer,t),E0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(UJ(M))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(M),H0,M.width,M.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(M),H0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,E0,J.RENDERBUFFER,_)}else{let Q0=M.textures;for(let t=0;t<Q0.length;t++){let H0=Q0[t],E0=K.convert(H0.format,H0.colorSpace),c=K.convert(H0.type),i=P(H0.internalFormat,E0,c,H0.normalized,H0.colorSpace);if(UJ(M))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(M),i,M.width,M.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(M),i,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,i,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function t0(_,M,b){let Q0=M.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,_),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=Z.get(M.depthTexture);t.__renderTarget=M;let H0=Q0?M.depthTexture.image[0]:M.depthTexture.image;if(!t.__webglTexture||H0.width!==M.width||H0.height!==M.height)H0.width=M.width,H0.height=M.height,M.depthTexture.needsUpdate=!0;if(Q0)B0(M.depthTexture,0);else z0(M.depthTexture,0);let E0=t.__webglTexture,c=G0(M),i=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+b:J.TEXTURE_2D,X0=M.depthTexture.format===h8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===M9)if(UJ(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,i,E0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,i,E0,0);else if(M.depthTexture.format===h8)if(UJ(M))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,i,E0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,i,E0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function o0(_){let M=Z.get(_),b=_.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==_.depthTexture){let Q0=_.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(Q0){let t=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q0.removeEventListener("dispose",t)};Q0.addEventListener("dispose",t),M.__depthDisposeCallback=t}M.__boundDepthTexture=Q0}if(_.depthTexture&&!M.__autoAllocateDepthBuffer)if(b)for(let Q0=0;Q0<6;Q0++)t0(M.__webglFramebuffer[Q0],_,Q0);else if(_.texture.mipmaps.length>0)t0(M.__webglFramebuffer[0],_,0);else t0(M.__webglFramebuffer,_,0);else if(b){M.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if($.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[Q0]),M.__webglDepthbuffer[Q0]===void 0)M.__webglDepthbuffer[Q0]=J.createRenderbuffer(),S0(M.__webglDepthbuffer[Q0],_,!1);else{let t=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=M.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,H0)}}else{if(_.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),S0(M.__webglDepthbuffer,_,!1);else{let t=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function KJ(_,M,b){let Q0=Z.get(_);if(M!==void 0)v0(Q0.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)o0(_)}function y(_){let M=_.texture,b=Z.get(_),Q0=Z.get(M);_.addEventListener("dispose",p),T(_);let t=_.textures,H0=_.isWebGLCubeRenderTarget===!0,E0=t.length>1;if(!E0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=M.version,H.memory.textures++}if(H0){b.__webglFramebuffer=[];for(let c=0;c<6;c++)if(M.mipmaps.length>0){b.__webglFramebuffer[c]=[];for(let i=0;i<M.mipmaps.length;i++)b.__webglFramebuffer[c][i]=J.createFramebuffer()}else b.__webglFramebuffer[c]=J.createFramebuffer()}else{if(M.mipmaps.length>0){b.__webglFramebuffer=[];for(let c=0;c<M.mipmaps.length;c++)b.__webglFramebuffer[c]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(E0)for(let c=0,i=t.length;c<i;c++){let X0=Z.get(t[c]);if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture(),H.memory.textures++}if(_.samples>0&&UJ(_)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let c=0;c<t.length;c++){let i=t[c];b.__webglColorRenderbuffer[c]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[c]);let X0=K.convert(i.format,i.colorSpace),y0=K.convert(i.type),A=P(i.internalFormat,X0,y0,i.normalized,i.colorSpace,_.isXRRenderTarget===!0),s=G0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,A,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+c,J.RENDERBUFFER,b.__webglColorRenderbuffer[c])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),S0(b.__webglDepthRenderbuffer,_,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),$J(J.TEXTURE_CUBE_MAP,M);for(let c=0;c<6;c++)if(M.mipmaps.length>0)for(let i=0;i<M.mipmaps.length;i++)v0(b.__webglFramebuffer[c][i],_,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,i);else v0(b.__webglFramebuffer[c],_,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);if(z(M))B(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}else if(E0){for(let c=0,i=t.length;c<i;c++){let X0=t[c],y0=Z.get(X0),A=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)A=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(A,y0.__webglTexture),$J(A,X0),v0(b.__webglFramebuffer,_,X0,J.COLOR_ATTACHMENT0+c,A,0),z(X0))B(A)}$.unbindTexture()}else{let c=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)c=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(c,Q0.__webglTexture),$J(c,M),M.mipmaps.length>0)for(let i=0;i<M.mipmaps.length;i++)v0(b.__webglFramebuffer[i],_,M,J.COLOR_ATTACHMENT0,c,i);else v0(b.__webglFramebuffer,_,M,J.COLOR_ATTACHMENT0,c,0);if(z(M))B(c);else if(M.mipmaps.length>0)J.texParameteri(c,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}if(_.depthBuffer)o0(_)}function zJ(_){let M=_.textures;for(let b=0,Q0=M.length;b<Q0;b++){let t=M[b];if(z(t)&&t.mipmapsAutoUpdate===!0){let H0=C(_),E0=Z.get(t).__webglTexture;$.bindTexture(H0,E0),B(H0),$.unbindTexture()}}}let u0=[];function LJ(_){if(_.samples>0){if(UJ(_)===!1){let{textures:M,width:b,height:Q0}=_,t=J.COLOR_BUFFER_BIT,H0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=Z.get(_),c=M.length>1;if(c)for(let X0=0;X0<M.length;X0++)$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,E0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer);for(let X0=0;X0<M.length;X0++){if(_.resolveDepthBuffer){if(_.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(c){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[X0]);let y0=Z.get(M[X0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,y0,0)}if(J.blitFramebuffer(0,0,b,Q0,0,0,b,Q0,t,J.NEAREST),Y===!0){if(u0.length=0,u0.push(J.COLOR_ATTACHMENT0+X0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)u0.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,u0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),c)for(let X0=0;X0<M.length;X0++){$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[X0]);let y0=Z.get(M[X0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,y0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Y){let M=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function G0(_){return Math.min(W.maxSamples,_.samples)}function UJ(_){let M=Z.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function b0(_){let M=H.render.frame;if(G.get(_)!==M)G.set(_,M),_.update()}function d0(_,M){let{colorSpace:b,format:Q0,type:t}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return M;if(b!==d$&&b!==x8)if(QJ.getTransfer(b)===NJ){if(Q0!==f8||t!==O8)p0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else g0("WebGLTextures: Unsupported texture color space:",b);return M}function IJ(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)X.width=_.naturalWidth||_.width,X.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)X.width=_.displayWidth,X.height=_.displayHeight;else X.width=_.width,X.height=_.height;return X}this.allocateTextureUnit=a,this.resetTextureUnits=o,this.getTextureUnits=V0,this.setTextureUnits=F0,this.setTexture2D=z0,this.setTexture2DArray=A0,this.setTexture3D=j0,this.setTextureCube=B0,this.rebindTextures=KJ,this.setupRenderTarget=y,this.updateRenderTargetMipmap=zJ,this.updateMultisampleRenderTarget=LJ,this.setupDepthRenderbuffer=o0,this.setupFrameBufferTexture=v0,this.useMultisampledRTT=UJ,this.dispose=u}function NN(J,Q){function $(Z,W=x8){let K,H=QJ.getTransfer(W);if(Z===O8)return J.UNSIGNED_BYTE;if(Z===H$)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===U$)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===OK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===RK)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===FK)return J.BYTE;if(Z===DK)return J.SHORT;if(Z===B6)return J.UNSIGNED_SHORT;if(Z===K$)return J.INT;if(Z===a8)return J.UNSIGNED_INT;if(Z===K8)return J.FLOAT;if(Z===oJ)return J.HALF_FLOAT;if(Z===MK)return J.ALPHA;if(Z===LK)return J.RGB;if(Z===f8)return J.RGBA;if(Z===M9)return J.DEPTH_COMPONENT;if(Z===h8)return J.DEPTH_STENCIL;if(Z===VK)return J.RED;if(Z===Y$)return J.RED_INTEGER;if(Z===L9)return J.RG;if(Z===X$)return J.RG_INTEGER;if(Z===G$)return J.RGBA_INTEGER;if(Z===f7||Z===h7||Z===x7||Z===b7)if(H===NJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===f7)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===h7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===x7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===b7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===f7)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===h7)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===x7)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===b7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===E$||Z===N$||Z===q$||Z===F$)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===E$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===N$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===q$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===F$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===D$||Z===O$||Z===R$||Z===M$||Z===L$||Z===g7||Z===V$)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===D$||Z===O$)return H===NJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===R$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(Z===M$)return K.COMPRESSED_R11_EAC;if(Z===L$)return K.COMPRESSED_SIGNED_R11_EAC;if(Z===g7)return K.COMPRESSED_RG11_EAC;if(Z===V$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===B$||Z===k$||Z===z$||Z===I$||Z===P$||Z===C$||Z===_$||Z===A$||Z===T$||Z===w$||Z===S$||Z===j$||Z===v$||Z===y$)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===B$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===k$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===z$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===I$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===P$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===C$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===_$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===A$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===T$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===w$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===S$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===j$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===v$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===y$)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===f$||Z===h$||Z===x$)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(Z===f$)return H===NJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===h$)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===x$)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===b$||Z===g$||Z===p7||Z===p$)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(Z===b$)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===g$)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===p7)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===p$)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===R9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var qN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FN=`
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

}`;class _H{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new o7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new lJ({vertexShader:qN,fragmentShader:FN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new kJ(new _J(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AH extends b8{constructor(J,Q){super();let $=this,Z=null,W=1,K=null,H="local-floor",U=1,Y=null,X=null,G=null,N=null,E=null,q=null,R=typeof XRWebGLBinding<"u",L=new _H,D={},O=Q.getContextAttributes(),I=null,z=null,B=[],C=[],P=new $0,F=null,k=null,T=new jJ;T.viewport=new DJ;let w=new jJ;w.viewport=new DJ;let S=[T,w],p=new kZ,h=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let Z0=B[a];if(Z0===void 0)Z0=new z6,B[a]=Z0;return Z0.getTargetRaySpace()},this.getControllerGrip=function(a){let Z0=B[a];if(Z0===void 0)Z0=new z6,B[a]=Z0;return Z0.getGripSpace()},this.getHand=function(a){let Z0=B[a];if(Z0===void 0)Z0=new z6,B[a]=Z0;return Z0.getHandSpace()};function u(a){let Z0=C.indexOf(a.inputSource);if(Z0===-1)return;let z0=B[Z0];if(z0!==void 0)z0.update(a.inputSource,a.frame,Y||K),z0.dispatchEvent({type:a.type,data:a.inputSource})}function d(){Z.removeEventListener("select",u),Z.removeEventListener("selectstart",u),Z.removeEventListener("selectend",u),Z.removeEventListener("squeeze",u),Z.removeEventListener("squeezestart",u),Z.removeEventListener("squeezeend",u),Z.removeEventListener("end",d),Z.removeEventListener("inputsourceschange",x);for(let a=0;a<B.length;a++){let Z0=C[a];if(Z0===null)continue;C[a]=null,B[a].disconnect(Z0)}h=null,f=null,L.reset();for(let a in D)delete D[a];if(J.setRenderTarget(I),E=null,N=null,G=null,Z=null,z=null,F0.stop(),$.isPresenting=!1,J.setPixelRatio(F),J.setSize(P.width,P.height,!1),k!==null){let a=k.camera;a.fov=k.fov,a.zoom=k.zoom,a.updateProjectionMatrix(),k=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(W=a,$.isPresenting===!0)p0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)p0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||K},this.setReferenceSpace=function(a){Y=a},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding(Z,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return Z},this.setSession=async function(a){if(Z=a,Z!==null){if(I=J.getRenderTarget(),Z.addEventListener("select",u),Z.addEventListener("selectstart",u),Z.addEventListener("selectend",u),Z.addEventListener("squeeze",u),Z.addEventListener("squeezestart",u),Z.addEventListener("squeezeend",u),Z.addEventListener("end",d),Z.addEventListener("inputsourceschange",x),O.xrCompatible!==!0)await Q.makeXRCompatible();if(F=J.getPixelRatio(),J.getSize(P),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let z0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:W};E=new XRWebGLLayer(Z,Q,z0),Z.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),z=new mJ(E.framebufferWidth,E.framebufferHeight,{format:f8,type:O8,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let z0=null,A0=null,j0=null;if(O.depth)j0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,z0=O.stencil?h8:M9,A0=O.stencil?R9:a8;let B0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:W};G=this.getBinding(),N=G.createProjectionLayer(B0),Z.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),z=new mJ(N.textureWidth,N.textureHeight,{format:f8,type:O8,depthTexture:new e8(N.textureWidth,N.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,z0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(U),Y=null,K=await Z.requestReferenceSpace(H),F0.setContext(Z),F0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function x(a){for(let Z0=0;Z0<a.removed.length;Z0++){let z0=a.removed[Z0],A0=C.indexOf(z0);if(A0>=0)C[A0]=null,B[A0].disconnect(z0)}for(let Z0=0;Z0<a.added.length;Z0++){let z0=a.added[Z0],A0=C.indexOf(z0);if(A0===-1){for(let B0=0;B0<B.length;B0++)if(B0>=C.length){C.push(z0),A0=B0;break}else if(C[B0]===null){C[B0]=z0,A0=B0;break}if(A0===-1)break}let j0=B[A0];if(j0)j0.connect(z0)}}function r(a,Z0){if(Z0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(Z0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(Z===null)return;let{near:Z0,far:z0}=a;if(L.texture!==null){if(L.depthNear>0)Z0=L.depthNear;if(L.depthFar>0)z0=L.depthFar}if(p.near=w.near=T.near=Z0,p.far=w.far=T.far=z0,h!==p.near||f!==p.far)Z.updateRenderState({depthNear:p.near,depthFar:p.far}),h=p.near,f=p.far;p.layers.mask=a.layers.mask|6,T.layers.mask=p.layers.mask&-5,w.layers.mask=p.layers.mask&-3;let A0=a.parent,j0=p.cameras;r(p,A0);for(let B0=0;B0<j0.length;B0++)r(j0[B0],A0);if(p.projectionMatrix.copy(T.projectionMatrix),p.projectionMatrixInverse.copy(T.projectionMatrixInverse),k===null&&a.isPerspectiveCamera)k={camera:a,fov:a.fov,zoom:a.zoom};n(a,p,A0)};function n(a,Z0,z0){if(z0===null)a.matrix.copy(Z0.matrixWorld);else a.matrix.copy(z0.matrixWorld),a.matrix.invert(),a.matrix.multiply(Z0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(Z0.projectionMatrix),a.projectionMatrixInverse.copy(Z0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=X6*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(N===null&&E===null)return;return U},this.setFoveation=function(a){if(U=a,N!==null)N.fixedFoveation=a;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=a},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(p)},this.getCameraTexture=function(a){return D[a]};let o=null;function V0(a,Z0){if(X=Z0.getViewerPose(Y||K),q=Z0,X!==null){let z0=X.views;if(E!==null)J.setRenderTargetFramebuffer(z,E.framebuffer),J.setRenderTarget(z);let A0=!1;if(z0.length!==p.cameras.length)p.cameras.length=0,A0=!0;for(let n0=0;n0<z0.length;n0++){let x0=z0[n0],$J=null;if(E!==null)$J=E.getViewport(x0);else{let K0=G.getViewSubImage(N,x0);if($J=K0.viewport,n0===0)J.setRenderTargetTextures(z,K0.colorTexture,K0.depthStencilTexture),J.setRenderTarget(z)}let e=S[n0];if(e===void 0)e=new jJ,e.layers.enable(n0),e.viewport=new DJ,S[n0]=e;if(e.matrix.fromArray(x0.transform.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale),e.projectionMatrix.fromArray(x0.projectionMatrix),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.viewport.set($J.x,$J.y,$J.width,$J.height),n0===0)p.matrix.copy(e.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(A0===!0)p.cameras.push(e)}let j0=Z.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&R){G=$.getBinding();let n0=G.getDepthInformation(z0[0]);if(n0&&n0.isValid&&n0.texture)L.init(n0,Z.renderState)}if(j0&&j0.includes("camera-access")&&R){J.state.unbindTexture(),G=$.getBinding();for(let n0=0;n0<z0.length;n0++){let x0=z0[n0].camera;if(x0){let $J=D[x0];if(!$J)$J=new o7,D[x0]=$J;let e=G.getCameraImage(x0);$J.sourceTexture=e}}}}for(let z0=0;z0<B.length;z0++){let A0=C[z0],j0=B[z0];if(A0!==null&&j0!==void 0)j0.update(A0,Z0,Y||K)}if(o)o(a,Z0);if(Z0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Z0});q=null}let F0=new EH;F0.setAnimationLoop(V0),this.setAnimationLoop=function(a){o=a},this.dispose=function(){}}}var DN=new GJ,TH=new l0;TH.set(-1,0,0,0,1,0,0,0,1);function ON(J,Q){function $(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function Z(D,O){if(O.color.getRGB(D.fogColor.value,UZ(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function W(D,O,I,z,B){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)K(D,O);else if(O.isMeshLambertMaterial){if(K(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)K(D,O),N(D,O);else if(O.isMeshPhongMaterial){if(K(D,O),G(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(K(D,O),E(D,O),O.isMeshPhysicalMaterial)q(D,O,B)}else if(O.isMeshMatcapMaterial)K(D,O),R(D,O);else if(O.isMeshDepthMaterial)K(D,O);else if(O.isMeshDistanceMaterial)K(D,O),L(D,O);else if(O.isMeshNormalMaterial)K(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)U(D,O)}else if(O.isPointsMaterial)Y(D,O,I,z);else if(O.isSpriteMaterial)X(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,$(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===pJ)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,$(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===pJ)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,$(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,$(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let I=Q.get(O),z=I.envMap,B=I.envMapRotation;if(z){if(D.envMap.value=z,D.envMapRotation.value.setFromMatrix4(DN.makeRotationFromEuler(B)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(TH);D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,$(O.map,D.mapTransform)}function U(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function Y(D,O,I,z){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*I,D.scale.value=z*0.5,O.map)D.map.value=O.map,$(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function X(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function G(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function N(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function E(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function q(D,O,I){if(D.ior.value=O.ior,O.diffuseRoughness>0){if(D.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)D.diffuseRoughnessMap.value=O.diffuseRoughnessMap,$(O.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===pJ)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.retroreflectivity>0)D.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=I.texture,D.transmissionSamplerSize.value.set(I.width,I.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,D.specularIntensityMapTransform)}function R(D,O){if(O.matcap)D.matcap.value=O.matcap}function L(D,O){let I=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(I.matrixWorld),D.nearDistance.value=I.shadow.camera.near,D.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:W}}function RN(J,Q,$,Z){let W={},K={};function H(I,z){let B=z.program;Z.uniformBlockBinding(I,B,W[I.id])}function U(I,z){let B=W[I.id];if(B===void 0)R(I),B=Y(I),W[I.id]=B,I.addEventListener("dispose",D);let C=z.program;Z.updateUBOMapping(I,C);let P=Q.render.frame;if(K[I.id]!==P)X(I),K[I.id]=P}function Y(I){let z=J.createBuffer(),B=I.__size,C=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,B,C),J.bindBuffer(J.UNIFORM_BUFFER,null),z}function X(I){let z=W[I.id],B=I.uniforms,C=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,z);for(let P=0,F=B.length;P<F;P++){let k=B[P];if(Array.isArray(k))for(let T=0,w=k.length;T<w;T++)G(k[T],P,T,C);else G(k,P,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(I,z,B,C){if(E(I,z,B,C)===!0){let{__offset:P,value:F}=I;if(Array.isArray(F)){let k=0;for(let T=0;T<F.length;T++){let w=F[T],S=L(w,!0);N(w,I.__data,k),k+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else N(F,I.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,I.__data)}}function N(I,z,B){if(typeof I==="number"||typeof I==="boolean")z[B]=I;else if(I.isMatrix3)z[B]=I.elements[0],z[B+1]=I.elements[1],z[B+2]=I.elements[2],z[B+3]=0,z[B+4]=I.elements[3],z[B+5]=I.elements[4],z[B+6]=I.elements[5],z[B+7]=0,z[B+8]=I.elements[6],z[B+9]=I.elements[7],z[B+10]=I.elements[8],z[B+11]=0;else if(ArrayBuffer.isView(I))z.set(I.subarray(0,z.length-B),B);else I.toArray(z,B)}function E(I,z,B,C){let P=I.value,F=z+"_"+B;if(Array.isArray(P)){if(C[F]===void 0)C[F]=[];let k=C[F],T=!1;for(let w=0;w<P.length;w++)if(q(P[w],k,w)===!0)T=!0;return T}return q(P,C,F)}function q(I,z,B){if(z[B]===void 0){if(typeof I==="number"||typeof I==="boolean")z[B]=I;else if(ArrayBuffer.isView(I))z[B]=I.slice();else z[B]=I.clone();return!0}else{let C=z[B];if(typeof I==="number"||typeof I==="boolean"){if(C!==I)return z[B]=I,!0}else if(ArrayBuffer.isView(I))return!0;else if(C.equals(I)===!1)return C.copy(I),!0}return!1}function R(I){let z=I.uniforms,B=0,C=16;for(let F=0,k=z.length;F<k;F++){let T=Array.isArray(z[F])?z[F]:[z[F]];for(let w=0,S=T.length;w<S;w++){let p=T[w],h=Array.isArray(p.value)?p.value:[p.value],f=Array.isArray(z[F])||Array.isArray(p.value),u=B;for(let x=0,r=h.length;x<r;x++){let n=h[x],o=L(n,f),V0=B%C,F0=V0%o.boundary,a=V0+F0;if(B+=F0,a!==0&&C-a<o.storage)B+=C-a;if(x===0)u=B;B+=o.storage}let d=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new d((B-u)/Float32Array.BYTES_PER_ELEMENT),p.__offset=u}}let P=B%C;if(P>0)B+=C-P;return I.__size=B,I.__cache={},this}function L(I,z){let B={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")B.boundary=4,B.storage=4;else if(I.isVector2)B.boundary=8,B.storage=8;else if(I.isVector3||I.isColor)B.boundary=16,B.storage=12;else if(I.isVector4)B.boundary=16,B.storage=16;else if(I.isMatrix3)B.boundary=16,B.storage=48;else if(I.isMatrix4)B.boundary=16,B.storage=64;else if(I.isTexture)p0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(I))B.boundary=16,B.storage=I.byteLength;else p0("WebGLRenderer: Unsupported uniform value type.",I);if(z===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function D(I){let z=I.target;z.removeEventListener("dispose",D),J.deleteBuffer(W[z.id]),delete W[z.id],delete K[z.id]}function O(){for(let I in W)J.deleteBuffer(W[I]);W={},K={}}return{bind:H,update:U,dispose:O}}var MN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),I8=null;function LN(){if(I8===null)I8=new JZ(MN,16,16,L9,oJ),I8.name="DFG_LUT",I8.minFilter=W8,I8.magFilter=W8,I8.wrapS=v7,I8.wrapT=v7,I8.generateMipmaps=!1,I8.needsUpdate=!0;return I8}class wZ{constructor(J={}){let{canvas:Q=_K(),context:$=null,depth:Z=!0,stencil:W=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=O8}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=K;let R=E,L=new Set([G$,X$,Y$]),D=new Set([O8,a8,B6,R9,H$,U$]),O=new Uint32Array(4),I=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,C=null,P=[],F=[],k=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=k8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,S=null,p=null,h=null,f=null;this._outputColorSpace=r8;let u=0,d=0,x=null,r=-1,n=null,o=new DJ,V0=new DJ,F0=null,a=new h0(0),Z0=0,z0=Q.width,A0=Q.height,j0=1,B0=null,ZJ=null,n0=new DJ(0,0,z0,A0),x0=new DJ(0,0,z0,A0),$J=!1,e=new q9,K0=new c7,U0=!1,k0=!1,I0=new GJ,v0=new j,S0=new DJ,t0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o0=!1;function KJ(){return x===null?j0:1}let y=$;function zJ(V,v){return Q.getContext(V,v)}let u0,LJ,G0,UJ,b0,d0,IJ,_,M,b,Q0,t,H0,E0,c,i,X0,y0,A,s,J0,W0,D0;try{let V={alpha:!0,depth:Z,stencil:W,antialias:H,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:X,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${yW}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",c0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),y===null){if(y=zJ("webgl2",V),y===null)if(zJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}M0()}catch(V){throw Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",c0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),g0("WebGLRenderer: "+V.message),V}function M0(){if(u0=new w5(y),u0.init(),J0=new NN(y,u0),LJ=new L5(y,u0,J,J0),G0=new GN(y,u0),LJ.reversedDepthBuffer&&N)G0.buffers.depth.setReversed(!0);p=y.createFramebuffer(),h=y.createFramebuffer(),f=y.createFramebuffer(),UJ=new v5(y),b0=new aE,d0=new EN(y,u0,G0,b0,LJ,J0,UJ),IJ=new T5(T),_=new jY(y),W0=new R5(y,_),M=new S5(y,_,UJ,W0),b=new f5(y,M,_,W0,UJ),y0=new y5(y,LJ,d0),c=new V5(b0),Q0=new oE(T,IJ,u0,LJ,W0,c),t=new ON(T,b0),H0=new tE,E0=new WN(u0),X0=new O5(T,IJ,G0,b,q,U),i=new XN(T,b,LJ),D0=new RN(y,UJ,LJ,G0),A=new M5(y,u0,UJ),s=new j5(y,u0,UJ),UJ.programs=Q0.programs,T.capabilities=LJ,T.extensions=u0,T.properties=b0,T.renderLists=H0,T.shadowMap=i,T.state=G0,T.info=UJ}if(R!==O8)k=new x5(R,Q.width,Q.height,H,Z,W);let P0=new AH(T,y);this.xr=P0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let V=u0.get("WEBGL_lose_context");if(V)V.loseContext()},this.forceContextRestore=function(){let V=u0.get("WEBGL_lose_context");if(V)V.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(V){if(V===void 0||V===j0)return;j0=V,this.setSize(z0,A0,!1)},this.getSize=function(V){return V.set(z0,A0)},this.setSize=function(V,v,l=!0){if(P0.isPresenting){p0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(z0=V,A0=v,Q.width=Math.floor(V*j0),Q.height=Math.floor(v*j0),l===!0)Q.style.width=V+"px",Q.style.height=v+"px";if(k!==null)k.setSize(Q.width,Q.height);this.setViewport(0,0,V,v)},this.getDrawingBufferSize=function(V){return V.set(z0*j0,A0*j0).floor()},this.setDrawingBufferSize=function(V,v,l){if(z0=V,A0=v,j0=l,Q.width=Math.floor(V*l),Q.height=Math.floor(v*l),k!==null)k.setSize(Q.width,Q.height);this.setViewport(0,0,V,v)},this.setEffects=function(V){if(R===O8){g0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let v=0;v<V.length;v++)if(V[v].isOutputPass===!0){p0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(o)},this.getViewport=function(V){return V.copy(n0)},this.setViewport=function(V,v,l,g){if(V.isVector4)n0.set(V.x,V.y,V.z,V.w);else n0.set(V,v,l,g);G0.viewport(o.copy(n0).multiplyScalar(KJ()).round())},this.getScissor=function(V){return V.copy(x0)},this.setScissor=function(V,v,l,g){if(V.isVector4)x0.set(V.x,V.y,V.z,V.w);else x0.set(V,v,l,g);G0.scissor(V0.copy(x0).multiplyScalar(KJ()).round())},this.getScissorTest=function(){return $J},this.setScissorTest=function(V){G0.setScissorTest($J=V)},this.setOpaqueSort=function(V){B0=V},this.setTransparentSort=function(V){ZJ=V},this.getClearColor=function(V){return V.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor(...arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha(...arguments)},this.clear=function(V=!0,v=!0,l=!0){let g=0;if(V){let m=!1;if(x!==null){let N0=x.texture.format;m=L.has(N0)}if(m){let N0=x.texture.type,C0=D.has(N0),q0=X0.getClearColor(),L0=X0.getClearAlpha(),f0=q0.r,m0=q0.g,JJ=q0.b;if(C0)O[0]=f0,O[1]=m0,O[2]=JJ,O[3]=L0,y.clearBufferuiv(y.COLOR,0,O);else I[0]=f0,I[1]=m0,I[2]=JJ,I[3]=L0,y.clearBufferiv(y.COLOR,0,I)}else g|=y.COLOR_BUFFER_BIT}if(v)g|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)g|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(g!==0)y.clear(g)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),S=V},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",c0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),k!==null)k.dispose();X0.dispose(),H0.dispose(),E0.dispose(),d0.dispose(),b0.dispose(),IJ.dispose(),b.dispose(),M.dispose(),W0.dispose(),D0.dispose(),Q0.dispose(),P0.dispose(),P0.removeEventListener("sessionstart",lZ),P0.removeEventListener("sessionend",uZ),W9.stop()};function Y0(V){V.preventDefault(),o$("WebGLRenderer: Context Lost."),w=!0}function c0(){o$("WebGLRenderer: Context Restored."),w=!1;let V=UJ.autoReset,v=i.enabled,l=i.autoUpdate,g=i.needsUpdate,m=i.type;M0(),UJ.autoReset=V,i.enabled=v,i.autoUpdate=l,i.needsUpdate=g,i.type=m}function w0(V){g0("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function O0(V){let v=V.target;v.removeEventListener("dispose",O0),a0(v)}function a0(V){VJ(V),b0.remove(V)}function VJ(V){let v=b0.get(V).programs;if(v!==void 0){if(v.forEach(function(l){Q0.releaseProgram(l)}),V.isShaderMaterial||V.isNodeMaterial)Q0.releaseShaderCache(V)}}this.renderBufferDirect=function(V,v,l,g,m,N0){if(v===null)v=t0;let C0=m.isMesh&&m.matrixWorld.determinantAffine()<0,q0=UU(V,v,l,g,m);G0.setMaterial(g,C0);let L0=l.index,f0=1;if(g.wireframe===!0){if(L0=M.getWireframeAttribute(l),L0===void 0)return;f0=2}let m0=l.drawRange,JJ=l.attributes.position,T0=m0.start*f0,e0=(m0.start+m0.count)*f0;if(N0!==null)T0=Math.max(T0,N0.start*f0),e0=Math.min(e0,(N0.start+N0.count)*f0);if(L0!==null)T0=Math.max(T0,0),e0=Math.min(e0,L0.count);else if(JJ!==void 0&&JJ!==null)T0=Math.max(T0,0),e0=Math.min(e0,JJ.count);let MJ=e0-T0;if(MJ<0||MJ===1/0)return;W0.setup(m,g,q0,l,L0);let FJ,EJ=A;if(L0!==null)FJ=_.get(L0),EJ=s,EJ.setIndex(FJ);if(m.isMesh)if(g.wireframe===!0)G0.setLineWidth(g.wireframeLinewidth*KJ()),EJ.setMode(y.LINES);else EJ.setMode(y.TRIANGLES);else if(m.isLine){let fJ=g.linewidth;if(fJ===void 0)fJ=1;if(G0.setLineWidth(fJ*KJ()),m.isLineSegments)EJ.setMode(y.LINES);else if(m.isLineLoop)EJ.setMode(y.LINE_LOOP);else EJ.setMode(y.LINE_STRIP)}else if(m.isPoints)EJ.setMode(y.POINTS);else if(m.isSprite)EJ.setMode(y.TRIANGLES);if(m.isBatchedMesh)if(!u0.get("WEBGL_multi_draw")){let{_multiDrawStarts:fJ,_multiDrawCounts:_0,_multiDrawCount:nJ}=m,HJ=L0?_.get(L0).bytesPerElement:1,K9=b0.get(g).currentProgram.getUniforms();for(let hJ=0;hJ<nJ;hJ++)K9.setValue(y,"_gl_DrawID",hJ),EJ.render(fJ[hJ]/HJ,_0[hJ])}else EJ.renderMultiDraw(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount);else if(m.isInstancedMesh)EJ.renderInstances(T0,MJ,m.count);else if(l.isInstancedBufferGeometry){let fJ=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,_0=Math.min(l.instanceCount,fJ);EJ.renderInstances(T0,MJ,_0)}else EJ.render(T0,MJ)};function Q8(V,v,l,g){if(S!==null&&V.isNodeMaterial)S.setObject(g,V);if(U0===!0)c.setState(V,l,!1);if(V.transparent===!0&&V.side===iJ&&V.forceSinglePass===!1)V.side=pJ,V.needsUpdate=!0,Q6(V,v,g),V.side=n9,V.needsUpdate=!0,Q6(V,v,g),V.side=iJ;else Q6(V,v,g)}this.compile=function(V,v,l=null){if(l===null)l=V;if(S!==null)S.renderStart(V,v,l);if(C=E0.get(l),C.init(v),F.push(C),l.traverseVisible(function(m){if(m.isLight&&m.layers.test(v.layers)){if(C.pushLight(m),m.castShadow)C.pushShadow(m)}}),V!==l)V.traverseVisible(function(m){if(m.isLight&&m.layers.test(v.layers)){if(C.pushLight(m),m.castShadow)C.pushShadow(m)}});if(C.setupLights(),S!==null)S.updateLights(C.state.lightsArray);if(k0=this.localClippingEnabled,U0=c.init(this.clippingPlanes,k0),U0===!0)c.setGlobalState(this.clippingPlanes,v);if(S!==null)i.render(C.state.shadowsArray,l,v);let g=new Set;if(V.traverse(function(m){if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite))return;let N0=m.material;if(N0)if(Array.isArray(N0))for(let C0=0;C0<N0.length;C0++){let q0=N0[C0];Q8(q0,l,v,m),g.add(q0)}else Q8(N0,l,v,m),g.add(N0)}),C=F.pop(),S!==null)S.renderEnd();return g},this.compileAsync=function(V,v,l=null){let g=this.compile(V,v,l);return new Promise((m)=>{function N0(){if(g.forEach(function(C0){let L0=b0.get(C0).currentProgram;if(L0===void 0||L0.isReady())g.delete(C0)}),g.size===0){m(V);return}setTimeout(N0,10)}if(u0.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let OQ=null;function KU(V){if(OQ)OQ(V)}function lZ(){W9.stop()}function uZ(){W9.start()}let W9=new EH;if(W9.setAnimationLoop(KU),typeof self<"u")W9.setContext(self);this.setAnimationLoop=function(V){OQ=V,P0.setAnimationLoop(V),V===null?W9.stop():W9.start()},P0.addEventListener("sessionstart",lZ),P0.addEventListener("sessionend",uZ),this.render=function(V,v){if(v!==void 0&&v.isCamera!==!0){g0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S!==null)S.renderStart(V,v);let l=P0.enabled===!0&&P0.isPresenting===!0,g=k!==null&&(x===null||l)&&k.begin(T,x);if(V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(P0.enabled===!0&&P0.isPresenting===!0&&(k===null||k.isCompositing()===!1)){if(P0.cameraAutoUpdate===!0)P0.updateCamera(v);v=P0.getCamera()}if(V.isScene===!0)V.onBeforeRender(T,V,v,x);if(C=E0.get(V,F.length),C.init(v),C.state.textureUnits=d0.getTextureUnits(),F.push(C),I0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)K0.setFromArrayCamera(v);else e.setFromProjectionMatrix(I0,i$,v.reversedDepth);if(k0=this.localClippingEnabled,U0=c.init(this.clippingPlanes,k0),B=H0.get(V,P.length),B.init(),P.push(B),this.info.render.frame++,P0.enabled===!0&&P0.isPresenting===!0){let C0=T.xr.getDepthSensingMesh();if(C0!==null)RQ(C0,v,-1/0,T.sortObjects)}if(RQ(V,v,0,T.sortObjects),B.finish(),S!==null)S.updateLights(C.state.lightsArray);if(T.sortObjects===!0)B.sort(B0,ZJ);if(o0=P0.enabled===!1||P0.isPresenting===!1||P0.hasDepthSensing()===!1,o0)X0.addToRenderList(B,V);if(this.info.autoReset===!0)this.info.reset();if(U0===!0)c.beginShadows();let m=C.state.shadowsArray;if(i.render(m,V,v),U0===!0)c.endShadows();if((g&&k.hasRenderPass())===!1){let{opaque:C0,transmissive:q0}=B;if(C.setupLights(),v.isArrayCamera){let L0=v.cameras;if(q0.length>0)for(let f0=0,m0=L0.length;f0<m0;f0++){let JJ=L0[f0];nZ(C0,q0,V,JJ)}if(o0)X0.render(V);for(let f0=0,m0=L0.length;f0<m0;f0++){let JJ=L0[f0];cZ(B,V,JJ,JJ.viewport)}}else{if(q0.length>0)nZ(C0,q0,V,v);if(o0)X0.render(V);cZ(B,V,v)}}if(x!==null&&d===0)d0.updateMultisampleRenderTarget(x),d0.updateRenderTargetMipmap(x);if(g)k.end(T);if(V.isScene===!0)V.onAfterRender(T,V,v);if(W0.resetDefaultState(),r=-1,n=null,F.pop(),F.length>0){if(C=F[F.length-1],d0.setTextureUnits(C.state.textureUnits),U0===!0)c.setGlobalState(T.clippingPlanes,C.state.camera)}else C=null;if(P.pop(),P.length>0)B=P[P.length-1];else B=null;if(S!==null)S.renderEnd()};function RQ(V,v,l,g){if(V.visible===!1)return;if(V.layers.test(v.layers)){if(V.isGroup)l=V.renderOrder;else if(V.isLOD){if(V.autoUpdate===!0)V.update(v)}else if(V.isLight){if(C.pushLight(V),V.castShadow)C.pushShadow(V)}else if(V.isSprite){let C0=v.isArrayCamera?K0:e;if(!V.frustumCulled||V.intersectsFrustum(C0)){if(g)S0.setFromMatrixPosition(V.matrixWorld).applyMatrix4(I0);let q0=b.update(V),L0=V.material;if(L0.visible)B.push(V,q0,L0,l,S0.z,null,v)}}else if(V.isMesh||V.isLine||V.isPoints){let C0=v.isArrayCamera?K0:e;if(!V.frustumCulled||V.intersectsFrustum(C0)){let q0=b.update(V),L0=V.material;if(g){if(V.boundingSphere!==void 0){if(V.boundingSphere===null)V.computeBoundingSphere();S0.copy(V.boundingSphere.center)}else{if(q0.boundingSphere===null)q0.computeBoundingSphere();S0.copy(q0.boundingSphere.center)}S0.applyMatrix4(V.matrixWorld).applyMatrix4(I0)}if(Array.isArray(L0)){let f0=q0.groups;for(let m0=0,JJ=f0.length;m0<JJ;m0++){let T0=f0[m0],e0=L0[T0.materialIndex];if(e0&&e0.visible)B.push(V,q0,e0,l,S0.z,T0,v)}}else if(L0.visible)B.push(V,q0,L0,l,S0.z,null,v)}}}let N0=V.children;for(let C0=0,q0=N0.length;C0<q0;C0++)RQ(N0[C0],v,l,g)}function cZ(V,v,l,g){let{opaque:m,transmissive:N0,transparent:C0}=V;if(C.setupLightsView(l),U0===!0)c.setGlobalState(T.clippingPlanes,l);if(g)G0.viewport(o.copy(g));if(m.length>0)t6(m,v,l);if(N0.length>0)t6(N0,v,l);if(C0.length>0)t6(C0,v,l);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function nZ(V,v,l,g){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[g.id]===void 0){let T0=u0.has("EXT_color_buffer_half_float")||u0.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[g.id]=new mJ(1,1,{generateMipmaps:!0,type:T0?oJ:O8,minFilter:z8,samples:Math.max(4,LJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:QJ.workingColorSpace})}let N0=C.state.transmissionRenderTarget[g.id],C0=g.viewport||o;N0.setSize(C0.z*T.transmissionResolutionScale,C0.w*T.transmissionResolutionScale);let q0=T.getRenderTarget(),L0=T.getActiveCubeFace(),f0=T.getActiveMipmapLevel();if(T.setRenderTarget(N0),T.getClearColor(a),Z0=T.getClearAlpha(),Z0<1)T.setClearColor(16777215,0.5);if(T.clear(),o0)X0.render(l);let m0=T.toneMapping;T.toneMapping=k8;let JJ=g.viewport;if(g.viewport!==void 0)g.viewport=void 0;if(C.setupLightsView(g),U0===!0)c.setGlobalState(T.clippingPlanes,g);if(t6(V,l,g),d0.updateMultisampleRenderTarget(N0),d0.updateRenderTargetMipmap(N0),u0.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let e0=0,MJ=v.length;e0<MJ;e0++){let FJ=v[e0],{object:EJ,geometry:fJ,material:_0,group:nJ}=FJ;if(_0.side===iJ&&EJ.layers.test(g.layers)){let HJ=_0.side;_0.side=pJ,_0.needsUpdate=!0,sZ(EJ,l,g,fJ,_0,nJ),_0.side=HJ,_0.needsUpdate=!0,T0=!0}}if(T0===!0)d0.updateMultisampleRenderTarget(N0),d0.updateRenderTargetMipmap(N0)}if(T.setRenderTarget(q0,L0,f0),T.setClearColor(a,Z0),JJ!==void 0)g.viewport=JJ;T.toneMapping=m0}function t6(V,v,l){let g=v.isScene===!0?v.overrideMaterial:null;for(let m=0,N0=V.length;m<N0;m++){let C0=V[m],{object:q0,geometry:L0,group:f0}=C0,m0=C0.material;if(m0.allowOverride===!0&&g!==null)m0=g;if(q0.layers.test(l.layers))sZ(q0,v,l,L0,m0,f0)}}function sZ(V,v,l,g,m,N0){if(S!==null&&m.isNodeMaterial)S.setObject(V,m);if(V.onBeforeRender(T,v,l,g,m,N0),V.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),m.onBeforeRender(T,v,l,g,V,N0),m.transparent===!0&&m.side===iJ&&m.forceSinglePass===!1)m.side=pJ,m.needsUpdate=!0,T.renderBufferDirect(l,v,g,m,V,N0),m.side=n9,m.needsUpdate=!0,T.renderBufferDirect(l,v,g,m,V,N0),m.side=iJ;else T.renderBufferDirect(l,v,g,m,V,N0);V.onAfterRender(T,v,l,g,m,N0)}function iZ(V){let v=0;for(let l of V)if(l.texture!==null)v++;return v}function Q6(V,v,l){if(v.isScene!==!0)v=t0;let g=b0.get(V),m=C.state.lights,N0=C.state.shadowsArray,C0=m.state.version,q0=Q0.getParameters(V,m.state,N0,v,l,C.state.lightProbeGridArray),L0=Q0.getProgramCacheKey(q0),f0=g.programs;g.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?v.environment:null,g.fog=v.fog;let m0=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;if(g.envMap=IJ.get(V.envMap||g.environment,m0),g.envMapRotation=g.environment!==null&&V.envMap===null?v.environmentRotation:V.envMapRotation,f0===void 0)V.addEventListener("dispose",O0),f0=new Map,g.programs=f0,g.programVariants=new Map;let JJ=f0.get(L0);if(JJ!==void 0){if(g.currentProgram===JJ&&g.lightsStateVersion===C0)return aZ(V,q0),JJ}else{if(q0.uniforms=Q0.getUniforms(V),S!==null&&V.isNodeMaterial)S.build(V,l,q0);V.onBeforeCompile(q0,T),JJ=Q0.acquireProgram(q0,L0),f0.set(L0,JJ),g.uniforms=q0.uniforms}let T0=g.uniforms;if(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)T0.clippingPlanes=c.uniform;if(aZ(V,q0),g.needsLights=XU(V),g.lightsStateVersion=C0,g.needsLights)T0.ambientLightColor.value=m.state.ambient,T0.sunLights.value=m.state.sun,T0.sunLightShadows.value=m.state.sunShadow,T0.directionalLights.value=m.state.directional,T0.directionalLightShadows.value=m.state.directionalShadow,T0.spotLights.value=m.state.spot,T0.spotLightShadows.value=m.state.spotShadow,T0.rectAreaLights.value=m.state.rectArea,T0.ltc_1.value=m.state.rectAreaLTC1,T0.ltc_2.value=m.state.rectAreaLTC2,T0.pointLights.value=m.state.point,T0.pointLightShadows.value=m.state.pointShadow,T0.hemisphereLights.value=m.state.hemi,T0.sunShadowMatrix.value=m.state.sunShadowMatrix,T0.sunShadowCascade.value=m.state.sunShadowCascade,T0.directionalShadowMatrix.value=m.state.directionalShadowMatrix,T0.spotLightMatrix.value=m.state.spotLightMatrix,T0.spotLightMap.value=m.state.spotLightMap,T0.pointShadowMatrix.value=m.state.pointShadowMatrix;return g.numLightProbeGrids=iZ(C.state.lightProbeGridArray),g.currentProgram=JJ,g.uniformsList=null,JJ}function HU(V,v,l,g,m){let N0=b0.get(V),C0=N0.currentProgram.id+","+g+","+m,q0=N0.programVariants.get(C0);if(q0===void 0)q0=Q6(V,v,l),N0.programVariants.set(C0,q0);else N0.currentProgram=q0,N0.uniformsList=null,N0.outputColorSpace=g,N0.toneMapping=m;return q0}function oZ(V){if(V.uniformsList===null){let v=V.currentProgram.getUniforms();V.uniformsList=l6.seqWithValue(v.seq,V.uniforms)}return V.uniformsList}function aZ(V,v){let l=b0.get(V);l.outputColorSpace=v.outputColorSpace,l.batching=v.batching,l.batchingColor=v.batchingColor,l.instancing=v.instancing,l.instancingColor=v.instancingColor,l.instancingMorph=v.instancingMorph,l.skinning=v.skinning,l.morphTargets=v.morphTargets,l.morphNormals=v.morphNormals,l.morphColors=v.morphColors,l.morphTargetsCount=v.morphTargetsCount,l.numClippingPlanes=v.numClippingPlanes,l.numIntersection=v.numClipIntersection,l.vertexAlphas=v.vertexAlphas,l.vertexTangents=v.vertexTangents,l.toneMapping=v.toneMapping}function UU(V,v,l,g,m){if(v.isScene!==!0)v=t0;d0.resetTextureUnits();let N0=v.fog,C0=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?v.environment:null,q0=x===null?T.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:QJ.workingColorSpace,L0=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,f0=IJ.get(g.envMap||C0,L0),m0=g.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,JJ=!!l.attributes.tangent&&(!!g.normalMap||g.anisotropy>0),T0=!!l.morphAttributes.position,e0=!!l.morphAttributes.normal,MJ=!!l.morphAttributes.color,FJ=k8;if(g.toneMapped){if(x===null||x.isXRRenderTarget===!0)FJ=T.toneMapping}let EJ=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,fJ=EJ!==void 0?EJ.length:0,_0=b0.get(g),nJ=C.state.lights;if(U0===!0){if(k0===!0||V!==n){let OJ=V===n&&g.id===r;c.setState(g,V,OJ)}}let HJ=!1,K9=!1;if(g.version===_0.__version){if(_0.needsLights&&_0.lightsStateVersion!==nJ.state.version)HJ=!0;else if(m.isBatchedMesh&&_0.batching===!1)HJ=!0;else if(!m.isBatchedMesh&&_0.batching===!0)HJ=!0;else if(m.isBatchedMesh&&_0.batchingColor===!0&&m._colorsTexture===null)HJ=!0;else if(m.isBatchedMesh&&_0.batchingColor===!1&&m._colorsTexture!==null)HJ=!0;else if(m.isInstancedMesh&&_0.instancing===!1)HJ=!0;else if(!m.isInstancedMesh&&_0.instancing===!0)HJ=!0;else if(m.isSkinnedMesh&&_0.skinning===!1)HJ=!0;else if(!m.isSkinnedMesh&&_0.skinning===!0)HJ=!0;else if(m.isInstancedMesh&&_0.instancingColor===!0&&m.instanceColor===null)HJ=!0;else if(m.isInstancedMesh&&_0.instancingColor===!1&&m.instanceColor!==null)HJ=!0;else if(m.isInstancedMesh&&_0.instancingMorph===!0&&m.morphTexture===null)HJ=!0;else if(m.isInstancedMesh&&_0.instancingMorph===!1&&m.morphTexture!==null)HJ=!0;else if(_0.envMap!==f0)HJ=!0;else if(g.fog===!0&&_0.fog!==N0)HJ=!0;else if(_0.numClippingPlanes!==void 0&&(_0.numClippingPlanes!==c.numPlanes||_0.numIntersection!==c.numIntersection))HJ=!0;else if(_0.vertexAlphas!==m0)HJ=!0;else if(_0.vertexTangents!==JJ)HJ=!0;else if(_0.morphTargets!==T0)HJ=!0;else if(_0.morphNormals!==e0)HJ=!0;else if(_0.morphColors!==MJ)HJ=!0;else if(_0.morphTargetsCount!==fJ)HJ=!0;else if(_0.numLightProbeGrids!==iZ(C.state.lightProbeGridArray))HJ=!0;else if(_0.outputColorSpace!==q0||_0.toneMapping!==FJ)K9=!0}else HJ=!0,_0.__version=g.version;let hJ=_0.currentProgram;if(HJ===!0||K9===!0){if(hJ=K9===!0?HU(g,v,m,q0,FJ):Q6(g,v,m),S&&g.isNodeMaterial)S.onUpdateProgram(g,hJ,_0)}let e6=!1,l8=!1,H9=!1,WJ=hJ.getUniforms(),SJ=_0.uniforms;if(G0.useProgram(hJ.program))e6=!0,l8=!0,H9=!0;if(g.id!==r)r=g.id,l8=!0;if(e6||n!==V){if(G0.buffers.depth.getReversed()&&V.reversedDepth!==!0)V._reversedDepth=!0,V.updateProjectionMatrix();WJ.setValue(y,"projectionMatrix",V.projectionMatrix),WJ.setValue(y,"viewMatrix",V.matrixWorldInverse);let PJ=WJ.map.cameraPosition;if(PJ!==void 0)PJ.setValue(y,v0.setFromMatrixPosition(V.matrixWorld));if(LJ.logarithmicDepthBuffer)WJ.setValue(y,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2));if(g.isMeshPhongMaterial||g.isMeshToonMaterial||g.isMeshLambertMaterial||g.isMeshBasicMaterial||g.isMeshStandardMaterial||g.isShaderMaterial)WJ.setValue(y,"isOrthographic",V.isOrthographicCamera===!0);if(n!==V)n=V,l8=!0,H9=!0}if(_0.needsLights){if(nJ.state.sunShadowMap.length>0)WJ.setValue(y,"sunShadowMap",nJ.state.sunShadowMap,d0);if(nJ.state.directionalShadowMap.length>0)WJ.setValue(y,"directionalShadowMap",nJ.state.directionalShadowMap,d0);if(nJ.state.spotShadowMap.length>0)WJ.setValue(y,"spotShadowMap",nJ.state.spotShadowMap,d0);if(nJ.state.pointShadowMap.length>0)WJ.setValue(y,"pointShadowMap",nJ.state.pointShadowMap,d0)}if(m.isSkinnedMesh){WJ.setOptional(y,m,"bindMatrix"),WJ.setOptional(y,m,"bindMatrixInverse");let OJ=m.skeleton;if(OJ){if(OJ.boneTexture===null)OJ.computeBoneTexture();WJ.setValue(y,"boneTexture",OJ.boneTexture,d0)}}if(m.isBatchedMesh){if(WJ.setOptional(y,m,"batchingTexture"),WJ.setValue(y,"batchingTexture",m._matricesTexture,d0),WJ.setOptional(y,m,"batchingIdTexture"),WJ.setValue(y,"batchingIdTexture",m._indirectTexture,d0),WJ.setOptional(y,m,"batchingColorTexture"),m._colorsTexture!==null)WJ.setValue(y,"batchingColorTexture",m._colorsTexture,d0)}let E8=l.morphAttributes;if(E8.position!==void 0||E8.normal!==void 0||E8.color!==void 0)y0.update(m,l,hJ);if(l8||_0.receiveShadow!==m.receiveShadow)_0.receiveShadow=m.receiveShadow,WJ.setValue(y,"receiveShadow",m.receiveShadow);if((g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial)&&g.envMap===null&&v.environment!==null)SJ.envMapIntensity.value=v.environmentIntensity;if(SJ.dfgLUT!==void 0)SJ.dfgLUT.value=LN();if(l8){if(WJ.setValue(y,"toneMappingExposure",T.toneMappingExposure),_0.needsLights)YU(SJ,H9);if(N0&&g.fog===!0)t.refreshFogUniforms(SJ,N0);if(t.refreshMaterialUniforms(SJ,g,j0,A0,C.state.transmissionRenderTarget[V.id]),_0.needsLights&&_0.numLightProbeGrids>0){let OJ=z,PJ=0;for(let M8 of C.state.lightProbeGridArray){if(M8.texture===null)continue;OJ.textures[PJ]=M8.texture,OJ.min[PJ]=M8.boundingBox.min,OJ.max[PJ]=M8.boundingBox.max,OJ.resolution[PJ]=M8.resolution,OJ.intensity[PJ]=M8.intensity,PJ++}for(let M8 in OJ)OJ[M8].length=PJ;SJ.probesSH.value=OJ.textures,SJ.probesMin.value=OJ.min,SJ.probesMax.value=OJ.max,SJ.probesResolution.value=OJ.resolution,SJ.probesIntensity.value=OJ.intensity}l6.upload(y,oZ(_0),SJ,d0)}if(g.isShaderMaterial&&g.uniformsNeedUpdate===!0)l6.upload(y,oZ(_0),SJ,d0),g.uniformsNeedUpdate=!1;if(g.isSpriteMaterial)WJ.setValue(y,"center",m.center);if(WJ.setValue(y,"modelViewMatrix",m.modelViewMatrix),WJ.setValue(y,"normalMatrix",m.normalMatrix),WJ.setValue(y,"modelMatrix",m.matrixWorld),g.uniformsGroups!==void 0){let OJ=g.uniformsGroups;for(let PJ=0,M8=OJ.length;PJ<M8;PJ++){let tZ=OJ[PJ];D0.update(tZ,hJ),D0.bind(tZ,hJ)}}return hJ}function YU(V,v){V.ambientLightColor.needsUpdate=v,V.sunLights.needsUpdate=v,V.sunLightShadows.needsUpdate=v,V.directionalLights.needsUpdate=v,V.directionalLightShadows.needsUpdate=v,V.pointLights.needsUpdate=v,V.pointLightShadows.needsUpdate=v,V.spotLights.needsUpdate=v,V.spotLightShadows.needsUpdate=v,V.rectAreaLights.needsUpdate=v,V.hemisphereLights.needsUpdate=v}function XU(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return d},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(V,v,l){let g=b0.get(V);if(g.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,g.__autoAllocateDepthBuffer===!1)g.__useRenderToTexture=!1;b0.get(V.texture).__webglTexture=v,b0.get(V.depthTexture).__webglTexture=g.__autoAllocateDepthBuffer?void 0:l,g.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,v){let l=b0.get(V);l.__webglFramebuffer=v,l.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(V,v=0,l=0){x=V,u=v,d=l;let g=null,m=!1,N0=!1;if(V){let q0=b0.get(V);if(q0.__useDefaultFramebuffer!==void 0){G0.bindFramebuffer(y.FRAMEBUFFER,q0.__webglFramebuffer),o.copy(V.viewport),V0.copy(V.scissor),F0=V.scissorTest,G0.viewport(o),G0.scissor(V0),G0.setScissorTest(F0),r=-1;return}else if(q0.__webglFramebuffer===void 0)d0.setupRenderTarget(V);else if(q0.__hasExternalTextures)d0.rebindTextures(V,b0.get(V.texture).__webglTexture,b0.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let m0=V.depthTexture;if(q0.__boundDepthTexture!==m0){if(m0!==null&&b0.has(m0)&&(V.width!==m0.image.width||V.height!==m0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");d0.setupDepthRenderbuffer(V)}}let L0=V.texture;if(L0.isData3DTexture||L0.isDataArrayTexture||L0.isCompressedArrayTexture)N0=!0;let f0=b0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget){if(Array.isArray(f0[v]))g=f0[v][l];else g=f0[v];m=!0}else if(V.samples>0&&d0.useMultisampledRTT(V)===!1)g=b0.get(V).__webglMultisampledFramebuffer;else if(Array.isArray(f0))g=f0[l];else g=f0;o.copy(V.viewport),V0.copy(V.scissor),F0=V.scissorTest}else o.copy(n0).multiplyScalar(j0).round(),V0.copy(x0).multiplyScalar(j0).round(),F0=$J;if(l!==0)g=p;if(G0.bindFramebuffer(y.FRAMEBUFFER,g))G0.drawBuffers(V,g);if(G0.viewport(o),G0.scissor(V0),G0.setScissorTest(F0),m){let q0=b0.get(V.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,q0.__webglTexture,l)}else if(N0){let q0=v;for(let L0=0;L0<V.textures.length;L0++){let f0=b0.get(V.textures[L0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+L0,f0.__webglTexture,l,q0)}}else if(V!==null&&l!==0){let q0=b0.get(V.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,q0.__webglTexture,l)}r=-1};function rZ(V){let v=b0.get(V);if(v.__readFormat!==V.format||v.__readType!==V.type)v.__readFormat=V.format,v.__readType=V.type,v.__formatReadable=LJ.textureFormatReadable(V.format),v.__typeReadable=LJ.textureTypeReadable(V.type);return v}if(this.readRenderTargetPixels=function(V,v,l,g,m,N0,C0,q0=0){if(!(V&&V.isWebGLRenderTarget)){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L0=b0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&C0!==void 0)L0=L0[C0];if(Array.isArray(L0))L0=L0[0];if(L0){let f0=G0.getBoundFramebuffer(y.READ_FRAMEBUFFER);G0.bindFramebuffer(y.READ_FRAMEBUFFER,L0);try{let m0=V.textures[q0],JJ=m0.format,T0=m0.type;if(V.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+q0);let e0=rZ(m0);if(e0.__formatReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(e0.__typeReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=V.width-g&&(l>=0&&l<=V.height-m))y.readPixels(v,l,g,m,J0.convert(JJ),J0.convert(T0),N0)}finally{G0.bindFramebuffer(y.READ_FRAMEBUFFER,f0)}}},this.readRenderTargetPixelsAsync=async function(V,v,l,g,m,N0,C0,q0=0){if(!(V&&V.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L0=b0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&C0!==void 0)L0=L0[C0];if(Array.isArray(L0))L0=L0[0];if(L0)if(v>=0&&v<=V.width-g&&(l>=0&&l<=V.height-m)){let f0=G0.getBoundFramebuffer(y.READ_FRAMEBUFFER);G0.bindFramebuffer(y.READ_FRAMEBUFFER,L0);let m0=V.textures[q0],JJ=m0.format,T0=m0.type;if(V.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+q0);let e0=rZ(m0);if(e0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(e0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let MJ=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,MJ),y.bufferData(y.PIXEL_PACK_BUFFER,N0.byteLength,y.STREAM_READ),y.readPixels(v,l,g,m,J0.convert(JJ),J0.convert(T0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),G0.bindFramebuffer(y.READ_FRAMEBUFFER,f0);let FJ=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await TK(y,FJ,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,MJ),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,N0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(MJ),y.deleteSync(FJ),N0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,v=null,l=0){let g=Math.pow(2,-l),m=Math.floor(V.image.width*g),N0=Math.floor(V.image.height*g),C0=v!==null?v.x:0,q0=v!==null?v.y:0;d0.setTexture2D(V,0),G0.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,C0,q0,m,N0),G0.unbindTexture()},this.copyTextureToTexture=function(V,v,l=null,g=null,m=0,N0=0){let C0,q0,L0,f0,m0,JJ,T0,e0,MJ,FJ=V.isCompressedTexture?V.mipmaps[N0]:V.image;if(l!==null)C0=l.max.x-l.min.x,q0=l.max.y-l.min.y,L0=l.isBox3?l.max.z-l.min.z:1,f0=l.min.x,m0=l.min.y,JJ=l.isBox3?l.min.z:0;else{let WJ=Math.pow(2,-m);if(C0=Math.floor(V.width*WJ),q0=Math.floor(V.height*WJ),V.isDataArrayTexture)L0=FJ.depth;else if(V.isData3DTexture)L0=Math.floor(FJ.depth*WJ);else L0=1;f0=0,m0=0,JJ=0}if(g!==null)T0=g.x,e0=g.y,MJ=g.z;else T0=0,e0=0,MJ=0;let EJ=J0.convert(v.format),fJ=J0.convert(v.type),_0;if(v.isData3DTexture)d0.setTexture3D(v,0),_0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)d0.setTexture2DArray(v,0),_0=y.TEXTURE_2D_ARRAY;else d0.setTexture2D(v,0),_0=y.TEXTURE_2D;G0.activeTexture(y.TEXTURE0),G0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),G0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),G0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let nJ=G0.getParameter(y.UNPACK_ROW_LENGTH),HJ=G0.getParameter(y.UNPACK_IMAGE_HEIGHT),K9=G0.getParameter(y.UNPACK_SKIP_PIXELS),hJ=G0.getParameter(y.UNPACK_SKIP_ROWS),e6=G0.getParameter(y.UNPACK_SKIP_IMAGES);G0.pixelStorei(y.UNPACK_ROW_LENGTH,FJ.width),G0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,FJ.height),G0.pixelStorei(y.UNPACK_SKIP_PIXELS,f0),G0.pixelStorei(y.UNPACK_SKIP_ROWS,m0),G0.pixelStorei(y.UNPACK_SKIP_IMAGES,JJ);let l8=V.isDataArrayTexture||V.isData3DTexture,H9=v.isDataArrayTexture||v.isData3DTexture;if(V.isDepthTexture){let WJ=b0.get(V),SJ=b0.get(v),E8=b0.get(WJ.__renderTarget),OJ=b0.get(SJ.__renderTarget);G0.bindFramebuffer(y.READ_FRAMEBUFFER,E8.__webglFramebuffer),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,OJ.__webglFramebuffer);for(let PJ=0;PJ<L0;PJ++){if(l8)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,b0.get(V).__webglTexture,m,JJ+PJ),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,b0.get(v).__webglTexture,N0,MJ+PJ);y.blitFramebuffer(f0,m0,f0+C0,m0+q0,T0,e0,T0+C0,e0+q0,y.DEPTH_BUFFER_BIT,y.NEAREST)}G0.bindFramebuffer(y.READ_FRAMEBUFFER,null),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(m!==0||V.isRenderTargetTexture||b0.has(V)){let WJ=b0.get(V),SJ=b0.get(v);G0.bindFramebuffer(y.READ_FRAMEBUFFER,h),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,f);for(let E8=0;E8<L0;E8++){if(l8)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,WJ.__webglTexture,m,JJ+E8);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,WJ.__webglTexture,m);if(H9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,SJ.__webglTexture,N0,MJ+E8);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,SJ.__webglTexture,N0);if(m!==0)y.blitFramebuffer(f0,m0,f0+C0,m0+q0,T0,e0,T0+C0,e0+q0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(H9)y.copyTexSubImage3D(_0,N0,T0,e0,MJ+E8,f0,m0,C0,q0);else y.copyTexSubImage2D(_0,N0,T0,e0,f0,m0,C0,q0)}G0.bindFramebuffer(y.READ_FRAMEBUFFER,null),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(H9)if(V.isDataTexture||V.isData3DTexture)y.texSubImage3D(_0,N0,T0,e0,MJ,C0,q0,L0,EJ,fJ,FJ.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(_0,N0,T0,e0,MJ,FJ.width,FJ.height,L0,EJ,FJ.data);else y.texSubImage3D(_0,N0,T0,e0,MJ,C0,q0,L0,EJ,fJ,FJ);else if(V.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,N0,T0,e0,C0,q0,EJ,fJ,FJ.data);else if(V.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,N0,T0,e0,FJ.width,FJ.height,EJ,FJ.data);else y.texSubImage2D(y.TEXTURE_2D,N0,T0,e0,C0,q0,EJ,fJ,FJ);if(G0.pixelStorei(y.UNPACK_ROW_LENGTH,nJ),G0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,HJ),G0.pixelStorei(y.UNPACK_SKIP_PIXELS,K9),G0.pixelStorei(y.UNPACK_SKIP_ROWS,hJ),G0.pixelStorei(y.UNPACK_SKIP_IMAGES,e6),N0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(_0);G0.unbindTexture()},this.initRenderTarget=function(V){if(b0.get(V).__webglFramebuffer===void 0)d0.setupRenderTarget(V)},this.initTexture=function(V){if(V.isCubeTexture)d0.setTextureCube(V,0);else if(V.isData3DTexture)d0.setTexture3D(V,0);else if(V.isDataArrayTexture||V.isCompressedArrayTexture)d0.setTexture2DArray(V,0);else d0.setTexture2D(V,0);G0.unbindTexture()},this.resetState=function(){u=0,d=0,x=null,G0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=QJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=QJ._getUnpackColorSpace()}}var wH="1.3.32";function fH(J,Q,$){return Math.max(J,Math.min(Q,$))}function VN(J,Q,$){return(1-$)*J+$*Q}function BN(J,Q,$,Z){return VN(J,Q,1-Math.exp(-$*Z))}function SH(J,Q){return(J%Q+Q)%Q}var kN=0.05,zN=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(J){if(!this.isRunning)return;let Q=!1;if(this.duration&&this.easing){this.currentTime+=J;let $=fH(0,this.currentTime/this.duration,1);Q=$>=1;let Z=Q?1:this.easing($);this.value=this.from+(this.to-this.from)*Z}else if(this.lerp){if(this.value=BN(this.value,this.to,this.lerp*60,J),Math.abs(this.to-this.value)<kN)this.value=this.to,Q=!0}else this.value=this.to,Q=!0;if(Q)this.stop();this.onUpdate?.(this.value,Q)}stop(){this.isRunning=!1}fromTo(J,Q,{lerp:$,duration:Z,easing:W,onStart:K,onUpdate:H}){this.from=this.value=J,this.to=Q,this.lerp=$,this.duration=Z,this.easing=W,this.currentTime=0,this.isRunning=!0,K?.(),this.onUpdate=H}};function IN(J,Q){let $;return function(...Z){clearTimeout($),$=setTimeout(()=>{$=void 0,J.apply(this,Z)},Q)}}var PN=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(J,Q,{autoResize:$=!0,debounce:Z=250}={}){if(this.wrapper=J,this.content=Q,$){if(this.debouncedResize=IN(this.resize,Z),this.wrapper instanceof Window)window.addEventListener("resize",this.debouncedResize);else this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper);this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){if(this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize)window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{if(this.wrapper instanceof Window)this.width=window.innerWidth,this.height=window.innerHeight;else this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight};onContentResize=()=>{if(this.wrapper instanceof Window)this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth;else this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},hH=class{events={};emit(J,...Q){let $=this.events[J]||[];for(let Z=0,W=$.length;Z<W;Z++)$[Z]?.(...Q)}on(J,Q){if(this.events[J])this.events[J].push(Q);else this.events[J]=[Q];return()=>{this.events[J]=this.events[J]?.filter(($)=>Q!==$)}}off(J,Q){this.events[J]=this.events[J]?.filter(($)=>Q!==$)}destroy(){this.events={}}},jH=40,CN=0.875,_N=new Set(["button","checkbox","image","reset","submit"]);function AN(J,Q){if(!(J instanceof HTMLElement))return!1;if(J.matches("button, summary")||J instanceof HTMLInputElement&&_N.has(J.type))return Q===" ";return J.isContentEditable||J.matches("input, textarea, select, video, audio, embed, object")||J.localName.includes("-")&&!J.shadowRoot}function TN({key:J,shiftKey:Q},$,Z,W){if(Q&&J!==" ")return;let K=$*CN;if(J==="ArrowUp")return{deltaX:0,deltaY:-40};if(J==="ArrowDown")return{deltaX:0,deltaY:jH};if(J==="ArrowLeft")return{deltaX:-40,deltaY:0};if(J==="ArrowRight")return{deltaX:jH,deltaY:0};if(J==="PageUp")return{deltaX:0,deltaY:-K};if(J==="PageDown")return{deltaX:0,deltaY:K};if(J===" ")return{deltaX:0,deltaY:Q?-K:K};if(J==="Home")return{deltaX:0,deltaY:-Z};if(J==="End")return{deltaX:0,deltaY:W-Z}}var wN=16.666666666666668,J9={passive:!1};function vH(J,Q){if(J===1)return wN;if(J===2)return Q;return 1}var SN=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new hH;constructor(J,Q={wheelMultiplier:1,touchMultiplier:1}){this.element=J,this.options=Q,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,J9),this.element.addEventListener("touchstart",this.onTouchStart,J9),this.element.addEventListener("touchmove",this.onTouchMove,J9),this.element.addEventListener("touchend",this.onTouchEnd,J9)}on(J,Q){return this.emitter.on(J,Q)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,J9),this.element.removeEventListener("touchstart",this.onTouchStart,J9),this.element.removeEventListener("touchmove",this.onTouchMove,J9),this.element.removeEventListener("touchend",this.onTouchEnd,J9)}onTouchStart=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:J})};onTouchMove=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J,Z=-(Q-this.touchStart.x)*this.options.touchMultiplier,W=-($-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:Z,y:W},this.emitter.emit("scroll",{deltaX:Z,deltaY:W,event:J})};onTouchEnd=(J)=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:J})};onWheel=(J)=>{let{deltaMode:Q}=J,{deltaX:$,deltaY:Z}=J,W=vH(Q,this.window.width),K=vH(Q,this.window.height);$*=W,Z*=K,$*=this.options.wheelMultiplier,Z*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:$,deltaY:Z,event:J})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},yH=(J)=>Math.min(1,1.001-2**(-10*J)),u6=new WeakMap,xH=class J{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new zN;emitter=new hH;dimensions;virtualScroll;static get(Q){return u6.get(Q)}constructor({wrapper:Q=window,content:$=document.documentElement,eventsTarget:Z=Q,smoothWheel:W=!0,syncTouch:K=!1,syncTouchLerp:H=0.075,touchInertiaExponent:U=1.7,duration:Y,easing:X,lerp:G=0.1,infinite:N=!1,orientation:E="vertical",gestureOrientation:q=E==="horizontal"?"both":"vertical",touchMultiplier:R=1,wheelMultiplier:L=1,autoResize:D=!0,prevent:O,virtualScroll:I,overscroll:z=!0,autoRaf:B=!1,anchors:C=!1,autoToggle:P=!1,allowNestedScroll:F=!1,__experimental__naiveDimensions:k=!1,naiveDimensions:T=k,stopInertiaOnNavigate:w=!1,respectReducedMotion:S=!0,smoothKeyboard:p=!1}={}){if(window.lenisVersion=wH,!window.lenis)window.lenis={};if(window.lenis.version=wH,E==="horizontal")window.lenis.horizontal=!0;if(K===!0)window.lenis.touch=!0;if(this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),!Q||Q===document.documentElement)Q=window;if(typeof Y==="number"&&typeof X!=="function")X=yH;else if(typeof X==="function"&&typeof Y!=="number")Y=1;if(this.options={wrapper:Q,content:$,eventsTarget:Z,smoothWheel:W,syncTouch:K,syncTouchLerp:H,touchInertiaExponent:U,duration:Y,easing:X,lerp:G,infinite:N,gestureOrientation:q,orientation:E,touchMultiplier:R,wheelMultiplier:L,autoResize:D,prevent:O,virtualScroll:I,overscroll:z,autoRaf:B,anchors:C,autoToggle:P,allowNestedScroll:F,naiveDimensions:T,stopInertiaOnNavigate:w,respectReducedMotion:S,smoothKeyboard:p},this.dimensions=new PN(Q,$,{autoResize:D}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.addEventListener("click",this.onClick);if(this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new SN(Z,{touchMultiplier:R,wheelMultiplier:L}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard)window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd);u6.set(this.rootElement,this)}destroy(){for(let Q of this.nestedInstances)Q.destroy();if(this.nestedInstances.clear(),u6.get(this.rootElement)===this)u6.delete(this.rootElement);if(this.emitter.destroy(),this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.removeEventListener("click",this.onClick);if(this.options.smoothKeyboard)window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.rootElement.removeEventListener("transitionend",this.onTransitionEnd);if(this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId)cancelAnimationFrame(this._rafId)}on(Q,$){return this.emitter.on(Q,$)}off(Q,$){return this.emitter.off(Q,$)}onScrollEnd=(Q)=>{if(!(Q instanceof CustomEvent)){if(this.isScrolling==="smooth"||this.isScrolling===!1)Q.stopPropagation()}};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let Q=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[Q]}checkOverflow(){if(["hidden","clip"].includes(this.overflow))this.internalStop();else this.internalStart()}onTransitionEnd=(Q)=>{if(Q.propertyName?.includes("overflow")&&Q.target===this.rootElement)this.checkOverflow()};setScroll(Q){if(this.isHorizontal)this.options.wrapper.scrollTo({left:Q,behavior:"instant"});else this.options.wrapper.scrollTo({top:Q,behavior:"instant"})}onClick=(Q)=>{let $=Q.composedPath().flatMap((W)=>{if(!(W instanceof HTMLAnchorElement&&W.href))return[];try{return[new URL(W.href)]}catch{return[]}}),Z=new URL(window.location.href);if(this.options.anchors){let W=$.find((K)=>Z.host===K.host&&Z.pathname===K.pathname&&K.hash);if(W){let K=typeof this.options.anchors==="object"&&this.options.anchors?this.options.anchors:void 0,{hash:H}=W,U=document.getElementById(H.slice(1))?H:H.replace(/(?:%[\da-f]{2})+/gi,(Y)=>{try{return decodeURIComponent(Y)}catch{return Y}});this.scrollTo(U,K);return}}if(this.options.stopInertiaOnNavigate){if($.some((W)=>Z.host===W.host&&Z.pathname!==W.pathname)){this.internalReset();return}}};onPointerDown=(Q)=>{if(Q.button===1)this.internalReset()};onPress=(Q)=>{if(Q.target instanceof Node)this._pressedNode=new WeakRef(Q.target)};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=(Q)=>{if(Q.defaultPrevented||Q.isComposing||Q.ctrlKey||Q.altKey||Q.metaKey)return;let $=Q.composedPath();if(AN($[0],Q.key))return;let Z=this._pressedNode?.deref();if($[0]===document.body&&Z?.isConnected){$=[];for(let K=Z;K;K=K.parentNode??K.host??null)$.push(K)}if(!$.includes(this.rootElement))return;if(this.prefersReducedMotion)return;let W=TN(Q,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?SH(this.targetScroll,this.limit):this.targetScroll,this.limit);if(!W)return;this.onVirtualScroll({...W,event:Q},$)};isTouchOnSelectionHandle(Q){let $=window.getSelection();if(!$||$.isCollapsed||$.rangeCount===0)return!1;let Z=Q.targetTouches[0]??Q.changedTouches[0];if(!Z)return!1;let W=$.getRangeAt(0).getClientRects();if(W.length===0)return!1;let K=W[0],H=W[W.length-1],U=40,Y=Math.hypot(Z.clientX-K.left,Z.clientY-K.top)<=U,X=Math.hypot(Z.clientX-H.right,Z.clientY-H.bottom)<=U;return Y||X}onVirtualScroll=(Q,$=Q.event.composedPath())=>{if(typeof this.options.virtualScroll==="function"&&this.options.virtualScroll(Q)===!1)return;let{deltaX:Z,deltaY:W,event:K}=Q;if(this.emitter.emit("virtual-scroll",{deltaX:Z,deltaY:W,event:K}),K.ctrlKey)return;if(K.lenisStopPropagation)return;let H=K.type.includes("touch"),U=K.type.includes("wheel"),Y=K.type==="keydown";if(H&&this.isIos){if(K.type==="touchstart")this._isDraggingSelection=this.isTouchOnSelectionHandle(K);if(this._isDraggingSelection){if(K.type==="touchend")this._isDraggingSelection=!1;return}}this.isTouching=K.type==="touchstart"||K.type==="touchmove";let X=Z===0&&W===0;if(this.options.syncTouch&&H&&K.type==="touchstart"&&X&&!this.isStopped&&!this.isLocked){this.internalReset();return}let G=this.options.gestureOrientation==="vertical"&&W===0||this.options.gestureOrientation==="horizontal"&&Z===0,N=this.options.allowNestedScroll==="smooth";if(X)return;if(G&&!N)return;let E=Math.abs(Z)>=Math.abs(W)?"horizontal":"vertical";if(this._adopter&&E!==(this.isHorizontal?"horizontal":"vertical"))return;let q=$.slice(0,$.indexOf(this.rootElement)),R=this.options.prevent,L=(P)=>typeof R==="function"&&R?.(P)||P.hasAttribute?.("data-lenis-prevent")||E==="vertical"&&P.hasAttribute?.("data-lenis-prevent-vertical")||E==="horizontal"&&P.hasAttribute?.("data-lenis-prevent-horizontal")||H&&P.hasAttribute?.("data-lenis-prevent-touch")||U&&P.hasAttribute?.("data-lenis-prevent-wheel")||Y&&P.hasAttribute?.("data-lenis-prevent-keyboard"),D=q.find((P)=>P instanceof HTMLElement&&(L(P)||(this.options.allowNestedScroll||Y)&&this.hasNestedScroll(P,{deltaX:Z,deltaY:W})));if(D){if(N&&(U&&this.options.smoothWheel||H&&this.options.syncTouch)&&!q.slice(q.indexOf(D)).some((P)=>P instanceof HTMLElement&&L(P))&&this.isNestedAdoptable(D))this.adoptNestedScroller(D,Q);return}if(G)return;let O=this.options.syncTouch&&H||this.options.smoothWheel&&U||Y,I=!O&&K.type==="touchmove"&&!K.cancelable;if(this.isStopped||this.isLocked&&!I){if(K.cancelable)K.preventDefault();return}if(!O){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),K.lenisStopPropagation=!0;return}let z=W;if(this.options.gestureOrientation==="both")z=Math.abs(W)>Math.abs(Z)?W:Z;else if(this.options.gestureOrientation==="horizontal")z=Z;if(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?z:W)>0||this.animatedScroll===this.limit&&(this._adopter?z:W)<0))K.lenisStopPropagation=!0;if(K.cancelable)K.preventDefault();let B=H&&this.options.syncTouch,C=H&&K.type==="touchend";if(C)z=Math.sign(z)*Math.abs(this.velocity)**this.options.touchInertiaExponent;this.scrollTo(this.targetScroll+z,{programmatic:!1,...B?{lerp:C?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let Q=this.animatedScroll;if(this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-Q,this.direction=Math.sign(this.animatedScroll-Q),!this.isStopped)this.isScrolling="native";this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout);this._resetVelocityTimeout=setTimeout(()=>{if(this._resetVelocityTimeout=null,this.isScrolling==="smooth")return;if(this.isScrolling===!1&&this.velocity===0)return;this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(!this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}internalStart(){if(!this.isStopped)return;this.internalReset(),this.isStopped=!1,this.emit()}stop(){if(this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}internalStop(){if(this.isStopped)return;this.internalReset(),this.isStopped=!0,this.emit()}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=(Q)=>{let $=this.time||Q;if(this.time=Q,this.animate.advance((Q-$)*0.001),this.nestedInstances.size>0){for(let Z of this.nestedInstances)Z.time=$,Z.raf(Q);if(++this._nestedSweepFrame>=60)this._nestedSweepFrame=0,this.sweepNestedInstances()}if(this.options.autoRaf)this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null};get isAnimating(){if(this.animate.isRunning)return!0;for(let Q of this.nestedInstances)if(Q.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();if(!this.options.autoRaf||this._rafId!==null)return;this._rafId=requestAnimationFrame((Q)=>{this.time=Q-16.666666666666668,this.raf(Q)})}scrollTo(Q,{offset:$=0,immediate:Z=!1,lock:W=!1,programmatic:K=!0,lerp:H=K?this.options.lerp:void 0,duration:U=K?this.options.duration:void 0,easing:Y=K?this.options.easing:void 0,onStart:X,onComplete:G,force:N=!1,userData:E}={}){if(this.prefersReducedMotion)if(K)Z=!0;else H=1,U=void 0,Y=void 0;if((this.isStopped||this._isLocked)&&!N)return;let q=Q,R=$;if(typeof q==="string"&&["top","left","start","#"].includes(q))q=0;else if(typeof q==="string"&&["bottom","right","end"].includes(q))q=this.limit;else{let L=null;if(typeof q==="string"){if(L=q.startsWith("#")?document.getElementById(q.slice(1)):document.querySelector(q),!L)if(q==="#top")q=0;else console.warn("Lenis: Target not found",q)}else if(q instanceof Element)L=q;if(L){if(this.options.wrapper!==window){let C=this.rootElement.getBoundingClientRect();R-=this.isHorizontal?C.left:C.top}let D=L.getBoundingClientRect(),O=getComputedStyle(L),I=this.isHorizontal?Number.parseFloat(O.scrollMarginLeft):Number.parseFloat(O.scrollMarginTop),z=getComputedStyle(this.rootElement),B=this.isHorizontal?Number.parseFloat(z.scrollPaddingLeft):Number.parseFloat(z.scrollPaddingTop);q=(this.isHorizontal?D.left:D.top)+this.animatedScroll-(Number.isNaN(I)?0:I)-(Number.isNaN(B)?0:B)}}if(typeof q!=="number")return;if(q+=R,this.options.infinite){if(K){this.targetScroll=this.animatedScroll=this.scroll;let L=q-this.animatedScroll;if(L>this.limit/2)q-=this.limit;else if(L<-this.limit/2)q+=this.limit}}else q=fH(0,q,this.limit);if(q===this.targetScroll){X?.(this),G?.(this);return}if(this.userData=E??{},Z){this.animatedScroll=this.targetScroll=q,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}if(!K)this.targetScroll=q;if(typeof U==="number"&&typeof Y!=="function")Y=yH;else if(typeof Y==="function"&&typeof U!=="number")U=1;this.animate.fromTo(this.animatedScroll,q,{duration:U,easing:Y,lerp:H,onStart:()=>{if(W)this.isLocked=!0;this.isScrolling="smooth",X?.(this)},onUpdate:(L,D)=>{if(this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=L-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=L,this.setScroll(this.scroll),K)this.targetScroll=L;if(!D)this.emit();if(D)this.internalReset(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent()}}),this.startRaf()}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let Q of this.nestedInstances)if(!Q.rootElement.isConnected)this.nestedInstances.delete(Q),Q.destroy()}isNestedAdoptable(Q){if(u6.has(Q))return!1;if(Q instanceof HTMLInputElement||Q instanceof HTMLTextAreaElement||Q instanceof HTMLSelectElement||Q.isContentEditable)return!1;return!0}adoptNestedScroller(Q,$){let Z=getComputedStyle(Q),W=["auto","overlay","scroll"].includes(Z.overflowX)&&Q.scrollWidth>Q.clientWidth,K=["auto","overlay","scroll"].includes(Z.overflowY)&&Q.scrollHeight>Q.clientHeight,H=W&&!K?"horizontal":"vertical",U=window.lenis?.horizontal,Y=new J({wrapper:Q,content:Q.firstElementChild??Q,eventsTarget:Q,orientation:H,gestureOrientation:H,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});if(Y._adopter=this,window.lenis)window.lenis.horizontal=U;if(this.nestedInstances.add(Y),$.event.type.includes("touch"))Y.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,Y.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,Y.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,Y.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y;Y.onVirtualScroll($)}hasNestedScroll(Q,{deltaX:$,deltaY:Z}){let W=Date.now();if(!Q._lenis)Q._lenis={};let K=Q._lenis,H,U,Y,X,G,N,E,q,R,L;if(W-(K.time??0)>2000){K.time=Date.now();let F=window.getComputedStyle(Q);if(K.computedStyle=F,H=["auto","overlay","scroll"].includes(F.overflowX),U=["auto","overlay","scroll"].includes(F.overflowY),G=["auto"].includes(F.overscrollBehaviorX),N=["auto"].includes(F.overscrollBehaviorY),K.hasOverflowX=H,K.hasOverflowY=U,!(H||U))return!1;E=Q.scrollWidth,q=Q.scrollHeight,R=Q.clientWidth,L=Q.clientHeight,Y=E>R,X=q>L,K.isScrollableX=Y,K.isScrollableY=X,K.scrollWidth=E,K.scrollHeight=q,K.clientWidth=R,K.clientHeight=L,K.hasOverscrollBehaviorX=G,K.hasOverscrollBehaviorY=N}else Y=K.isScrollableX,X=K.isScrollableY,H=K.hasOverflowX,U=K.hasOverflowY,E=K.scrollWidth,q=K.scrollHeight,R=K.clientWidth,L=K.clientHeight,G=K.hasOverscrollBehaviorX,N=K.hasOverscrollBehaviorY;if(!(H&&Y||U&&X))return!1;let D=Math.abs($)>=Math.abs(Z)?"horizontal":"vertical",O,I,z,B,C,P;if(D==="horizontal")O=Math.round(Q.scrollLeft),I=E-R,z=$,B=H,C=Y,P=G;else if(D==="vertical")O=Math.round(Q.scrollTop),I=q-L,z=Z,B=U,C=X,P=N;else return!1;if(!P&&(O>=I||O<=0))return!0;return(z>0?O<I:O>0)&&B&&C}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){if(this.options.naiveDimensions){if(this.isHorizontal)return this.rootElement.scrollWidth-this.rootElement.clientWidth;return this.rootElement.scrollHeight-this.rootElement.clientHeight}return this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let Q=this.options.wrapper;return this.isHorizontal?Q.scrollX??Q.scrollLeft:Q.scrollY??Q.scrollTop}get scroll(){return this.options.infinite?SH(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(Q){if(this._isScrolling!==Q)this._isScrolling=Q,this.updateClassName()}get isStopped(){return this._isStopped}set isStopped(Q){if(this._isStopped!==Q)this._isStopped=Q,this.updateClassName()}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(Q){if(this._isLocked!==Q)this._isLocked=Q,this.updateClassName()}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let Q="lenis";if(this.options.autoToggle)Q+=" lenis-autoToggle";if(this.isStopped)Q+=" lenis-stopped";if(this.isLocked)Q+=" lenis-locked";if(this.isScrolling)Q+=" lenis-scrolling";if(this.isScrolling==="smooth")Q+=" lenis-smooth";return Q}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach((Q)=>{this.rootElement.classList.add(Q)})}cleanUpClassName(){for(let Q of Array.from(this.rootElement.classList))if(Q==="lenis"||Q.startsWith("lenis-"))this.rootElement.classList.remove(Q)}};var pH=(J,Q=400)=>`${Q} ${J}px -apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, "Segoe UI", system-ui, sans-serif`;var C9=(J)=>1-(1-J)**3,c6=(J,Q,$)=>Math.min(1,Math.max(0,(J-Q)/($-Q)));function wJ(J,Q,$,Z,W,K="rgba(244,248,255,.96)",H=400,U="left"){J.font=pH(W,H),J.fillStyle=K,J.textAlign=U,J.textBaseline="alphabetic",J.letterSpacing=W>26?"-0.02em":"-0.008em",J.fillText(Q,$,Z)}function P9(J,Q,$,Z,W,K,H){J.fillStyle=H,J.beginPath(),J.roundRect(Q,$,Z,W,K),J.fill()}function bH(J,Q,$,Z,W){if(W<=0)return;J.save(),J.globalAlpha*=Math.min(1,W*2),J.strokeStyle="rgb(110,242,178)",J.lineWidth=Z*0.17,J.lineCap=J.lineJoin="round";let K=[[0,0.5],[0.36,0.84],[1,0.1]],H=1.44,U=C9(W)*H;J.beginPath(),J.moveTo(Q,$+K[0][1]*Z);let Y=Math.min(1,U/0.5),X=c6(U,0.5,H);if(J.lineTo(Q+K[1][0]*Z*Y,$+(K[0][1]+(K[1][1]-K[0][1])*Y)*Z),X>0)J.lineTo(Q+(K[1][0]+(K[2][0]-K[1][0])*X)*Z,$+(K[1][1]+(K[2][1]-K[1][1])*X)*Z);J.stroke(),J.restore()}function EQ(J,Q,$,Z){if(wJ(J,$,40,66,30,"rgba(244,248,255,.96)",620),Z)wJ(J,Z,Q-40,66,25,"rgba(214,226,250,.62)",400,"right")}var gH=(J,Q)=>J.slice(0,Math.round(J.length*Math.min(1,Q))),mH={web:{size:[840,580],at:[[0.3,0.43],[0.16,0.43]],draw(J,Q,$,[Z=0,W=0]){EQ(J,Q,"Browser"),P9(J,40,96,Q-80,62,31,"rgba(255,255,255,.075)"),wJ(J,gH("Flights to Paris, 3 March",Z*1.7),68,136,26,Z>0?"rgba(244,248,255,.96)":"rgba(214,226,250,.38)"),[["9:40","11:55","Air France"],["14:15","16:30","Air France"],["18:05","20:20","Air France"]].forEach(([K,H,U],Y)=>{let X=C9(c6(Z,0.42+Y*0.13,0.74+Y*0.13)),G=184+Y*122,N=Y===0?C9(W):0;if(X<=0)return;if(J.save(),J.globalAlpha=X*(Y?1-0.5*C9(W):1),J.translate(0,(1-X)*22),P9(J,40,G,Q-80,106,22,`rgba(${255-115*N},${255-51*N},255,${0.05+0.13*N})`),wJ(J,K,70,G+66,38,"rgba(244,248,255,.96)",600),wJ(J,H,330,G+66,38,"rgba(244,248,255,.96)",600),J.strokeStyle="rgba(214,226,250,.38)",J.lineWidth=3,J.beginPath(),J.moveTo(192,G+53),J.lineTo(300,G+53),J.stroke(),wJ(J,U,Q-70-54*N,G+64,26,"rgba(214,226,250,.62)",400,"right"),!Y)bH(J,Q-104,G+38,30,W);J.restore()})}},calendar:{size:[880,620],at:[[0.18,0.52],[0.18,0.74],[0.86,0.8]],draw(J,Q,$,[Z=0,W=0,K=0]){EQ(J,Q,"Calendar","March");let H=40,U=(Q-80)/5;["Wed 3","Thu 4","Fri 5","Sat 6","Sun 7"].forEach((X,G)=>{if(wJ(J,X,H+G*U+6,128,24,G===0||G===4?"rgba(244,248,255,.96)":"rgba(214,226,250,.62)",G===0||G===4?600:400),J.fillStyle="rgba(255,255,255,.075)",G)J.fillRect(H+G*U-5,150,2,$-190)});for(let X=0;X<4;X++)J.fillStyle="rgba(255,255,255,.05)",J.fillRect(H,200+X*104,Q-80,2);let Y=(X,G,N,E,q,R,L)=>{let D=C9(c6(X,0,0.7));if(D<=0)return;J.save(),J.globalAlpha=D;let O=H+G*U,I=U-14;J.translate(O+I/2,N+E/2),J.scale(0.9+0.1*D,0.9+0.1*D),J.translate(-I/2,-E/2),P9(J,0,0,I,E,14,`rgba(${L},.24)`),P9(J,0,0,6,E,3,`rgb(${L})`),q.forEach((z,B)=>wJ(J,z,18,34+B*29,24,"rgba(244,248,255,.96)",600)),wJ(J,R,18,34+q.length*29+2,22,`rgba(${L},1)`),J.restore()};Y(Z,0,176,112,["Flight","to Paris"],"9:40","140,204,255"),Y(W,0,352,112,["Check in","at hotel"],"15:00","184,168,255"),Y(K,4,440,112,["Flight","home"],"18:20","140,204,255")}},notes:{size:[600,640],at:[[0.4,0.55]],draw(J,Q,$,[Z=0]){EQ(J,Q,"Notes");let W=["Paris, 3 to 7 March","Flight at 9:40, lands 11:55","Hotel from 15:00","Home on the 7th at 18:20"],K=Z*1.12*W.join("").length;if(W.forEach((H,U)=>{let Y=H.slice(0,Math.max(0,Math.round(K)));if(K-=H.length,!U){wJ(J,Y,40,164,40,"rgba(244,248,255,.96)",650);return}if(Y)J.fillStyle="rgb(255,207,112)",J.beginPath(),J.arc(50,232+(U-1)*66,5,0,7),J.fill();wJ(J,Y,72,242+(U-1)*66,29,"rgba(214,226,250,.62)")}),Z<=0)wJ(J,"New note",40,164,40,"rgba(214,226,250,.38)",650)}},reminders:{size:[700,390],at:[[0.12,0.43],[0.12,0.76]],draw(J,Q,$,Z){EQ(J,Q,"Reminders","2 March"),[["Pack for Paris","18:00"],["Print the tickets","19:00"]].forEach(([W,K],H)=>{let U=C9(c6(Z[H]??0,0,0.7)),Y=168+H*126;if(J.strokeStyle=U>0?`rgba(255,190,98,${0.35+0.65*U})`:"rgba(255,255,255,.16)",J.lineWidth=4,J.beginPath(),J.arc(62,Y-2,19,0,7),J.stroke(),U<=0){P9(J,104,Y-16,300-H*40,26,13,"rgba(255,255,255,.05)");return}J.save(),J.globalAlpha=U,J.translate((1-U)*18,0),wJ(J,W,104,Y-2,33,"rgba(244,248,255,.96)",560),wJ(J,"Remind me at "+K,104,Y+36,25,"rgb(255,196,112)"),J.restore()})}},whatsapp:{size:[660,780],at:[[0.42,0.91],[0.62,0.6]],draw(J,Q,$,[Z=0,W=0]){J.fillStyle="rgba(140,204,255,.30)",J.beginPath(),J.arc(74,66,34,0,7),J.fill(),wJ(J,"M",74,78,34,"rgba(244,248,255,.96)",600,"center"),wJ(J,"Maya",128,62,32,"rgba(244,248,255,.96)",620),wJ(J,"WhatsApp",128,95,23,"rgba(214,226,250,.62)"),J.fillStyle="rgba(255,255,255,.07)",J.fillRect(0,126,Q,2);let K=(Y,X,G,N)=>{let E=C9(Math.min(1,N));if(E<=0)return;J.font=pH(30),J.letterSpacing="-0.008em";let q=Math.max(...Y.map((D)=>J.measureText(D).width))+52,R=34+Y.length*40,L=G?Q-36-q:36;J.save(),J.globalAlpha=E,J.translate(G?L+q:L,X+R),J.scale(0.92+0.08*E,0.92+0.08*E),J.translate(G?-q:0,-R),P9(J,0,0,q,R,26,G?"rgba(64,190,132,.42)":"rgba(255,255,255,.10)"),Y.forEach((D,O)=>wJ(J,D,26,49+O*40,30)),J.restore()};if(K(["Which flight did you take?"],170,!1,1),K(["And when do you land?"],262,!1,1),K(["I land in Paris on","3 March at 11:55"],380,!0,W),W>0.6)bH(J,Q-74,512,24,c6(W,0.6,1));P9(J,36,$-124,Q-72,88,34,"rgba(255,255,255,.075)");let H="I land in Paris on 3 March at 11:55",U=W>0?"":gH(H,Z);wJ(J,U||"Message",66,$-70,29,U?"rgba(244,248,255,.96)":"rgba(214,226,250,.38)")}}};var jZ="float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }",vZ="float grain(vec2 c){ return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453) - .5; }",n6="varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",s6=`
#include <colorspace_fragment>
`;function dH(J,Q,$,Z){return new lJ({transparent:!0,depthWrite:!1,uniforms:{map:{value:J},behind:{value:null},whole:{value:new $0(1,1)},plain:{value:0},size:{value:new $0(Q,$)},round:{value:Z},star:{value:new j(0,-9,0)},light:{value:new h0(0.55,0.8,1)},glow:{value:0},seen:{value:1},dim:{value:0}},vertexShader:n6,fragmentShader:`uniform sampler2D map, behind; uniform vec2 size, whole; uniform float round, glow, seen, dim, plain; uniform vec3 star, light; varying vec2 at; varying vec3 place; ${jZ} ${vZ}
      vec3 blurred(vec2 uv, float lod){
        vec2 one = exp2(lod) / whole * .75; vec3 c = textureLod(behind, uv, lod).rgb * 4.;
        c += (textureLod(behind, uv + one * vec2(1.6, .7), lod).rgb + textureLod(behind, uv + one * vec2(-1.6, -.7), lod).rgb + textureLod(behind, uv + one * vec2(.7, -1.6), lod).rgb + textureLod(behind, uv + one * vec2(-.7, 1.6), lod).rgb) * 2.;
        c += textureLod(behind, uv + one * vec2(2.6, -2.2), lod).rgb + textureLod(behind, uv + one * vec2(-2.6, 2.2), lod).rgb + textureLod(behind, uv + one * vec2(2.2, 2.6), lod).rgb + textureLod(behind, uv + one * vec2(-2.2, -2.6), lod).rgb;
        return c / 16.;
      }
      void main(){
        vec2 p = (at - .5) * size; float d = box(p, size * .5, round), px = fwidth(d), inside = 1. - smoothstep(-px, px * .2, d);
        vec4 t = texture2D(map, at);
        float far = distance(place, star), near = exp(-far * far * 1.5) * glow, wide = exp(-far * 1.15) * glow;
        vec3 c = vec3(.03, .035, .045);
        if (plain < .5) {
          vec2 way = normalize(vec2(dFdx(d), dFdy(d)) + 1e-6), uv = gl_FragCoord.xy / whole; float bend = pow(smoothstep(-.085, 0., d), 2.4);
          c = blurred(uv - way * bend * vec2(.030, .046), 3.5 - bend * 2.1);
          #ifdef TONE_MAPPING
          c = toneMapping(c);
          #endif
          // Smoked: darker below, so that the words stay easy to read.
          float grey = dot(c, vec3(.3, .55, .15)); c = mix(vec3(grey), c, 1.25) * mix(.30, .46, at.y) + mix(vec3(.010, .012, .017), vec3(.026, .030, .040), at.y);
          c *= 1. + bend * 1.1;
        }
        c += light * (near * .17 + wide * .045);
        c = mix(c, t.rgb, t.a * (1. - dim));
        float line = smoothstep(px * 2.2, 0., abs(d + px * 1.05)), rim = .07 + .50 * pow(at.y, 2.6) * (.55 + .45 * (1. - at.x)) + .16 * smoothstep(.4, 0., at.y) * at.x;
        c = mix(c, vec3(.86, .91, 1.), line * rim * .8);
        c += light * line * (near * 2.6 + wide * .9) + light * exp(d * 26.) * (near * .5 + wide * .13);
        c += grain(gl_FragCoord.xy) / 255.;
        gl_FragColor = vec4(c, inside * seen); ${s6}
      }`})}function i6(J,Q,$,Z,W=0.8){let K=new kJ(new _J(J+Z*2,Q+Z*2),new lJ({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{size:{value:new $0(J,Q)},spread:{value:Z},round:{value:$},dark:{value:W}},vertexShader:n6,fragmentShader:`uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${jZ}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`}));return K.rotation.x=-Math.PI/2,K.position.y=0.003,K.renderOrder=-1,K}function yZ(J,Q,$){return new lJ({toneMapped:!1,transparent:!0,uniforms:{a:{value:null},b:{value:null},mixed:{value:0},lit:{value:0},size:{value:new $0(J,Q)},round:{value:$},eye:{value:0}},vertexShader:n6,fragmentShader:`uniform sampler2D a, b; uniform float mixed, lit, round, eye; uniform vec2 size; varying vec2 at; varying vec3 place; ${jZ} ${vZ}
      void main(){
        vec2 p = (at - .5) * size; float d = box(p, size * .5, round), px = fwidth(d);
        vec3 c = mix(texture2D(a, at).rgb, texture2D(b, at).rgb, mixed) * lit * 1.12;
        // The window of the room in the glass. It moves with your head.
        float x = at.x * 1.5 - at.y * .55 + eye, s = smoothstep(.62, .66, x) * smoothstep(1.02, .94, x) * smoothstep(.0, .9, at.y) + .45 * smoothstep(1.06, 1.09, x) * smoothstep(1.24, 1.2, x) * smoothstep(.1, 1., at.y);
        c += vec3(.42, .56, .82) * s * .034 + grain(gl_FragCoord.xy) / 255.;
        gl_FragColor = vec4(c, 1. - smoothstep(-px, 0., d)); ${s6}
      }`})}function lH(){return new lJ({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{a:{value:null},b:{value:null},mixed:{value:0},seen:{value:0},press:{value:0}},vertexShader:n6,fragmentShader:`uniform sampler2D a, b; uniform float mixed, seen; varying vec2 at;
      void main(){
        vec4 x = texture2D(a, at), y = texture2D(b, at); x.rgb *= x.a; y.rgb *= y.a;
        // One goes as the other comes: never both half there.
        vec4 c = x * (1. - smoothstep(0., .62, mixed)) + y * smoothstep(.30, 1., mixed); float most = min(1., c.a);
        gl_FragColor = vec4(c.rgb / max(c.a, 1e-4), most * seen); ${s6}
      }`})}function uH(){return new lJ({transparent:!0,depthWrite:!1,depthTest:!1,blending:j7,blendSrc:O6,blendDst:O6,toneMapped:!1,uniforms:{light:{value:new h0(0.55,0.8,1)},energy:{value:0.3},turn:{value:0},time:{value:0},seen:{value:0}},vertexShader:n6,fragmentShader:`uniform vec3 light; uniform float energy, turn, time, seen; varying vec2 at; ${vZ}
      float four(vec2 q, float r){ q = abs(q) / r; float f = pow(q.x + 1e-4, .56) + pow(q.y + 1e-4, .56); return 1. - smoothstep(1. - fwidth(f) * .75, 1. + fwidth(f) * .75, f); }
      void main(){
        vec2 u = (at - .5) * 100.; float r = length(u);
        float h = r / (16. * (.5 + .5 * energy)), halo = h < .4 ? mix(.5, .17, h / .4) : h < 1. ? mix(.17, 0., (h - .4) / .6) : 0.;
        halo = halo * .7 + .15 * exp(-r / 7.) + .035 * exp(-r / 15.);
        float across = exp(-abs(u.y) * 3.2) * pow(max(0., 1. - abs(u.x) / 42.), 2.4), down = exp(-abs(u.x) * 3.2) * pow(max(0., 1. - abs(u.y) / 26.), 2.4);
        vec3 c = light * halo + mix(light, vec3(1.), .3) * (across * .5 + down * .3);
        float turned = atan(u.y, u.x) * 8.276, one = floor(turned + .5), side = abs(turned - one), long_ = 21. * (.5 + .5 * abs(sin(one * 3.1))) * (.45 + .55 * abs(sin(time * 3.4 * (.5 + .5 * abs(sin(one * 3.1))) + one * 2.39))) * (3. + 13. * energy) / 16.;
        float ray = smoothstep(.5, .12, side * (1. + r * .02)) * smoothstep(long_, long_ * .3, r) * smoothstep(1., 4., r);
        c += mix(light, vec3(1.), .4) * ray * .42;
        float a = turn * 1.5708; vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * u;
        c += vec3(1.) * four(q, 3.6 + 2. * energy) + vec3(.4) * exp(-r / 1.6);
        c *= smoothstep(50., 32., r) * seen; c += grain(gl_FragCoord.xy) / 255. * step(.004, c.b);
        gl_FragColor = vec4(max(c, 0.), 1.); ${s6}
      }`})}class fZ{constructor(J=150){this.next=0,this.count=J;let Q=this.geometry=new CJ;for(let[$,Z]of[["position",3],["speed",3],["born",2]])Q.setAttribute($,new tJ(new Float32Array(J*Z).fill($==="born"?-99:0),Z));this.points=new n7(Q,new lJ({transparent:!0,depthWrite:!1,blending:D6,toneMapped:!1,uniforms:{time:{value:0},light:{value:new h0},tall:{value:900}},vertexShader:`attribute vec3 speed; attribute vec2 born; uniform float time, tall; varying float left, kind;
        void main(){ float age = (time - born.x) / (.7 + born.y * 1.1); left = age > 0. && age < 1. ? (1. - age) * (1. - age) : 0.; kind = step(.72, born.y);
          vec3 p = position + speed * age * (1. - .35 * age) - vec3(0., .16 * age * age, 0.); vec4 v = viewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * v; gl_PointSize = left > 0. ? tall / -v.z * mix(.035, .085, kind) : 0.; }`,fragmentShader:`uniform vec3 light; varying float left, kind;
        void main(){ vec2 q = gl_PointCoord * 2. - 1.; vec2 f = pow(abs(q) + 1e-4, vec2(.56)); float a = mix(pow(max(0., 1. - length(q)), 1.7), 1. - smoothstep(.86, 1., f.x + f.y), kind);
          gl_FragColor = vec4(mix(light, vec3(1.), .45), a * left * .9); ${s6} }`})),this.points.frustumCulled=!1}add(J,Q,$=1){let{position:Z,speed:W,born:K}=this.geometry.attributes,H=this.next=(this.next+1)%this.count,U=()=>Math.random()-0.5;Z.setXYZ(H,J.x+U()*0.06,J.y+U()*0.06,J.z+U()*0.06),W.setXYZ(H,U()*0.5*$,U()*0.5*$,U()*0.5*$),K.setXY(H,Q,Math.random());for(let Y of[Z,W,K])Y.needsUpdate=!0}}function cH(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,512,512),Q.fillStyle="#fff";for(let N=0;N<4;N++)for(let E=0;E<4;E++)Q.fillRect(112+N*76,96+E*82,68,74);Q.strokeStyle=Q.fillStyle="rgba(0,0,0,.62)",Q.lineCap="round";let $=7,Z=()=>($=$*16807%2147483647)/2147483647,W=(N,E,q,R,L)=>{let D=N+Math.cos(q)*R,O=E+Math.sin(q)*R;if(Q.lineWidth=L,Q.beginPath(),Q.moveTo(N,E),Q.lineTo(D,O),Q.stroke(),L<1.6)return;for(let I=0;I<4;I++){let z=0.25+Z()*0.65;Q.save(),Q.translate(N+(D-N)*z,E+(O-E)*z),Q.rotate(q+(Z()-0.5)*2.4),Q.beginPath(),Q.ellipse(9,0,10,3.8,0,0,7),Q.fill(),Q.restore()}W(D,O,q+0.1+Z()*0.5,R*0.78,L*0.72),W(D,O,q-0.2-Z()*0.6,R*0.72,L*0.66)};W(436,470,-2.2,86,6),W(430,250,-2.7,62,4.5);let K=Q.getImageData(0,0,512,512),H=512,U=new Float32Array(H*H),Y=new Float32Array(H*H);for(let N=0;N<H*H;N++)U[N]=K.data[N*4];let X=(N,E,q,R,L)=>{for(let D=0;D<H;D++)for(let O=0;O<H;O++){let I=0;for(let z=-L;z<=L;z++)I+=N[Math.min(H-1,Math.max(0,D+R*z))*H+Math.min(H-1,Math.max(0,O+q*z))];E[D*H+O]=I/(2*L+1)}};for(let N of[3,2])X(U,Y,1,0,N),X(Y,U,0,1,N);for(let N=0;N<H*H;N++)K.data[N*4]=K.data[N*4+1]=K.data[N*4+2]=U[N];Q.putImageData(K,0,0);let G=new m8(J);return G.colorSpace=x8,G}function iH(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),K={},H={},U=J[0].morphTargetsRelative,Y=new CJ;Y.morphTargetsRelative=U;let X=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,q=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let R in N.attributes){if(!Z.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+R+'" attribute exists among all geometries, or in none of them.'),null;if(K[R]===void 0)K[R]=[];K[R].push(N.attributes[R]),E++}if(E!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(U!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let R in N.morphAttributes){if(!W.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[R].length!==J[0].morphAttributes[R].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+R+'" morph attribute.'),null;if(H[R]===void 0)H[R]=[];H[R].push(N.morphAttributes[R]),q++}if(q!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let R;if($)R=N.index.count;else if(N.attributes.position!==void 0)R=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;Y.addGroup(X,R,G),X+=R}}if($){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let R=0;R<q.count;++R)N.push(q.getX(R)+G);G+=J[E].attributes.position.count}Y.setIndex(N)}for(let G in K){let N=sH(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;Y.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;Y.morphAttributes=Y.morphAttributes||{},Y.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let L=0;L<H[G].length;++L)q.push(H[G][L][E]);let R=sH(q);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;Y.morphAttributes[G].push(R)}}return Y}function sH(J){let Q,$,Z,W=-1,K=0;for(let X=0;X<J.length;++X){let G=J[X];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=G.normalized;if(Z!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let N=G.isInterleavedBufferAttribute?K8:G.gpuType;if(W===-1)W=N;if(W!==N)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*$}let H=new Q(K),U=new tJ(H,$,Z),Y=0;for(let X=0;X<J.length;++X){let G=J[X];if(G.isInterleavedBufferAttribute){let N=Y/$;for(let E=0,q=G.count;E<q;E++)for(let R=0;R<$;R++){let L=G.getComponent(E,R);U.setComponent(E+N,R,L)}}else H.set(G.array,Y);Y+=G.count*$}if(W!==void 0)U.gpuType=W;return U}var jN=new Float64Array(1),GD=new Int32Array(jN.buffer);function yJ(J,Q,$,Z,W=Math.min($*0.32,0.02),K=10){let H=new S6,U=J/2-W,Y=Q/2-W;Z=Math.max(0.001,Z-W),H.moveTo(-U+Z,-Y),H.lineTo(U-Z,-Y),H.absarc(U-Z,-Y+Z,Z,-Math.PI/2,0),H.lineTo(U,Y-Z),H.absarc(U-Z,Y-Z,Z,0,Math.PI/2),H.lineTo(-U+Z,Y),H.absarc(-U+Z,Y-Z,Z,Math.PI/2,Math.PI),H.lineTo(-U,-Y+Z),H.absarc(-U+Z,-Y+Z,Z,Math.PI,Math.PI*1.5);let X=new j6(H,{depth:$-W*2,bevelEnabled:!0,bevelThickness:W,bevelSize:W,bevelSegments:4,curveSegments:K});return X.translate(0,0,-$/2+W),X}var qJ=(J,Q,$=[0,0,0],Z=[0,0,0])=>{let W=new kJ(J,Q);return W.position.set(...$),W.rotation.set(...Z),W},X8=(J,Q=!0)=>{return J.castShadow=!0,J.receiveShadow=Q,J};class hZ{constructor(J){this.eye=new jJ,this.target=new mJ(512,512,{type:oJ,generateMipmaps:!0,minFilter:z8,samples:0}),this.matrix=new GJ,J.wrapS=J.wrapT=V6,J.repeat.set(1.1,2),J.offset.set(0.13,0.06),J.anisotropy=8,J.colorSpace=r8;let Q=new J8({map:J,color:12036768,roughness:0.6,metalness:0,bumpMap:J,bumpScale:0.55,envMapIntensity:0.35});Q.onBeforeCompile=($)=>{$.uniforms.mirror={value:this.target.texture},$.uniforms.mirrored={value:this.matrix},$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrored; varying vec4 seenAt;`).replace("#include <fog_vertex>",`#include <fog_vertex>
seenAt = mirrored * modelMatrix * vec4(transformed, 1.);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mirror; varying vec4 seenAt;`).replace("#include <opaque_fragment>",`
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); for (int i = 0; i < 5; i++) { float k = float(i) - 2.; back += texture2D(mirror, m + vec2(0., k * .008), 1.6).rgb * (1. - abs(k) * .26); } back /= 3.44;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`)},this.mesh=qJ(new _J(17,12),Q,[0,0,2.6],[-Math.PI/2,0,0]),this.mesh.receiveShadow=!0}reflect(J,Q,$,Z){let{eye:W}=this,K=$.getWorldPosition(new j),H=$.getWorldDirection(new j);W.position.set(K.x,-K.y,K.z),W.up.set(0,-1,0),W.lookAt(K.x+H.x,-(K.y+H.y),K.z+H.z),W.updateMatrixWorld(),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrix.elements[8]*=-1,W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),this.matrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1).multiply(W.projectionMatrix).multiply(W.matrixWorldInverse);for(let U of Z)U.visible=!1;J.setRenderTarget(this.target),J.clear(),J.render(Q,W),J.setRenderTarget(null);for(let U of Z)U.visible=!0}}function oH(J){J.wrapS=J.wrapT=V6,J.repeat.set(2.6,1.3),J.anisotropy=4;let Q=qJ(new _J(22,11),new J8({color:5856092,roughness:1,bumpMap:J,bumpScale:1.6,envMapIntensity:0.22}),[0,4.4,-3.3]);return Q.receiveShadow=!0,Q}class xZ{constructor(){let J=new U8({color:2435117,metalness:0.86,roughness:0.36,clearcoat:0.35,clearcoatRoughness:0.3}),Q=new J8({color:461069,metalness:0.3,roughness:0.62}),$=new U8({color:197639,metalness:0,roughness:0.12,clearcoat:1,clearcoatRoughness:0.06}),Z=this.group=new gJ,W=[-Math.PI/2,0,0];Z.add(i6(3.2,2.2,0.1,0.34,0.86)),Z.add(X8(qJ(yJ(3.36,2.34,0.085,0.13,0.022,14),J,[0,0.062,0],W))),Z.add(qJ(yJ(2.94,1.06,0.004,0.05,0.001),Q,[0,0.105,-0.36],W));let K=[],H=[],U=(O,I,z,B=0.172)=>{H.push([O,I,z]);let C=yJ(z,B,0.018,0.028,0.005,3);C.rotateX(-Math.PI/2),C.translate(O,0.114,I),K.push(C)},Y=-1.42,X=0.2045;for(let O=0;O<5;O++){let I=-0.79+O*0.2,z=[[0.172,0.172],[0.27,0.27],[0.32,0.325],[0.42,0.43],[0.172,0.172]][O],B=Y;if(O===4){for(let k of[0.172,0.172,0.172,0.22,0.905,0.22,0.172,0.172,0.172,0.172])U(B+k/2,I,k),B+=k+0.0325;continue}let C=[14,12,11,10][O],P=2.84-z[0]-z[1]-(C-2+1)*0.0325,F=P/(C-2);U(B+z[0]/2,I,z[0]),B+=z[0]+0.0325;for(let k=0;k<C-2;k++)U(B+F/2,I,F),B+=F+0.0325;U(B+z[1]/2,I,z[1])}let G=iH(K);for(let O of K)O.dispose();this.keys=new J8({color:526604,metalness:0,roughness:0.66,envMapIntensity:0.25}),Z.add(qJ(G,this.keys)),Z.children.at(-1).receiveShadow=!0;let N=document.createElement("canvas");N.width=2048,N.height=740;let E=N.getContext("2d"),q=691.8918918918919;E.fillStyle="#fff",E.textAlign="center",E.textBaseline="middle";let R=["§ 1 2 3 4 5 6 7 8 9 0 - = ⌫","⇥ Q W E R T Y U I O P ↩","⇪ A S D F G H J K L ;","⇧ Z X C V B N M , ⇧","fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ◀ ▼ ▶"].join(" ").split(" ");H.forEach(([O,I],z)=>{let B=R[z];if(!B||B==="_")return;E.font=`500 ${/^[a-z]/.test(B)?28:42}px -apple-system, "SF Pro Text", Inter, sans-serif`,E.fillText(B,(O+1.48)*q,(I+0.36)*q+370)});let L=new m8(N);L.anisotropy=8,this.letters=new p8({color:16777215,alphaMap:L,map:L,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}),Z.add(qJ(new _J(2.96,740/q),this.letters,[0,0.1238,-0.36],W)),this.under=new p8({color:7317224,toneMapped:!1,transparent:!0,opacity:0}),Z.add(qJ(new _J(2.9,1.02),this.under,[0,0.1075,-0.36],W)),Z.add(qJ(yJ(1.24,0.74,0.004,0.05,0.0015),new U8({color:2501944,metalness:0.55,roughness:0.26,clearcoat:0.6,clearcoatRoughness:0.2}),[0,0.105,0.69],W)),Z.add(qJ(new A6(0.036,0.036,2.5,20),Q,[0,0.108,-1.13],[0,0,Math.PI/2]));let D=this.lid=new gJ;D.position.set(0,0.108,-1.13),Z.add(D),D.add(X8(qJ(yJ(3.36,2.2,0.05,0.12,0.016,14),J,[0,1.12,-0.012]),!1)),D.add(qJ(yJ(3.31,2.15,0.006,0.105,0.002,14),$,[0,1.12,0.0135])),this.screen=yZ(3.2,2,0.055),this.face=qJ(new _J(3.2,2),this.screen,[0,1.13,0.0175]),D.add(this.face)}open(J){this.lid.rotation.x=1.53-1.77*J}at(J,Q,$=0.03){return this.face.localToWorld(new j(J,Q,$))}}class bZ{constructor(){let J=this.group=new gJ,Q=new U8({color:3752527,metalness:0.95,roughness:0.24,clearcoat:0.4,clearcoatRoughness:0.2}),$=new U8({color:197639,roughness:0.08,clearcoat:1,clearcoatRoughness:0.05}),Z=this.body=new gJ;Z.position.set(0,0.93,0),Z.rotation.x=-0.24,J.add(Z),Z.add(X8(qJ(yJ(0.8,1.66,0.082,0.135,0.02,16),Q),!1)),Z.add(qJ(yJ(0.782,1.642,0.006,0.127,0.002,16),$,[0,0,0.0395])),this.screen=yZ(0.742,1.602,0.108),this.face=qJ(new _J(0.742,1.602),this.screen,[0,0,0.0435]),Z.add(this.face);for(let[H,U]of[[0.36,0.17],[0.12,0.1]])Z.add(qJ(yJ(0.012,U,0.034,0.005,0.002,4),Q,[0.404,H,0]));let W=i6(0.58,0.58,0.29,0.2);W.position.z=-0.1,J.add(W);let K=new J8({color:2765116,metalness:0.9,roughness:0.34});J.add(X8(qJ(yJ(0.62,0.62,0.045,0.31,0.012,24),K,[0,0.0225,-0.1],[-Math.PI/2,0,0]))),J.add(X8(qJ(yJ(0.13,0.92,0.035,0.05,0.01),K,[0,0.47,-0.115],[-0.24,0,0]))),J.add(X8(qJ(yJ(0.34,0.05,0.16,0.02,0.008),K,[0,0.098,0.235],[-0.24,0,0])))}}function aH(){let J=new gJ,Q=new J8({color:6042146,roughness:0.66,metalness:0}),$=new J8({color:12169892,roughness:0.95});J.add(X8(qJ(yJ(0.98,1.36,0.022,0.05,0.007),Q,[0,0.012,0],[-Math.PI/2,0,0]))),J.add(X8(qJ(yJ(0.93,1.31,0.075,0.03,0.004),$,[0.012,0.058,0],[-Math.PI/2,0,0]))),J.add(X8(qJ(yJ(0.98,1.36,0.022,0.05,0.007),Q,[0,0.105,0],[-Math.PI/2,0,0]))),J.add(i6(0.94,1.3,0.04,0.16)),J.add(qJ(new d8(0.034,0.125,1.375),new J8({color:856600,roughness:0.7}),[0.34,0.0605,0]));let Z=document.createElement("canvas");Z.width=900,Z.height=400;let W=Z.getContext("2d");W.fillStyle="#e9e6dd",W.fillRect(0,0,900,400),W.fillStyle="#23344c",W.fillRect(0,0,900,74);let K=(X,G,N,E,q=500,R="#1a2230")=>{W.font=`${q} ${E}px -apple-system, Inter, "Segoe UI", sans-serif`,W.fillStyle=R,W.fillText(X,G,N)};K("Boarding card",34,50,34,600,"#f2efe6"),K("Paris",34,188,92,650),K("3 March",34,262,38),K("9:40",330,262,38),K("Seat 14A",34,344,38),W.strokeStyle="#a9a697",W.lineWidth=4,W.setLineDash([10,12]),W.beginPath(),W.moveTo(640,90),W.lineTo(640,392),W.stroke(),W.fillStyle="#1a2230";let H=690;for(let X of[6,3,9,4,4,10,3,6,5,9,3,4,8])W.fillRect(H,120,X,240),H+=X+7;let U=new m8(Z);U.colorSpace=r8,U.anisotropy=8;let Y=X8(qJ(new d8(1.02,0.006,0.453),[$,$,new J8({map:U,roughness:0.7,color:13224393}),$,$,$],[0.05,0.1195,0.02],[0,0.32,0]));return J.add(Y),J}function rH(){let J=new gJ,Q=new U8({color:8747628,roughness:0.55,clearcoat:0.35,clearcoatRoughness:0.35,side:iJ}),$=[[0,0.02],[0.2,0.02],[0.235,0.035],[0.262,0.09],[0.285,0.3],[0.292,0.54],[0.29,0.572],[0.28,0.58],[0.268,0.572],[0.268,0.54],[0.262,0.3],[0.24,0.1],[0.2,0.06],[0,0.055]].map((W)=>new $0(...W));J.add(X8(qJ(new v6(new a9($).getPoints(60),56),Q))),J.add(qJ(new _6(0.266,40),new U8({color:1182471,roughness:0.08,clearcoat:1}),[0,0.47,0],[-Math.PI/2,0,0])),J.add(i6(0.42,0.42,0.21,0.16));let Z=new w6([[0.275,0.46],[0.4,0.475],[0.465,0.36],[0.43,0.22],[0.272,0.15]].map(([W,K])=>new j(W,K,0)));return J.add(X8(qJ(new f6(Z,40,0.032,12),Q))),J}var pZ={};qU(pZ,{smooth:()=>uJ,sentAt:()=>Q9,patience:()=>gZ,part:()=>r0,over:()=>QU,out:()=>JU,opened:()=>vN,heard:()=>qQ,doneAt:()=>cJ,clamp:()=>eH,at:()=>FQ,asks:()=>G8});var eH=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J)),r0=(J,Q,$)=>eH((J-Q)/($-Q)),uJ=(J)=>J*J*J*(J*(J*6-15)+10),JU=(J)=>1-(1-J)**4,NQ=(J)=>J<0.5?8*J**4:1-(-2*J+2)**4/2,tH=[["web",0,1.8],["web",1,1.7],["calendar",0,0.9],["calendar",1,0.9],["notes",0,1.9],["calendar",2,0.9],["reminders",0,0.85],["reminders",1,0.85],["whatsapp",0,1.6]],vN=1.5,qQ=4.1;var o6=[],a6=4.1;tH.forEach(([J,Q,$],Z)=>{let W=Z&&tH[Z-1][0]===J,K=W?0.42:0.62;o6.push({pane:J,i:Q,k:Z+1,from:a6,land:a6+K,end:a6+K+$,same:W}),a6+=K+$});var G8=a6+0.1,Q9=0.62,cJ=1.75,QU=3.2,gZ=16;function FQ(J,Q=null){let $={lid:JU(r0(J,0.1,1.5)),lights:uJ(r0(J,0,1.1)),pill:["hear","hear",1],seen:uJ(r0(J,1.35,1.8)),screen:["0","0",1],panes:{},near:{},colour:0,green:0,red:0};if(J<2.9)$.pill=J<2.15?["hear1","hear1",1]:["hear1","hear2",r0(J,2.15,2.4)];else $.pill=["hear2","hear",r0(J,2.9,3.15)];$.star={from:"pill",to:"pill",way:1,seen:0,busy:0,flash:0};for(let Z of o6){($.panes[Z.pane]??=[])[Z.i]=r0(J,Z.land-0.04,Z.end-0.18);let W=o6[Z.k],K=W?.pane===Z.pane,H=Z.same?1:uJ(r0(J,Z.from+0.05,Z.land+0.25)),U=K?0:uJ(r0(J,Z.end-0.02,Z.end+0.6));if(J>=Z.from&&(!K||J<W.from))$.near[Z.pane]=Math.max($.near[Z.pane]??0,H*(1-U));if(J<Z.from)continue;let Y=o6[Z.k-2];if($.step=Z.k,$.pill=[Y?String(Y.k):"hear",String(Z.k),r0(J,Z.from,Z.from+0.34)],$.screen=[Y?String(Y.k):"0",String(Z.k),r0(J,Z.from,Z.from+0.4)],$.star={from:Y?`${Y.pane}.${Y.i}`:"pill",to:`${Z.pane}.${Z.i}`,way:NQ(r0(J,Z.from,Z.land)),seen:Y?1:r0(J,Z.from,Z.from+0.12),busy:uJ(r0(J,Z.land+0.1,Z.land+0.55)),flash:J>Z.land-0.05?Math.exp(-(J-Z.land+0.05)*5):0},Z.k===2)$.colour=uJ(r0(J,Z.from,Z.land))*(1-uJ(r0(J,Z.end-0.5,Z.end)))}if(J>=G8-0.1){let Z=J-G8+0.1,W=o6.at(-1);$.colour=uJ(r0(Z,0,0.5)),$.asking=!Q,$.star={from:`${W.pane}.${W.i}`,to:"pill",way:NQ(r0(Z,0,0.7)),seen:1-r0(Z,0.55,0.8),busy:0,flash:0},$.pill=["9","ask",r0(Z,0.28,0.62)],$.screen=["9","ask",r0(Z,0.2,0.6)],$.near.whatsapp=1,$.step=10}if(Q){let Z=J-Q.at;if(Q.yes)$.colour=1-uJ(r0(Z,0,0.4)),$.panes.whatsapp[1]=r0(Z,Q9-0.05,Q9+0.8),$.star=Z<cJ-0.5?{from:"pill",to:"whatsapp.1",way:NQ(r0(Z,0,Q9)),seen:r0(Z,0,0.1),busy:uJ(r0(Z,Q9+0.1,Q9+0.5)),flash:Z>Q9-0.05?Math.exp(-(Z-Q9+0.05)*5):0}:{from:"whatsapp.1",to:"pill",way:NQ(r0(Z,cJ-0.5,cJ+0.1)),seen:1-r0(Z,cJ,cJ+0.2),busy:0,flash:0},$.pill=Z<cJ-0.1?["ask","9",r0(Z,0.05,0.4)]:["9","done",r0(Z,cJ-0.1,cJ+0.25)],$.screen=Z<cJ-0.1?["ask","9",r0(Z,0.05,0.5)]:["9","done",r0(Z,cJ-0.1,cJ+0.4)],$.green=uJ(r0(Z,cJ-0.1,cJ+0.5)),$.near.whatsapp=1-uJ(r0(Z,cJ+0.3,cJ+1.1)),$.finished=Z>QU;else $.colour=1-uJ(r0(Z,0,0.4)),$.red=uJ(r0(Z,0,0.4)),$.pill=["ask","no",r0(Z,0,0.34)],$.screen=["ask","9",r0(Z,0.05,0.5)],$.near.whatsapp=1-uJ(r0(Z,0.5,1.3)),$.finished=Z>1.8}return $}var{clamp:mZ,smooth:_9,part:J6}=pZ,R8=new URLSearchParams(location.search),C8=R8.has("t")?+R8.get("t"):null,yN=R8.has("clay"),Z9=matchMedia("(prefers-reduced-motion: reduce)"),dZ=document.querySelector(".stage"),fN=document.querySelector("#room"),r6=(J)=>document.querySelector(J),DQ={ice:new h0(0.55,0.8,1),amber:new h0(1,0.76,0.38),mint:new h0(0.42,0.95,0.7),coral:new h0(1,0.47,0.42)},hN={wide:{web:{at:[-1.22,3.3,-1.95],turn:[0.03,0.15,0],near:[0.26,-0.1,1.8]},calendar:{at:[0.98,3.42,-2.35],turn:[0.05,-0.06,0],near:[-0.26,-0.46,2.2]},notes:{at:[2.66,2.96,-1.6],turn:[0.02,-0.26,0],near:[-0.38,-0.26,1.5]},reminders:{at:[-2.02,2.1,-0.95],turn:[0,0.24,0],near:[0.42,0.2,1.7]},whatsapp:{at:[2.12,1.2,0.3],turn:[0,-0.3,0],near:[-0.34,0.12,0.85]},pill:[-0.02,0.52,2.5],pillSize:1.36,phone:[-2.16,0,0.92,0.34],papers:[2.22,0,1.45,-0.42],cup:[-3.25,0,0.1,2.5]},tall:{web:{at:[-0.72,3.3,-1.3],turn:[0.03,0.1,0],near:[0.55,-0.3,2.6]},calendar:{at:[0.86,3.66,-2.1],turn:[0.05,-0.08,0],near:[-0.7,-0.42,3.4]},notes:{at:[1.12,2.62,-0.9],turn:[0.02,-0.16,0],near:[-0.8,0.25,2.4]},reminders:{at:[-0.98,2.36,-0.4],turn:[0,0.16,0],near:[0.7,0.35,2.3]},whatsapp:{at:[0.98,1.62,0.5],turn:[0,-0.16,0],near:[-0.72,0.62,1.3]},pill:[0,0.56,3],pillSize:1.42,phone:[-1.42,0,1.3,0.3],papers:[1.62,0,2.02,-0.36],cup:[-3.25,0,0.1,2.5]}},$9=0.00235;class WU{constructor(J){this.pictures=J;let Q=this.renderer=new wZ({canvas:fN,antialias:!0,powerPreference:"high-performance"});Q.toneMapping=R6,Q.toneMappingExposure=1.25,Q.shadowMap.enabled=!0,Q.shadowMap.type=i8,Q.shadowMap.autoUpdate=!1;let $=this.scene=new I6;$.background=new h0(329484),this.camera=new jJ(28,1,0.1,60),$.environment=this.softboxes(Q),$.environmentIntensity=0.5,this.desk=new hZ(J.wood),$.add(this.desk.mesh,oH(J.plaster)),this.laptop=new xZ,this.phone=new bZ,this.papers=aH(),this.cup=rH(),this.set=new gJ,this.set.add(this.laptop.group,this.phone.group,this.papers,this.cup),$.add(this.set);let Z=this.moon=new b6(12176885,900,0,0.46,0.2,1.7);Z.position.set(-6.2,6.4,7.4),Z.target.position.set(1,1.25,-2.4),Z.map=cH(),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=4,Z.shadow.camera.far=20,Z.shadow.radius=7,Z.shadow.blurSamples=20,Z.shadow.bias=-0.0002,Z.shadow.normalBias=0.02,this.sky=new $Q(8359856,4863268,0.22),this.glow=new b6(10274559,0,7,1.15,1,1.6),this.glow.position.set(0,1.35,-1.2),this.glow.target.position.set(0,-0.1,0.9);let W=new g6(16754533,13,0,1.7);W.position.set(6.4,1.7,1.6),this.shine=new g6(10274559,0,5,1.8),$.add(W,this.shine),$.add(Z,Z.target,this.sky,this.glow,this.glow.target),this.behind=new mJ(512,512,{type:oJ,generateMipmaps:!0,minFilter:z8}),this.panes={},this.glassy=[];let K=new U8({color:1053983,metalness:0.1,roughness:0.16,transparent:!0,opacity:0.42,depthWrite:!1,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:0.1});for(let[H,U]of Object.entries(mH)){let[Y,X]=U.size,G=document.createElement("canvas");G.width=Y*1.5,G.height=X*1.5;let N=new m8(G);N.colorSpace=r8,N.anisotropy=8;let E=new gJ,q=dH(N,Y*$9,X*$9,0.085),R=new kJ(yJ(Y*$9,X*$9,0.05,0.085,0.012,14),K);R.castShadow=!0,R.position.z=-0.027;let L=new kJ(new _J(Y*$9,X*$9),q);E.add(R,L),L.renderOrder=1,$.add(E),q.uniforms.behind.value=this.behind.texture,this.panes[H]={app:U,c:G,map:N,group:E,face:q,w:Y*$9,h:X*$9,drawn:""},this.glassy.push(E)}if(this.pill=new kJ(new _J(2.6,1.15),lH()),this.pill.renderOrder=8,$.add(this.pill),this.star=new kJ(new _J(1,1),uH()),this.star.renderOrder=9,$.add(this.star),this.sparks=new fZ,this.sparks.points.renderOrder=9,$.add(this.sparks.points),yN)$.overrideMaterial=null;this.lean=new $0,this.wish=new $0,this.scroll=0,this.time=0,this.clock=0,this.at=FQ,this.last=new j,this.resize()}softboxes(J){let Q=new I6,$=(K,H,U,Y,X,G,N)=>{let E=new kJ(new _J(K,H),new p8({color:new h0(G).multiplyScalar(N),side:iJ}));E.position.set(U,Y,X),E.lookAt(0,0,0),Q.add(E)};Q.add(new kJ(new y6(20,32,16),new p8({color:724760,side:pJ}))),$(3,9,-9,4,5,12374783,9),$(12,1.6,1,9,-3,13622517,7),$(1.2,8,10,3,1,10467560,4),$(9,3,0,3,11,6122892,0.8);let Z=new r9(J),W=Z.fromScene(Q,0.03).texture;return Z.dispose(),W}resize(){let{clientWidth:J,clientHeight:Q}=dZ;this.w=J,this.h=Q,this.tall=J/Q<1.05,this.place=hN[this.tall?"tall":"wide"],this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.most??1.75)),this.renderer.setSize(J,Q,!1);let[$,Z]=this.renderer.getDrawingBufferSize(new $0),W=[Math.ceil($/3),Math.ceil(Z/3)];this.desk.target.setSize(...W),this.behind.setSize(...W);for(let H of Object.values(this.panes))H.face.uniforms.whole.value.set($,Z);this.sparks.points.material.uniforms.tall.value=Z/(2*Math.tan(this.camera.fov*Math.PI/360));let K=(H,[U,Y,X,G])=>{H.position.set(U,Y,X),H.rotation.y=G};K(this.phone.group,this.place.phone),K(this.papers,this.place.papers),K(this.cup,this.place.cup),this.phone.group.visible=this.w>600,this.cup.visible=this.w>1120,this.shade=2}spot(J,Q){if(J==="pill"){let U=$U[Q]??$U.hear;return this.pill.localToWorld(new j((U[0]-0.5)*2.6,(0.5-U[1])*1.15,0.02))}let[$,Z]=J.split("."),W=this.panes[$],[K,H]=W.app.at[+Z];return W.group.localToWorld(new j((K-0.5)*W.w,(0.5-H)*W.h,0.05))}draw(J,Q,$){let{camera:Z,laptop:W,place:K,scene:H}=this,U=Z9.matches;if(this.time=J,this.clock+=Q,this.lean.lerp(this.wish,1-Math.exp(-Q*4.2)),this.scroll+=((this.goal??0)-this.scroll)*(1-Math.exp(-Q*7)),C8!==null)this.lean.copy(this.wish),this.scroll=this.goal??0;let Y=_9(mZ(this.scroll)),X=this.tall?7.7/Math.min(0.72,this.w/this.h):Math.max(10.4,16.12/(this.w/this.h)),G=new j(0,this.tall?2.05:1.62,-0.5).lerp(W.at(0.1,0.04,0),Y),E=new j(this.tall?0:-0.5,this.tall?2.9:2.25,X).lerp(W.at(0.1,0.1,this.tall?7.7/Math.min(0.72,this.w/this.h)*0.82:4.9),Y).sub(G),q=E.length(),R=Math.atan2(E.x,E.z)+this.lean.x*0.085*(1-Y*0.6),L=Math.asin(E.y/q)+this.lean.y*0.045*(1-Y*0.6);Z.position.set(G.x+q*Math.sin(R)*Math.cos(L),G.y+q*Math.sin(L),G.z+q*Math.cos(R)*Math.cos(L)),Z.lookAt(G);let D=this.tall?0:mZ((this.w-900)/900,0,0.135)*(1-Y),O=this.tall?0.128*(1-Y):0.03*(1-Y);Z.aspect=this.w/this.h,Z.setViewOffset(this.w,this.h,-this.w*D,-this.h*O,this.w,this.h),Z.updateMatrixWorld();let I=new h0().copy(DQ.ice).lerp(DQ.amber,$.colour).lerp(DQ.mint,$.green).lerp(DQ.coral,$.red);this.moon.intensity=150+300*$.lights,W.open($.lid),W.group.updateMatrixWorld(!0);let z=_9(J6($.lid,0.55,1));W.screen.uniforms.lit.value=z,this.phone.screen.uniforms.lit.value=0.25+0.6*$.lights,W.screen.uniforms.eye.value=this.lean.x*0.22,this.phone.screen.uniforms.eye.value=this.lean.x*0.3+0.1,this.glow.color.copy(I),this.glow.intensity=9*z,W.letters.opacity=0.82*z,W.letters.color.copy(I).lerp(new h0(1,1,1),0.35),W.under.opacity=0.32*z,W.under.color.copy(I).multiplyScalar(0.5),this.show(W.screen,"screen-",$.screen),this.phone.screen.uniforms.a.value=this.phone.screen.uniforms.b.value=this.pictures["phone-rest"];for(let[d,x]of Object.entries(this.panes)){let{at:r,turn:n,near:o}=K[d],V0=$.near[d]??0,F0=_9(J6(J,0.5+Object.keys(this.panes).indexOf(d)*0.1,1.5+Object.keys(this.panes).indexOf(d)*0.1)),a=Y*(r[0]<0.4?-1:1);x.group.position.set(r[0]+o[0]*V0+a*1.5,r[1]+o[1]*V0+(1-F0)*0.3+Y*0.5,r[2]+o[2]*V0+Y*2.2),x.group.rotation.set(n[0],n[1]*(1-V0*0.45),n[2]),x.group.updateMatrixWorld();let Z0=$.panes[d]??[],z0=Z0.map((A0)=>A0?.toFixed(3)).join();if(z0!==x.drawn){x.drawn=z0;let A0=x.c.getContext("2d");A0.setTransform(1.5,0,0,1.5,0,0),A0.clearRect(0,0,...x.app.size),x.app.draw(A0,...x.app.size,Z0),x.map.needsUpdate=!0}x.face.uniforms.seen.value=F0*(1-_9(J6(Y,0.35,0.8))),x.group.children[0].visible=F0>0.5&&Y<0.5,x.face.uniforms.dim.value=(1-V0)*($.step&&!$.finished?0.22:0.06),x.face.uniforms.light.value.copy(I)}this.pill.position.set(K.pill[0],K.pill[1]-Y*0.55,K.pill[2]),this.pill.quaternion.copy(Z.quaternion),this.pill.scale.setScalar(K.pillSize*(1+0.012*(this.press??0)*-1)),this.pill.updateMatrixWorld(),this.show(this.pill.material,"pill-",$.pill),this.pill.material.uniforms.seen.value=$.seen*(1-_9(J6(Y,0.25,0.7)));let B=this.star.material.uniforms,C=this.spot($.star.from,$.pill[0]),P=this.spot($.star.to,$.pill[1]),F=$.star.way,k=C.distanceTo(P),T=C.clone().lerp(P,0.5).add(new j(0,0.22*k+0.1,0.3*k)),w=C.multiplyScalar((1-F)*(1-F)).add(T.multiplyScalar(2*F*(1-F))).add(P.clone().multiplyScalar(F*F)),S=Math.sin(Math.PI*F);this.star.position.copy(w),this.star.quaternion.copy(Z.quaternion),this.star.scale.setScalar(1.55+0.55*S+0.5*$.star.flash-0.62*$.star.busy),B.light.value.copy(I),B.energy.value=0.28+0.4*S+0.65*$.star.flash,B.turn.value=F*0.5,B.time.value=U?1:J,B.seen.value=$.star.seen*(1-0.42*$.star.busy)*(1-_9(J6(Y,0.25,0.7)));for(let d of Object.values(this.panes))d.face.uniforms.star.value.copy(w),d.face.uniforms.glow.value=$.star.seen*(1-0.35*$.star.busy);if(!U&&$.star.seen>0.3&&C8===null){let d=w.distanceTo(this.last);for(let x=0;x<Math.min(5,d*26);x++)this.sparks.add(w.clone().lerp(this.last,Math.random()),this.clock,0.5+S*0.5);if($.star.flash>0.75&&Q)for(let x=0;x<3;x++)this.sparks.add(w,this.clock,1.7)}let p=(1-$.star.seen)*$.seen*(1-Y);if(this.shine.position.copy(w).add(new j(0,0,0.25)),this.shine.color.copy(I),this.shine.intensity=B.seen.value*(2.2+5*$.star.flash)+p*1.5,this.last.copy(w),this.sparks.points.material.uniforms.time.value=this.clock,this.sparks.points.material.uniforms.light.value.copy(I),$.lid<1||this.shade>0||C8!==null)this.renderer.shadowMap.needsUpdate=!0,this.shade--;let{renderer:h}=this,f=Object.values(this.panes).map((d)=>d.face.uniforms.plain);for(let d of f)d.value=1;this.desk.reflect(h,H,Z,[this.desk.mesh,this.sparks.points,this.pill]);for(let d of f)d.value=0;let u=[...this.glassy,this.pill,this.star,this.sparks.points];for(let d of u)d.visible=!1;h.setRenderTarget(this.behind),h.clear(),h.render(H,Z),h.setRenderTarget(null);for(let d of u)d.visible=!0;this.renderer.render(H,Z)}show(J,Q,[$,Z,W]){let K=J.uniforms,H=this.pictures[Q+$],U=this.pictures[Q+Z];K.a.value=H??U,K.b.value=U??H,K.mixed.value=W}cover(J,[Q,$,Z,W]){let K=this.pill.localToWorld(new j((Q-Z/2-0.5)*2.6,(0.5-$+W/2)*1.15,0)).project(this.camera),H=this.pill.localToWorld(new j((Q+Z/2-0.5)*2.6,(0.5-$-W/2)*1.15,0)).project(this.camera),U=(K.x+1)/2*this.w,Y=(1-K.y)/2*this.h;J.style.transform=`translate(${U}px,${Y}px)`,J.style.width=(H.x-K.x)/2*this.w+"px",J.style.height=(K.y-H.y)/2*this.h+"px"}beside(J,Q){let $=this.pill.localToWorld(new j((Q-0.5)*2.6,-0.2875,0)).project(this.camera),Z=($.x+1)/2*this.w,W=(1-$.y)/2*this.h,K=J.offsetWidth,H=J.offsetHeight;J.style.transform=Z+K<this.w-12?`translate(${Z}px,${W-H/2}px)`:`translate(${(this.w-K)/2}px,${W-H-34}px)`}}var $U={hear:[0.286,0.745],hear1:[0.4,0.745],hear2:[0.355,0.745],ask:[0.176,0.668],done:[0.284,0.75],no:[0.386,0.745]},xN=[0.779,0.667,0.142,0.125],bN=[0.669,0.667,0.056,0.125];async function ZU(J,Q){let $=new QQ,Z={};return await Promise.all(J.map(async(W)=>{let K=await $.loadAsync(`assets/${W}.webp`);if(/screen|pill|phone/.test(W))K.colorSpace=r8;K.anisotropy=8,Z[W]=K})),Z}async function gN(){let J=["wood","plaster","screen-0","pill-hear1","pill-hear2","pill-hear","phone-rest"],Q=[...[1,2,3,4,5,6,7,8,9,"ask","done"].flatMap((w)=>[`screen-${w}`,`pill-${w}`]),"pill-no"],$=await ZU(C8===null&&!Z9.matches?J:[...J,...Q]),Z=window.room=new WU($),W=C8===null&&!Z9.matches?ZU(Q).then(async(w)=>{for(let[S,p]of Object.entries(w))Z.renderer.initTexture(p),$[S]=p,await new Promise(requestAnimationFrame)}):Promise.resolve(),K=!1;W.then(()=>K=!0);let H=R8.has("yes")?{yes:!0,at:G8+1.2}:R8.has("no")?{yes:!1,at:G8+1.2}:null,U=C8??0,Y=0,X=0,G=r6(".answers"),N=r6(".answers .yes"),E=r6(".answers .no"),q=r6(".again"),R=r6(".said"),L=(w)=>{if(H||U<G8)return;H={yes:w,at:U},R.textContent=w?"Sent to Maya. All 9 steps are done.":"Nothing was sent."};N.onclick=()=>L(!0),E.onclick=()=>L(!1),q.onclick=()=>{H=null,U=qQ-0.9,R.textContent=""};let D=()=>{if(R8.has("k")){Z.goal=+R8.get("k");return}if(Z9.matches){Z.goal=0;return}let w=document.querySelector(".first").offsetHeight-innerHeight;Z.goal=w>0?mZ(scrollY/w):0};if(addEventListener("scroll",D,{passive:!0}),D(),addEventListener("resize",()=>{Z.resize(),D(),Z.dirty=!0}),matchMedia("(hover: hover) and (pointer: fine)").matches&&!Z9.matches){if(addEventListener("pointermove",(w)=>Z.wish.set(w.clientX/innerWidth*2-1,-(w.clientY/innerHeight*2-1)),{passive:!0}),document.addEventListener("pointerleave",()=>Z.wish.set(0,0)),C8===null){let w=new xH({lerp:0.11,anchors:!0}),S=(p)=>{w.raf(p),requestAnimationFrame(S)};requestAnimationFrame(S)}}if(R8.has("bare"))document.documentElement.classList.add("bare");if(R8.has("x"))Z.wish.set(+R8.get("x"),+(R8.get("y")??0));let O=Z9.matches||C8!==null;if(Z9.matches&&C8===null)U=G8+1.5;let I=0,z=!0,B=0,C=!1,P=-1,F=0,k=document.querySelectorAll(".words, .note");new IntersectionObserver(([w])=>{z=w.isIntersecting}).observe(dZ);let T=(w)=>{if(requestAnimationFrame(T),!z||document.hidden){Y=w;return}let S=Math.min(0.05,(w-Y)/1000||0.016);if(Y=w,!O){let d=U+S;if(U=!K&&d>qQ-0.1?U:!H&&d>G8+0.75?G8+0.75:d,X=!H&&U>=G8+0.74?X+S:0,X>gZ)L(!1),R.textContent="No answer, so nothing was sent.";if(w>4000){if(I=I*0.97+(S>0.024?0.03:0),I>0.6&&(Z.most??1.75)>0.9)Z.most=Math.max(0.9,Math.min(devicePixelRatio,Z.most??1.75)*0.8),I=0,Z.resize()}}else if(Z9.matches&&H)U=H.at+4;if(F=U!==P||Z.dirty||Math.abs(Z.wish.x-Z.lean.x)+Math.abs(Z.wish.y-Z.lean.y)>0.002||Math.abs((Z.goal??0)-Z.scroll)>0.0004?0:F+S,P=U,Z.dirty=!1,F>2.2)return;let h=FQ(U,H);Z.draw(U,S,h);let f=_9(J6(Z.scroll,0.04,0.34));if(f!==B){B=f;for(let d of k)d.style.opacity=1-f,d.style.transform=`translateY(${-f*46}px)`,d.style.visibility=f===1?"hidden":""}let u=!!h.asking&&U>=G8+0.3&&Z.scroll<0.2;if(G.hidden=!u,u)Z.cover(N,xN),Z.cover(E,bN);if(q.hidden=!h.finished||Z.scroll>0.2,!q.hidden)Z.beside(q,H?.yes?0.765:0.662);if(!C)C=!0,performance.mark("lit"),document.documentElement.classList.add("lit");if(C8!==null)document.documentElement.classList.add("frozen")};requestAnimationFrame(T)}gN().catch((J)=>{console.warn("The room could not be drawn:",J),document.documentElement.classList.add("flat")});
