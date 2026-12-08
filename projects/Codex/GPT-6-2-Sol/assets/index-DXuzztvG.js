(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Zo="180",Di={ROTATE:0,DOLLY:1,PAN:2},zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uc=0,ya=1,Ic=2,Ko=1,Nc=2,En=3,Hn=0,Fe=1,cn=2,Vn=0,Li=1,to=2,Ea=3,Ta=4,Fc=5,Qn=100,Oc=101,Bc=102,zc=103,Vc=104,kc=200,Hc=201,Gc=202,Wc=203,eo=204,no=205,Xc=206,qc=207,Yc=208,Zc=209,Kc=210,jc=211,Jc=212,Qc=213,$c=214,io=0,so=1,ro=2,Ni=3,oo=4,ao=5,lo=6,co=7,Nl=0,th=1,eh=2,kn=0,nh=1,ih=2,sh=3,Fl=4,rh=5,oh=6,ah=7,Ol=300,Fi=301,Oi=302,lr=303,ho=304,fr=306,as=1e3,ti=1001,uo=1002,Ze=1003,lh=1004,Es=1005,hn=1006,gr=1007,ei=1008,dn=1009,Bl=1010,zl=1011,ls=1012,jo=1013,ni=1014,un=1015,ki=1016,Jo=1017,Qo=1018,cs=1020,Vl=35902,kl=35899,Hl=1021,Gl=1022,$e=1023,hs=1026,us=1027,$o=1028,ta=1029,Wl=1030,ea=1031,na=1033,er=33776,nr=33777,ir=33778,sr=33779,fo=35840,po=35841,mo=35842,go=35843,vo=36196,xo=37492,_o=37496,Mo=37808,So=37809,yo=37810,Eo=37811,To=37812,Ao=37813,bo=37814,wo=37815,Ro=37816,Co=37817,Po=37818,Do=37819,Lo=37820,Uo=37821,Io=36492,No=36494,Fo=36495,Oo=36283,Bo=36284,zo=36285,Vo=36286,ch=3200,hh=3201,Xl=0,uh=1,On="",Ie="srgb",Bi="srgb-linear",cr="linear",re="srgb",ui=7680,Aa=519,fh=512,dh=513,ph=514,ql=515,mh=516,gh=517,vh=518,xh=519,ba=35044,Ts=35048,wa="300 es",fn=2e3,hr=2001;class ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ra=1234567;const es=Math.PI/180,fs=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function ia(i,t){return(i%t+t)%t}function _h(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mh(i,t,e){return i!==t?(e-i)/(t-i):0}function ns(i,t,e){return(1-e)*i+e*t}function Sh(i,t,e,n){return ns(i,t,1-Math.exp(-e*n))}function yh(i,t=1){return t-Math.abs(ia(i,t*2)-t)}function Eh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Th(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bh(i,t){return i+Math.random()*(t-i)}function wh(i){return i*(.5-Math.random())}function Rh(i){i!==void 0&&(Ra=i);let t=Ra+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(i){return i*es}function Ph(i){return i*fs}function Dh(i){return(i&i-1)===0&&i!==0}function Lh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ih(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qe={DEG2RAD:es,RAD2DEG:fs,generateUUID:oi,clamp:Yt,euclideanModulo:ia,mapLinear:_h,inverseLerp:Mh,lerp:ns,damp:Sh,pingpong:yh,smoothstep:Eh,smootherstep:Th,randInt:Ah,randFloat:bh,randFloatSpread:wh,seededRandom:Rh,degToRad:Ch,radToDeg:Ph,isPowerOfTwo:Dh,ceilPowerOfTwo:Lh,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:Ih,normalize:Le,denormalize:Ri};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const p=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(f!==g||l!==p||c!==m||h!==v){let d=1-o;const u=l*p+c*m+h*v+f*g,w=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){const D=Math.sqrt(A),R=Math.atan2(D,u*w);d=Math.sin(d*R)/D,o=Math.sin(o*R)/D}const M=o*w;if(l=l*d+p*M,c=c*d+m*M,h=h*d+v*M,f=f*d+g*M,d===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*f+l*m-c*p,t[e+1]=l*v+h*p+c*f-o*m,t[e+2]=c*v+h*m+o*p-l*f,t[e+3]=h*v-o*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f-p*m*v;break;case"YXZ":this._x=p*h*f+c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f+p*m*v;break;case"ZXY":this._x=p*h*f-c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f-p*m*v;break;case"ZYX":this._x=p*h*f-c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f+p*m*v;break;case"YZX":this._x=p*h*f+c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f-p*m*v;break;case"XZY":this._x=p*h*f-c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f+p*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ca.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ca.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new B,Ca=new Rn;class qt{constructor(t,e,n,s,r,a,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],m=n[5],v=n[8],g=s[0],d=s[3],u=s[6],w=s[1],A=s[4],M=s[7],D=s[2],R=s[5],U=s[8];return r[0]=a*g+o*w+l*D,r[3]=a*d+o*A+l*R,r[6]=a*u+o*M+l*U,r[1]=c*g+h*w+f*D,r[4]=c*d+h*A+f*R,r[7]=c*u+h*M+f*U,r[2]=p*g+m*w+v*D,r[5]=p*d+m*A+v*R,r[8]=p*u+m*M+v*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,m=c*r-a*l,v=e*f+n*p+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new qt;function Yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nh(){const i=ds("canvas");return i.style.display="block",i}const Pa={};function ps(i){i in Pa||(Pa[i]=!0,console.warn(i))}function Fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Da=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),La=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oh(){const i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Da,fromXYZ:La,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Da,fromXYZ:La,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}const ne=Oh();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fi;class Bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=ds("canvas")),fi.width=t.width,fi.height=t.height;const s=fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zh=0;class sa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_r(s[a].image)):r.push(_r(s[a]))}else r=_r(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vh=0;const Mr=new B;class we extends ri{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,n=ti,s=ti,r=hn,a=ei,o=$e,l=dn,c=we.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=oi(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mr).x}get height(){return this.source.getSize(Mr).y}get depth(){return this.source.getSize(Mr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Ol;we.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],v=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,M=(m+1)/2,D=(u+1)/2,R=(h+p)/4,U=(f+g)/4,z=(v+d)/4;return A>M&&A>D?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=U/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=z/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=U/r,s=z/r),this.set(n,s,r,e),this}let w=Math.sqrt((d-v)*(d-v)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(d-v)/w,this.y=(f-g)/w,this.z=(p-h)/w,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kh extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new we(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zl extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),bs.subVectors(this.max,qi),di.subVectors(t.a,qi),pi.subVectors(t.b,qi),mi.subVectors(t.c,qi),Cn.subVectors(pi,di),Pn.subVectors(mi,pi),Xn.subVectors(di,mi);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Xn.y,Xn.x,0];return!Sr(e,di,pi,mi,bs)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,di,pi,mi,bs))?!1:(ws.crossVectors(Cn,Pn),e=[ws.x,ws.y,ws.z],Sr(e,di,pi,mi,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gn=[new B,new B,new B,new B,new B,new B,new B,new B],en=new B,As=new ai,di=new B,pi=new B,mi=new B,Cn=new B,Pn=new B,Xn=new B,qi=new B,bs=new B,ws=new B,qn=new B;function Sr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);const o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gh=new ai,Yi=new B,yr=new B;class Hi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(yr)),this.expandByPoint(Yi.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const vn=new B,Er=new B,Rs=new B,Dn=new B,Tr=new B,Cs=new B,Ar=new B;class ra{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Er.copy(t).add(e).multiplyScalar(.5),Rs.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Er);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Rs),o=Dn.dot(this.direction),l=-Dn.dot(Rs),c=Dn.lengthSq(),h=Math.abs(1-a*a);let f,p,m,v;if(h>0)if(f=a*l-o,p=a*o-l,v=r*h,f>=0)if(p>=-v)if(p<=v){const g=1/h;f*=g,p*=g,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p<=-v?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=v?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Er).addScaledVector(Rs,p),m}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){Tr.subVectors(e,t),Cs.subVectors(n,t),Ar.crossVectors(Tr,Cs);let a=this.direction.dot(Ar),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Dn.subVectors(this.origin,t);const l=o*this.direction.dot(Cs.crossVectors(Dn,Cs));if(l<0)return null;const c=o*this.direction.dot(Tr.cross(Dn));if(c<0||l+c>a)return null;const h=-o*Dn.dot(Ar);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,a,o,l,c,h,f,p,m,v,g,d){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,p,m,v,g,d)}set(t,e,n,s,r,a,o,l,c,h,f,p,m,v,g,d){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=v,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),a=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=a*h,m=a*f,v=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,m=l*f,v=c*h,g=c*f;e[0]=p+g*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=g+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,m=l*f,v=c*h,g=c*f;e[0]=p-g*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,m=a*f,v=o*h,g=o*f;e[0]=l*h,e[4]=v*c-m,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-p*f,e[8]=v*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+v,e[10]=p-g*f}else if(t.order==="XZY"){const p=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+g,e[5]=a*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wh,t,Xh)}lookAt(t,e,n){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Ln.crossVectors(n,Ge),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Ln.crossVectors(n,Ge)),Ln.normalize(),Ps.crossVectors(Ge,Ln),s[0]=Ln.x,s[4]=Ps.x,s[8]=Ge.x,s[1]=Ln.y,s[5]=Ps.y,s[9]=Ge.y,s[2]=Ln.z,s[6]=Ps.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],m=n[13],v=n[2],g=n[6],d=n[10],u=n[14],w=n[3],A=n[7],M=n[11],D=n[15],R=s[0],U=s[4],z=s[8],y=s[12],S=s[1],I=s[5],G=s[9],Z=s[13],it=s[2],Q=s[6],nt=s[10],at=s[14],et=s[3],xt=s[7],Mt=s[11],Rt=s[15];return r[0]=a*R+o*S+l*it+c*et,r[4]=a*U+o*I+l*Q+c*xt,r[8]=a*z+o*G+l*nt+c*Mt,r[12]=a*y+o*Z+l*at+c*Rt,r[1]=h*R+f*S+p*it+m*et,r[5]=h*U+f*I+p*Q+m*xt,r[9]=h*z+f*G+p*nt+m*Mt,r[13]=h*y+f*Z+p*at+m*Rt,r[2]=v*R+g*S+d*it+u*et,r[6]=v*U+g*I+d*Q+u*xt,r[10]=v*z+g*G+d*nt+u*Mt,r[14]=v*y+g*Z+d*at+u*Rt,r[3]=w*R+A*S+M*it+D*et,r[7]=w*U+A*I+M*Q+D*xt,r[11]=w*z+A*G+M*nt+D*Mt,r[15]=w*y+A*Z+M*at+D*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],m=t[14],v=t[3],g=t[7],d=t[11],u=t[15];return v*(+r*l*f-s*c*f-r*o*p+n*c*p+s*o*m-n*l*m)+g*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+d*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-e*l*f+e*o*p+s*a*f-n*a*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],m=t[11],v=t[12],g=t[13],d=t[14],u=t[15],w=f*d*c-g*p*c+g*l*m-o*d*m-f*l*u+o*p*u,A=v*p*c-h*d*c-v*l*m+a*d*m+h*l*u-a*p*u,M=h*g*c-v*f*c+v*o*m-a*g*m-h*o*u+a*f*u,D=v*f*l-h*g*l-v*o*p+a*g*p+h*o*d-a*f*d,R=e*w+n*A+s*M+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/R;return t[0]=w*U,t[1]=(g*p*r-f*d*r-g*s*m+n*d*m+f*s*u-n*p*u)*U,t[2]=(o*d*r-g*l*r+g*s*c-n*d*c-o*s*u+n*l*u)*U,t[3]=(f*l*r-o*p*r-f*s*c+n*p*c+o*s*m-n*l*m)*U,t[4]=A*U,t[5]=(h*d*r-v*p*r+v*s*m-e*d*m-h*s*u+e*p*u)*U,t[6]=(v*l*r-a*d*r-v*s*c+e*d*c+a*s*u-e*l*u)*U,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*U,t[8]=M*U,t[9]=(v*f*r-h*g*r-v*n*m+e*g*m+h*n*u-e*f*u)*U,t[10]=(a*g*r-v*o*r+v*n*c-e*g*c-a*n*u+e*o*u)*U,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*m-e*o*m)*U,t[12]=D*U,t[13]=(h*g*s-v*f*s+v*n*p-e*g*p-h*n*d+e*f*d)*U,t[14]=(v*o*s-a*g*s-v*n*l+e*g*l+a*n*d-e*o*d)*U,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*p+e*o*p)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,m=r*h,v=r*f,g=a*h,d=a*f,u=o*f,w=l*c,A=l*h,M=l*f,D=n.x,R=n.y,U=n.z;return s[0]=(1-(g+u))*D,s[1]=(m+M)*D,s[2]=(v-A)*D,s[3]=0,s[4]=(m-M)*R,s[5]=(1-(p+u))*R,s[6]=(d+w)*R,s[7]=0,s[8]=(v+A)*U,s[9]=(d-w)*U,s[10]=(1-(p+g))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=gi.set(s[0],s[1],s[2]).length();const a=gi.set(s[4],s[5],s[6]).length(),o=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);const c=1/r,h=1/a,f=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s);let v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===fn)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===hr)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s);let v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===fn)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===hr)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gi=new B,nn=new ce,Wh=new B(0,0,0),Xh=new B(1,1,1),Ln=new B,Ps=new B,Ge=new B,Ua=new ce,Ia=new Rn;class pn{constructor(t=0,e=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ua.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ua,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ia.setFromEuler(this),this.setFromQuaternion(Ia,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class Kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qh=0;const Na=new B,vi=new Rn,xn=new ce,Ds=new B,Zi=new B,Yh=new B,Zh=new Rn,Fa=new B(1,0,0),Oa=new B(0,1,0),Ba=new B(0,0,1),za={type:"added"},Kh={type:"removed"},xi={type:"childadded",child:null},br={type:"childremoved",child:null};class xe extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new B,e=new pn,n=new Rn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(Fa,t)}rotateY(t){return this.rotateOnAxis(Oa,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,e){return Na.copy(t).applyQuaternion(this.quaternion),this.position.add(Na.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fa,t)}translateY(t){return this.translateOnAxis(Oa,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Zi,Ds,this.up):xn.lookAt(Ds,Zi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(xn),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(za),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),br.child=t,this.dispatchEvent(br),br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(za),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,Yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new B(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new B,_n=new B,wr=new B,Mn=new B,_i=new B,Mi=new B,Va=new B,Rr=new B,Cr=new B,Pr=new B,Dr=new ae,Lr=new ae,Ur=new ae;class rn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),_n.subVectors(n,e),wr.subVectors(t,e);const a=sn.dot(sn),o=sn.dot(_n),l=sn.dot(wr),c=_n.dot(_n),h=_n.dot(wr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(c*l-o*h)*p,v=(a*h-o*l)*p;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dr.setScalar(0),Lr.setScalar(0),Ur.setScalar(0),Dr.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dr,r.x),a.addScaledVector(Lr,r.y),a.addScaledVector(Ur,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),_n.subVectors(t,e),sn.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),sn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;_i.subVectors(s,n),Mi.subVectors(r,n),Rr.subVectors(t,n);const l=_i.dot(Rr),c=Mi.dot(Rr);if(l<=0&&c<=0)return e.copy(n);Cr.subVectors(t,s);const h=_i.dot(Cr),f=Mi.dot(Cr);if(h>=0&&f<=h)return e.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(_i,a);Pr.subVectors(t,r);const m=_i.dot(Pr),v=Mi.dot(Pr);if(v>=0&&m<=v)return e.copy(r);const g=m*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Mi,o);const d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return Va.subVectors(r,s),o=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(Va,o);const u=1/(d+g+p);return a=g*u,o=p*u,e.copy(n).addScaledVector(_i,a).addScaledVector(Mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Ir(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=ia(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ir(a,r,t+1/3),this.g=Ir(a,r,t),this.b=Ir(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=jl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ne.workingToColorSpace(Ce.copy(this),t),Math.round(Yt(Ce.r*255,0,255))*65536+Math.round(Yt(Ce.g*255,0,255))*256+Math.round(Yt(Ce.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ie){ne.workingToColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Ls);const n=ns(Un.h,Ls.h,e),s=ns(Un.s,Ls.s,e),r=ns(Un.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Kt;Kt.NAMES=jl;let jh=0;class Gi extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Li,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=no,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Aa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jl extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const An=Jh();function Jh(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Qh(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Yt(i,-65504,65504),An.floatView[0]=i;const t=An.uint32View[0],e=t>>23&511;return An.baseTable[e]+((t&8388607)>>An.shiftTable[e])}function $h(i){const t=i>>10;return An.uint32View[0]=An.mantissaTable[An.offsetTable[t]+(i&1023)]+An.exponentTable[t],An.floatView[0]}class tu{static toHalfFloat(t){return Qh(t)}static fromHalfFloat(t){return $h(t)}}const ve=new B,Us=new vt;let eu=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}}class Ql extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $l extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nu=0;const Qe=new ce,Nr=new xe,Si=new B,We=new ai,Ki=new ai,ye=new B;class Oe extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yl(t)?$l:Ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(We.min,Ki.min),We.expandByPoint(ye),ye.addVectors(We.max,Ki.max),We.expandByPoint(ye)):(We.expandByPoint(Ki.min),We.expandByPoint(Ki.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),ye.add(Si)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new B,l[z]=new B;const c=new B,h=new B,f=new B,p=new vt,m=new vt,v=new vt,g=new B,d=new B;function u(z,y,S){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,S),p.fromBufferAttribute(r,z),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,S),h.sub(c),f.sub(c),m.sub(p),v.sub(p);const I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(I),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(I),o[z].add(g),o[y].add(g),o[S].add(g),l[z].add(d),l[y].add(d),l[S].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,y=w.length;z<y;++z){const S=w[z],I=S.start,G=S.count;for(let Z=I,it=I+G;Z<it;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const A=new B,M=new B,D=new B,R=new B;function U(z){D.fromBufferAttribute(s,z),R.copy(D);const y=o[z];A.copy(y),A.sub(D.multiplyScalar(D.dot(y))).normalize(),M.crossVectors(R,y);const I=M.dot(l[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,I)}for(let z=0,y=w.length;z<y;++z){const S=w[z],I=S.start,G=S.count;for(let Z=I,it=I+G;Z<it;Z+=3)U(t.getX(Z+0)),U(t.getX(Z+1)),U(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let p=0,m=t.count;p<m;p+=3){const v=t.getX(p+0),g=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h);let m=0,v=0;for(let g=0,d=l.length;g<d;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let u=0;u<h;u++)p[v++]=c[m++]}return new Ne(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ka=new ce,Yn=new ra,Is=new Hi,Ha=new B,Ns=new B,Fs=new B,Os=new B,Fr=new B,Bs=new B,Ga=new B,zs=new B;class be extends xe{constructor(t=new Oe,e=new Jl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Fr.fromBufferAttribute(f,t),a?Bs.addScaledVector(Fr,h):Bs.addScaledVector(Fr.sub(e),h))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Is.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Is,Ha)===null||Yn.origin.distanceToSquared(Ha)>(t.far-t.near)**2))&&(ka.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(ka),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const d=p[v],u=a[d.materialIndex],w=Math.max(d.start,m.start),A=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=w,D=A;M<D;M+=3){const R=o.getX(M),U=o.getX(M+1),z=o.getX(M+2);s=Vs(this,u,t,n,c,h,f,R,U,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let d=v,u=g;d<u;d+=3){const w=o.getX(d),A=o.getX(d+1),M=o.getX(d+2);s=Vs(this,a,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const d=p[v],u=a[d.materialIndex],w=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=w,D=A;M<D;M+=3){const R=M,U=M+1,z=M+2;s=Vs(this,u,t,n,c,h,f,R,U,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=v,u=g;d<u;d+=3){const w=d,A=d+1,M=d+2;s=Vs(this,a,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function iu(i,t,e,n,s,r,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;zs.copy(o),zs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(zs);return c<e.near||c>e.far?null:{distance:c,point:zs.clone(),object:i}}function Vs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ns),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Os);const h=iu(i,t,e,n,Ns,Fs,Os,Ga);if(h){const f=new B;rn.getBarycoord(Ga,Ns,Fs,Os,f),s&&(h.uv=rn.getInterpolatedAttribute(s,o,l,c,f,new vt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,f,new vt)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new B,materialIndex:0};rn.getNormal(Ns,Fs,Os,p.normal),h.face=p,h.barycoord=f}return h}class li extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let p=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function v(g,d,u,w,A,M,D,R,U,z,y){const S=M/U,I=D/z,G=M/2,Z=D/2,it=R/2,Q=U+1,nt=z+1;let at=0,et=0;const xt=new B;for(let Mt=0;Mt<nt;Mt++){const Rt=Mt*I-Z;for(let Gt=0;Gt<Q;Gt++){const Vt=Gt*S-G;xt[g]=Vt*w,xt[d]=Rt*A,xt[u]=it,c.push(xt.x,xt.y,xt.z),xt[g]=0,xt[d]=0,xt[u]=R>0?1:-1,h.push(xt.x,xt.y,xt.z),f.push(Gt/U),f.push(1-Mt/z),at+=1}}for(let Mt=0;Mt<z;Mt++)for(let Rt=0;Rt<U;Rt++){const Gt=p+Rt+Q*Mt,Vt=p+Rt+Q*(Mt+1),Xt=p+(Rt+1)+Q*(Mt+1),Jt=p+(Rt+1)+Q*Mt;l.push(Gt,Vt,Jt),l.push(Vt,Xt,Jt),et+=6}o.addGroup(m,et,y),m+=et,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){const t={};for(let e=0;e<i.length;e++){const n=zi(i[e]);for(const s in n)t[s]=n[s]}return t}function su(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const ru={clone:zi,merge:Ue};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ec extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new B,Wa=new vt,Xa=new vt;class Ye extends ec{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Wa,Xa),e.subVectors(Xa,Wa)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(es*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,Ei=1;class lu extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(yi,Ei,t,e);s.layers=this.layers,this.add(s);const r=new Ye(yi,Ei,t,e);r.layers=this.layers,this.add(r);const a=new Ye(yi,Ei,t,e);a.layers=this.layers,this.add(a);const o=new Ye(yi,Ei,t,e);o.layers=this.layers,this.add(o);const l=new Ye(yi,Ei,t,e);l.layers=this.layers,this.add(l);const c=new Ye(yi,Ei,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class nc extends we{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cu extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Vn});r.uniforms.tEquirect.value=e;const a=new be(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=hn),new lu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Pe extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hu={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,n),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&p>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class oa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new oa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class uu extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ic extends we{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ti=new ce,Ya=new ce,ks=[],Za=new ai,fu=new ce,ji=new be,Ji=new Hi;class sc extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ti),Za.copy(t.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Za)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ti),Ji.copy(t.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ti),Ya.multiplyMatrices(n,Ti),ji.matrixWorld=Ya,ji.raycast(t,ks);for(let a=0,o=ks.length;a<o;a++){const l=ks[a];l.instanceId=r,l.object=this,e.push(l)}ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(s*this.count),s,this.count,$o,un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Br=new B,du=new B,pu=new qt;class Fn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Br.subVectors(n,e).cross(du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Br),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pu.getNormalMatrix(t),s=this.coplanarPoint(Br).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new Hi,mu=new vt(.5,.5),Hs=new B;class aa{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],m=r[7],v=r[8],g=r[9],d=r[10],u=r[11],w=r[12],A=r[13],M=r[14],D=r[15];if(s[0].setComponents(c-a,m-h,u-v,D-w).normalize(),s[1].setComponents(c+a,m+h,u+v,D+w).normalize(),s[2].setComponents(c+o,m+f,u+g,D+A).normalize(),s[3].setComponents(c-o,m-f,u-g,D-A).normalize(),n)s[4].setComponents(l,p,d,M).normalize(),s[5].setComponents(c-l,m-p,u-d,D-M).normalize();else if(s[4].setComponents(c-l,m-p,u-d,D-M).normalize(),e===fn)s[5].setComponents(c+l,m+p,u+d,D+M).normalize();else if(e===hr)s[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);const e=mu.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hs.x=s.normal.x>0?t.max.x:t.min.x,Hs.y=s.normal.y>0?t.max.y:t.min.y,Hs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gu extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ka=new ce,ko=new ra,Gs=new Hi,Ws=new B;class vu extends xe{constructor(t=new Oe,e=new gu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),Gs.radius+=r,t.ray.intersectsSphere(Gs)===!1)return;Ka.copy(s).invert(),ko.copy(t.ray).applyMatrix4(Ka);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=p,g=m;v<g;v++){const d=c.getX(v);Ws.fromBufferAttribute(f,d),ja(Ws,d,l,s,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=p,g=m;v<g;v++)Ws.fromBufferAttribute(f,v),ja(Ws,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ja(i,t,e,n,s,r,a){const o=ko.distanceSqToPoint(i);if(o<e){const l=new B;ko.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rc extends we{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oc extends we{constructor(t,e,n=ni,s,r,a,o=Ze,l=Ze,c,h=hs,f=1){if(h!==hs&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ac extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ms extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],m=[];let v=0;const g=[],d=n/2;let u=0;w(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(m,2));function w(){const M=new B,D=new B;let R=0;const U=(e-t)/n;for(let z=0;z<=r;z++){const y=[],S=z/r,I=S*(e-t)+t;for(let G=0;G<=s;G++){const Z=G/s,it=Z*l+o,Q=Math.sin(it),nt=Math.cos(it);D.x=I*Q,D.y=-S*n+d,D.z=I*nt,f.push(D.x,D.y,D.z),M.set(Q,U,nt).normalize(),p.push(M.x,M.y,M.z),m.push(Z,1-S),y.push(v++)}g.push(y)}for(let z=0;z<s;z++)for(let y=0;y<r;y++){const S=g[y][z],I=g[y+1][z],G=g[y+1][z+1],Z=g[y][z+1];(t>0||y!==0)&&(h.push(S,I,Z),R+=3),(e>0||y!==r-1)&&(h.push(I,G,Z),R+=3)}c.addGroup(u,R,0),u+=R}function A(M){const D=v,R=new vt,U=new B;let z=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,d*S,0),p.push(0,S,0),m.push(.5,.5),v++;const I=v;for(let G=0;G<=s;G++){const it=G/s*l+o,Q=Math.cos(it),nt=Math.sin(it);U.x=y*nt,U.y=d*S,U.z=y*Q,f.push(U.x,U.y,U.z),p.push(0,S,0),R.x=Q*.5+.5,R.y=nt*.5*S+.5,m.push(R.x,R.y),v++}for(let G=0;G<s;G++){const Z=D+G,it=I+G;M===!0?h.push(it,it+1,Z):h.push(it+1,it,Z),z+=3}c.addGroup(u,z,M===!0?1:2),u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],a=[],o=new B,l=new ce;for(let m=0;m<=t;m++){const v=m/t;s[m]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Yt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Yt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class la extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*f+this.aX,c=p*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends la{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ca(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,m*=h,s(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Xs=new B,zr=new ca,Vr=new ca,kr=new ca;class _u extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xs.subVectors(s[0],s[1]).add(s[0]),c=Xs);const f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(h),m);g<1e-4&&(g=1),v<1e-4&&(v=g),d<1e-4&&(d=g),zr.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,v,g,d),Vr.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,v,g,d),kr.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,v,g,d)}else this.curveType==="catmullrom"&&(zr.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Vr.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),kr.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(zr.calc(l),Vr.calc(l),kr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ja(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Mu(i,t){const e=1-i;return e*e*t}function Su(i,t){return 2*(1-i)*i*t}function yu(i,t){return i*i*t}function is(i,t,e,n){return Mu(i,t)+Su(i,e)+yu(i,n)}function Eu(i,t){const e=1-i;return e*e*e*t}function Tu(i,t){const e=1-i;return 3*e*e*i*t}function Au(i,t){return 3*(1-i)*i*i*t}function bu(i,t){return i*i*i*t}function ss(i,t,e,n,s){return Eu(i,t)+Tu(i,e)+Au(i,n)+bu(i,s)}class lc extends mn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wu extends mn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y),ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cc extends mn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends mn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hc extends mn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends mn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y),is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uc extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ja(o,l.x,c.x,h.x,f.x),Ja(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Ho=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:_u,CubicBezierCurve:lc,CubicBezierCurve3:wu,EllipseCurve:la,LineCurve:cc,LineCurve3:Ru,QuadraticBezierCurve:hc,QuadraticBezierCurve3:Cu,SplineCurve:uc});class Pu extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}}class Qa extends Pu{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new cc(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new hc(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new lc(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new la(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fc extends Qa{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}}function Du(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=dc(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fu(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const m=i[p],v=i[p+1];m<o&&(o=m),v<l&&(l=v),m>h&&(h=m),v>f&&(f=v)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return gs(r,a,e,o,l,c,0),a}function dc(i,t,e,n,s){let r;if(s===Yu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$a(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$a(a/n|0,i[a],i[a+1],r);return r&&Vi(r,r.next)&&(xs(r),r=r.next),r}function si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vi(e,e.next)||pe(e.prev,e,e.next)===0)){if(xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ku(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Uu(i,n,s,r):Lu(i)){t.push(l.i,i.i,c.i),xs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Iu(si(i),t),gs(i,t,e,n,s,r,2)):a===2&&Nu(i,t,e,n,s,r):gs(si(i),t,e,n,s,r,1);break}}}function Lu(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c);let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=p&&v.y>=f&&v.y<=m&&$i(s,o,r,l,a,c,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Uu(i,t,e,n){const s=i.prev,r=i,a=i.next;if(pe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,m=Math.min(o,l,c),v=Math.min(h,f,p),g=Math.max(o,l,c),d=Math.max(h,f,p),u=Go(m,v,t,e,n),w=Go(g,d,t,e,n);let A=i.prevZ,M=i.nextZ;for(;A&&A.z>=u&&M&&M.z<=w;){if(A.x>=m&&A.x<=g&&A.y>=v&&A.y<=d&&A!==s&&A!==a&&$i(o,h,l,f,c,p,A.x,A.y)&&pe(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=m&&M.x<=g&&M.y>=v&&M.y<=d&&M!==s&&M!==a&&$i(o,h,l,f,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=u;){if(A.x>=m&&A.x<=g&&A.y>=v&&A.y<=d&&A!==s&&A!==a&&$i(o,h,l,f,c,p,A.x,A.y)&&pe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=w;){if(M.x>=m&&M.x<=g&&M.y>=v&&M.y<=d&&M!==s&&M!==a&&$i(o,h,l,f,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Iu(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Vi(n,s)&&mc(n,e,e.next,s)&&vs(n,s)&&vs(s,n)&&(t.push(n.i,e.i,s.i),xs(e),xs(e.next),e=i=s),e=e.next}while(e!==i);return si(e)}function Nu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wu(a,o)){let l=gc(a,o);a=si(a,a.next),l=si(l,l.next),gs(a,t,e,n,s,r,0),gs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fu(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=dc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gu(c))}s.sort(Ou);for(let r=0;r<s.length;r++)e=Bu(s[r],e);return e}function Ou(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bu(i,t){const e=zu(i,t);if(!e)return t;const n=gc(e,i);return si(n,n.next),si(e,e.next)}function zu(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Vi(i,e))return e;do{if(Vi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);vs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Vu(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Vu(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function ku(i,t,e,n){let s=i;do s.z===0&&(s.z=Go(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hu(s)}function Hu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Go(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $i(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pc(i,t,e,n,s,r,a,o)}function Wu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xu(i,t)&&(vs(i,t)&&vs(t,i)&&qu(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||Vi(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vi(i,t){return i.x===t.x&&i.y===t.y}function mc(i,t,e,n){const s=Ys(pe(i,t,e)),r=Ys(pe(i,t,n)),a=Ys(pe(e,n,i)),o=Ys(pe(e,n,t));return!!(s!==r&&a!==o||s===0&&qs(i,e,t)||r===0&&qs(i,n,t)||a===0&&qs(e,i,n)||o===0&&qs(e,t,n))}function qs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ys(i){return i>0?1:i<0?-1:0}function Xu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vs(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function qu(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gc(i,t){const e=Wo(i.i,i.x,i.y),n=Wo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $a(i,t,e,n){const s=Wo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Zu{static triangulate(t,e,n=2){return Du(t,e,n)}}class Ci{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];tl(t),el(n,t);let a=t.length;e.forEach(tl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,el(n,e[l]);const o=Zu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function tl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function el(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ha extends Oe{constructor(t=new fc([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ku;let A,M=!1,D,R,U,z;u&&(A=u.getSpacedPoints(h),M=!0,p=!1,D=u.computeFrenetFrames(h,!1),R=new B,U=new B,z=new B),p||(d=0,m=0,v=0,g=0);const y=o.extractPoints(c);let S=y.shape;const I=y.holes;if(!Ci.isClockWise(S)){S=S.reverse();for(let P=0,F=I.length;P<F;P++){const L=I[P];Ci.isClockWise(L)&&(I[P]=L.reverse())}}function Z(P){const L=10000000000000001e-36;let N=P[0];for(let J=1;J<=P.length;J++){const Y=J%P.length,K=P[Y],pt=K.x-N.x,yt=K.y-N.y,T=pt*pt+yt*yt,_=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(N.x),Math.abs(N.y)),k=L*_*_;if(T<=k){P.splice(Y,1),J--;continue}N=K}}Z(S),I.forEach(Z);const it=I.length,Q=S;for(let P=0;P<it;P++){const F=I[P];S=S.concat(F)}function nt(P,F,L){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(F,L)}const at=S.length;function et(P,F,L){let N,J,Y;const K=P.x-F.x,pt=P.y-F.y,yt=L.x-P.x,T=L.y-P.y,_=K*K+pt*pt,k=K*T-pt*yt;if(Math.abs(k)>Number.EPSILON){const X=Math.sqrt(_),ot=Math.sqrt(yt*yt+T*T),j=F.x-pt/X,Et=F.y+K/X,ut=L.x-T/ot,Tt=L.y+yt/ot,bt=((ut-j)*T-(Tt-Et)*yt)/(K*T-pt*yt);N=j+K*bt-P.x,J=Et+pt*bt-P.y;const dt=N*N+J*J;if(dt<=2)return new vt(N,J);Y=Math.sqrt(dt/2)}else{let X=!1;K>Number.EPSILON?yt>Number.EPSILON&&(X=!0):K<-Number.EPSILON?yt<-Number.EPSILON&&(X=!0):Math.sign(pt)===Math.sign(T)&&(X=!0),X?(N=-pt,J=K,Y=Math.sqrt(_)):(N=K,J=pt,Y=Math.sqrt(_/2))}return new vt(N/Y,J/Y)}const xt=[];for(let P=0,F=Q.length,L=F-1,N=P+1;P<F;P++,L++,N++)L===F&&(L=0),N===F&&(N=0),xt[P]=et(Q[P],Q[L],Q[N]);const Mt=[];let Rt,Gt=xt.concat();for(let P=0,F=it;P<F;P++){const L=I[P];Rt=[];for(let N=0,J=L.length,Y=J-1,K=N+1;N<J;N++,Y++,K++)Y===J&&(Y=0),K===J&&(K=0),Rt[N]=et(L[N],L[Y],L[K]);Mt.push(Rt),Gt=Gt.concat(Rt)}let Vt;if(d===0)Vt=Ci.triangulateShape(Q,I);else{const P=[],F=[];for(let L=0;L<d;L++){const N=L/d,J=m*Math.cos(N*Math.PI/2),Y=v*Math.sin(N*Math.PI/2)+g;for(let K=0,pt=Q.length;K<pt;K++){const yt=nt(Q[K],xt[K],Y);Nt(yt.x,yt.y,-J),N===0&&P.push(yt)}for(let K=0,pt=it;K<pt;K++){const yt=I[K];Rt=Mt[K];const T=[];for(let _=0,k=yt.length;_<k;_++){const X=nt(yt[_],Rt[_],Y);Nt(X.x,X.y,-J),N===0&&T.push(X)}N===0&&F.push(T)}}Vt=Ci.triangulateShape(P,F)}const Xt=Vt.length,Jt=v+g;for(let P=0;P<at;P++){const F=p?nt(S[P],Gt[P],Jt):S[P];M?(U.copy(D.normals[0]).multiplyScalar(F.x),R.copy(D.binormals[0]).multiplyScalar(F.y),z.copy(A[0]).add(U).add(R),Nt(z.x,z.y,z.z)):Nt(F.x,F.y,0)}for(let P=1;P<=h;P++)for(let F=0;F<at;F++){const L=p?nt(S[F],Gt[F],Jt):S[F];M?(U.copy(D.normals[P]).multiplyScalar(L.x),R.copy(D.binormals[P]).multiplyScalar(L.y),z.copy(A[P]).add(U).add(R),Nt(z.x,z.y,z.z)):Nt(L.x,L.y,f/h*P)}for(let P=d-1;P>=0;P--){const F=P/d,L=m*Math.cos(F*Math.PI/2),N=v*Math.sin(F*Math.PI/2)+g;for(let J=0,Y=Q.length;J<Y;J++){const K=nt(Q[J],xt[J],N);Nt(K.x,K.y,f+L)}for(let J=0,Y=I.length;J<Y;J++){const K=I[J];Rt=Mt[J];for(let pt=0,yt=K.length;pt<yt;pt++){const T=nt(K[pt],Rt[pt],N);M?Nt(T.x,T.y+A[h-1].y,A[h-1].x+L):Nt(T.x,T.y,f+L)}}}rt(),lt();function rt(){const P=s.length/3;if(p){let F=0,L=at*F;for(let N=0;N<Xt;N++){const J=Vt[N];C(J[2]+L,J[1]+L,J[0]+L)}F=h+d*2,L=at*F;for(let N=0;N<Xt;N++){const J=Vt[N];C(J[0]+L,J[1]+L,J[2]+L)}}else{for(let F=0;F<Xt;F++){const L=Vt[F];C(L[2],L[1],L[0])}for(let F=0;F<Xt;F++){const L=Vt[F];C(L[0]+at*h,L[1]+at*h,L[2]+at*h)}}n.addGroup(P,s.length/3-P,0)}function lt(){const P=s.length/3;let F=0;wt(Q,F),F+=Q.length;for(let L=0,N=I.length;L<N;L++){const J=I[L];wt(J,F),F+=J.length}n.addGroup(P,s.length/3-P,1)}function wt(P,F){let L=P.length;for(;--L>=0;){const N=L;let J=L-1;J<0&&(J=P.length-1);for(let Y=0,K=h+d*2;Y<K;Y++){const pt=at*Y,yt=at*(Y+1),T=F+N+pt,_=F+J+pt,k=F+J+yt,X=F+N+yt;b(T,_,k,X)}}}function Nt(P,F,L){l.push(P),l.push(F),l.push(L)}function C(P,F,L){V(P),V(F),V(L);const N=s.length/3,J=w.generateTopUV(n,s,N-3,N-2,N-1);x(J[0]),x(J[1]),x(J[2])}function b(P,F,L,N){V(P),V(F),V(N),V(F),V(L),V(N);const J=s.length/3,Y=w.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);x(Y[0]),x(Y[1]),x(Y[3]),x(Y[1]),x(Y[2]),x(Y[3])}function V(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function x(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ju(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new ha(n,t.options)}}const Ku={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],m=t[s*3+1],v=t[s*3+2],g=t[r*3],d=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(p,1-v),new vt(g,1-u)]:[new vt(o,1-l),new vt(h,1-f),new vt(m,1-v),new vt(d,1-u)]}};function ju(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ci extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,m=[],v=[],g=[],d=[];for(let u=0;u<h;u++){const w=u*p-a;for(let A=0;A<c;A++){const M=A*f-r;v.push(M,-w,0),g.push(0,0,1),d.push(A/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){const A=w+c*u,M=w+c*(u+1),D=w+1+c*(u+1),R=w+1+c*u;m.push(A,M,R),m.push(M,D,R)}this.setIndex(m),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class ua extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new B,p=new B,m=[],v=[],g=[],d=[];for(let u=0;u<=n;u++){const w=[],A=u/n;let M=0;u===0&&a===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const R=D/e;f.x=-t*Math.cos(s+R*r)*Math.sin(a+A*o),f.y=t*Math.cos(a+A*o),f.z=t*Math.sin(s+R*r)*Math.sin(a+A*o),v.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(R+M,1-A),w.push(c++)}h.push(w)}for(let u=0;u<n;u++)for(let w=0;w<e;w++){const A=h[u][w+1],M=h[u][w],D=h[u+1][w],R=h[u+1][w+1];(u!==0||a>0)&&m.push(A,M,R),(u!==n-1||l<Math.PI)&&m.push(M,D,R)}this.setIndex(m),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rs extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ju extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qu extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class $u{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){const m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const tf=new $u;class fa{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}fa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ai=new WeakMap;class ef extends fa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Hr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ai.get(a);f===void 0&&(f=[],Ai.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=ds("img");function l(){h(),e&&e(this);const f=Ai.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onLoad&&m.onLoad(this)}Ai.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Hr.remove(`image:${t}`);const p=Ai.get(this)||[];for(let m=0;m<p.length;m++){const v=p[m];v.onError&&v.onError(f)}Ai.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hr.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class nf extends fa{constructor(t){super(t)}load(t,e,n,s){const r=new we,a=new ef(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class da extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sf extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ce,nl=new B,il=new B;class vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nl.setFromMatrixPosition(t.matrixWorld),e.position.copy(nl),il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(il),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sl=new ce,Qi=new B,Wr=new B;class rf extends vc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qi),Wr.copy(n.position),Wr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wr),n.updateMatrixWorld(),s.makeTranslation(-Qi.x,-Qi.y,-Qi.z),sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,n.coordinateSystem,n.reversedDepth)}}class of extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xc extends ec{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends vc{constructor(){super(new xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zs extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class os{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class cf extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function rl(i,t,e,n){const s=hf(n);switch(e){case Hl:return i*t;case $o:return i*t/s.components*s.byteLength;case ta:return i*t/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case ea:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case na:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(t,8)/2;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case No:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(i){switch(i){case dn:case Bl:return{byteLength:1,components:1};case ls:case zl:case ki:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case ni:case jo:case un:return{byteLength:4,components:1};case Vl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zo);function _c(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<f.length;m++){const v=f[p],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Af=`#ifdef USE_IRIDESCENCE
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
#endif`,bf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nf=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ud=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ad=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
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
#endif`,Nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,jd=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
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
}`,Ip=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Hp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:yf,beginnormal_vertex:Ef,bsdfs:Tf,iridescence_fragment:Af,bumpmap_pars_fragment:bf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:Df,color_pars_fragment:Lf,color_pars_vertex:Uf,color_vertex:If,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:Vf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sd,envmap_vertex:Zf,fog_vertex:Kf,fog_pars_vertex:jf,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:od,lights_phong_fragment:ad,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:fd,lights_fragment_end:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:vd,map_fragment:xd,map_pars_fragment:_d,map_particle_fragment:Md,map_particle_pars_fragment:Sd,metalnessmap_fragment:yd,metalnessmap_pars_fragment:Ed,morphinstance_vertex:Td,morphcolor_vertex:Ad,morphnormal_vertex:bd,morphtarget_pars_vertex:wd,morphtarget_vertex:Rd,normal_fragment_begin:Cd,normal_fragment_maps:Pd,normal_pars_fragment:Dd,normal_pars_vertex:Ld,normal_vertex:Ud,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Nd,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:Od,iridescence_pars_fragment:Bd,opaque_fragment:zd,packing:Vd,premultiplied_alpha_fragment:kd,project_vertex:Hd,dithering_fragment:Gd,dithering_pars_fragment:Wd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Kd,shadowmask_pars_fragment:jd,skinbase_vertex:Jd,skinning_pars_vertex:Qd,skinning_vertex:$d,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:vp,depth_frag:xp,distanceRGBA_vert:_p,distanceRGBA_frag:Mp,equirect_vert:Sp,equirect_frag:yp,linedashed_vert:Ep,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:bp,meshlambert_vert:wp,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Dp,meshnormal_frag:Lp,meshphong_vert:Up,meshphong_frag:Ip,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:zp,points_frag:Vp,shadow_vert:kp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Wp},St={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ln={basic:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ue([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ue([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ue([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ue([St.points,St.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ue([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ue([St.common,St.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ue([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ue([St.sprite,St.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ue([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ue([St.lights,St.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ln.physical={uniforms:Ue([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ks={r:0,b:0,g:0},Kn=new pn,Xp=new ce;function qp(i,t,e,n,s,r,a){const o=new Kt(0);let l=r===!0?0:1,c,h,f=null,p=0,m=null;function v(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function g(A){let M=!1;const D=v(A);D===null?u(o,l):D&&D.isColor&&(u(D,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(A,M){const D=v(M);D&&(D.isCubeTexture||D.mapping===fr)?(h===void 0&&(h=new be(new li(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:zi(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kn.copy(M.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(Kn)),h.material.toneMapped=ne.getTransfer(D.colorSpace)!==re,(f!==D||p!==D.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,p=D.version,m=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new be(new ci(2,2),new tn({name:"BackgroundMaterial",uniforms:zi(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(D.colorSpace)!==re,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||p!==D.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=D,p=D.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,M){A.getRGB(Ks,tc(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,u(o,l)},render:g,addToRenderList:d,dispose:w}}function Yp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(S,I,G,Z,it){let Q=!1;const nt=f(Z,G,I);r!==nt&&(r=nt,c(r.object)),Q=m(S,Z,G,it),Q&&v(S,Z,G,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(S,I,G,Z),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,I,G){const Z=G.wireframe===!0;let it=n[S.id];it===void 0&&(it={},n[S.id]=it);let Q=it[I.id];Q===void 0&&(Q={},it[I.id]=Q);let nt=Q[Z];return nt===void 0&&(nt=p(l()),Q[Z]=nt),nt}function p(S){const I=[],G=[],Z=[];for(let it=0;it<e;it++)I[it]=0,G[it]=0,Z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:Z,object:S,attributes:{},index:null}}function m(S,I,G,Z){const it=r.attributes,Q=I.attributes;let nt=0;const at=G.getAttributes();for(const et in at)if(at[et].location>=0){const Mt=it[et];let Rt=Q[et];if(Rt===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),Mt===void 0||Mt.attribute!==Rt||Rt&&Mt.data!==Rt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==Z}function v(S,I,G,Z){const it={},Q=I.attributes;let nt=0;const at=G.getAttributes();for(const et in at)if(at[et].location>=0){let Mt=Q[et];Mt===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));const Rt={};Rt.attribute=Mt,Mt&&Mt.data&&(Rt.data=Mt.data),it[et]=Rt,nt++}r.attributes=it,r.attributesNum=nt,r.index=Z}function g(){const S=r.newAttributes;for(let I=0,G=S.length;I<G;I++)S[I]=0}function d(S){u(S,0)}function u(S,I){const G=r.newAttributes,Z=r.enabledAttributes,it=r.attributeDivisors;G[S]=1,Z[S]===0&&(i.enableVertexAttribArray(S),Z[S]=1),it[S]!==I&&(i.vertexAttribDivisor(S,I),it[S]=I)}function w(){const S=r.newAttributes,I=r.enabledAttributes;for(let G=0,Z=I.length;G<Z;G++)I[G]!==S[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function A(S,I,G,Z,it,Q,nt){nt===!0?i.vertexAttribIPointer(S,I,G,it,Q):i.vertexAttribPointer(S,I,G,Z,it,Q)}function M(S,I,G,Z){g();const it=Z.attributes,Q=G.getAttributes(),nt=I.defaultAttributeValues;for(const at in Q){const et=Q[at];if(et.location>=0){let xt=it[at];if(xt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),xt!==void 0){const Mt=xt.normalized,Rt=xt.itemSize,Gt=t.get(xt);if(Gt===void 0)continue;const Vt=Gt.buffer,Xt=Gt.type,Jt=Gt.bytesPerElement,rt=Xt===i.INT||Xt===i.UNSIGNED_INT||xt.gpuType===jo;if(xt.isInterleavedBufferAttribute){const lt=xt.data,wt=lt.stride,Nt=xt.offset;if(lt.isInstancedInterleavedBuffer){for(let C=0;C<et.locationSize;C++)u(et.location+C,lt.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let C=0;C<et.locationSize;C++)d(et.location+C);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let C=0;C<et.locationSize;C++)A(et.location+C,Rt/et.locationSize,Xt,Mt,wt*Jt,(Nt+Rt/et.locationSize*C)*Jt,rt)}else{if(xt.isInstancedBufferAttribute){for(let lt=0;lt<et.locationSize;lt++)u(et.location+lt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let lt=0;lt<et.locationSize;lt++)d(et.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let lt=0;lt<et.locationSize;lt++)A(et.location+lt,Rt/et.locationSize,Xt,Mt,Rt*Jt,Rt/et.locationSize*lt*Jt,rt)}}else if(nt!==void 0){const Mt=nt[at];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(et.location,Mt);break;case 3:i.vertexAttrib3fv(et.location,Mt);break;case 4:i.vertexAttrib4fv(et.location,Mt);break;default:i.vertexAttrib1fv(et.location,Mt)}}}}w()}function D(){z();for(const S in n){const I=n[S];for(const G in I){const Z=I[G];for(const it in Z)h(Z[it].object),delete Z[it];delete I[G]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const G in I){const Z=I[G];for(const it in Z)h(Z[it].object),delete Z[it];delete I[G]}delete n[S.id]}function U(S){for(const I in n){const G=n[I];if(G[S.id]===void 0)continue;const Z=G[S.id];for(const it in Z)h(Z[it].object),delete Z[it];delete G[S.id]}}function z(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:g,enableAttribute:d,disableUnusedAttributes:w}}function Zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function l(c,h,f,p){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],h[v],p[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*p[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==$e&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const z=U===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==dn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==un&&!z)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:D,maxSamples:R}}function jp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Fn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,m){const v=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?h(null):c();else{const w=r?0:n,A=w*4;let M=u.clippingState||null;l.value=M,M=h(v,p,A,m);for(let D=0;D!==A;++D)M[D]=e[D];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,m,v){const g=f!==null?f.length:0;let d=null;if(g!==0){if(d=l.value,v!==!0||d===null){const u=m+g*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<u)&&(d=new Float32Array(u));for(let A=0,M=m;A!==g;++A,M+=4)a.copy(f[A]).applyMatrix4(w,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function Jp(i){let t=new WeakMap;function e(a,o){return o===lr?a.mapping=Fi:o===ho&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===lr||o===ho)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Pi=4,ol=[.125,.215,.35,.446,.526,.582],$n=20,Xr=new xc,al=new Kt;let qr=null,Yr=0,Zr=0,Kr=!1;const Jn=(1+Math.sqrt(5))/2,bi=1/Jn,ll=[new B(-Jn,bi,0),new B(Jn,bi,0),new B(-bi,0,Jn),new B(bi,0,Jn),new B(0,Jn,-bi),new B(0,Jn,bi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Qp=new B;class Xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qp}=r;qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qr,Yr,Zr),this._renderer.xr.enabled=Kr,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:ki,format:$e,colorSpace:Bi,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,s,r){const l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(al),f.toneMapping=kn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new Jl({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),d=new be(new li,g);let u=!1;const w=t.background;w?w.isColor&&(g.color.copy(w),t.background=null,u=!0):(g.color.copy(al),u=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));const D=this._cubeSize;js(s,M*D,A>2?D:0,D,D),f.setRenderTarget(s),u&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fi||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;js(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ll[(s-r-1)%ll.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new be(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*$n-1),g=r/v,d=isFinite(r)?1+Math.floor(h*g):$n;d>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${$n}`);const u=[];let w=0;for(let U=0;U<$n;++U){const z=U/g,y=Math.exp(-z*z/2);u.push(y),U===0?w+=y:U<d&&(w+=2*y)}for(let U=0;U<u.length;U++)u[U]=u[U]/w;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:A}=this;p.dTheta.value=v,p.mipInt.value=A-n;const M=this._sizeLods[s],D=3*M*(s>A-Pi?s-A+Pi:0),R=4*(this._cubeSize-M);js(e,D,R,3*M,2*M),l.setRenderTarget(e),l.render(f,Xr)}}function $p(i){const t=[],e=[],n=[];let s=i;const r=i-Pi+1+ol.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Pi?l=ol[a-i+Pi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,g=3,d=2,u=1,w=new Float32Array(g*v*m),A=new Float32Array(d*v*m),M=new Float32Array(u*v*m);for(let R=0;R<m;R++){const U=R%3*2/3-1,z=R>2?0:-1,y=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];w.set(y,g*v*R),A.set(p,d*v*R);const S=[R,R,R,R,R,R];M.set(S,u*v*R)}const D=new Oe;D.setAttribute("position",new Ne(w,g)),D.setAttribute("uv",new Ne(A,d)),D.setAttribute("faceIndex",new Ne(M,u)),t.push(D),s>Pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new ii(i,t,e);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){const n=new Float32Array($n),s=new B(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function hl(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ul(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function em(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===lr||l===ho,h=l===Fi||l===Oi;if(c||h){let f=t.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Xo(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Xo(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function nm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(f){const p=[],m=f.index,v=f.attributes.position;let g=0;if(m!==null){const w=m.array;g=m.version;for(let A=0,M=w.length;A<M;A+=3){const D=w[A+0],R=w[A+1],U=w[A+2];p.push(D,R,R,U,U,D)}}else if(v!==void 0){const w=v.array;g=v.version;for(let A=0,M=w.length/3-1;A<M;A+=3){const D=A+0,R=A+1,U=A+2;p.push(D,R,R,U,U,D)}}else return;const d=new(Yl(p)?$l:Ql)(p,1);d.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,d)}function h(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,p*a,v),e.update(m,n,v))}function h(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,v);let d=0;for(let u=0;u<v;u++)d+=m[u];e.update(d,n,1)}function f(p,m,v,g){if(v===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)c(p[u]/a,m[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,g,0,v);let u=0;for(let w=0;w<v;w++)u+=m[w]*g[w];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let S=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var m=S;p!==void 0&&p.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),d===!0&&(M=3);let D=o.attributes.position.count*M,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const U=new Float32Array(D*R*4*f),z=new Zl(U,D,R,f);z.type=un,z.needsUpdate=!0;const y=M*4;for(let I=0;I<f;I++){const G=u[I],Z=w[I],it=A[I],Q=D*R*4*I;for(let nt=0;nt<G.count;nt++){const at=nt*y;v===!0&&(s.fromBufferAttribute(G,nt),U[Q+at+0]=s.x,U[Q+at+1]=s.y,U[Q+at+2]=s.z,U[Q+at+3]=0),g===!0&&(s.fromBufferAttribute(Z,nt),U[Q+at+4]=s.x,U[Q+at+5]=s.y,U[Q+at+6]=s.z,U[Q+at+7]=0),d===!0&&(s.fromBufferAttribute(it,nt),U[Q+at+8]=s.x,U[Q+at+9]=s.y,U[Q+at+10]=s.z,U[Q+at+11]=it.itemSize===4?s.w:1)}}p={count:f,texture:z,size:new vt(D,R)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let d=0;d<c.length;d++)v+=c[d];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Mc=new we,fl=new oc(1,1),Sc=new Zl,yc=new Hh,Ec=new nc,dl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),vl=new Float32Array(4);function Wi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dr(i,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;vl.set(n),i.uniformMatrix2fv(this.addr,!1,vl),Se(e,n)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;gl.set(n),i.uniformMatrix3fv(this.addr,!1,gl),Se(e,n)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;ml.set(n),i.uniformMatrix4fv(this.addr,!1,ml),Se(e,n)}}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fl.compareFunction=ql,r=fl):r=Mc,e.setTexture2D(t||r,s)}function Tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yc,s)}function Am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ec,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sc,s)}function wm(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return Mm;case 36295:return Sm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return bm}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){const e=Wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){const e=Wi(t,this.size,3);i.uniform3fv(this.addr,e)}function Dm(i,t){const e=Wi(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){const e=Wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){const e=Wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Im(i,t){const e=Wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function Vm(i,t){i.uniform2uiv(this.addr,t)}function km(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mc,r[a])}function Wm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yc,r[a])}function Xm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ec,r[a])}function qm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sc,r[a])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Dm;case 35674:return Lm;case 35675:return Um;case 35676:return Im;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return Vm;case 36295:return km;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class Km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}}class jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function xl(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){const n=i.name,s=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),a=jr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xl(e,c===void 0?new Zm(o,i,t):new Km(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jm(o),xl(e,f)),e=f}}}class rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Jm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function _l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Qm=37297;let $m=0;function tg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ml=new qt;function eg(i){ne._getMatrix(Ml,ne.workingColorSpace,i);const t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(t),o)}else return r}function ng(i,t){const e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case Fl:e="ACESFilmic";break;case oh:e="AgX";break;case ah:e="Neutral";break;case rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new B;function sg(){ne.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function og(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ts(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function El(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(i){return i.replace(lg,hg)}const cg=new Map;function hg(i,t){let e=Zt[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qo(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(i){return i.replace(ug,fg)}function fg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Al(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ko?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fi:case Oi:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case th:t="ENVMAP_BLENDING_MIX";break;case eh:t="ENVMAP_BLENDING_ADD";break}return t}function vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=dg(e),c=pg(e),h=mg(e),f=gg(e),p=vg(e),m=rg(e),v=og(r),g=s.createProgram();let d,u,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ts).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ts).join(`
`),u.length>0&&(u+=`
`)):(d=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),u=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==kn?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),a=qo(a),a=yl(a,e),a=El(a,e),o=qo(o),o=yl(o,e),o=El(o,e),a=Tl(a),o=Tl(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const A=w+d+a,M=w+u+o,D=_l(s,s.VERTEX_SHADER,A),R=_l(s,s.FRAGMENT_SHADER,M);s.attachShader(g,D),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function U(I){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(g)||"",Z=s.getShaderInfoLog(D)||"",it=s.getShaderInfoLog(R)||"",Q=G.trim(),nt=Z.trim(),at=it.trim();let et=!0,xt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,R);else{const Mt=Sl(s,D,"vertex"),Rt=Sl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Q+`
`+Mt+`
`+Rt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(nt===""||at==="")&&(xt=!1);xt&&(I.diagnostics={runnable:et,programLog:Q,vertexShader:{log:nt,prefix:d},fragmentShader:{log:at,prefix:u}})}s.deleteShader(D),s.deleteShader(R),z=new rr(s,g),y=ag(s,g)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let y;this.getAttributes=function(){return y===void 0&&U(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Qm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=R,this}let _g=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sg(t),e.set(t,n)),n}}class Sg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function yg(i,t,e,n,s,r,a){const o=new Kl,l=new Mg,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,S,I,G,Z){const it=G.fog,Q=Z.geometry,nt=y.isMeshStandardMaterial?G.environment:null,at=(y.isMeshStandardMaterial?e:t).get(y.envMap||nt),et=at&&at.mapping===fr?at.image.height:null,xt=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const Mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=Mt!==void 0?Mt.length:0;let Gt=0;Q.morphAttributes.position!==void 0&&(Gt=1),Q.morphAttributes.normal!==void 0&&(Gt=2),Q.morphAttributes.color!==void 0&&(Gt=3);let Vt,Xt,Jt,rt;if(xt){const te=ln[xt];Vt=te.vertexShader,Xt=te.fragmentShader}else Vt=y.vertexShader,Xt=y.fragmentShader,l.update(y),Jt=l.getVertexShaderID(y),rt=l.getFragmentShaderID(y);const lt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Nt=Z.isInstancedMesh===!0,C=Z.isBatchedMesh===!0,b=!!y.map,V=!!y.matcap,x=!!at,P=!!y.aoMap,F=!!y.lightMap,L=!!y.bumpMap,N=!!y.normalMap,J=!!y.displacementMap,Y=!!y.emissiveMap,K=!!y.metalnessMap,pt=!!y.roughnessMap,yt=y.anisotropy>0,T=y.clearcoat>0,_=y.dispersion>0,k=y.iridescence>0,X=y.sheen>0,ot=y.transmission>0,j=yt&&!!y.anisotropyMap,Et=T&&!!y.clearcoatMap,ut=T&&!!y.clearcoatNormalMap,Tt=T&&!!y.clearcoatRoughnessMap,bt=k&&!!y.iridescenceMap,dt=k&&!!y.iridescenceThicknessMap,gt=X&&!!y.sheenColorMap,Ft=X&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,q=!!y.specularColorMap,Ct=!!y.specularIntensityMap,O=ot&&!!y.transmissionMap,ht=ot&&!!y.thicknessMap,ft=!!y.gradientMap,_t=!!y.alphaMap,ct=y.alphaTest>0,st=!!y.alphaHash,Dt=!!y.extensions;let kt=kn;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(kt=i.toneMapping);const ie={shaderID:xt,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:Xt,defines:y.defines,customVertexShaderID:Jt,customFragmentShaderID:rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:C,batchingColor:C&&Z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&Z.instanceColor!==null,instancingMorph:Nt&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Bi,alphaToCoverage:!!y.alphaToCoverage,map:b,matcap:V,envMap:x,envMapMode:x&&at.mapping,envMapCubeUVHeight:et,aoMap:P,lightMap:F,bumpMap:L,normalMap:N,displacementMap:p&&J,emissiveMap:Y,normalMapObjectSpace:N&&y.normalMapType===uh,normalMapTangentSpace:N&&y.normalMapType===Xl,metalnessMap:K,roughnessMap:pt,anisotropy:yt,anisotropyMap:j,clearcoat:T,clearcoatMap:Et,clearcoatNormalMap:ut,clearcoatRoughnessMap:Tt,dispersion:_,iridescence:k,iridescenceMap:bt,iridescenceThicknessMap:dt,sheen:X,sheenColorMap:gt,sheenRoughnessMap:Ft,specularMap:Ut,specularColorMap:q,specularIntensityMap:Ct,transmission:ot,transmissionMap:O,thicknessMap:ht,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Li&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:ct,alphaHash:st,combine:y.combine,mapUv:b&&g(y.map.channel),aoMapUv:P&&g(y.aoMap.channel),lightMapUv:F&&g(y.lightMap.channel),bumpMapUv:L&&g(y.bumpMap.channel),normalMapUv:N&&g(y.normalMap.channel),displacementMapUv:J&&g(y.displacementMap.channel),emissiveMapUv:Y&&g(y.emissiveMap.channel),metalnessMapUv:K&&g(y.metalnessMap.channel),roughnessMapUv:pt&&g(y.roughnessMap.channel),anisotropyMapUv:j&&g(y.anisotropyMap.channel),clearcoatMapUv:Et&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(y.sheenRoughnessMap.channel),specularMapUv:Ut&&g(y.specularMap.channel),specularColorMapUv:q&&g(y.specularColorMap.channel),specularIntensityMapUv:Ct&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:ht&&g(y.thicknessMap.channel),alphaMapUv:_t&&g(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(N||yt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!Q.attributes.uv&&(b||_t),fog:!!it,useFog:y.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:Z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:b&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:Y&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||C)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function u(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(w(S,y),A(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function w(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function A(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const S=v[y.type];let I;if(S){const G=ln[S];I=ru.clone(G.uniforms)}else I=y.uniforms;return I}function D(y,S){let I;for(let G=0,Z=h.length;G<Z;G++){const it=h[G];if(it.cacheKey===S){I=it,++I.usedTimes;break}}return I===void 0&&(I=new xg(i,S,y,r),h.push(I)),I}function R(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function U(y){l.remove(y)}function z(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:M,acquireProgram:D,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:z}}function Eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,p,m,v,g,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=g,u.group=d),t++,u}function o(f,p,m,v,g,d){const u=a(f,p,m,v,g,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(f,p,m,v,g,d){const u=a(f,p,m,v,g,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,p){e.length>1&&e.sort(f||Tg),n.length>1&&n.sort(p||bl),s.length>1&&s.sort(p||bl)}function h(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ag(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new wl,i.set(n,[a])):s>=r.length?(a=new wl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Kt};break;case"SpotLight":e={position:new B,direction:new B,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Rg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i){const t=new bg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new ce,a=new ce;function o(c){let h=0,f=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,v=0,g=0,d=0,u=0,w=0,A=0,M=0,D=0,R=0,U=0;c.sort(Cg);for(let y=0,S=c.length;y<S;y++){const I=c[y],G=I.color,Z=I.intensity,it=I.distance,Q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*Z,f+=G.g*Z,p+=G.b*Z;else if(I.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(I.sh.coefficients[nt],Z);U++}else if(I.isDirectionalLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const at=I.shadow,et=e.get(I);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=nt,m++}else if(I.isSpotLight){const nt=t.get(I);nt.position.setFromMatrixPosition(I.matrixWorld),nt.color.copy(G).multiplyScalar(Z),nt.distance=it,nt.coneCos=Math.cos(I.angle),nt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),nt.decay=I.decay,n.spot[g]=nt;const at=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,at.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[g]=at.matrix,I.castShadow){const et=e.get(I);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,n.spotShadow[g]=et,n.spotShadowMap[g]=Q,M++}g++}else if(I.isRectAreaLight){const nt=t.get(I);nt.color.copy(G).multiplyScalar(Z),nt.halfWidth.set(I.width*.5,0,0),nt.halfHeight.set(0,I.height*.5,0),n.rectArea[d]=nt,d++}else if(I.isPointLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),nt.distance=I.distance,nt.decay=I.decay,I.castShadow){const at=I.shadow,et=e.get(I);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,et.shadowCameraNear=at.camera.near,et.shadowCameraFar=at.camera.far,n.pointShadow[v]=et,n.pointShadowMap[v]=Q,n.pointShadowMatrix[v]=I.shadow.matrix,A++}n.point[v]=nt,v++}else if(I.isHemisphereLight){const nt=t.get(I);nt.skyColor.copy(I.color).multiplyScalar(Z),nt.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[u]=nt,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const z=n.hash;(z.directionalLength!==m||z.pointLength!==v||z.spotLength!==g||z.rectAreaLength!==d||z.hemiLength!==u||z.numDirectionalShadows!==w||z.numPointShadows!==A||z.numSpotShadows!==M||z.numSpotMaps!==D||z.numLightProbes!==U)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=d,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=U,z.directionalLength=m,z.pointLength=v,z.spotLength=g,z.rectAreaLength=d,z.hemiLength=u,z.numDirectionalShadows=w,z.numPointShadows=A,z.numSpotShadows=M,z.numSpotMaps=D,z.numLightProbes=U,n.version=Rg++)}function l(c,h){let f=0,p=0,m=0,v=0,g=0;const d=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const A=c[u];if(A.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(A.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(A.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(A.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function Rl(i){const t=new Pg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Rl(i),t.set(s,[o])):r>=a.length?(o=new Rl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ig(i,t,e){let n=new aa;const s=new vt,r=new vt,a=new ae,o=new Ju({depthPacking:hh}),l=new Qu,c={},h=e.maxTextureSize,f={[Hn]:Fe,[Fe]:Hn,[cn]:cn},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Lg,fragmentShader:Ug}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new Oe;v.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new be(v,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let u=this.type;this.render=function(R,U,z){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Vn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Z=u!==En&&this.type===En,it=u===En&&this.type!==En;for(let Q=0,nt=R.length;Q<nt;Q++){const at=R[Q],et=at.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const xt=et.getFrameExtents();if(s.multiply(xt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,et.mapSize.y=r.y)),et.map===null||Z===!0||it===!0){const Rt=this.type!==En?{minFilter:Ze,magFilter:Ze}:{};et.map!==null&&et.map.dispose(),et.map=new ii(s.x,s.y,Rt),et.map.texture.name=at.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();const Mt=et.getViewportCount();for(let Rt=0;Rt<Mt;Rt++){const Gt=et.getViewport(Rt);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),G.viewport(a),et.updateMatrices(at,Rt),n=et.getFrustum(),M(U,z,et.camera,at,this.type)}et.isPointLightShadow!==!0&&this.type===En&&w(et,z),et.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(y,S,I)};function w(R,U){const z=t.update(g);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ii(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,z,p,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,z,m,g,null)}function A(R,U,z,y){let S=null;const I=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)S=I;else if(S=z.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const G=S.uuid,Z=U.uuid;let it=c[G];it===void 0&&(it={},c[G]=it);let Q=it[Z];Q===void 0&&(Q=S.clone(),it[Z]=Q,U.addEventListener("dispose",D)),S=Q}if(S.visible=U.visible,S.wireframe=U.wireframe,y===En?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:f[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=i.properties.get(S);G.light=z}return S}function M(R,U,z,y,S){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===En)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);const Z=t.update(R),it=R.material;if(Array.isArray(it)){const Q=Z.groups;for(let nt=0,at=Q.length;nt<at;nt++){const et=Q[nt],xt=it[et.materialIndex];if(xt&&xt.visible){const Mt=A(R,xt,y,S);R.onBeforeShadow(i,R,U,z,Z,Mt,et),i.renderBufferDirect(z,null,Z,Mt,R,et),R.onAfterShadow(i,R,U,z,Z,Mt,et)}}}else if(it.visible){const Q=A(R,it,y,S);R.onBeforeShadow(i,R,U,z,Z,Q,null),i.renderBufferDirect(z,null,Z,Q,R,null),R.onAfterShadow(i,R,U,z,Z,Q,null)}}const G=R.children;for(let Z=0,it=G.length;Z<it;Z++)M(G[Z],U,z,y,S)}function D(R){R.target.removeEventListener("dispose",D);for(const z in c){const y=c[z],S=R.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Ng={[io]:so,[ro]:lo,[oo]:co,[Ni]:ao,[so]:io,[lo]:ro,[co]:oo,[ao]:Ni};function Fg(i,t){function e(){let O=!1;const ht=new ae;let ft=null;const _t=new ae(0,0,0,0);return{setMask:function(ct){ft!==ct&&!O&&(i.colorMask(ct,ct,ct,ct),ft=ct)},setLocked:function(ct){O=ct},setClear:function(ct,st,Dt,kt,ie){ie===!0&&(ct*=kt,st*=kt,Dt*=kt),ht.set(ct,st,Dt,kt),_t.equals(ht)===!1&&(i.clearColor(ct,st,Dt,kt),_t.copy(ht))},reset:function(){O=!1,ft=null,_t.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,ft=null,_t=null,ct=null;return{setReversed:function(st){if(ht!==st){const Dt=t.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ht=st;const kt=ct;ct=null,this.setClear(kt)}},getReversed:function(){return ht},setTest:function(st){st?lt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(st){ft!==st&&!O&&(i.depthMask(st),ft=st)},setFunc:function(st){if(ht&&(st=Ng[st]),_t!==st){switch(st){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=st}},setLocked:function(st){O=st},setClear:function(st){ct!==st&&(ht&&(st=1-st),i.clearDepth(st),ct=st)},reset:function(){O=!1,ft=null,_t=null,ct=null,ht=!1}}}function s(){let O=!1,ht=null,ft=null,_t=null,ct=null,st=null,Dt=null,kt=null,ie=null;return{setTest:function(te){O||(te?lt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!O&&(i.stencilMask(te),ht=te)},setFunc:function(te,Ke,on){(ft!==te||_t!==Ke||ct!==on)&&(i.stencilFunc(te,Ke,on),ft=te,_t=Ke,ct=on)},setOp:function(te,Ke,on){(st!==te||Dt!==Ke||kt!==on)&&(i.stencilOp(te,Ke,on),st=te,Dt=Ke,kt=on)},setLocked:function(te){O=te},setClear:function(te){ie!==te&&(i.clearStencil(te),ie=te)},reset:function(){O=!1,ht=null,ft=null,_t=null,ct=null,st=null,Dt=null,kt=null,ie=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,u=null,w=null,A=null,M=null,D=null,R=null,U=new Kt(0,0,0),z=0,y=!1,S=null,I=null,G=null,Z=null,it=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let nt=!1,at=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(et)[1]),nt=at>=1):et.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),nt=at>=2);let xt=null,Mt={};const Rt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Vt=new ae().fromArray(Rt),Xt=new ae().fromArray(Gt);function Jt(O,ht,ft,_t){const ct=new Uint8Array(4),st=i.createTexture();i.bindTexture(O,st),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<ft;Dt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(ht+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return st}const rt={};rt[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ni),L(!1),N(ya),lt(i.CULL_FACE),P(Vn);function lt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function wt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Nt(O,ht){return f[O]!==ht?(i.bindFramebuffer(O,ht),f[O]=ht,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function C(O,ht){let ft=m,_t=!1;if(O){ft=p.get(ht),ft===void 0&&(ft=[],p.set(ht,ft));const ct=O.textures;if(ft.length!==ct.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Dt=ct.length;st<Dt;st++)ft[st]=i.COLOR_ATTACHMENT0+st;ft.length=ct.length,_t=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ft)}function b(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const V={[Qn]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[Bc]:i.FUNC_REVERSE_SUBTRACT};V[zc]=i.MIN,V[Vc]=i.MAX;const x={[kc]:i.ZERO,[Hc]:i.ONE,[Gc]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[Zc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[jc]:i.CONSTANT_COLOR,[Jc]:i.ONE_MINUS_CONSTANT_COLOR,[Qc]:i.CONSTANT_ALPHA,[$c]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,ht,ft,_t,ct,st,Dt,kt,ie,te){if(O===Vn){g===!0&&(wt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),O!==Fc){if(O!==d||te!==y){if((u!==Qn||M!==Qn)&&(i.blendEquation(i.FUNC_ADD),u=Qn,M=Qn),te)switch(O){case Li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case Ea:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ta:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ea:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ta:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,A=null,D=null,R=null,U.set(0,0,0),z=0,d=O,y=te}return}ct=ct||ht,st=st||ft,Dt=Dt||_t,(ht!==u||ct!==M)&&(i.blendEquationSeparate(V[ht],V[ct]),u=ht,M=ct),(ft!==w||_t!==A||st!==D||Dt!==R)&&(i.blendFuncSeparate(x[ft],x[_t],x[st],x[Dt]),w=ft,A=_t,D=st,R=Dt),(kt.equals(U)===!1||ie!==z)&&(i.blendColor(kt.r,kt.g,kt.b,ie),U.copy(kt),z=ie),d=O,y=!1}function F(O,ht){O.side===cn?wt(i.CULL_FACE):lt(i.CULL_FACE);let ft=O.side===Fe;ht&&(ft=!ft),L(ft),O.blending===Li&&O.transparent===!1?P(Vn):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const _t=O.stencilWrite;o.setTest(_t),_t&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Y(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function N(O){O!==Uc?(lt(i.CULL_FACE),O!==I&&(O===ya?i.cullFace(i.BACK):O===Ic?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),I=O}function J(O){O!==G&&(nt&&i.lineWidth(O),G=O)}function Y(O,ht,ft){O?(lt(i.POLYGON_OFFSET_FILL),(Z!==ht||it!==ft)&&(i.polygonOffset(ht,ft),Z=ht,it=ft)):wt(i.POLYGON_OFFSET_FILL)}function K(O){O?lt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function pt(O){O===void 0&&(O=i.TEXTURE0+Q-1),xt!==O&&(i.activeTexture(O),xt=O)}function yt(O,ht,ft){ft===void 0&&(xt===null?ft=i.TEXTURE0+Q-1:ft=xt);let _t=Mt[ft];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[ft]=_t),(_t.type!==O||_t.texture!==ht)&&(xt!==ft&&(i.activeTexture(ft),xt=ft),i.bindTexture(O,ht||rt[O]),_t.type=O,_t.texture=ht)}function T(){const O=Mt[xt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(O){Vt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function Ft(O){Xt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Xt.copy(O))}function Ut(O,ht){let ft=c.get(ht);ft===void 0&&(ft=new WeakMap,c.set(ht,ft));let _t=ft.get(O);_t===void 0&&(_t=i.getUniformBlockIndex(ht,O.name),ft.set(O,_t))}function q(O,ht){const _t=c.get(ht).get(O);l.get(ht)!==_t&&(i.uniformBlockBinding(ht,_t,O.__bindingPointIndex),l.set(ht,_t))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,Mt={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,u=null,w=null,A=null,M=null,D=null,R=null,U=new Kt(0,0,0),z=0,y=!1,S=null,I=null,G=null,Z=null,it=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:wt,bindFramebuffer:Nt,drawBuffers:C,useProgram:b,setBlending:P,setMaterial:F,setFlipSided:L,setCullFace:N,setLineWidth:J,setPolygonOffset:Y,setScissorTest:K,activeTexture:pt,bindTexture:yt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:bt,texImage3D:dt,updateUBOMapping:Ut,uniformBlockBinding:q,texStorage2D:ut,texStorage3D:Tt,texSubImage2D:X,texSubImage3D:ot,compressedTexSubImage2D:j,compressedTexSubImage3D:Et,scissor:gt,viewport:Ft,reset:Ct}}function Og(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,_){return m?new OffscreenCanvas(T,_):ds("canvas")}function g(T,_,k){let X=1;const ot=yt(T);if((ot.width>k||ot.height>k)&&(X=k/Math.max(ot.width,ot.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(X*ot.width),Et=Math.floor(X*ot.height);f===void 0&&(f=v(j,Et));const ut=_?v(j,Et):f;return ut.width=j,ut.height=Et,ut.getContext("2d").drawImage(T,0,0,j,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+j+"x"+Et+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),T;return T}function d(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,_,k,X,ot=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=_;if(_===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),_===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){const Et=ot?cr:ne.getTransfer(X);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Et===re?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(T,_){let k;return T?_===null||_===ni||_===cs?k=i.DEPTH24_STENCIL8:_===un?k=i.DEPTH32F_STENCIL8:_===ls&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ni||_===cs?k=i.DEPTH_COMPONENT24:_===un?k=i.DEPTH_COMPONENT32F:_===ls&&(k=i.DEPTH_COMPONENT16),k}function D(T,_){return d(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ze&&T.minFilter!==hn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function R(T){const _=T.target;_.removeEventListener("dispose",R),z(_),_.isVideoTexture&&h.delete(_)}function U(T){const _=T.target;_.removeEventListener("dispose",U),S(_)}function z(T){const _=n.get(T);if(_.__webglInit===void 0)return;const k=T.source,X=p.get(k);if(X){const ot=X[_.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&y(T),Object.keys(X).length===0&&p.delete(k)}n.remove(T)}function y(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const k=T.source,X=p.get(k);delete X[_.__cacheKey],a.memory.textures--}function S(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let ot=0;ot<_.__webglFramebuffer[X].length;ot++)i.deleteFramebuffer(_.__webglFramebuffer[X][ot]);else i.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)i.deleteFramebuffer(_.__webglFramebuffer[X]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=T.textures;for(let X=0,ot=k.length;X<ot;X++){const j=n.get(k[X]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(k[X])}n.remove(T)}let I=0;function G(){I=0}function Z(){const T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function it(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Q(T,_){const k=n.get(T);if(T.isVideoTexture&&K(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(k,T,_);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function nt(T,_){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){rt(k,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function at(T,_){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){rt(k,T,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function et(T,_){const k=n.get(T);if(T.version>0&&k.__version!==T.version){lt(k,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}const xt={[as]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Mt={[Ze]:i.NEAREST,[lh]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[gr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Rt={[fh]:i.NEVER,[xh]:i.ALWAYS,[dh]:i.LESS,[ql]:i.LEQUAL,[ph]:i.EQUAL,[vh]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function Gt(T,_){if(_.type===un&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===hn||_.magFilter===gr||_.magFilter===Es||_.magFilter===ei||_.minFilter===hn||_.minFilter===gr||_.minFilter===Es||_.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,xt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,xt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,xt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Mt[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Mt[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ze||_.minFilter!==Es&&_.minFilter!==ei||_.type===un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Vt(T,_){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",R));const X=_.source;let ot=p.get(X);ot===void 0&&(ot={},p.set(X,ot));const j=it(_);if(j!==T.__cacheKey){ot[j]===void 0&&(ot[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ot[j].usedTimes++;const Et=ot[T.__cacheKey];Et!==void 0&&(ot[T.__cacheKey].usedTimes--,Et.usedTimes===0&&y(_)),T.__cacheKey=j,T.__webglTexture=ot[j].texture}return k}function Xt(T,_,k){return Math.floor(Math.floor(T/k)/_)}function Jt(T,_,k,X){const j=T.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,X,_.data);else{j.sort((dt,gt)=>dt.start-gt.start);let Et=0;for(let dt=1;dt<j.length;dt++){const gt=j[Et],Ft=j[dt],Ut=gt.start+gt.count,q=Xt(Ft.start,_.width,4),Ct=Xt(gt.start,_.width,4);Ft.start<=Ut+1&&q===Ct&&Xt(Ft.start+Ft.count-1,_.width,4)===q?gt.count=Math.max(gt.count,Ft.start+Ft.count-gt.start):(++Et,j[Et]=Ft)}j.length=Et+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let dt=0,gt=j.length;dt<gt;dt++){const Ft=j[dt],Ut=Math.floor(Ft.start/4),q=Math.ceil(Ft.count/4),Ct=Ut%_.width,O=Math.floor(Ut/_.width),ht=q,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ct,O,ht,ft,k,X,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function rt(T,_,k){let X=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=i.TEXTURE_3D);const ot=Vt(T,_),j=_.source;e.bindTexture(X,T.__webglTexture,i.TEXTURE0+k);const Et=n.get(j);if(j.version!==Et.__version||ot===!0){e.activeTexture(i.TEXTURE0+k);const ut=ne.getPrimaries(ne.workingColorSpace),Tt=_.colorSpace===On?null:ne.getPrimaries(_.colorSpace),bt=_.colorSpace===On||ut===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let dt=g(_.image,!1,s.maxTextureSize);dt=pt(_,dt);const gt=r.convert(_.format,_.colorSpace),Ft=r.convert(_.type);let Ut=A(_.internalFormat,gt,Ft,_.colorSpace,_.isVideoTexture);Gt(X,_);let q;const Ct=_.mipmaps,O=_.isVideoTexture!==!0,ht=Et.__version===void 0||ot===!0,ft=j.dataReady,_t=D(_,dt);if(_.isDepthTexture)Ut=M(_.format===us,_.type),ht&&(O?e.texStorage2D(i.TEXTURE_2D,1,Ut,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,gt,Ft,null));else if(_.isDataTexture)if(Ct.length>0){O&&ht&&e.texStorage2D(i.TEXTURE_2D,_t,Ut,Ct[0].width,Ct[0].height);for(let ct=0,st=Ct.length;ct<st;ct++)q=Ct[ct],O?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,q.width,q.height,gt,Ft,q.data):e.texImage2D(i.TEXTURE_2D,ct,Ut,q.width,q.height,0,gt,Ft,q.data);_.generateMipmaps=!1}else O?(ht&&e.texStorage2D(i.TEXTURE_2D,_t,Ut,dt.width,dt.height),ft&&Jt(_,dt,gt,Ft)):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,gt,Ft,dt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ut,Ct[0].width,Ct[0].height,dt.depth);for(let ct=0,st=Ct.length;ct<st;ct++)if(q=Ct[ct],_.format!==$e)if(gt!==null)if(O){if(ft)if(_.layerUpdates.size>0){const Dt=rl(q.width,q.height,_.format,_.type);for(const kt of _.layerUpdates){const ie=q.data.subarray(kt*Dt/q.data.BYTES_PER_ELEMENT,(kt+1)*Dt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,kt,q.width,q.height,1,gt,ie)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,q.width,q.height,dt.depth,gt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Ut,q.width,q.height,dt.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,q.width,q.height,dt.depth,gt,Ft,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Ut,q.width,q.height,dt.depth,0,gt,Ft,q.data)}else{O&&ht&&e.texStorage2D(i.TEXTURE_2D,_t,Ut,Ct[0].width,Ct[0].height);for(let ct=0,st=Ct.length;ct<st;ct++)q=Ct[ct],_.format!==$e?gt!==null?O?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,q.width,q.height,gt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Ut,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,q.width,q.height,gt,Ft,q.data):e.texImage2D(i.TEXTURE_2D,ct,Ut,q.width,q.height,0,gt,Ft,q.data)}else if(_.isDataArrayTexture)if(O){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ut,dt.width,dt.height,dt.depth),ft)if(_.layerUpdates.size>0){const ct=rl(dt.width,dt.height,_.format,_.type);for(const st of _.layerUpdates){const Dt=dt.data.subarray(st*ct/dt.data.BYTES_PER_ELEMENT,(st+1)*ct/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,dt.width,dt.height,1,gt,Ft,Dt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,gt,Ft,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,gt,Ft,dt.data);else if(_.isData3DTexture)O?(ht&&e.texStorage3D(i.TEXTURE_3D,_t,Ut,dt.width,dt.height,dt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,gt,Ft,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,gt,Ft,dt.data);else if(_.isFramebufferTexture){if(ht)if(O)e.texStorage2D(i.TEXTURE_2D,_t,Ut,dt.width,dt.height);else{let ct=dt.width,st=dt.height;for(let Dt=0;Dt<_t;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ut,ct,st,0,gt,Ft,null),ct>>=1,st>>=1}}else if(Ct.length>0){if(O&&ht){const ct=yt(Ct[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ut,ct.width,ct.height)}for(let ct=0,st=Ct.length;ct<st;ct++)q=Ct[ct],O?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,gt,Ft,q):e.texImage2D(i.TEXTURE_2D,ct,Ut,gt,Ft,q);_.generateMipmaps=!1}else if(O){if(ht){const ct=yt(dt);e.texStorage2D(i.TEXTURE_2D,_t,Ut,ct.width,ct.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ft,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,gt,Ft,dt);d(_)&&u(X),Et.__version=j.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function lt(T,_,k){if(_.image.length!==6)return;const X=Vt(T,_),ot=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);const j=n.get(ot);if(ot.version!==j.__version||X===!0){e.activeTexture(i.TEXTURE0+k);const Et=ne.getPrimaries(ne.workingColorSpace),ut=_.colorSpace===On?null:ne.getPrimaries(_.colorSpace),Tt=_.colorSpace===On||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const bt=_.isCompressedTexture||_.image[0].isCompressedTexture,dt=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!bt&&!dt?gt[st]=g(_.image[st],!0,s.maxCubemapSize):gt[st]=dt?_.image[st].image:_.image[st],gt[st]=pt(_,gt[st]);const Ft=gt[0],Ut=r.convert(_.format,_.colorSpace),q=r.convert(_.type),Ct=A(_.internalFormat,Ut,q,_.colorSpace),O=_.isVideoTexture!==!0,ht=j.__version===void 0||X===!0,ft=ot.dataReady;let _t=D(_,Ft);Gt(i.TEXTURE_CUBE_MAP,_);let ct;if(bt){O&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ct,Ft.width,Ft.height);for(let st=0;st<6;st++){ct=gt[st].mipmaps;for(let Dt=0;Dt<ct.length;Dt++){const kt=ct[Dt];_.format!==$e?Ut!==null?O?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,kt.width,kt.height,Ut,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,Ct,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,kt.width,kt.height,Ut,q,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,Ct,kt.width,kt.height,0,Ut,q,kt.data)}}}else{if(ct=_.mipmaps,O&&ht){ct.length>0&&_t++;const st=yt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ct,st.width,st.height)}for(let st=0;st<6;st++)if(dt){O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Ut,q,gt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ct,gt[st].width,gt[st].height,0,Ut,q,gt[st].data);for(let Dt=0;Dt<ct.length;Dt++){const ie=ct[Dt].image[st].image;O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,ie.width,ie.height,Ut,q,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,Ct,ie.width,ie.height,0,Ut,q,ie.data)}}else{O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,q,gt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ct,Ut,q,gt[st]);for(let Dt=0;Dt<ct.length;Dt++){const kt=ct[Dt];O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,Ut,q,kt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,Ct,Ut,q,kt.image[st])}}}d(_)&&u(i.TEXTURE_CUBE_MAP),j.__version=ot.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function wt(T,_,k,X,ot,j){const Et=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Tt=A(k.internalFormat,Et,ut,k.colorSpace),bt=n.get(_),dt=n.get(k);if(dt.__renderTarget=_,!bt.__hasExternalTextures){const gt=Math.max(1,_.width>>j),Ft=Math.max(1,_.height>>j);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,j,Tt,gt,Ft,_.depth,0,Et,ut,null):e.texImage2D(ot,j,Tt,gt,Ft,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ot,dt.__webglTexture,0,J(_)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ot,dt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(T,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const X=_.depthTexture,ot=X&&X.isDepthTexture?X.type:null,j=M(_.stencilBuffer,ot),Et=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=J(_);Y(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,j,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{const X=_.textures;for(let ot=0;ot<X.length;ot++){const j=X[ot],Et=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),Tt=A(j.internalFormat,Et,ut,j.colorSpace),bt=J(_);k&&Y(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Tt,_.width,_.height):Y(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function C(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);const ot=X.__webglTexture,j=J(_);if(_.depthTexture.format===hs)Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(_.depthTexture.format===us)Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function b(T){const _=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const X=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){const ot=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",ot)};X.addEventListener("dispose",ot),_.__depthDisposeCallback=ot}_.__boundDepthTexture=X}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const X=T.texture.mipmaps;X&&X.length>0?C(_.__webglFramebuffer[0],T):C(_.__webglFramebuffer,T)}else if(k){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=i.createRenderbuffer(),Nt(_.__webglDepthbuffer[X],T,!1);else{const ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,j)}}else{const X=T.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Nt(_.__webglDepthbuffer,T,!1);else{const ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(T,_,k){const X=n.get(T);_!==void 0&&wt(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&b(T)}function x(T){const _=T.texture,k=n.get(T),X=n.get(_);T.addEventListener("dispose",U);const ot=T.textures,j=T.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=_.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)k.__webglFramebuffer[ut][Tt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<_.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,Tt=ot.length;ut<Tt;ut++){const bt=n.get(ot[ut]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Y(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<ot.length;ut++){const Tt=ot[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);const bt=r.convert(Tt.format,Tt.colorSpace),dt=r.convert(Tt.type),gt=A(Tt.internalFormat,bt,dt,Tt.colorSpace,T.isXRRenderTarget===!0),Ft=J(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,_);for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)wt(k.__webglFramebuffer[ut][Tt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt);else wt(k.__webglFramebuffer[ut],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);d(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,Tt=ot.length;ut<Tt;ut++){const bt=ot[ut],dt=n.get(bt);let gt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,dt.__webglTexture),Gt(gt,bt),wt(k.__webglFramebuffer,T,bt,i.COLOR_ATTACHMENT0+ut,gt,0),d(bt)&&u(gt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,X.__webglTexture),Gt(ut,_),_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)wt(k.__webglFramebuffer[Tt],T,_,i.COLOR_ATTACHMENT0,ut,Tt);else wt(k.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,ut,0);d(_)&&u(ut),e.unbindTexture()}T.depthBuffer&&b(T)}function P(T){const _=T.textures;for(let k=0,X=_.length;k<X;k++){const ot=_[k];if(d(ot)){const j=w(T),Et=n.get(ot).__webglTexture;e.bindTexture(j,Et),u(j),e.unbindTexture()}}}const F=[],L=[];function N(T){if(T.samples>0){if(Y(T)===!1){const _=T.textures,k=T.width,X=T.height;let ot=i.COLOR_BUFFER_BIT;const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),ut=_.length>1;if(ut)for(let bt=0;bt<_.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Tt=T.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<_.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const dt=n.get(_[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,ot,i.NEAREST),l===!0&&(F.length=0,L.length=0,F.push(i.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(F.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let bt=0;bt<_.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const dt=n.get(_[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function J(T){return Math.min(s.maxSamples,T.samples)}function Y(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function K(T){const _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function pt(T,_){const k=T.colorSpace,X=T.format,ot=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Bi&&k!==On&&(ne.getTransfer(k)===re?(X!==$e||ot!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=nt,this.setTexture3D=at,this.setTextureCube=et,this.rebindTextures=V,this.setupRenderTarget=x,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=b,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Y}function Bg(i,t){function e(n,s=On){let r;const a=ne.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===zl)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===$e)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===ta)return i.RED_INTEGER;if(n===Wl)return i.RG;if(n===ea)return i.RG_INTEGER;if(n===na)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===_o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mo||n===So||n===yo||n===Eo||n===To||n===Ao||n===bo||n===wo||n===Ro||n===Co||n===Po||n===Do||n===Lo||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===No||n===Fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ac(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:zg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends ri{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,v=null;const g=typeof XRWebGLBinding<"u",d=new kg,u={},w=e.getContextAttributes();let A=null,M=null;const D=[],R=[],U=new vt;let z=null;const y=new Ye;y.viewport=new ae;const S=new Ye;S.viewport=new ae;const I=[y,S],G=new lf;let Z=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let lt=D[rt];return lt===void 0&&(lt=new Or,D[rt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(rt){let lt=D[rt];return lt===void 0&&(lt=new Or,D[rt]=lt),lt.getGripSpace()},this.getHand=function(rt){let lt=D[rt];return lt===void 0&&(lt=new Or,D[rt]=lt),lt.getHandSpace()};function Q(rt){const lt=R.indexOf(rt.inputSource);if(lt===-1)return;const wt=D[lt];wt!==void 0&&(wt.update(rt.inputSource,rt.frame,c||a),wt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function nt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",at);for(let rt=0;rt<D.length;rt++){const lt=R[rt];lt!==null&&(R[rt]=null,D[rt].disconnect(lt))}Z=null,it=null,d.reset();for(const rt in u)delete u[rt];t.setRenderTarget(A),m=null,p=null,f=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",at),w.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(U),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,C=null;w.depth&&(C=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?us:hs,Nt=w.stencil?cs:ni);const b={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(b),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new ii(p.textureWidth,p.textureHeight,{format:$e,type:dn,depthTexture:new oc(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ii(m.framebufferWidth,m.framebufferHeight,{format:$e,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function at(rt){for(let lt=0;lt<rt.removed.length;lt++){const wt=rt.removed[lt],Nt=R.indexOf(wt);Nt>=0&&(R[Nt]=null,D[Nt].disconnect(wt))}for(let lt=0;lt<rt.added.length;lt++){const wt=rt.added[lt];let Nt=R.indexOf(wt);if(Nt===-1){for(let b=0;b<D.length;b++)if(b>=R.length){R.push(wt),Nt=b;break}else if(R[b]===null){R[b]=wt,Nt=b;break}if(Nt===-1)break}const C=D[Nt];C&&C.connect(wt)}}const et=new B,xt=new B;function Mt(rt,lt,wt){et.setFromMatrixPosition(lt.matrixWorld),xt.setFromMatrixPosition(wt.matrixWorld);const Nt=et.distanceTo(xt),C=lt.projectionMatrix.elements,b=wt.projectionMatrix.elements,V=C[14]/(C[10]-1),x=C[14]/(C[10]+1),P=(C[9]+1)/C[5],F=(C[9]-1)/C[5],L=(C[8]-1)/C[0],N=(b[8]+1)/b[0],J=V*L,Y=V*N,K=Nt/(-L+N),pt=K*-L;if(lt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(pt),rt.translateZ(K),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),C[10]===-1)rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const yt=V+K,T=x+K,_=J-pt,k=Y+(Nt-pt),X=P*x/T*yt,ot=F*x/T*yt;rt.projectionMatrix.makePerspective(_,k,X,ot,yt,T),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Rt(rt,lt){lt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(lt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let lt=rt.near,wt=rt.far;d.texture!==null&&(d.depthNear>0&&(lt=d.depthNear),d.depthFar>0&&(wt=d.depthFar)),G.near=S.near=y.near=lt,G.far=S.far=y.far=wt,(Z!==G.near||it!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Z=G.near,it=G.far),G.layers.mask=rt.layers.mask|6,y.layers.mask=G.layers.mask&3,S.layers.mask=G.layers.mask&5;const Nt=rt.parent,C=G.cameras;Rt(G,Nt);for(let b=0;b<C.length;b++)Rt(C[b],Nt);C.length===2?Mt(G,y,S):G.projectionMatrix.copy(y.projectionMatrix),Gt(rt,G,Nt)};function Gt(rt,lt,wt){wt===null?rt.matrix.copy(lt.matrixWorld):(rt.matrix.copy(wt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(lt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=fs*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(rt){l=rt,p!==null&&(p.fixedFoveation=rt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=rt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(G)},this.getCameraTexture=function(rt){return u[rt]};let Vt=null;function Xt(rt,lt){if(h=lt.getViewerPose(c||a),v=lt,h!==null){const wt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Nt=!1;wt.length!==G.cameras.length&&(G.cameras.length=0,Nt=!0);for(let x=0;x<wt.length;x++){const P=wt[x];let F=null;if(m!==null)F=m.getViewport(P);else{const N=f.getViewSubImage(p,P);F=N.viewport,x===0&&(t.setRenderTargetTextures(M,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(M))}let L=I[x];L===void 0&&(L=new Ye,L.layers.enable(x),L.viewport=new ae,I[x]=L),L.matrix.fromArray(P.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(P.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(F.x,F.y,F.width,F.height),x===0&&(G.matrix.copy(L.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Nt===!0&&G.cameras.push(L)}const C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const x=f.getDepthInformation(wt[0]);x&&x.isValid&&x.texture&&d.init(x,s.renderState)}if(C&&C.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let x=0;x<wt.length;x++){const P=wt[x].camera;if(P){let F=u[P];F||(F=new ac,u[P]=F);const L=f.getCameraImage(P);F.sourceTexture=L}}}}for(let wt=0;wt<D.length;wt++){const Nt=R[wt],C=D[wt];Nt!==null&&C!==void 0&&C.update(Nt,lt,c||a)}Vt&&Vt(rt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),v=null}const Jt=new _c;Jt.setAnimationLoop(Xt),this.setAnimationLoop=function(rt){Vt=rt},this.dispose=function(){}}}const jn=new pn,Gg=new ce;function Wg(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,tc(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,w,A,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,M)):u.isMeshMatcapMaterial?(r(d,u),v(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,w,A):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Fe&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Fe&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);const w=t.get(u),A=w.envMap,M=w.envMapRotation;A&&(d.envMap.value=A,jn.copy(M),jn.x*=-1,jn.y*=-1,jn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),d.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(jn)),d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,w,A){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*w,d.scale.value=A*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,w){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Fe&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){const w=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){const M=A.program;n.uniformBlockBinding(w,M)}function c(w,A){let M=s[w.id];M===void 0&&(v(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",d));const D=A.program;n.updateUBOMapping(w,D);const R=t.render.frame;r[w.id]!==R&&(p(w),r[w.id]=R)}function h(w){const A=f();w.__bindingPointIndex=A;const M=i.createBuffer(),D=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){const A=s[w.id],M=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,U=M.length;R<U;R++){const z=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,S=z.length;y<S;y++){const I=z[y];if(m(I,R,y,D)===!0){const G=I.__offset,Z=Array.isArray(I.value)?I.value:[I.value];let it=0;for(let Q=0;Q<Z.length;Q++){const nt=Z[Q],at=g(nt);typeof nt=="number"||typeof nt=="boolean"?(I.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,G+it,I.__data)):nt.isMatrix3?(I.__data[0]=nt.elements[0],I.__data[1]=nt.elements[1],I.__data[2]=nt.elements[2],I.__data[3]=0,I.__data[4]=nt.elements[3],I.__data[5]=nt.elements[4],I.__data[6]=nt.elements[5],I.__data[7]=0,I.__data[8]=nt.elements[6],I.__data[9]=nt.elements[7],I.__data[10]=nt.elements[8],I.__data[11]=0):(nt.toArray(I.__data,it),it+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,A,M,D){const R=w.value,U=A+"_"+M;if(D[U]===void 0)return typeof R=="number"||typeof R=="boolean"?D[U]=R:D[U]=R.clone(),!0;{const z=D[U];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return D[U]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function v(w){const A=w.uniforms;let M=0;const D=16;for(let U=0,z=A.length;U<z;U++){const y=Array.isArray(A[U])?A[U]:[A[U]];for(let S=0,I=y.length;S<I;S++){const G=y[S],Z=Array.isArray(G.value)?G.value:[G.value];for(let it=0,Q=Z.length;it<Q;it++){const nt=Z[it],at=g(nt),et=M%D,xt=et%at.boundary,Mt=et+xt;M+=xt,Mt!==0&&D-Mt<at.storage&&(M+=D-Mt),G.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=at.storage}}}const R=M%D;return R>0&&(M+=D-R),w.__size=M,w.__cache={},this}function g(w){const A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function d(w){const A=w.target;A.removeEventListener("dispose",d);const M=a.indexOf(A.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function u(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class qg{constructor(t={}){const{canvas:e=Nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),g=new Int32Array(4);let d=null,u=null;const w=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let D=!1;this._outputColorSpace=Ie;let R=0,U=0,z=null,y=-1,S=null;const I=new ae,G=new ae;let Z=null;const it=new Kt(0);let Q=0,nt=e.width,at=e.height,et=1,xt=null,Mt=null;const Rt=new ae(0,0,nt,at),Gt=new ae(0,0,nt,at);let Vt=!1;const Xt=new aa;let Jt=!1,rt=!1;const lt=new ce,wt=new B,Nt=new ae,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let b=!1;function V(){return z===null?et:1}let x=n;function P(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zo}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ct,!1),x===null){const H="webgl2";if(x=P(H,E),x===null)throw P(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let F,L,N,J,Y,K,pt,yt,T,_,k,X,ot,j,Et,ut,Tt,bt,dt,gt,Ft,Ut,q,Ct;function O(){F=new nm(x),F.init(),Ut=new Bg(x,F),L=new Kp(x,F,t,Ut),N=new Fg(x,F),L.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),J=new rm(x),Y=new Eg,K=new Og(x,F,N,Y,L,Ut,J),pt=new Jp(M),yt=new em(M),T=new uf(x),q=new Yp(x,T),_=new im(x,T,J,q),k=new am(x,_,T,J),dt=new om(x,L,K),ut=new jp(Y),X=new yg(M,pt,yt,F,L,q,ut),ot=new Wg(M,Y),j=new Ag,Et=new Dg(F),bt=new qp(M,pt,yt,N,k,m,l),Tt=new Ig(M,k,L),Ct=new Xg(x,J,L,N),gt=new Zp(x,F,J),Ft=new sm(x,F,J),J.programs=X.programs,M.capabilities=L,M.extensions=F,M.properties=Y,M.renderLists=j,M.shadowMap=Tt,M.state=N,M.info=J}O();const ht=new Hg(M,x);this.xr=ht,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const E=F.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=F.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(nt,at,!1))},this.getSize=function(E){return E.set(nt,at)},this.setSize=function(E,H,$=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=E,at=H,e.width=Math.floor(E*et),e.height=Math.floor(H*et),$===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(nt*et,at*et).floor()},this.setDrawingBufferSize=function(E,H,$){nt=E,at=H,et=$,e.width=Math.floor(E*$),e.height=Math.floor(H*$),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,H,$,tt){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,H,$,tt),N.viewport(I.copy(Rt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(Gt)},this.setScissor=function(E,H,$,tt){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,H,$,tt),N.scissor(G.copy(Gt).multiplyScalar(et).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){N.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){xt=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,$=!0){let tt=0;if(E){let W=!1;if(z!==null){const mt=z.texture.format;W=mt===na||mt===ea||mt===ta}if(W){const mt=z.texture.type,At=mt===dn||mt===ni||mt===ls||mt===cs||mt===Jo||mt===Qo,It=bt.getClearColor(),Lt=bt.getClearAlpha(),Ht=It.r,Wt=It.g,Ot=It.b;At?(v[0]=Ht,v[1]=Wt,v[2]=Ot,v[3]=Lt,x.clearBufferuiv(x.COLOR,0,v)):(g[0]=Ht,g[1]=Wt,g[2]=Ot,g[3]=Lt,x.clearBufferiv(x.COLOR,0,g))}else tt|=x.COLOR_BUFFER_BIT}H&&(tt|=x.DEPTH_BUFFER_BIT),$&&(tt|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),bt.dispose(),j.dispose(),Et.dispose(),Y.dispose(),pt.dispose(),yt.dispose(),k.dispose(),q.dispose(),Ct.dispose(),X.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",on),ht.removeEventListener("sessionend",ga),Gn.stop()};function ft(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=J.autoReset,H=Tt.enabled,$=Tt.autoUpdate,tt=Tt.needsUpdate,W=Tt.type;O(),J.autoReset=E,Tt.enabled=H,Tt.autoUpdate=$,Tt.needsUpdate=tt,Tt.type=W}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function st(E){const H=E.target;H.removeEventListener("dispose",st),Dt(H)}function Dt(E){kt(E),Y.remove(E)}function kt(E){const H=Y.get(E).programs;H!==void 0&&(H.forEach(function($){X.releaseProgram($)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,$,tt,W,mt){H===null&&(H=C);const At=W.isMesh&&W.matrixWorld.determinant()<0,It=wc(E,H,$,tt,W);N.setMaterial(tt,At);let Lt=$.index,Ht=1;if(tt.wireframe===!0){if(Lt=_.getWireframeAttribute($),Lt===void 0)return;Ht=2}const Wt=$.drawRange,Ot=$.attributes.position;let $t=Wt.start*Ht,se=(Wt.start+Wt.count)*Ht;mt!==null&&($t=Math.max($t,mt.start*Ht),se=Math.min(se,(mt.start+mt.count)*Ht)),Lt!==null?($t=Math.max($t,0),se=Math.min(se,Lt.count)):Ot!=null&&($t=Math.max($t,0),se=Math.min(se,Ot.count));const me=se-$t;if(me<0||me===1/0)return;q.setup(W,tt,It,$,Lt);let he,le=gt;if(Lt!==null&&(he=T.get(Lt),le=Ft,le.setIndex(he)),W.isMesh)tt.wireframe===!0?(N.setLineWidth(tt.wireframeLinewidth*V()),le.setMode(x.LINES)):le.setMode(x.TRIANGLES);else if(W.isLine){let Bt=tt.linewidth;Bt===void 0&&(Bt=1),N.setLineWidth(Bt*V()),W.isLineSegments?le.setMode(x.LINES):W.isLineLoop?le.setMode(x.LINE_LOOP):le.setMode(x.LINE_STRIP)}else W.isPoints?le.setMode(x.POINTS):W.isSprite&&le.setMode(x.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Bt=W._multiDrawStarts,fe=W._multiDrawCounts,ee=W._multiDrawCount,ke=Lt?T.get(Lt).bytesPerElement:1,hi=Y.get(tt).currentProgram.getUniforms();for(let He=0;He<ee;He++)hi.setValue(x,"_gl_DrawID",He),le.render(Bt[He]/ke,fe[He])}else if(W.isInstancedMesh)le.renderInstances($t,me,W.count);else if($.isInstancedBufferGeometry){const Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,fe=Math.min($.instanceCount,Bt);le.renderInstances($t,me,fe)}else le.render($t,me)};function ie(E,H,$){E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,ys(E,H,$),E.side=Hn,E.needsUpdate=!0,ys(E,H,$),E.side=cn):ys(E,H,$)}this.compile=function(E,H,$=null){$===null&&($=E),u=Et.get($),u.init(H),A.push(u),$.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),E!==$&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),u.setupLights();const tt=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const It=mt[At];ie(It,$,W),tt.add(It)}else ie(mt,$,W),tt.add(mt)}),u=A.pop(),tt},this.compileAsync=function(E,H,$=null){const tt=this.compile(E,H,$);return new Promise(W=>{function mt(){if(tt.forEach(function(At){Y.get(At).currentProgram.isReady()&&tt.delete(At)}),tt.size===0){W(E);return}setTimeout(mt,10)}F.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let te=null;function Ke(E){te&&te(E)}function on(){Gn.stop()}function ga(){Gn.start()}const Gn=new _c;Gn.setAnimationLoop(Ke),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(E){te=E,ht.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},ht.addEventListener("sessionstart",on),ht.addEventListener("sessionend",ga),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,H,z),u=Et.get(E,A.length),u.init(H),A.push(u),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Xt.setFromProjectionMatrix(lt,fn,H.reversedDepth),rt=this.localClippingEnabled,Jt=ut.init(this.clippingPlanes,rt),d=j.get(E,w.length),d.init(),w.push(d),ht.enabled===!0&&ht.isPresenting===!0){const mt=M.xr.getDepthSensingMesh();mt!==null&&pr(mt,H,-1/0,M.sortObjects)}pr(E,H,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(xt,Mt),b=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,b&&bt.addToRenderList(d,E),this.info.render.frame++,Jt===!0&&ut.beginShadows();const $=u.state.shadowsArray;Tt.render($,E,H),Jt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=d.opaque,W=d.transmissive;if(u.setupLights(),H.isArrayCamera){const mt=H.cameras;if(W.length>0)for(let At=0,It=mt.length;At<It;At++){const Lt=mt[At];xa(tt,W,E,Lt)}b&&bt.render(E);for(let At=0,It=mt.length;At<It;At++){const Lt=mt[At];va(d,E,Lt,Lt.viewport)}}else W.length>0&&xa(tt,W,E,H),b&&bt.render(E),va(d,E,H);z!==null&&U===0&&(K.updateMultisampleRenderTarget(z),K.updateRenderTargetMipmap(z)),E.isScene===!0&&E.onAfterRender(M,E,H),q.resetDefaultState(),y=-1,S=null,A.pop(),A.length>0?(u=A[A.length-1],Jt===!0&&ut.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?d=w[w.length-1]:d=null};function pr(E,H,$,tt){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xt.intersectsSprite(E)){tt&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);const At=k.update(E),It=E.material;It.visible&&d.push(E,At,It,$,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xt.intersectsObject(E))){const At=k.update(E),It=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(It)){const Lt=At.groups;for(let Ht=0,Wt=Lt.length;Ht<Wt;Ht++){const Ot=Lt[Ht],$t=It[Ot.materialIndex];$t&&$t.visible&&d.push(E,At,$t,$,Nt.z,Ot)}}else It.visible&&d.push(E,At,It,$,Nt.z,null)}}const mt=E.children;for(let At=0,It=mt.length;At<It;At++)pr(mt[At],H,$,tt)}function va(E,H,$,tt){const W=E.opaque,mt=E.transmissive,At=E.transparent;u.setupLightsView($),Jt===!0&&ut.setGlobalState(M.clippingPlanes,$),tt&&N.viewport(I.copy(tt)),W.length>0&&Ss(W,H,$),mt.length>0&&Ss(mt,H,$),At.length>0&&Ss(At,H,$),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function xa(E,H,$,tt){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new ii(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?ki:dn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const mt=u.state.transmissionRenderTarget[tt.id],At=tt.viewport||I;mt.setSize(At.z*M.transmissionResolutionScale,At.w*M.transmissionResolutionScale);const It=M.getRenderTarget(),Lt=M.getActiveCubeFace(),Ht=M.getActiveMipmapLevel();M.setRenderTarget(mt),M.getClearColor(it),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),b&&bt.render($);const Wt=M.toneMapping;M.toneMapping=kn;const Ot=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),Jt===!0&&ut.setGlobalState(M.clippingPlanes,tt),Ss(E,$,tt),K.updateMultisampleRenderTarget(mt),K.updateRenderTargetMipmap(mt),F.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let se=0,me=H.length;se<me;se++){const he=H[se],le=he.object,Bt=he.geometry,fe=he.material,ee=he.group;if(fe.side===cn&&le.layers.test(tt.layers)){const ke=fe.side;fe.side=Fe,fe.needsUpdate=!0,_a(le,$,tt,Bt,fe,ee),fe.side=ke,fe.needsUpdate=!0,$t=!0}}$t===!0&&(K.updateMultisampleRenderTarget(mt),K.updateRenderTargetMipmap(mt))}M.setRenderTarget(It,Lt,Ht),M.setClearColor(it,Q),Ot!==void 0&&(tt.viewport=Ot),M.toneMapping=Wt}function Ss(E,H,$){const tt=H.isScene===!0?H.overrideMaterial:null;for(let W=0,mt=E.length;W<mt;W++){const At=E[W],It=At.object,Lt=At.geometry,Ht=At.group;let Wt=At.material;Wt.allowOverride===!0&&tt!==null&&(Wt=tt),It.layers.test($.layers)&&_a(It,H,$,Lt,Wt,Ht)}}function _a(E,H,$,tt,W,mt){E.onBeforeRender(M,H,$,tt,W,mt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(M,H,$,tt,E,mt),W.transparent===!0&&W.side===cn&&W.forceSinglePass===!1?(W.side=Fe,W.needsUpdate=!0,M.renderBufferDirect($,H,tt,W,E,mt),W.side=Hn,W.needsUpdate=!0,M.renderBufferDirect($,H,tt,W,E,mt),W.side=cn):M.renderBufferDirect($,H,tt,W,E,mt),E.onAfterRender(M,H,$,tt,W,mt)}function ys(E,H,$){H.isScene!==!0&&(H=C);const tt=Y.get(E),W=u.state.lights,mt=u.state.shadowsArray,At=W.state.version,It=X.getParameters(E,W.state,mt,H,$),Lt=X.getProgramCacheKey(It);let Ht=tt.programs;tt.environment=E.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(E.isMeshStandardMaterial?yt:pt).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",st),Ht=new Map,tt.programs=Ht);let Wt=Ht.get(Lt);if(Wt!==void 0){if(tt.currentProgram===Wt&&tt.lightsStateVersion===At)return Sa(E,It),Wt}else It.uniforms=X.getUniforms(E),E.onBeforeCompile(It,M),Wt=X.acquireProgram(It,Lt),Ht.set(Lt,Wt),tt.uniforms=It.uniforms;const Ot=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=ut.uniform),Sa(E,It),tt.needsLights=Cc(E),tt.lightsStateVersion=At,tt.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=Wt,tt.uniformsList=null,Wt}function Ma(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=rr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Sa(E,H){const $=Y.get(E);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function wc(E,H,$,tt,W){H.isScene!==!0&&(H=C),K.resetTextureUnits();const mt=H.fog,At=tt.isMeshStandardMaterial?H.environment:null,It=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Bi,Lt=(tt.isMeshStandardMaterial?yt:pt).get(tt.envMap||At),Ht=tt.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ot=!!$.morphAttributes.position,$t=!!$.morphAttributes.normal,se=!!$.morphAttributes.color;let me=kn;tt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(me=M.toneMapping);const he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,le=he!==void 0?he.length:0,Bt=Y.get(tt),fe=u.state.lights;if(Jt===!0&&(rt===!0||E!==S)){const De=E===S&&tt.id===y;ut.setState(tt,E,De)}let ee=!1;tt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==fe.state.version||Bt.outputColorSpace!==It||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Lt||tt.fog===!0&&Bt.fog!==mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Wt||Bt.morphTargets!==Ot||Bt.morphNormals!==$t||Bt.morphColors!==se||Bt.toneMapping!==me||Bt.morphTargetsCount!==le)&&(ee=!0):(ee=!0,Bt.__version=tt.version);let ke=Bt.currentProgram;ee===!0&&(ke=ys(tt,H,W));let hi=!1,He=!1,Xi=!1;const de=ke.getUniforms(),je=Bt.uniforms;if(N.useProgram(ke.program)&&(hi=!0,He=!0,Xi=!0),tt.id!==y&&(y=tt.id,He=!0),hi||S!==E){N.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(x,"projectionMatrix",E.projectionMatrix),de.setValue(x,"viewMatrix",E.matrixWorldInverse);const Be=de.map.cameraPosition;Be!==void 0&&Be.setValue(x,wt.setFromMatrixPosition(E.matrixWorld)),L.logarithmicDepthBuffer&&de.setValue(x,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&de.setValue(x,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,He=!0,Xi=!0)}if(W.isSkinnedMesh){de.setOptional(x,W,"bindMatrix"),de.setOptional(x,W,"bindMatrixInverse");const De=W.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(x,"boneTexture",De.boneTexture,K))}W.isBatchedMesh&&(de.setOptional(x,W,"batchingTexture"),de.setValue(x,"batchingTexture",W._matricesTexture,K),de.setOptional(x,W,"batchingIdTexture"),de.setValue(x,"batchingIdTexture",W._indirectTexture,K),de.setOptional(x,W,"batchingColorTexture"),W._colorsTexture!==null&&de.setValue(x,"batchingColorTexture",W._colorsTexture,K));const Je=$.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&dt.update(W,$,ke),(He||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,de.setValue(x,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(je.envMap.value=Lt,je.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(je.envMapIntensity.value=H.environmentIntensity),He&&(de.setValue(x,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&Rc(je,Xi),mt&&tt.fog===!0&&ot.refreshFogUniforms(je,mt),ot.refreshMaterialUniforms(je,tt,et,at,u.state.transmissionRenderTarget[E.id]),rr.upload(x,Ma(Bt),je,K)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(rr.upload(x,Ma(Bt),je,K),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&de.setValue(x,"center",W.center),de.setValue(x,"modelViewMatrix",W.modelViewMatrix),de.setValue(x,"normalMatrix",W.normalMatrix),de.setValue(x,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const De=tt.uniformsGroups;for(let Be=0,mr=De.length;Be<mr;Be++){const Wn=De[Be];Ct.update(Wn,ke),Ct.bind(Wn,ke)}}return ke}function Rc(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Cc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,H,$){const tt=Y.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=H,Y.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:$,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const $=Y.get(E);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Pc=x.createFramebuffer();this.setRenderTarget=function(E,H=0,$=0){z=E,R=H,U=$;let tt=!0,W=null,mt=!1,At=!1;if(E){const Lt=Y.get(E);if(Lt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(x.FRAMEBUFFER,null),tt=!1;else if(Lt.__webglFramebuffer===void 0)K.setupRenderTarget(E);else if(Lt.__hasExternalTextures)K.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ot=E.depthTexture;if(Lt.__boundDepthTexture!==Ot){if(Ot!==null&&Y.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(At=!0);const Wt=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?W=Wt[H][$]:W=Wt[H],mt=!0):E.samples>0&&K.useMultisampledRTT(E)===!1?W=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[$]:W=Wt,I.copy(E.viewport),G.copy(E.scissor),Z=E.scissorTest}else I.copy(Rt).multiplyScalar(et).floor(),G.copy(Gt).multiplyScalar(et).floor(),Z=Vt;if($!==0&&(W=Pc),N.bindFramebuffer(x.FRAMEBUFFER,W)&&tt&&N.drawBuffers(E,W),N.viewport(I),N.scissor(G),N.setScissorTest(Z),mt){const Lt=Y.get(E.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,$)}else if(At){const Lt=H;for(let Ht=0;Ht<E.textures.length;Ht++){const Wt=Y.get(E.textures[Ht]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,$,Lt)}}else if(E!==null&&$!==0){const Lt=Y.get(E.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Lt.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(E,H,$,tt,W,mt,At,It=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){N.bindFramebuffer(x.FRAMEBUFFER,Lt);try{const Ht=E.textures[It],Wt=Ht.format,Ot=Ht.type;if(!L.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-tt&&$>=0&&$<=E.height-W&&(E.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+It),x.readPixels(H,$,tt,W,Ut.convert(Wt),Ut.convert(Ot),mt))}finally{const Ht=z!==null?Y.get(z).__webglFramebuffer:null;N.bindFramebuffer(x.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,H,$,tt,W,mt,At,It=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(H>=0&&H<=E.width-tt&&$>=0&&$<=E.height-W){N.bindFramebuffer(x.FRAMEBUFFER,Lt);const Ht=E.textures[It],Wt=Ht.format,Ot=Ht.type;if(!L.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,$t),x.bufferData(x.PIXEL_PACK_BUFFER,mt.byteLength,x.STREAM_READ),E.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+It),x.readPixels(H,$,tt,W,Ut.convert(Wt),Ut.convert(Ot),0);const se=z!==null?Y.get(z).__webglFramebuffer:null;N.bindFramebuffer(x.FRAMEBUFFER,se);const me=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Fh(x,me,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,$t),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,mt),x.deleteBuffer($t),x.deleteSync(me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,$=0){const tt=Math.pow(2,-$),W=Math.floor(E.image.width*tt),mt=Math.floor(E.image.height*tt),At=H!==null?H.x:0,It=H!==null?H.y:0;K.setTexture2D(E,0),x.copyTexSubImage2D(x.TEXTURE_2D,$,0,0,At,It,W,mt),N.unbindTexture()};const Dc=x.createFramebuffer(),Lc=x.createFramebuffer();this.copyTextureToTexture=function(E,H,$=null,tt=null,W=0,mt=null){mt===null&&(W!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=W,W=0):mt=0);let At,It,Lt,Ht,Wt,Ot,$t,se,me;const he=E.isCompressedTexture?E.mipmaps[mt]:E.image;if($!==null)At=$.max.x-$.min.x,It=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,Wt=$.min.y,Ot=$.isBox3?$.min.z:0;else{const Je=Math.pow(2,-W);At=Math.floor(he.width*Je),It=Math.floor(he.height*Je),E.isDataArrayTexture?Lt=he.depth:E.isData3DTexture?Lt=Math.floor(he.depth*Je):Lt=1,Ht=0,Wt=0,Ot=0}tt!==null?($t=tt.x,se=tt.y,me=tt.z):($t=0,se=0,me=0);const le=Ut.convert(H.format),Bt=Ut.convert(H.type);let fe;H.isData3DTexture?(K.setTexture3D(H,0),fe=x.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(K.setTexture2DArray(H,0),fe=x.TEXTURE_2D_ARRAY):(K.setTexture2D(H,0),fe=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,H.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,H.unpackAlignment);const ee=x.getParameter(x.UNPACK_ROW_LENGTH),ke=x.getParameter(x.UNPACK_IMAGE_HEIGHT),hi=x.getParameter(x.UNPACK_SKIP_PIXELS),He=x.getParameter(x.UNPACK_SKIP_ROWS),Xi=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,he.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,he.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ht),x.pixelStorei(x.UNPACK_SKIP_ROWS,Wt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Ot);const de=E.isDataArrayTexture||E.isData3DTexture,je=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const Je=Y.get(E),De=Y.get(H),Be=Y.get(Je.__renderTarget),mr=Y.get(De.__renderTarget);N.bindFramebuffer(x.READ_FRAMEBUFFER,Be.__webglFramebuffer),N.bindFramebuffer(x.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let Wn=0;Wn<Lt;Wn++)de&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,W,Ot+Wn),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,mt,me+Wn)),x.blitFramebuffer(Ht,Wt,At,It,$t,se,At,It,x.DEPTH_BUFFER_BIT,x.NEAREST);N.bindFramebuffer(x.READ_FRAMEBUFFER,null),N.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Y.has(E)){const Je=Y.get(E),De=Y.get(H);N.bindFramebuffer(x.READ_FRAMEBUFFER,Dc),N.bindFramebuffer(x.DRAW_FRAMEBUFFER,Lc);for(let Be=0;Be<Lt;Be++)de?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Je.__webglTexture,W,Ot+Be):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Je.__webglTexture,W),je?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,De.__webglTexture,mt,me+Be):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,De.__webglTexture,mt),W!==0?x.blitFramebuffer(Ht,Wt,At,It,$t,se,At,It,x.COLOR_BUFFER_BIT,x.NEAREST):je?x.copyTexSubImage3D(fe,mt,$t,se,me+Be,Ht,Wt,At,It):x.copyTexSubImage2D(fe,mt,$t,se,Ht,Wt,At,It);N.bindFramebuffer(x.READ_FRAMEBUFFER,null),N.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else je?E.isDataTexture||E.isData3DTexture?x.texSubImage3D(fe,mt,$t,se,me,At,It,Lt,le,Bt,he.data):H.isCompressedArrayTexture?x.compressedTexSubImage3D(fe,mt,$t,se,me,At,It,Lt,le,he.data):x.texSubImage3D(fe,mt,$t,se,me,At,It,Lt,le,Bt,he):E.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,mt,$t,se,At,It,le,Bt,he.data):E.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,mt,$t,se,he.width,he.height,le,he.data):x.texSubImage2D(x.TEXTURE_2D,mt,$t,se,At,It,le,Bt,he);x.pixelStorei(x.UNPACK_ROW_LENGTH,ee),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,ke),x.pixelStorei(x.UNPACK_SKIP_PIXELS,hi),x.pixelStorei(x.UNPACK_SKIP_ROWS,He),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Xi),mt===0&&H.generateMipmaps&&x.generateMipmap(fe),N.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&K.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?K.setTextureCube(E,0):E.isData3DTexture?K.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?K.setTexture2DArray(E,0):K.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){R=0,U=0,z=null,N.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const Cl={type:"change"},ma={type:"start"},Tc={type:"end"},Qs=new ra,Pl=new Fn,Yg=Math.cos(70*qe.DEG2RAD),_e=new B,ze=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jr=1e-6;class Zg extends cf{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:zn.ROTATE,TWO:zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Rn,this._lastTargetPosition=new B,this._quat=new Rn().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new os,this._sphericalDelta=new os,this._scale=1,this._panOffset=new B,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new B,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jg.bind(this),this._onPointerDown=Kg.bind(this),this._onPointerUp=Jg.bind(this),this._onContextMenu=s0.bind(this),this._onMouseWheel=t0.bind(this),this._onKeyDown=e0.bind(this),this._onTouchStart=n0.bind(this),this._onTouchMove=i0.bind(this),this._onMouseDown=Qg.bind(this),this._onMouseMove=$g.bind(this),this._interceptControlDown=r0.bind(this),this._interceptControlUp=o0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cl),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;_e.copy(e).sub(this.target),_e.applyQuaternion(this._quat),this._spherical.setFromVector3(_e),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ze:n>Math.PI&&(n-=ze),s<-Math.PI?s+=ze:s>Math.PI&&(s-=ze),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(_e.setFromSpherical(this._spherical),_e.applyQuaternion(this._quatInverse),e.copy(this.target).add(_e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=_e.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=_e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qs.origin.copy(this.object.position),Qs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qs.direction))<Yg?this.object.lookAt(this.target):(Pl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qs.intersectPlane(Pl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jr||this._lastTargetPosition.distanceToSquared(this.target)>Jr?(this.dispatchEvent(Cl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ze/60*this.autoRotateSpeed*t:ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_e.setFromMatrixColumn(e,0),_e.multiplyScalar(-t),this._panOffset.add(_e)}_panUp(t,e){this.screenSpacePanning===!0?_e.setFromMatrixColumn(e,1):(_e.setFromMatrixColumn(e,0),_e.crossVectors(this.object.up,_e)),_e.multiplyScalar(t),this._panOffset.add(_e)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;_e.copy(s).sub(this.target);let r=_e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function jg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tc),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(ma)}function $g(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function t0(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(ma),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tc))}function e0(i){this.enabled!==!1&&this._handleKeyDown(i)}function n0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(ma)}function i0(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function s0(i){this.enabled!==!1&&i.preventDefault()}function r0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const a0=47,Ve=7.8,Ee=24,Sn=66,Te=29,_s=39,or=.71,Xe=Object.freeze(Array.from({length:3},(i,t)=>or+Math.PI+t*2*Math.PI/3)),Ms=Object.freeze([-1,1].flatMap(i=>[-1,1].map(t=>Object.freeze([i*5.17,t*3.69])))),yn=Math.PI*2,Pt=(i,t,e)=>new B(i,t,e),zt=(i,t,e=0)=>Pt(i*Math.sin(t),e,i*Math.cos(t)),jt=(i,t,e,n=0)=>zt(i,t,e).add(zt(n,t+Math.PI/2));function Yo(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function l0(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d"),e=Yo(51),n=t.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){const o=(r*256+a)*4,l=222+e()*31+7*Math.sin(a*.097)*Math.cos(r*.042);n.data[o]=l,n.data[o+1]=l,n.data[o+2]=l,n.data[o+3]=255}t.putImageData(n,0,0);for(let r=0;r<700;r++)t.fillStyle=e()<.5?"#151d2221":"#fcf5dd29",t.fillRect(e()*256,e()*256,1+e()*16,e()*1.2);const s=new rc(i);return s.colorSpace=Ie,s.anisotropy=8,s.wrapS=s.wrapT=as,s}function c0(){const i=new Pe,t=new Pe,e=new Pe,n=new Pe;i.add(n,e),n.add(t),e.position.y=_s;const s=l0(),r=Yo(4012),a=(C,b=.76,V=.19,x={})=>new rs({color:C,map:s,roughness:b,metalness:V,...x}),o={stone:a(4740689),shale:a(4148552),sand:a(6578008),paving:a(5332577),dark:a(2305330),void:a(1187108),iron:a(3688272),steel:a(5924458),raw:a(8556693),grey:a(9870230),pearl:a(14080207),pale:a(15921382),silver:a(12109513),deck:a(4411738),marking:a(11250592),ochre:a(9401424),yellow:a(12294236),red:a(11751999),blue:a(4683153),glass:a(2442833,.32,.24,{emissive:1651770,emissiveIntensity:.42}),roof:a(2634300,.61,.3),seam:a(4476501),lamp:a(10802655,.43,0,{emissive:10410473,emissiveIntensity:1.15}),beacon:a(15495731,.6,0,{emissive:16737069,emissiveIntensity:2})},l=new li,c=new ms(1,1,1,8),h=new ci,f=new xe,p=Pt(0,1,0),m=new Map;function v(C,b,V,x,P,F){const L=[C.id,b.id,V.id].join("/");m.has(L)||m.set(L,{group:C,geo:b,mat:V,list:[]}),f.position.copy(x),f.scale.set(...P),typeof F=="number"?f.rotation.set(0,F,0):f.quaternion.copy(F),f.updateMatrix(),m.get(L).list.push(f.matrix.clone())}function g(C,b,V,x,P,F,L=0){v(C,l,F,b,[V,x,P],L)}function d(C,b,V,x,P,F,L=!1){const N=V.clone().sub(b),J=N.length();J<1e-5||v(C,L?c:l,F,b.clone().lerp(V,.5),[x,J,P],new Rn().setFromUnitVectors(p,N.divideScalar(J)))}const u=(C,b,V,x,P)=>d(t,C,b,V,x,P),w=(C,b,V,x=o.iron)=>d(t,C,b,V,V,x,!0);function A(C,b,V,x=Pt(0,0,0)){const P=new be(b,V);return P.position.copy(x),P.castShadow=!0,P.receiveShadow=!0,C.add(P),P}function M(C,b,V,x,P,F,L,N=96,J=0,Y=yn){const K=new Oe,pt=[],yt=[],T=[],_=[],k=[[b,P],[V,P],[V,x],[b,x]];for(let X=0;X<4;X++){const ot=_.length,j=pt.length/3;for(let Et=0;Et<=N;Et++){const ut=J+Y*Et/N,Tt=Math.sin(ut),bt=Math.cos(ut),dt=X===0?[0,1,0]:X===2?[0,-1,0]:X===1?[Tt,0,bt]:[-Tt,0,-bt];for(let gt=0;gt<2;gt++){const[Ft,Ut]=k[(X+gt)%4];pt.push(Tt*Ft,Ut,bt*Ft),yt.push(Et*Math.max(1,(V+b)*Y/32)/N,gt),T.push(...dt)}if(Et<N){const gt=j+2*Et;_.push(gt,gt+3,gt+2,gt,gt+1,gt+3)}}K.addGroup(ot,_.length-ot,X===0?0:1)}if(Y<yn-.001)for(const X of[0,1]){const ot=J+Y*X,j=pt.length/3,Et=_.length;for(const[ut,[Tt,bt]]of k.entries())pt.push(Tt*Math.sin(ot),bt,Tt*Math.cos(ot)),yt.push(ut===1||ut===2?1:0,ut<2?1:0),T.push((X?1:-1)*Math.cos(ot),0,(X?-1:1)*Math.sin(ot));_.push(...(X?[0,2,1,0,3,2]:[0,1,2,0,2,3]).map(ut=>j+ut)),K.addGroup(Et,6,1)}return K.setAttribute("position",new ge(pt,3)),K.setAttribute("normal",new ge(T,3)),K.setAttribute("uv",new ge(yt,2)),K.setIndex(_),A(C,K,[F,L])}function D(C,b,V,x,P){const F=([K,pt,yt,T])=>[[-yt,-T],[yt,-T],[yt,T],[-yt,T]].map(([_,k])=>b(_,K,pt+k)),L=[...F(V),...F(x)],N=[],J=[];for(const K of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7],[3,2,1,0]])for(const pt of[0,2,1,0,3,2])N.push(...L[K[pt]].toArray()),J.push(...[[0,0],[1,0],[1,1],[0,1]][pt]);const Y=new Oe;return Y.setAttribute("position",new ge(N,3)),Y.setAttribute("uv",new ge(J,2)),Y.computeVertexNormals(),A(C,Y,P)}function R(C,b,V,x,P,F=16){return A(C,new ms(V,V,x,F),P,b)}function U(C,b,V){const x=Pt(0,.83,0),P=Math.ceil(b.distanceTo(V)/3.1);d(C,b.clone().add(x),V.clone().add(x),.078,.078,o.raw),d(C,b.clone().addScaledVector(x,.46),V.clone().addScaledVector(x,.46),.051,.051,o.iron);for(let F=0;F<=P;F++){const L=b.clone().lerp(V,F/P);d(C,L,L.clone().add(x),.084,.084,o.raw)}}function z(C,b,V,x,P,F,L=0,N=!1){const J=document.createElement("canvas");J.width=512,J.height=192;const Y=J.getContext("2d");Y.textAlign="center",Y.fillStyle=N?"#d7c99d":"#33424b",Y.font="bold 103px monospace",Y.fillText(P,256,108,484),Y.font="bold 30px monospace",Y.fillText(F,256,150,484);const K=new rc(J);K.colorSpace=Ie,K.anisotropy=8;const pt=new be(h,new rs({map:K,transparent:!0,alphaTest:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));pt.position.copy(b),pt.rotation.order="YXZ",pt.rotation.set(N?-Math.PI/2:0,L,0),pt.scale.set(V,x,1),C.add(pt)}M(t,12,a0,6.55,Ve,o.deck,o.iron),M(t,12.2,46.7,4.38,4.87,o.steel,o.dark),M(t,13,16.25,5.17,8.17,o.steel,o.dark),M(t,13.7,19.1,1.35,3.17,o.dark,o.void);for(const[C,b,V,x]of[[32.9,Ve+.025,.11,o.marking],[38,Ve+.023,.14,o.yellow],[43.9,Ve+.022,.09,o.marking],[44.29,Ve+.025,.07,o.marking]])M(t,C,C+V,b-.018,b,x,x);for(let C=0;C<72;C++){const b=C*yn/72,V=(C+1)*yn/72,x=(b+V)/2;u(zt(46.2,b,4.83),zt(46.78,V,6.61),.21,.25,o.steel),u(zt(46.65,b,6.6),zt(46.13,V,4.81),.12,.16,o.iron),g(t,zt(46.75,x,6.18),.32,1.84,.68,o.raw,x),Xe.some(F=>Math.cos(x-F)>.993)||(U(t,zt(46.25,b,Ve),zt(46.25,V,Ve)),C%2===0&&g(t,zt(41.4,x,Ve+.035),.11,.058,2.4,o.marking,x)),C%3===0&&(R(t,zt(42.05,b,1.55),.98,7.2,o.dark,8),R(t,zt(33,b,1.41),.81,6.5,o.iron,8),g(t,zt(46.7,b,7.13),.29,.24,.42,o.lamp,b))}for(let C=0;C<36;C++){const b=C*yn/36,V=zt(14.6,b,7.03);g(t,V,2.29,2.07,2.12,C%3===0?o.steel:o.iron,b),C%3===0&&g(t,zt(14.1,b,8.17),1,.24,.76,o.lamp,b)}for(let C=0;C<3;C++){const b=Xe[C];g(t,zt(77,b,6.83),12,1.48,65,o.iron,b),g(t,zt(77,b,7.67),11.72,.24,65,o.deck,b),g(t,zt(103,b,7.28),20,1.4,12,o.steel,b),g(t,zt(47.6,b,9.58),12.65,3.41,17.3,o.silver,b),g(t,zt(48.1,b,11.36),13.15,.35,17.61,o.pearl,b),g(t,zt(47.9,b,8.04),9.03,1.52,18.2,o.void,b);for(const x of[-1,1]){g(t,jt(47.7,b,10.59,x*6.37),.14,.39,16.79,o.iron,b);for(let P=0;P<8;P++)g(t,jt(40.6+P*2.08,b,11.59,x*5.45),1.03,.14,1.69,o.grey,b),g(t,jt(40.6+P*2.08,b,9.13,x*6.41),.095,.69,1.24,P%3===0?o.raw:o.iron,b)}for(const x of[-1,1]){U(t,jt(45,b,7.8,5.63*x),jt(109,b,7.8,5.63*x));for(let P=0;P<9;P++)g(t,jt(47+P*6.64,b,7.805,x*3.94),.12,.035,4.17,o.marking,b);for(let P=0;P<5;P++){const F=54+P*12.4;g(t,jt(F,b,2.61,3.75*x),1.65,7.3,1.86,o.iron,b),u(jt(F,b,2.1,3.72*x),jt(F+2.1,b,6.5,3.72*x),.55,.52,o.steel)}}z(t,zt(48.8,b,7.82),5.3,3.35,`0${C+1}`,"UEG / SE",b,!0),g(t,zt(112,b,2.1),33,4.4,19,o.iron,b),g(t,zt(133,b,2.15),38,4.55,30,o.iron,b),g(t,zt(133,b,4.51),37.7,.24,29.7,o.paving,b);for(const x of[-1,1]){g(t,jt(133,b,4.65,x*18.62),.22,.084,29.4,o.marking,b);for(let P=0;P<5;P++){const F=122.5+P*5.18;g(t,jt(F,b,3.21,x*19.08),.64,3.01,.82,o.steel,b),P!==2&&(g(t,jt(F,b,5.1,x*13.09),5.81,.99,3.28,o.raw,b),g(t,jt(F,b,5.65,x*13.09),5.97,.13,3.42,o.iron,b))}}g(t,zt(112,b,4.43),32.5,.32,18.4,o.steel,b);for(let x=-2;x<=2;x++){const P=x*4.8;g(t,jt(116,b,5.24,P),3.95,1.35,3.42,[o.grey,o.iron,o.steel,o.raw,o.dark][x+2],b)}const V=b+Math.PI/3;M(t,85,88.25,.45,1.95,o.steel,o.iron,23,V-.47,.86),M(t,86,86.32,1.95,2.24,o.raw,o.steel,23,V-.47,.86);for(const x of[V-.47,V+.39])R(t,zt(86.4,x,1.11),2.16,2.72,o.steel,9),g(t,zt(86.4,x,2.64),.32,.65,.31,o.beacon,x)}function y(C,b,V){const x=new fc;x.moveTo(C[0][0],-C[0][1]);for(const[L,N]of C.slice(1))x.lineTo(L,-N);x.closePath();const P=new ha(x,{depth:V+1.9,bevelEnabled:!0,bevelThickness:.6,bevelSize:.79,bevelSegments:1,steps:1}),F=A(t,P,b);return F.rotation.x=-Math.PI/2,F.position.y=-1.9,F}const S=Xe[0],I=(C,b)=>{const V=jt(C,S,0,b);return[V.x,V.z]};y([[113,-31],[118,-45],[132,-51],[134,-70],[151,-90],[176,-92],[191,-60],[200,-30],[186,9],[165,38],[144,39],[127,12],[119,4]].map(([C,b])=>I(C,b)),[o.stone,o.iron],2.5),y([[116,-30],[120,-40],[144,-42],[164,-34],[172,-16],[163,27],[143,31],[125,8],[121,5]].map(([C,b])=>I(C,b)),[o.paving,o.sand],3.12),y([[139,-61],[143,-75],[161,-86],[175,-83],[180,-73],[167,-60],[155,-57]].map(([C,b])=>I(C,b)),[o.shale,o.iron],3.33),y([[154,-23],[163,-38],[177,-38],[188,-24],[182,-13],[172,-2],[159,-9]].map(([C,b])=>I(C,b)),[o.stone,o.sand],3.05);for(const C of[-1,1]){g(t,jt(143,S,3.45,C*12.1),.16,.04,45,o.marking,S);for(let b=0;b<13;b++)g(t,jt(122+b*3.25,S,3.45,C*4.25),.12,.032,1.36,o.marking,S)}for(let C=0;C<4;C++){const b=127+C*8.32,V=-23+(C%2?.25:0);g(t,jt(b,S,4.32,V),7.1,2.03,7.6,o.iron,S),g(t,jt(b,S,5.46,V),7.42,.29,7.84,o.silver,S),g(t,jt(b,S,4.86,V+3.62),.15,.62,5.49,o.glass,S)}for(const[C,b,V]of[[141,31,12],[151,37,9],[135,-32,13],[165,-20,10]])g(t,jt(C,S,2.41,b),V,2.7,4.7,o.iron,S),g(t,jt(C,S,3.86,b),V+.3,.2,4.99,o.raw,S);const G=Yo(142);for(let C=0;C<98;C++){const b=148+G()*31,V=-35-G()*34,x=jt(b,S,2.83,V),P=.35+G()*1.32;R(t,x.add(Pt(0,P/2,0)),.54+G()*1.43,P,C%3?o.stone:o.raw,5)}for(let C=0;C<6;C++){const[b,V]=[154+C%3*6.2,-17+Math.floor(C/3)*8];g(t,jt(b,S,4.22,V),4.35,1.27,4.31,o.iron,S),g(t,jt(b,S,4.97,V),4.69,.23,4.59,C%2?o.pearl:o.grey,S),g(t,jt(b,S,5.2,V),1.77,.24,2.65,o.steel,S)}const Z=Xe[1]-.56;for(const[C,b,V]of[[92,-3,18],[107,4,22],[112,-6,23]]){g(t,jt(C,Z,1.91,b),5.05,2.32,V,o.iron,Z),g(t,jt(C,Z,3.19,b),4.9,.27,V-.21,o.raw,Z);for(let x=0;x<4;x++){const P=jt(C-V*.4+x*V*.245,Z,1.3,b-2.61);g(t,P,.6,2.31,.7,o.dark,Z),g(t,jt(C-V*.4+x*V*.245,Z,.31,b+1.44),.71,2.87,.94,o.dark,Z),u(P.clone().add(Pt(0,-1.3,0)),P.clone().add(zt(3.64,Z+Math.PI/2,1.36)),.18,.2,o.iron)}}function it(C,b,V,x){const P=zt(C,b,0),F=(L,N,J)=>P.clone().add(jt(J,V,N,L));D(t,F,[.01,0,1.33,x*.45],[.75,.22,1.58,x*.5],o.dark),g(t,F(0,.82,0),3.13,.22,x*.96,o.raw,V),g(t,F(0,1.35,-x*.2),2.53,1.06,x*.32,o.silver,V),g(t,F(0,1.64,-x*.034),2.25,.38,.12,o.glass,V),g(t,F(0,2.05,-x*.2),2.29,.36,1.4,o.grey,V),g(t,F(0,2.42,-x*.27),.3,.81,.28,o.iron,V),g(t,F(0,2.93,-x*.27),.22,.19,.21,o.beacon,V)}it(64,Xe[0]+1.03,1.6,7.1),it(78,Xe[2]+.28,-.64,8.7),it(91,Xe[1]-.5,Z,9.8);for(let C=0;C<3;C++){const b=new Pe;b.name=`main-tower-${C+1}`,n.add(b);const V=Xe[C],x=(L,N,J)=>jt(Ee+J,V,N,L),P=(L,N,J,Y,K,pt,yt)=>g(b,x(L,N,J),Y,K,pt,yt,V),F=(L,N,J,Y,K,pt,yt,T,_)=>d(b,x(L,N,J),x(Y,K,pt),yt,T,_);P(0,8.78,1,9.65,2,9.1,o.iron),P(0,12.81,-.87,5.15,9,6.1,o.dark),P(0,43.22,0,2.72,43.4,2.55,o.iron);for(const L of[-1,1])for(let N=0;N<7;N++){const J=30.6+N*4.71,Y=C===0&&L===-1?N%2?o.steel:o.iron:N%3?o.silver:o.pearl;P(0,J+2.29,L*2.34,3.71,4.51,.28,Y),P(0,J+.16,L*2.505,2.82,.095,.065,o.iron);for(const K of[-1,1])P(K*1.44,J+2.32,L*2.54,.119,4.41,.098,o.raw),N%2===0&&P(K*1.28,J+.54,L*2.55,.14,.235,.097,o.iron)}for(const L of[-1,1])for(let N=0;N<10;N++){const J=31.6+N*3.22;P(L*2.48,J,-1.14,.28,3.01,1.04,(N+C)%3?o.raw:o.silver),P(L*2.48,J,1.42,.29,3.02,.49,(N+C)%3?o.steel:o.grey)}D(b,x,[9.42,5.26,3.62,7.17],[Te-.18,1.45,2.13,1.91],o.silver),D(b,x,[8.98,-1.6,2.33,2.33],[Te-.2,-1.22,1.63,1.35],o.steel),P(0,11.1,-3.88,2.61,3.59,.17,o.dark),P(0,13.08,-3.99,3.26,.67,.32,o.raw);for(const L of[-1,1]){F(L*2.91,9.63,11.92,L*1.97,Te-.28,2.62,.23,.24,o.steel),F(L*2.36,10.01,12.12,L*1.63,Te-.36,2.9,.17,.16,o.pearl),P(L*2.83,11.64,6.55,.31,3.55,2.7,o.raw);for(let N=0;N<4;N++)P(L*3.03,10.4+N*.64,6.51,.125,.27,2.06,o.iron)}for(const L of[-1,1])for(const N of[-1,1])F(L*2.36,11.4,N*2.2,L*2.06,Sn,N*1.92,.59,.62,o.raw),F(L*2.72,16.1,N*2.25,L*2.4,64,N*2,.115,.16,o.iron);for(let L=0;L<18;L++){const N=13+L*2.92,J=L===5||L===11||L===17;for(const Y of[-1,1])if(F(-2.23,N,Y*2.16,2.23,N,Y*2.16,.245,.3,o.steel),F(Y*2.22,N,-2.1,Y*2.22,N,2.1,.225,.275,o.raw),L<17){const K=L%2===0?1:-1;F(-2.22*K,N,Y*2.155,2.22*K,N+2.92,Y*2.155,.19,.19,o.steel),F(Y*2.21,N,-2.1*K,Y*2.21,N+2.92,2.1*K,.16,.185,o.steel)}for(const Y of[-1,1])P(Y*1.18,N+1.42,2.21,.85,2.69,.31,L%4===0?o.grey:o.raw),P(Y*2.28,N+1.33,-.74,.26,2.47,.75,L%3===0?o.steel:o.grey),L%2===0&&N<29&&P(Y*1.13,N+.34,2.42,.67,.1,.095,o.iron);if(J){P(0,N,0,6.66,.52,6.15,o.iron);for(const Y of[-1,1])U(b,x(Y*3.08,N+.27,-2.95),x(Y*3.08,N+.27,2.95)),U(b,x(-3.06,N+.27,Y*2.96),x(3.06,N+.27,Y*2.96)),P(Y*2.88,N+.54,2.86,.22,.24,.22,o.beacon)}}for(const L of[-1,1]){F(L*3.36,9.85,15.14,L*2.21,Te+.2,2.02,2.06,2.22,o.raw),F(L*3.86,10.17,15.04,L*2.77,Te+.23,2.11,.34,.4,o.iron),F(L*3.84,13.04,13.05,L*2.73,Te,2.5,.2,.2,o.steel),P(L*3.38,9.14,15.02,3.65,2.42,3.81,o.iron);for(let N=0;N<5;N++){const J=12.2+N*2.94,Y=15.14-(J-9.85)*.68;P(L*(3.34-(J-9.85)*.057),J,Y,1.5,.24,.77,o.steel)}for(let N=0;N<3;N++){const J=x(L*(2.4+N*.31),Te+1+N*1.35,2.34),Y=jt(50+N*13.8,V,7.4,L*(5.34+N*.21)),K=J.clone().lerp(Y,.56).add(Pt(0,-1,0));d(b,J,K,.072,.072,N%2?o.iron:o.steel,!0),d(b,K,Y,.072,.072,N%2?o.iron:o.steel,!0)}for(const N of[-.45,.45]){const J=L*1.55+N;d(b,x(J,Sn-.25,0),x(J,172,0),.115,.115,o.iron,!0)}}for(const L of[-1,1])F(-3.63,Sn+13,L*1.35,3.63,Sn+13,L*1.35,.32,.26,o.raw),F(-2.55,Sn,-L*.45,-2.55,Sn+15,-L*.45,.13,.16,o.raw),F(2.55,Sn,-L*.45,2.55,Sn+15,-L*.45,.13,.16,o.iron);z(b,x(0,Sn-6.85,2.42),1.7,1.5,`0${C+1}`,"TOWER",V)}M(t,Ee-2.05,Ee+2.05,Te-.55,Te,o.steel,o.dark,42),M(t,Ee-1.94,Ee+1.94,Te-2.16,Te-1.95,o.steel,o.iron,42);for(let C=0;C<42;C++){const b=C*yn/42,V=(C+1)*yn/42;u(zt(Ee+1.97,b,Te-1.96),zt(Ee+2.05,V,Te-.53),.155,.18,o.raw),u(zt(Ee+2.05,b,Te-.54),zt(Ee+2,V,Te-1.96),.12,.12,o.iron),U(t,zt(Ee+1.95,b,Te),zt(Ee+1.95,V,Te))}M(t,Ee-1.26,Ee+1.25,80.68,81.14,o.raw,o.iron,36);for(let C=0;C<3;C++){const b=Xe[C];u(zt(Ee-2.9,b,80.4),zt(Ee+3.33,b,80.4),.54,.53,o.steel),u(zt(Ee-2.8,b,80.25),zt(Ee-.3,b,77.47),.23,.21,o.raw);for(const V of[-1,1])g(t,jt(Ee,b,81.29,V*2.35),.36,.27,.42,o.raw,b)}for(let C=0;C<3;C++)for(let b=0;b<4;b++){const V=Xe[C]+[-.49,-.19,.19,.49][b],x=b===0||b===3?14.65:15.55,P=new Pe;P.name=`launcher-${C+1}-${b+1}`,n.add(P);const F=(K,pt,yt)=>jt(x+yt,V,pt,K),L=27.4+(b===1||b===2?1.3:0),N=(K,pt,yt,T,_,k,X)=>g(P,F(K,pt,yt),T,_,k,X,V),J=(K,pt,yt,T,_,k,X,ot,j)=>d(P,F(K,pt,yt),F(T,_,k),X,ot,j);N(0,8.1,0,2.8,2.41,3.6,o.dark);for(const K of[-1,1])for(const pt of[-1,1])J(K*.83,8.8,pt*1.05,K*.82,L,pt*.96,.24,.26,o.steel);for(let K=0;K<9;K++){const pt=9.12+K*(L-9.12)/8;if(J(-.87,pt,-1.04,.87,pt,-1.04,.17,.2,o.raw),K<8&&J(-.83,pt,-1.04,.83,pt+(L-9.12)/8,-1.04,.1,.13,o.steel),K<8)for(const yt of[-1,1])N(yt*.89,pt+1.03,.05,.19,2.03,1.87,K%3?o.grey:o.raw)}N(0,L,.05,2.12,.48,2.36,o.dark);for(let K=0;K<5;K++){const pt=10.28+K*3.88;N(-.51,pt,1.08,.13,3.34,.17,o.steel),N(.55,pt,1.07,.13,3.34,.14,o.steel),N(0,pt+.51,1.1,.97,.18,.16,o.raw),K%2===0&&N(.33,pt-1.32,-1.15,.29,.19,.26,o.beacon)}for(const K of[-1,1])J(K*.48,9.6,-1.23,K*.48,L,-1.23,.102,.11,o.silver);const Y=13.3+b*.63;J(0,Y,-1.22,0,Y+2.5,-4.06,.31,.32,o.steel),J(0,Y+2.5,-4.06,0,Y+1.2,-5.11,.195,.22,o.ochre),d(P,F(.48,Y-1.74,-.97),F(0,Y+1.65,-3.65),.125,.125,o.silver,!0)}const Q=11.2;R(t,Pt(0,Q-.28,0),6.04,.46,o.iron,8),R(t,Pt(0,Q,0),5.86,.14,o.steel,8),g(t,Pt(0,Q+.084,0),8.17,.075,5.05,o.raw);for(const C of[-1,1]){g(t,Pt(C*2.09,Q+.137,0),1.64,.031,4.02,o.dark);for(let b=-6;b<=6;b++)g(t,Pt(C*2.09,Q+.16,b*.295),1.56,.028,.048,o.steel);for(const b of[-1,1])g(t,Pt(C*3.82,Q+.17,b*2.24),.38,.1,.79,o.yellow)}for(const C of[.19,.19+Math.PI,-.8,-.8+Math.PI]){const b=zt(12.24,C,14.62),V=zt(8.73,C,12.37),x=zt(5.13,C,Q-.31);w(b,V,.31,o.iron),w(V,x,.163,o.silver),u(zt(11.96,C,10.22),zt(10.33,C,13.26),.36,.49,o.steel)}const nt=[],at=Pt(0,0,0),et=Pt(0,0,0),xt=14.45;for(const[C,b]of Ms){const V=Math.atan2(C,b),x=V+Math.PI/2,P=(F,L,N=0)=>zt(F,V,L).add(zt(N,x));g(t,P(11.72,13.69),1.42,2.38,1.24,o.iron,V),g(t,P(11.12,13.52),.96,1.22,.39,o.steel,V);for(const F of[-1,1]){const L=A(t,c,o.silver),N=A(t,c,o.iron),J=P(Math.hypot(C,b)+.91,xt-.34,.36*F),Y=P(11.96,13.87+F*.52,.69*F),K=P(10.89,15.36+F*.89,.55*F);nt.push({piston:L,caseMesh:N,tip:J,foot:Y,rest:K})}for(const F of[-1,1])g(t,P(11.32,14.47,F*.49),.16,.2,.24,o.beacon,V)}function Mt(C,b,V,x){at.copy(V).sub(b),C.position.copy(b).lerp(V,.5),C.scale.set(x,at.length(),x),C.quaternion.setFromUnitVectors(p,at.normalize())}let Rt=NaN;function Gt(C){const b=C===null?1:qe.smoothstep(C,2.85,4.65);if(b!==Rt){Rt=b;for(const{piston:V,caseMesh:x,tip:P,foot:F,rest:L}of nt)et.copy(P).lerp(L,b),Mt(V,F,et,.21),et.lerp(F,.47),Mt(x,F,et,.32)}}Gt(null);for(let C=0;C<41;C++){const b=C*yn/41,V=32.8+r()*6;if(Xe.some(F=>Math.cos(b-F)>.977))continue;if(r()<.32){g(t,zt(V,b,Ve+1.11),3.7,2.2,3.1,o.iron,b),g(t,zt(V,b,Ve+2.23),3.86,.4,3.2,o.grey,b);for(let F=-1;F<=1;F++)g(t,jt(V+1.61,b,Ve+1.4,F*.97),.73,.36,.15,o.glass,b)}else for(let F=0;F<2+C%2;F++){const L=V+F*1.22,N=jt(L,b,Ve+.42,(r()-.5)*1.78);g(t,N,1.68,.84,1.14,[o.grey,o.ochre,o.iron,o.red,o.steel][(C+F)%5],b)}if(C%3===0){const F=jt(44.7,b,Ve,0);u(F,F.clone().add(Pt(0,5.6,0)),.12,.12,o.steel),g(t,F.clone().add(Pt(0,5.55,0)),.75,.19,.23,o.lamp,b)}}for(let C=0;C<5;C++){const b=.64+C*yn/5,V=(x,P,F=0)=>jt(38+x,b,Ve+P,F);g(t,V(0,.51),2.13,1.02,2.4,o.steel,b);for(const x of[-1,1])u(V(0,.9,x*.38),V(.25,6.5,x*.19),.16,.17,o.yellow),u(V(.25,6.5,x*.19),V(6.1,7.14,x*.13),.16,.19,o.yellow),u(V(0,4.05,x*.38),V(6.1,7.14,x*.13),.1,.12,o.ochre);w(V(6,7.06),V(6,1.26),.04),g(t,V(6,1.15),.41,.26,.3,o.yellow,b)}function Vt(C,b,V=e,x=Pt(0,0,0)){const P=[],F=[],L=[];for(const[T,_,k,X]of C)for(const[ot,j]of[[-_+X,k],[-_,k-X],[-_,-k+X],[-_+X,-k],[_-X,-k],[_,-k+X],[_,k-X],[_-X,k]])P.push(ot,T,j),F.push((ot+6)/12,(j+5)/10);for(let T=0;T<C.length-1;T++)for(let _=0;_<8;_++){const k=T*8+_,X=T*8+(_+1)%8;L.push(k,X+8,X,k,k+8,X+8)}const N=(C.length-1)*8;for(let T=1;T<7;T++)L.push(0,T,T+1,N,N+T+1,N+T);const J=new Oe;J.setAttribute("position",new ge(P,3)),J.setAttribute("uv",new ge(F,2)),J.setIndex(L);const Y=J.toNonIndexed();Y.computeVertexNormals(),J.dispose();const K=Y.getAttribute("position"),pt=Y.getAttribute("normal"),yt=Y.getAttribute("uv");for(let T=0;T<K.count;T++){const{x:_,y:k,z:X}=Pt(pt.getX(T),pt.getY(T),pt.getZ(T)),[ot,j]=Math.abs(k)>.53?[K.getX(T),K.getZ(T)]:Math.abs(_)>Math.abs(X)?[K.getZ(T),K.getY(T)]:[K.getX(T),K.getY(T)];yt.setXY(T,ot*.49,j*.49)}return A(V,Y,b,x)}Vt([[-1.48,3.88,2.52,.44],[-.94,4.56,3.02,.58],[.66,4.62,3.07,.6],[1.49,3.71,2.51,.48]],o.pearl),Vt([[-1.73,3.55,2.4,.4],[-1.42,3.93,2.59,.46]],o.dark),Vt([[1.505,3.35,2.12,.14],[1.65,3.26,2.05,.15]],o.roof);for(const C of[-2.04,-.68,.68,2.04]){g(e,Pt(C,1.657,0),.025,.017,3.59,o.seam);for(const b of[-1,1])g(e,Pt(C,1.66,b*1.75),.18,.022,.17,o.steel)}g(e,Pt(0,1.658,0),6.03,.015,.022,o.seam);for(const C of[-1,1]){g(e,Pt(0,1.658,C*1.99),5.86,.014,.034,o.iron);for(const b of[-1,1])d(e,Pt(b*3.53,1.52,C*1.89),Pt(b*4.06,1.08,C*2.54),.089,.105,o.silver)}for(const C of[-2.7,2.7])for(const b of[-1.63,1.63])R(e,Pt(C,1.669,b),.18,.07,o.blue,12);for(const C of[-1,1]){const b=C<0?Math.PI:0;g(e,Pt(0,-.045,C*3.091),7.96,.077,.084,o.seam,b),g(e,Pt(0,.313,C*3.078),7.71,.4,.12,o.pale,b);for(const V of[-3.44,-3.02,-2.6,-1.68,-1.39,-1.1,-.81,-.29,.02,.33,.64,1.37,1.66,1.95,2.97,3.39])g(e,Pt(V,.322,C*3.15),.154,.12,.033,o.void,b),g(e,Pt(V,.334,C*3.17),.11,.079,.013,Math.abs(V)>.9?o.glass:o.dark,b);for(let V=0;V<4;V++){const x=(V-1.5)*1.73;g(e,Pt(x,-.53,C*3.079),1.6,.56,.151,o.silver,b),g(e,Pt(x,-.56,C*3.167),1.41,.416,.03,V%2?o.pearl:o.grey,b),g(e,Pt(x-.84,-.38,C*3.163),.1,.8,.057,o.raw,b),g(e,Pt(x-.84,-.26,C*3.205),.139,.184,.044,o.ochre,b)}for(const V of[-3.67,-2.01,2.01,3.67])g(e,Pt(V,-.223,C*3.159),.325,.066,.031,o.red,b);for(const V of[-1,1]){g(e,Pt(V*3.23,.41,C*3.177),.27,.131,.068,o.lamp,b);const x=Pt(V*3.6,1.44,C*2.36),P=Pt(V*4.25,.77,C*2.93);d(e,x,P,.27,.23,o.pale)}z(e,Pt(.99,-.5,C*3.188),1.42,.48,"UEG","LIFT CAR / 01",b),d(e,Pt(-3.06,1.33,C*2.58),Pt(3.06,1.33,C*2.58),.18,.34,o.void)}for(const C of[-1,1]){for(let b=-2;b<=2;b++)g(e,Pt(C*4.639,-.08,b*.88),.11,1.46,.82,b%2?o.pale:o.silver),g(e,Pt(C*4.712,.28,b*.88),.06,.39,.58,b%2?o.iron:o.glass);g(e,Pt(C*4.68,-.65,0),.1,.09,3.39,o.ochre)}for(const[C,b]of Ms){const V=Math.sign(C),x=Math.sign(b),P=(L,N,J)=>Pt(C+L*V,N,b+J*x);w(Pt(C,-2.2,b),Pt(C,172,b),.045,o.dark);for(const L of[-1,1])for(const N of[-1,1])w(Pt(C+L*.17,1,b+N*.16),Pt(C+L*.17,155,b+N*.16),.036,o.iron);const F=Pt(C,0,b);Vt([[-1.27,.76,.67,.16],[-1.1,.965,.78,.17],[.89,.965,.78,.18],[1.19,.855,.69,.18]],o.pale,e,F),g(e,P(0,-.06,.777),1.34,1.62,.114,o.iron),g(e,P(0,-.09,.846),.94,1.36,.065,o.pearl),g(e,P(0,-.07,.886),.61,.96,.026,o.silver);for(const L of[-1,1])g(e,P(L*.51,-.06,.865),.142,1.41,.078,o.raw),g(e,P(L*.55,.57,.917),.226,.127,.043,o.steel);g(e,P(.17,1.224,.045),1.23,.094,1.2,o.roof);for(let L=-2;L<=2;L++)g(e,P(.32,1.283,L*.187),.73,.041,.067,o.steel);g(e,P(.965,-.13,0),.063,1.36,1.06,o.silver),g(e,P(.995,-.14,.02),.04,.97,.492,o.pearl),Vt([[-1.38,.78,.62,.17],[-1.24,.87,.718,.17]],o.dark,e,F),R(e,P(0,-1.414,0),.46,.19,o.iron,14),R(e,P(0,-1.516,0),.36,.03,o.void,14),g(e,P(.36,1.63,.12),.94,.88,.92,o.steel),R(e,P(0,1.97,0),.43,.48,o.iron,12),R(e,P(0,2.22,0),.34,.12,o.silver,12);for(const L of[-1,0,1])g(e,P(L*.23,-1.91,0),.162,1.16+.17*(1-Math.abs(L)),.42,o.ochre);for(const L of[-1,1])d(e,P(L*.66,-1.07,.28),P(L*.3,-2.33,.13),.105,.11,o.steel);for(const L of[-1,1])d(e,P(-.75,-.79,L*.71),P(-1.81,-.37,-.54),.19,.21,o.steel),d(e,P(-.75,.68,L*.57),P(-1.76,.81,-.68),.23,.22,o.silver),d(e,P(-.8,-.69,L*.68),P(-1.72,.81,-.6),.123,.129,o.ochre),d(e,P(-.68,-.66,L*.75),P(-1.73,-.63,L*.56),.11,.13,o.yellow),d(e,P(-.68,.43,L*.76),P(-1.69,.43,L*.53),.13,.13,o.yellow),d(e,P(.49,1.33,L*.31),P(.23,2.45,L*.25),.105,.105,o.yellow,!0),d(e,P(.49,1.31,L*.31),P(.76,2.09,L*.39),.116,.116,o.iron,!0);g(e,P(0,.78,.836),.38,.073,.04,o.red),g(e,P(.52,1.43,.42),.21,.18,.21,o.lamp)}Vt([[-2.12,3.25,2.25,.66],[-1.76,3.61,2.36,.78]],o.void);const Xt=new Pe;Xt.name="ice-shield",e.add(Xt),Vt([[-.28,2.12,1.63,.38],[-.04,2.24,1.74,.4]],o.iron,Xt);const Jt=[];for(const C of[0,Math.PI/2,Math.PI,3*Math.PI/2]){const b=new Pe;b.rotation.y=C,b.position.copy(zt(1.18,C,-.22)),Xt.add(b);const V=new Pe;b.add(V),Jt.push(V),Vt([[-.183,.99,1.35,.23],[-.047,1.09,1.4,.24]],o.roof,V,Pt(0,0,1.38));for(const x of[-1,1])d(V,Pt(x*.88,-.228,.29),Pt(x*.94,-.238,2.52),.133,.092,o.silver),d(V,Pt(x*.79,.01,.19),Pt(x*.89,.025,2.61),.09,.094,o.raw);for(let x=0;x<7;x++){const P=.39+x*.313;g(V,Pt(0,-.233,P),1.73,.091,.109,x%3===0?o.steel:o.dark),x%2===0&&d(V,Pt(-.79,-.27,P-.13),Pt(.79,-.27,P+.27),.085,.095,o.raw)}g(V,Pt(0,-.041,2.63),1.47,.16,.18,o.silver),R(V,Pt(0,-.27,.24),.23,.14,o.steel,11)}for(const C of[-1,1]){const b=Pt(C*1.43,-.29,.15);g(Xt,b,1.09,.16,1.5,o.steel);for(let V=-4;V<=4;V++)d(Xt,Pt(b.x-.48,-.394,b.z+V*.155),Pt(b.x+.48,-.394,b.z+V*.155),.045,.043,o.raw)}const rt=[],lt=Pt(0,0,0),wt=Pt(0,0,0);for(const C of[-1,1])for(const b of[-1,1]){const V=A(e,c,o.silver),x=Pt(C*.91,-1.82,b*.62),P=Pt(C*1.41,0,b*.99);rt.push({rod:V,fixed:x,moving:P})}function Nt(C){Xt.position.y=-2.11-1.15*Math.min(1,C*1.52);const b=qe.smoothstep(C,.26,1);for(const V of Jt)V.rotation.x=-.04-.49*b;for(const{rod:V,fixed:x,moving:P}of rt)lt.copy(P).add(Xt.position),wt.copy(lt).sub(x),V.position.copy(x).lerp(lt,.5),V.scale.set(.096,wt.length(),.096),V.quaternion.setFromUnitVectors(p,wt.normalize())}Nt(0);for(const{group:C,geo:b,mat:V,list:x}of m.values()){const P=new sc(b,V,x.length);x.forEach((F,L)=>P.setMatrixAt(L,F)),P.castShadow=V!==o.lamp&&V!==o.beacon,P.receiveShadow=!0,P.computeBoundingSphere(),C.add(P)}return{root:i,cabin:e,ground:n,setShield:Nt,setLaunchClamps:Gt}}const h0="data:image/webp;base64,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",Dl=`
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
}
float field(vec2 p){
  float s=0.0, a=.52;
  mat2 r=mat2(1.64,-1.19,1.19,1.64);
  for(int i=0;i<5;i++){ s+=noise2(p)*a; p=r*p+vec2(12.3,5.7); a*=.5; }
  return s;
}
vec3 linearColor(vec3 rgb){ return pow(max(rgb,0.0),vec3(2.2)); }
`,u0=new B(-.26,.14,-.96).normalize();function Ll(i){const n=new Uint16Array(32768),s=tu.toHalfFloat;for(let l=0;l<64;l++)for(let c=0;c<128;c++){const h=(l+.5)/64*Math.PI,f=(c+.5)/128*Math.PI*2,p=Math.cos(h),m=Math.sin(h)*(-.54*Math.cos(f)+.63*Math.sin(f))+.55*p,v=Math.max(0,p)*.42+.1,g=Math.pow(Math.max(0,m),18)*3.7,d=Math.max(0,-p)*.085,u=(l*128+c)*4;n[u]=s(v*.83+g+d),n[u+1]=s(v*.96+g*.83+d),n[u+2]=s(v*1.12+g*.62+d*1.2),n[u+3]=s(1)}const r=new ic(n,128,64,$e,ki);r.mapping=lr,r.needsUpdate=!0;const a=new Xo(i),o=a.fromEquirectangular(r);return a.dispose(),r.dispose(),o}function f0(i,t){let e=Ll(t);i.environment=e.texture;const n=new nf().load(h0,()=>{s.earthReady.value=1});n.colorSpace=Ie,n.wrapS=as,n.anisotropy=8;const s={earthMap:{value:n},earthReady:{value:0},sunDir:{value:u0},dark:{value:0},seconds:{value:0},space:{value:0},airLevel:{value:0},cloudPass:{value:0},seaAmount:{value:1},groundFire:{value:0}},r=new tn({uniforms:s,side:Fe,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.0);
      gl_Position.z=gl_Position.w;
    }`,fragmentShader:`
    uniform vec3 sunDir; uniform float dark; uniform float seconds;
    uniform sampler2D earthMap; uniform float earthReady;
    uniform float space, airLevel, cloudPass;
    varying vec3 ray;
    ${Dl}
    float sphericalField(vec3 n,float scale,vec2 drift){
      vec3 w=pow(abs(n),vec3(5.));w/=dot(w,vec3(1.));
      return w.x*field(n.yz*scale+drift+12.3)+w.y*field(n.xz*scale+drift-20.5)+w.z*field(n.xy*scale+drift+34.1);
    }
    vec3 spaceView(vec3 d){
      float viewEnd=max(airLevel,space);
      vec3 base=mix(vec3(.048,.13,.25),vec3(.004,.009,.025),smoothstep(.15,.91,space));
      base+=vec3(.021,.069,.133)*pow(max(0.,1.-abs(d.y+.08)),5.)*(1.-space*.75);
      vec2 st=vec2(atan(d.z,d.x)*265.,asin(d.y)*265.);
      vec2 cell=floor(st), f=fract(st)-.5;
      float s=hash(cell),inStar=1.-smoothstep(.06,.215,length(f));
      base+=inStar*smoothstep(.984,.9998,s)*space*mix(vec3(.62,.77,1.),vec3(1.,.79,.53),hash(cell+23.));
      vec3 eye=vec3(.012,1.023+space*.058,-.022);
      float toward=-dot(eye,d), discriminant=toward*toward-dot(eye,eye)+1.;
      if(toward>0.){
        float nearDist=length(eye+d*toward);
        float air=exp(-max(0.,nearDist-1.)*156.)*smoothstep(0.,.63,viewEnd);
        base+=air*vec3(.115,.42,.82)*(.54+space*.46);
        if(discriminant>=0.){
          vec3 n=normalize(eye+d*(toward-sqrt(discriminant)));
          vec3 globe=vec3(n.x,n.y*.19-n.z*.982,n.y*.982+n.z*.19);
          vec2 coords=vec2(fract(atan(globe.x,globe.z)/6.283185+.533),asin(clamp(globe.y,-1.,1.))/3.141593+.5);
          float c=sphericalField(n,8.,vec2(2.,1.));
          vec3 procedural=mix(vec3(.053,.179,.322),vec3(.26,.292,.23),smoothstep(.51,.58,c));
          vec3 color=pow(max(texture2D(earthMap,coords).rgb,0.),vec3(.4545));
          vec3 ground=mix(procedural,color*vec3(.84,.99,1.16),earthReady);
          float clouds=sphericalField(n,16.,vec2(-.13,.71));
          float fine=sphericalField(n,32.,vec2(1.3,-.2));
          ground=mix(ground,vec3(.72,.80,.86),smoothstep(.49,.68,clouds*.76+fine*.24)*.91);
          float rim=pow(1.-max(0.,dot(-d,n)),3.4);
          float dayside=.51+max(0.,dot(n,normalize(vec3(-.70,.6,.47))))*.49;
          base=mix(ground*dayside,vec3(.18,.48,.79),rim*.67);
        }
      }
      return base;
    }
    void main(){
      vec3 d=normalize(ray);
      float h=max(d.y,0.0), sd=max(dot(d,sunDir),0.0);
      vec3 horizon=mix(vec3(.494,.588,.613),vec3(.24,.35,.40),dark);
      vec3 high=mix(vec3(.41,.50,.535),vec3(.062,.12,.16),dark);
      vec3 col=mix(horizon,high,smoothstep(.012,.51,h));
      col+=pow(sd,9.0)*mix(vec3(.112,.105,.086),vec3(.05,.065,.067),dark);
      // Layered cloud field, flattened near the horizon and denser overhead.
      vec2 uv=d.xz/(h+.14)*vec2(2.45,3.13)+vec2(5.8,-4.2);
      uv+=vec2(seconds*.004,0.0);
      vec2 warp=vec2(field(uv*.55+24.0), field(uv*.54-22.0));
      float texture=field(uv+warp*1.65);
      float wisps=field(uv*vec2(.58,1.35)+vec2(9.0,-3.1));
      float thick=smoothstep(.366,.704,texture*.77+wisps*.23+min(h,.36)*.10);
      float veil=smoothstep(.018,.17,h);
      vec3 lit=mix(vec3(.70,.725,.71),vec3(.24,.31,.33),dark);
      vec3 cloud=mix(vec3(.363,.432,.477),vec3(.085,.13,.166),dark);
      lit+=pow(sd,6.0)*mix(vec3(.15,.124,.075),vec3(.04,.065,.07),dark);
      vec3 clouds=mix(lit,cloud,thick);
      col=mix(col,clouds,thick*veil*.72);
      float ribbon=field(vec2(atan(d.x,-d.z)*4.6,d.y*76.0)+vec2(6.5,1.0));
      col=mix(col,mix(vec3(.50,.60,.624),vec3(.23,.29,.32),dark),smoothstep(.5,.67,ribbon)*exp(-abs(h-.085)*9.0)*.61);
      float air=exp(-abs(d.y)*14.0);
      col=mix(col,mix(vec3(.475,.575,.613),vec3(.231,.319,.373),dark),air*.71);
      float glare=pow(sd,58.0)*(.11+.21*(1.0-thick));
      col+=glare*mix(vec3(.45,.39,.31),vec3(.07,.09,.10),dark);
      col+=.09*smoothstep(.99981,.99993,sd)*(1.0-thick)*(1.0-dark);
      if(airLevel+space>.001) col=mix(col,spaceView(d),max(.91*airLevel,space));
      if(cloudPass>.001){
        float vapor=field(d.xz*3.8+vec2(d.y*3.,seconds*.17));
        col=mix(col,mix(vec3(.50,.57,.64),vec3(.83,.88,.91),vapor),cloudPass*(.53+.42*vapor));
      }
      col+=(hash(gl_FragCoord.xy)-.5)*.010;
      gl_FragColor=vec4(linearColor(col),1.0);
      #include <colorspace_fragment>
    }`}),a=new be(new ua(1,36,20),r);a.frustumCulled=!1,a.renderOrder=-10,i.add(a);const o=new tn({uniforms:s,fog:!1,toneMapped:!1,vertexShader:`
    varying vec3 world;
    void main(){ world=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.0); }
    `,fragmentShader:`
    uniform vec3 sunDir; uniform float dark; uniform float seconds;
    uniform float seaAmount,groundFire;
    varying vec3 world;
    ${Dl}
    void main(){
      vec2 p=world.xz;
      vec3 v=normalize(cameraPosition-world);
      float dist=length(cameraPosition-world);
      float t=seconds*.68;
      float broad=field(p*vec2(.019,.035)+vec2(t*.064,-t*.083));
      float warp=noise2(p*vec2(.073,.048)+vec2(t*.037,-t*.11));
      float cross=noise2(p*vec2(.11,.104)+vec2(-t*.15,t*.073));
      float sweep=sin(p.y*.83+p.x*.29+warp*5.9+cross*2.15+t*.97);
      float sweep2=sin(p.x*.53-p.y*1.23+t*1.31+broad*7.1);
      float fine=noise2(p*vec2(.65,1.24)+vec2(t*.34,t*.8));
      float distanceFade=1.0-smoothstep(190.0,490.0,dist);
      float grain=.58*broad+(.139*sweep+.078*sweep2+.175*fine)*distanceFade;
      float ridge=smoothstep(.41,.67,grain);
      float farWater=smoothstep(145.0,880.0,dist);
      float fresnel=pow(1.0-abs(v.y),2.8);
      vec3 deep=mix(vec3(.157,.292,.331),vec3(.07,.142,.173),dark);
      vec3 waves=mix(vec3(.239,.368,.389),vec3(.105,.202,.232),dark);
      vec3 col=deep+grain*(waves-deep)*2.25;
      vec3 sky=mix(vec3(.417,.535,.554),vec3(.22,.31,.355),dark);
      col=mix(col,sky,fresnel*.64);
      float sunFacing=max(dot(-normalize(v.xz),normalize(sunDir.xz)),0.0);
      float band=pow(sunFacing,14.0)*mix(.39,1.0,fresnel);
      col+=mix(vec3(.15,.139,.108),vec3(.055,.119,.145),dark)*band*(.1+ridge*1.5+grain*.37);
      col+=ridge*mix(vec3(.042,.05,.05),vec3(.027,.048,.052),dark);
      // Ambient contact shadow, reflected platform lights and a broken wake.
      float radius=length(p+vec2(4.0,2.0));
      col*=mix(.46,1.0,smoothstep(36.0,64.0,radius));
      float wash=exp(-abs(radius-45.0)*.29)*smoothstep(.39,.57,grain);
      col+=wash*mix(vec3(.10,.12,.11),vec3(.048,.099,.11),dark);
      float angle=atan(p.x,p.y);
      float lamps=pow(max(0.0,cos(angle*12.0)),13.0)*exp(-max(0.0,radius-42.0)*.15);
      col+=smoothstep(37.0,42.0,radius)*lamps*ridge*vec3(.36,.20,.10)*(.35+dark*.65);
      vec3 haze=mix(vec3(.475,.575,.613),vec3(.229,.329,.376),dark);
      col=mix(col,haze,farWater*.86);
      col=mix(col,haze,smoothstep(1200.0,6500.0,dist)*.64);
      col+=vec3(.46,.20,.074)*groundFire*exp(-radius*.038)*(.52+grain*1.36);
      col+=(hash(gl_FragCoord.xy)-.5)*.012;
      gl_FragColor=vec4(linearColor(col),seaAmount);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1}),l=new be(new ci(18e3,18e3),o);l.rotation.x=-Math.PI/2,l.position.y=-.12,l.renderOrder=0,i.add(l);const c=new sf(12637924,4543069,1.36);i.add(c);const h=new Zs(16769985,3.35);h.position.set(-103,137,108),h.target.position.set(0,20,0),i.add(h,h.target),h.castShadow=!0;const f=h.shadow;f.mapSize.set(2048,2048),f.camera.left=-65,f.camera.right=65,f.camera.top=68,f.camera.bottom=-58,f.camera.near=68,f.camera.far=309,f.normalBias=.104,f.bias=-11e-5,f.radius=2.8;const p=new Zs(10799359,1.24);p.position.set(77,67,-105),i.add(p);const m=new Zs(12966380,.51);m.position.set(14,45,65),i.add(m);const v=new Zs(9354457,.24);v.position.set(-12,-41,40),i.add(v);const g=new of(16746306,0,32,1.25);i.add(g);const d=new Kt(16769985),u=new Kt(11128814),w=new Kt(16773855),A=new Kt(9281450),M=new Kt(3495523),D=new Kt(3755629),R=qe.lerp;return{restore(){e.dispose(),e=Ll(t),i.environment=e.texture},tick(U,z,y=null){const S=y?.atmospheric??0,I=y?.space??0,G=y?.cloud??0,Z=y?.ignition??0;s.seconds.value=U,s.dark.value=z,s.space.value=I,s.airLevel.value=S,s.cloudPass.value=G,s.seaAmount.value=y?.sea??1,s.groundFire.value=Z*(1-qe.smoothstep(y?.altitude??0,35,78)),l.visible=s.seaAmount.value>.004,h.intensity=R(R(3.35,.6,z),4.3,I)*R(1,.52,G),h.color.copy(d).lerp(u,z).lerp(w,I),c.intensity=R(R(1.36,.63,z),.38,I),p.intensity=R(R(1.24,.68,z),1.17,I),m.intensity=R(R(.51,.3,z),.1,I),v.intensity=R(R(.24,.13,z),.74,I),i.environmentIntensity=R(R(.69,.25,z),.73,I),g.intensity=Z*188,g.position.set(1.2,(y?.altitude??0)-5.6,2.8),i.fog.density=R(.00232,27e-6,S)+G*.011,i.fog.color.copy(A).lerp(M,z).lerp(D,I*.57).lerp(A,G),t.toneMappingExposure=R(1.12,1,I)}}}const ur=1631,Tn=46,d0=Object.freeze([{time:0,code:"01",title:"发射准备",english:"PRE-LAUNCH",detail:"四组导向机构已对准缆索，轿厢停在弹射台上方。"},{time:3.2,code:"02",title:"点火离台",english:"LIFTOFF",detail:"轿厢沿缆索离开发射井，海雾被尾焰照亮。"},{time:10.5,code:"03",title:"穿越云层",english:"ATMOSPHERIC ASCENT",detail:"跟随轿厢穿过云顶，海上基地逐渐消失在下方。"},{time:23,code:"04",title:"轨道爬升",english:"ORBITAL CLIMB",detail:"大气散射渐弱，地球弧面与同步轨道站进入视野。"},{time:34.5,code:"05",title:"接近船坞",english:"FINAL APPROACH",detail:"轿厢减速，对准轨道站下方的开放式接驳通道。"},{time:44,code:"06",title:"完成接驳",english:"DOCKED",detail:"运输舱已抵达轨道站。本次发射演示结束。"}]),bn=[[0,14.45,45,59,21,1.5,39],[3.2,14.45,34,54,12,1.4,40],[6.5,42,27,56,-10,1.7,48],[10.5,99,39,77,-11,3.6,43],[17,314,44,105,18,1.8,43],[23,685,55,124,26,2,46],[29.5,1105,64,143,30,2.3,46],[35.5,1546,112,157,-7,33,52],[39.5,1608,120,171,3,31,49],[44,ur,109,167,17,24,46],[46,ur,108,160.7,24,23,46]],Ac=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),p0=(i,t,e)=>i+(t-i)*e,an=(i,t,e)=>{const n=Ac((e-i)/(t-i));return n*n*(3-2*n)};function wi(i,t,e){const n=bn[t],s=bn[t+1],r=bn[t-1],a=bn[t+2],o=s[0]-n[0],l=n[i],c=s[i],h=(c-l)/o,f=(d,u)=>d*u<=0?0:2*d*u/(d+u),p=r?f((l-r[i])/(n[0]-r[0]),h):0,m=a?f(h,(a[i]-c)/(a[0]-s[0])):0,v=e*e,g=v*e;return(2*g-3*v+1)*l+(g-2*v+e)*o*p+(-2*g+3*v)*c+(g-v)*o*m}const $s=[[14.45,0],[42,1.1],[99,7.5],[185,20],[314,75],[685,1150],[1105,11820],[1546,33500],[ur,36e3]];function m0(i){const t=Math.min($s.length-2,Math.max(0,$s.findLastIndex(a=>a[0]<=i))),[e,n]=$s[t],[s,r]=$s[t+1];return p0(n,r,(i-e)/(s-e))}function Ul(i){const t=Ac(Number.isFinite(i)?i:0,0,Tn),e=Math.min(bn.length-2,bn.findLastIndex(v=>t>=v[0])),n=(t-bn[e][0])/(bn[e+1][0]-bn[e][0]),s=wi(1,e,n),r=wi(2,e,n),a=wi(3,e,n)*Math.PI/180,o=wi(4,e,n)*Math.PI/180,l=wi(5,e,n),c=wi(6,e,n),h=an(2.7,3.7,t)*(1-an(8.4,12.1,t)),f=an(235,1210,s),p=an(112,186,s)*(1-an(225,360,s)),m=an(148,580,s);return{time:t,altitude:s,radius:r,azimuth:a,elevation:o,fov:c,lookAhead:l,ignition:h,space:f,cloud:p,atmospheric:m,sea:1-an(155,315,s),altitudeKm:m0(s),phase:d0.findLast(v=>v.time<=t)}}const Qr=2*Math.PI,Nn=(i,t,e)=>new B(i,t,e),Ae=(i,t,e)=>Nn(i*Math.sin(t),e,i*Math.cos(t)),g0=ur+39;function v0(){const i=new Pe;i.name="orbital-station",i.visible=!1;const t=new Pe;t.position.y=g0,i.add(t);const e=(v,g=.54,d=.48)=>new rs({color:v,metalness:g,roughness:d}),n={steel:e(9017506),light:e(14210762),navy:e(2371651),dark:e(3292488),mid:e(5464942),amber:e(11046497),cells:e(2637657,.66,.39),trim:e(10794175),lamp:new rs({color:12708351,emissive:7912431,emissiveIntensity:1.3}),signal:new rs({color:15701873,emissive:16600352,emissiveIntensity:1.6})},s=new li,r=new ms(1,1,1,8),a=new xe,o=Nn(0,1,0),l=new Map;function c(v,g,d,u,w,A){const M=`${v.id}:${g.id}:${d.id}`;l.has(M)||l.set(M,{g:v,geo:g,mat:d,matrices:[]}),a.position.copy(u),a.scale.set(...w),typeof A=="number"?a.rotation.set(0,A,0):a.quaternion.copy(A),a.updateMatrix(),l.get(M).matrices.push(a.matrix.clone())}const h=(v,g,d,u,w,A,M=0)=>c(v,s,A,g,[d,u,w],M),f=(v,g,d,u,w)=>c(v,r,w,g,[d,u,d],0);function p(v,g,d,u,w,A,M=!1){const D=d.clone().sub(g),R=D.length();c(v,M?r:s,A,g.clone().lerp(d,.5),[u,R,w],new Rn().setFromUnitVectors(o,D.multiplyScalar(1/R)))}function m(v,g,d,u,w,A,M=0,D=Qr){for(let R=0;R<w;R++){const U=M+(D-M)*R/w,z=M+(D-M)*(R+1)/w;for(const y of[v,g])p(t,Ae(y,U,d),Ae(y,z,d),.47,.51,A),p(t,Ae(y,U,d-u),Ae(y,z,d-u),.33,.39,n.mid),p(t,Ae(y,U,d),Ae(y,z,d-u),.23,.24,n.steel),p(t,Ae(y,U,d),Ae(y,U,d-u),.3,.3,n.dark);p(t,Ae(v,U,d),Ae(g,U,d),.48,.59,n.steel),R%2===0&&p(t,Ae(v,U,d-u),Ae(g,z,d),.16,.18,n.mid)}}m(32,36.9,4.2,2.05,64,n.steel),m(43.4,45.15,1.1,1.78,36,n.light,or-.12,or+Qr-.8),m(18.5,22.05,8.9,2.18,40,n.trim),m(8.8,10.85,-31.2,1.65,20,n.amber),m(9,10.7,-39,1.25,20,n.dark),m(8.9,10.9,-56.5,1.56,20,n.steel);for(let v=0;v<16;v++){const g=v*Qr/16+or,d=(w,A,M=0)=>Ae(w,g,A).add(Ae(M,g+Math.PI/2,0));for(const w of[-1,1]){p(t,d(16.7,10.35,w*.94),d(49.1+v%3*2,1.3,w*.89),.43,.44,n.steel),p(t,d(18.2,6.6,w*.97),d(49.1+v%3*2,.34,w*.9),.34,.42,n.dark);for(let A=0;A<9;A++)p(t,d(21+A*3,9.5-A*.9,w*.94),d(24+A*3,6.05-A*.65,w*.94),.14,.17,n.mid)}h(t,d(27.8,5.1),2.48,1.13,11.76,v%3?n.light:n.mid,g),h(t,d(31,5.89),2.61,.41,4.86,n.amber,g),h(t,d(37.9,3.22),4.38,.72,4.29,n.steel,g);for(let w=-1;w<=1;w++)h(t,d(37.98,3.62,w*1.18),.62,.26,3.11,n.dark,g);if(v%3!==0){h(t,d(48,1.65),3.64,.22,12.88,v%4?n.cells:n.light,g);for(let w=-4;w<=4;w++)h(t,d(48+w*1.3,1.785),3.66,.043,.048,n.trim,g);h(t,d(54.51,1.64),3.81,.36,.24,n.steel,g),h(t,d(54.62,1.77),.38,.15,.17,v%2?n.lamp:n.signal,g)}for(const w of[-1,1]){p(t,d(24.7,6.3,w*1.62),d(35.6,5.28,w*1.62),.13,.16,n.dark,!0);for(const A of[26.1,28.3,30.45])h(t,d(A,6.29,w*1.43),.38,.33,.69,A<29?n.steel:n.amber,g)}v%2===0&&(f(t,d(23.9,7.43),1.66,2.8,n.light),f(t,d(23.9,9.05),1.41,.61,n.mid),h(t,d(23.9,6.68,1.61),.33,.21,1.95,n.lamp,g));const u=v%2===0?8.91:9.76;if(v%4===0){h(t,d(20.5,10.17),2.61,1.29,1.43,n.dark,g),h(t,d(20.5,10.89),2.52,.21,1.33,n.light,g);for(const A of[-.72,0,.72])h(t,d(20.5+.735,10.54,A),.33,.18,.13,n.lamp,g)}h(t,d(u,-38.23),.74,1.1,.55,v%2?n.lamp:n.signal,g),v%4===0&&p(t,d(9.85,-35),d(8.35,-38.6),.33,.39,n.trim)}for(const v of Xe){const g=(d,u,w=0)=>Ae(d,v,u).add(Ae(w,v+Math.PI/2,0));for(const d of[-1,1])p(t,g(13.9,-64,d*3.3),g(13.9,29.2,d*3.3),.72,.81,n.mid),p(t,g(13.9,-22,d*3.2),g(32.2,3.4,d*2.05),.87,.88,n.steel),p(t,g(14.1,24,d*3.15),g(29.5,6.62,d*3.42),.24,.23,n.steel,!0),p(t,g(14.4,-44,d*3.26),g(41.2,1,d*2.87),.14,.17,n.dark,!0);h(t,g(13.75,-22),5.42,82.3,4.74,n.navy,v);for(let d=0;d<15;d++){const u=-61+d*6.25;h(t,g(16.34,u),6.4,5.8,.79,u>1?n.light:n.mid,v);for(const w of[-1,1])h(t,g(16.83,u,w*2.83),.32,5.7,.24,n.steel,v),u<2&&h(t,g(13.9,u,w*2.89),.31,.29,4.32,n.trim,v);d%3===0&&(h(t,g(14.62,u),7.35,.72,7.21,n.dark,v),h(t,g(16.62,u+.48),2.31,.15,.31,n.lamp,v))}for(const d of[-68,-47,-29,18,31]){h(t,g(13.8,d),7.52,1.46,7.65,n.dark,v),h(t,g(13.81,d+.87),6.83,.27,7.04,n.trim,v);for(let u=0;u<3;u++)h(t,g(17.42,d,.9*(u-1)),.34,.23,.19,n.lamp,v)}}for(const[v,g]of Ms){p(i,Nn(v,155,g),Nn(v,1880,g),.084,.084,n.steel,!0);for(const d of[-1,1])for(const u of[-1,1])p(i,Nn(v+d*.17,154,g+u*.16),Nn(v+d*.17,1880,g+u*.16),.034,.034,n.dark,!0)}for(const v of Xe)for(const g of[-1,1])for(const d of[-.45,.45]){const u=Ae(24,v,0).add(Ae(g*1.55+d,v+Math.PI/2,0));p(i,Nn(u.x,171,u.z),Nn(u.x,1511,u.z),.059,.059,n.mid,!0)}for(const{g:v,geo:g,mat:d,matrices:u}of l.values()){const w=new sc(g,d,u.length);u.forEach((A,M)=>w.setMatrixAt(M,A)),w.computeBoundingSphere(),w.receiveShadow=!0,v.add(w)}return i}function x0(){const i=new Pe;i.name="launch-effects",i.visible=!1;const t=new tn({uniforms:{strength:{value:0},clock:{value:0}},transparent:!0,depthWrite:!1,side:cn,blending:to,toneMapped:!1,vertexShader:"varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec2 q; uniform float strength; uniform float clock;
      void main(){
        float rate=q.y;
        float center=(q.x-.50)/(.09+.24*sqrt(rate));
        float jitter=.88+.12*sin(rate*44.+clock*63.)*cos(rate*96.-clock*32.);
        float hot=exp(-center*center*(3.9+rate*3.))*(1.-smoothstep(.48,1.,rate));
        float edge=exp(-center*center*1.35)*(1.-smoothstep(.13,1.,rate));
        vec3 col=mix(vec3(1.,.168,.018),vec3(1.,.74,.34),clamp(hot*1.74,0.,1.));
        col=mix(col,vec3(1.,.97,.84),pow(hot,2.));
        gl_FragColor=vec4(col,(hot+edge*.34)*strength*jitter*(1.-smoothstep(.915,1.,rate)));
        #include <colorspace_fragment>
      }`}),e=new ci(1,1);e.translate(0,-.5,0);const n=e.attributes.uv;for(let g=0;g<n.count;g++)n.setY(g,1-n.getY(g));const s=Ms.map(([g,d])=>{const u=[new be(e,t),new be(e,t)];for(const w of u)w.position.set(g,-1.59,d),w.renderOrder=8,i.add(w);return u}),r=196,a=new Float32Array(r*3),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Oe;h.setAttribute("position",new Ne(a,3).setUsage(Ts)),h.setAttribute("size",new Ne(o,1).setUsage(Ts)),h.setAttribute("fade",new Ne(l,1).setUsage(Ts)),h.setAttribute("heat",new Ne(c,1).setUsage(Ts));const f=new vu(h,new tn({uniforms:{screenHeight:{value:800}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`uniform float screenHeight; attribute float size,fade,heat; varying float vFade,vHeat; varying vec3 seed;
    void main(){ vFade=fade;vHeat=heat;seed=position;vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;gl_PointSize=clamp(size*screenHeight*projectionMatrix[1][1]*.5/max(1.,-v.z),1.,420.); }`,fragmentShader:`varying float vFade,vHeat; varying vec3 seed;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+1.),u.x),u.y);}
    void main(){vec2 uv=gl_PointCoord*2.-1.;vec2 p=uv+vec2(seed.x,seed.z)*.092;
      float l=length(uv)+.28*(n(p*3.6)+.48*n(p*8.6)-.72);
      float cover=(1.-smoothstep(.22,.94,l))*vFade;
      if(cover<.012)discard;
      vec3 edge=mix(vec3(.28,.36,.4),vec3(.72,.30,.094),vHeat);
      vec3 center=mix(vec3(.48,.54,.56),vec3(.91,.49,.19),vHeat);
      vec3 c=mix(center,edge,smoothstep(.17,.85,l)+.13*n(p*9.));
      gl_FragColor=vec4(c,cover);
      #include <colorspace_fragment>
    }`}));f.frustumCulled=!1,f.renderOrder=9;const p=g=>g-Math.floor(g),m=g=>p(Math.sin(7.401*g+12.12)*5435.1948);function v(g,d,u){const{time:w,altitude:A,ignition:M}=g;if(i.visible=M>.003,f.visible=w>2.7&&w<19,i.position.y=A,i.visible){t.uniforms.strength.value=M*.89,t.uniforms.clock.value=w;const D=Math.atan2(d.position.x,d.position.z),R=Math.min(29,Math.max(3.8,A-8.2))*(.71+M*.29);for(let U=0;U<s.length;U++)for(let z=0;z<2;z++){const y=s[U][z];y.rotation.y=D+(z?1.25:0),y.scale.set((2.55+.4*m(U+1))*(z?.72:1),R*(.9+.15*m(U)),1)}}if(f.visible){f.material.uniforms.screenHeight.value=u;for(let D=0;D<r;D++){const R=w-2.74-m(D*3+1)*7.6,U=m(D*7+3)*6.28318,z=Ms[D%4],y=Math.max(0,R),S=y*(.75+2.2*m(D*5+1));a[D*3]=z[0]+Math.cos(U)*S+y*.68,a[D*3+1]=9.18+(1-Math.exp(-y*.42))*(5+m(D+26)*24)+y*.41,a[D*3+2]=z[1]+Math.sin(U)*S-y*.17,o[D]=4.6+y*1.88+m(D*6+16)*3.3,l[D]=an(0,.85,R)*(1-an(6,11.25,R))*(.2+m(D*13+3)*.19),c[D]=(1-an(.1,5.6,y))*(.59+m(D+43)*.31)}for(const D of Object.values(h.attributes))D.needsUpdate=!0}}return{group:i,smoke:f,tick:v}}const Il=Object.freeze({overview:{code:"01",minDistance:42,title:"加蓬 · 海上基地",subtitle:"GABON / OFFSHORE COMPLEX",target:[0,34,0],offset:[109,44,123]},platform:{code:"02",minDistance:12,title:"海上驳接平台",subtitle:"OFFSHORE DOCKING PLATFORM",target:[1,13,24],offset:[51,29,42]},cabin:{code:"03",minDistance:8,title:"运输舱 · 01",subtitle:"LIFT CAR / UEG–01",target:[0,_s,0],offset:[12.9,6.9,16.4]}}),_0=Object.freeze({target:[0,_s-1.4,0],offset:[12.3,-7.75,16.6]});function $r(i,t,e){return i!=="cabin"?1.535:Math.min(1.99,Math.acos(Math.max(-1,Math.min(1,(2.3-t)/Math.max(1,e)))))}function M0(i,t,e){const n=(Math.round(i*180/Math.PI)%360+360)%360;return{azimuth:`${String(n).padStart(3,"0")}°`,zoom:`${(e/t).toFixed(1)}×`}}function S0(i,t){return i>740?{fov:43,x:-i*(i>1050?.115:.143),y:-t*.018}:{fov:Math.max(49,Math.min(86,2*Math.atan(.415*t/i)*180/Math.PI)),x:0,y:-t*.155}}const Qt=i=>document.querySelector(i),ar=i=>[...document.querySelectorAll(i)],ue=Qt("#viewer"),y0=Qt("#render"),Ii=Qt("#loading"),Bn=Qt("#archive-dialog"),tr=window.matchMedia("(prefers-reduced-motion: reduce)");Qt("#open-archive").addEventListener("click",()=>Bn.showModal());Qt("#close-archive").addEventListener("click",()=>Bn.close());Bn.addEventListener("click",i=>{i.target===Bn&&(i.offsetX<0||i.offsetY<0||i.offsetX>Bn.offsetWidth||i.offsetY>Bn.offsetHeight)&&Bn.close()});function bc(i){i&&console.error(i),Ii.hidden=!1,Ii.textContent="暂时无法渲染。请使用支持 WebGL 2 的浏览器，开启硬件加速后刷新。",Ii.style.maxWidth="min(320px, 80vw)",Qt(".scene-live span").textContent="渲染不可用",ar("button[data-view],button[data-action],.scene-settings button,#ice-shield,#start-flight,#flight-player button,#flight-seek").forEach(t=>t.disabled=!0),Qt("#annotations").hidden=!0,ue.dataset.state="error"}function E0(){const i=new qg({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65)),i.toneMapping=Fl,i.toneMappingExposure=1.12,i.shadowMap.enabled=!0,i.shadowMap.type=Ko,i.shadowMap.autoUpdate=!1,i.domElement.setAttribute("aria-label","太空电梯 3D 模型。方向键旋转，+ 或 − 缩放，0 重置。"),i.domElement.tabIndex=0,y0.prepend(i.domElement);const t=new uu;t.fog=new oa(8492190,.00199);const e=new Ye(41,1,.16,16e3),n=c0();t.add(n.root);const s=f0(t,i),r=v0(),a=x0();a.smoke.visible=!1,t.add(r,a.group,a.smoke);const o=new Zg(e,i.domElement);o.enableDamping=!0,o.dampingFactor=.093,o.enablePan=!1,o.maxDistance=370,o.minPolarAngle=.18,o.maxPolarAngle=1.535,o.rotateSpeed=.62,o.zoomSpeed=.87,o.touches.ONE=zn.ROTATE,o.touches.TWO=zn.DOLLY_PAN;const l=ar(".pin"),c=ar(".view"),h=Qt("#lighting"),f=Qt("#annotations"),p=Qt("#ice-shield"),m=Qt("#toggle-labels"),v=Qt("#azimuth"),g=Qt("#zoom-readout"),d={cable:new B(0,73,0),cabin:new B(3,_s,2.8),platform:new B(-11,7.9,33.9)},u=new B,w=new os;let A=1,M=1,D="overview",R=null,U=!1,z=0,y=!0,S=performance.now(),I=S,G=!1,Z=0;const it=new B,Q=new B,nt=v,at=g,et=Qt("#elevation"),xt=Qt(".app"),Mt=Qt("#start-flight"),Rt=Qt("#flight-caption"),Gt=Qt("#flight-player"),Vt=Qt("#flight-seek"),Xt=Qt("#flight-toggle"),Jt=Qt("#flight-exit"),rt=Qt("#flight-phase"),lt=Qt("#flight-english"),wt=Qt("#flight-detail"),Nt=Qt("#flight-step"),C=Qt("#flight-altitude"),b=Qt("#flight-time"),V=new Intl.NumberFormat("zh-CN",{maximumFractionDigits:1});let x=null,P="",F=-1,L=-1,N=-1;const J=new B,Y=q=>`0:${String(Math.floor(q)).padStart(2,"0")}`;Vt.max=String(Tn);function K(q){const Ct=A<=740;e.fov=Ct?Math.min(86,Math.max(q,2*Math.atan(.445*M/A)*180/Math.PI)):q,e.setViewOffset(A,M,Ct?0:-A*.101,Ct?-M*.068:M*.056,A,M),N=q}function pt(q){P!==q.phase.code&&(P=q.phase.code,ue.dataset.flightPhase=q.phase.code,rt.textContent=q.phase.title,lt.textContent=q.phase.english,wt.textContent=q.phase.detail,Nt.textContent=`阶段 ${q.phase.code} / 06`);const Ct=q.altitudeKm<10?Math.round(q.altitudeKm*10)/10:Math.round(q.altitudeKm);Ct!==F&&(F=Ct,C.textContent=`${V.format(Ct)} km`);const O=Math.floor(q.time);O!==L&&(L=O,b.textContent=`${Y(q.time)} / ${Y(Tn)}`,Vt.setAttribute("aria-valuetext",`${q.phase.title} · ${O} 秒 / ${Tn} 秒`)),Vt.value=q.time.toFixed(2)}function yt(){const q=x?.playing;Xt.querySelector("span").textContent=q?"暂停":x?.time>=Tn?"重播":"继续",Xt.querySelector("use").setAttribute("href",q?"#pause":"#play"),Qt("#flight-restart").hidden=!q&&x?.time>=Tn}function T(q){n.cabin.position.y=q.altitude,n.setLaunchClamps(q.time),r.visible=q.altitude>78,n.ground.visible=q.altitude<575,Math.abs(q.fov-N)>.03&&K(q.fov);const Ct=q.radius,O=q.azimuth,ht=q.elevation;e.position.set(Math.sin(O)*Math.cos(ht)*Ct,Math.max(3,q.altitude+Math.sin(ht)*Ct),Math.cos(O)*Math.cos(ht)*Ct),J.set(0,q.altitude+q.lookAhead,0),e.lookAt(J),a.tick(q,e,M*i.getPixelRatio()),q.altitude<102&&(i.shadowMap.needsUpdate=!0),ue.classList.toggle("lift-ignition",q.ignition>.1),s.tick(q.time,0,q),pt(q),i.render(t,e)}function _(){x||(R=null,o.enabled=!1,x={time:0,playing:!0,dirty:!0,oldView:D},ue.dataset.flight="true",xt.dataset.flight="true",Rt.hidden=!1,Gt.hidden=!1,p.hidden=!0,f.hidden=!0,n.setShield(0),N=-1,P="",F=-1,L=-1,yt(),Xt.focus({preventScroll:!0}))}function k(){if(!x)return;const q=x.oldView;x=null,ue.classList.remove("lift-ignition"),delete ue.dataset.flight,delete ue.dataset.flightPhase,delete xt.dataset.flight,Rt.hidden=!0,Gt.hidden=!0,o.enabled=!0,a.group.visible=!1,a.smoke.visible=!1,r.visible=!1,n.ground.visible=!0,n.cabin.position.y=_s,n.setShield(Z),n.setLaunchClamps(null),f.hidden=m.getAttribute("aria-pressed")!=="true",i.shadowMap.needsUpdate=!0,X(),j(q,!1),Mt.focus({preventScroll:!0})}Mt.addEventListener("click",_),Jt.addEventListener("click",k),Xt.addEventListener("click",()=>{x&&(x.time>=Tn&&(x.time=0,x.dirty=!0),x.playing=!x.playing,yt())}),Qt("#flight-restart").addEventListener("click",()=>{x&&(x.time=0,x.playing=!0,x.dirty=!0,yt())}),Vt.addEventListener("input",()=>{x&&(x.time=Number(Vt.value),x.playing=!1,x.dirty=!0,yt())}),i.domElement.addEventListener("webglcontextlost",q=>{q.preventDefault(),bc(),Ii.textContent="图形连接暂时中断，正在尝试恢复…"}),i.domElement.addEventListener("webglcontextrestored",()=>{s.restore(),i.shadowMap.needsUpdate=!0,y=!0,ue.dataset.state="restoring",x&&(x.dirty=!0),ar("button[data-view],button[data-action],.scene-settings button,#ice-shield,#start-flight,#flight-player button,#flight-seek").forEach(q=>q.disabled=!1),f.hidden=!!x||m.getAttribute("aria-pressed")!=="true",Qt(".scene-live span").textContent="实时渲染"});function X(){if(A=Math.max(1,ue.clientWidth),M=Math.max(1,ue.clientHeight),x)K(Ul(x.time).fov),x.dirty=!0;else{const q=S0(A,M);e.fov=q.fov,e.setViewOffset(A,M,q.x,q.y,A,M)}i.setSize(A,M,!1)}new ResizeObserver(X).observe(ue),X();function j(q,Ct=!0){const O=Il[q];if(!O)return;const ht=e.position.clone();o.enableDamping=!1,o.update(),o.enableDamping=!0,e.position.copy(ht),o.minDistance=O.minDistance,D=q,ue.dataset.view=q,o.maxPolarAngle=q==="cabin"?1.99:1.535,p.hidden=q!=="cabin";for(const _t of c)_t.setAttribute("aria-pressed",String(_t.dataset.view===q));Qt("#fact-code").textContent=`${O.code} / 03`,Qt("#fact-title").textContent=O.title,Qt("#fact-subtitle").textContent=O.subtitle;const ft=q==="cabin"&&G?_0:O;if(it.fromArray(ft.target),Q.fromArray(ft.offset),!Ct||tr.matches)R=null,o.target.copy(it),e.position.copy(it).add(Q),o.maxPolarAngle=$r(D,o.target.y,Q.length()),o.update();else{const _t=new os().setFromVector3(e.position.clone().sub(o.target)),ct=new os().setFromVector3(Q),st=(ct.theta-_t.theta+3*Math.PI)%(2*Math.PI)-Math.PI;ct.theta=_t.theta+st,R={start:performance.now(),from:o.target.clone(),to:it.clone(),a:_t,b:ct}}}function Et(q){R=null,u.copy(e.position).sub(o.target);const Ct=qe.clamp(u.length()*q,o.minDistance,o.maxDistance);e.position.copy(o.target).add(u.setLength(Ct)),o.update()}function ut(q,Ct){R=null,w.setFromVector3(u.copy(e.position).sub(o.target)),w.theta+=q,w.phi=qe.clamp(w.phi+Ct,o.minPolarAngle,o.maxPolarAngle),e.position.copy(o.target).add(u.setFromSpherical(w)),o.update()}o.addEventListener("start",()=>{R=null}),c.forEach(q=>q.addEventListener("click",()=>j(q.dataset.view))),l.forEach(q=>q.addEventListener("click",()=>j(q.dataset.focus))),p.addEventListener("click",()=>{G=!G,p.setAttribute("aria-pressed",String(G)),p.querySelector("span").textContent=G?"收起冰盾":"展开冰盾",j("cabin")}),h.addEventListener("click",()=>{U=!U,h.setAttribute("aria-pressed",String(U)),h.querySelector("span").textContent=U?"夜航":"海雾",h.querySelector("use").setAttribute("href",U?"#moon":"#sun")}),m.addEventListener("click",()=>{f.hidden=!f.hidden,m.setAttribute("aria-pressed",String(!f.hidden))}),Qt("[data-action=zoom-in]").addEventListener("click",()=>Et(.82)),Qt("[data-action=zoom-out]").addEventListener("click",()=>Et(1/.82)),Qt("[data-action=reset]").addEventListener("click",()=>j(D));const Tt=Qt("[data-action=fullscreen]"),bt=()=>document.fullscreenElement===ue||ue.classList.contains("fullscreen-fallback");function dt(){Tt.setAttribute("aria-label",bt()?"退出全屏":"全屏"),Tt.querySelector("use").setAttribute("href",bt()?"#shrink":"#expand"),Tt.title=bt()?"退出全屏":"全屏"}Tt.addEventListener("click",async()=>{if(ue.classList.contains("fullscreen-fallback"))ue.classList.remove("fullscreen-fallback");else if(document.fullscreenElement===ue)await document.exitFullscreen();else try{if(!ue.requestFullscreen)throw new Error;await ue.requestFullscreen()}catch{ue.classList.add("fullscreen-fallback")}dt()}),document.addEventListener("fullscreenchange",dt),document.addEventListener("keydown",q=>{q.key==="Escape"&&ue.classList.contains("fullscreen-fallback")?(ue.classList.remove("fullscreen-fallback"),dt()):q.key==="Escape"&&x&&!Bn.open&&!bt()&&k()}),i.domElement.addEventListener("keydown",q=>{if(x)return;const Ct={"+":()=>Et(.82),"=":()=>Et(.82),"-":()=>Et(1/.82),0:()=>j(D),ArrowLeft:()=>ut(-.115,0),ArrowRight:()=>ut(.115,0),ArrowUp:()=>ut(0,-.105),ArrowDown:()=>ut(0,.105)};Object.hasOwn(Ct,q.key)&&(q.preventDefault(),Ct[q.key]())});const gt=new B().fromArray(Il.overview.offset).length();function Ft(){const q=Math.round(90-o.getPolarAngle()*180/Math.PI),Ct=`${q>=0?"+":"−"}${Math.abs(q)}°`;et.textContent!==Ct&&(et.textContent=Ct);const{azimuth:O,zoom:ht}=M0(o.getAzimuthalAngle(),e.position.distanceTo(o.target),gt);if(nt.textContent!==O&&(nt.textContent=O),at.textContent!==ht&&(at.textContent=ht),!f.hidden){e.updateMatrixWorld();for(const ft of l){const _t=ft.dataset.pin;if(!((D==="overview"||D===_t)&&!(A<=740&&_t==="cable"))){ft.hidden=!0;continue}u.copy(d[_t]).project(e);const st=(u.x*.5+.5)*A,Dt=(.5-u.y*.5)*M,kt=_t==="platform",ie=A<=740?kt?106:90:kt?219:202,te=A<=740?245:58,Ke=u.z>=1||u.z<=-1||Dt<te||Dt>M-63||(kt?st<ie||st>A-45:st<Math.min(A*.42,410)||st>A-ie);ft.hidden=Ke,Ke||(ft.style.setProperty("--pin-x",`${st.toFixed(1)}px`),ft.style.setProperty("--pin-y",`${Dt.toFixed(1)}px`))}}}j("overview",!1),i.shadowMap.needsUpdate=!0;function Ut(q){if(ue.dataset.state==="error"||document.hidden)return;const Ct=Math.max(0,(q-S)/1e3),O=Math.min(.045,Ct);if(S=q,x){x.playing&&(x.time=Math.min(Tn,x.time+Math.min(Ct,.22)),x.time>=Tn&&(x.playing=!1,yt()),x.dirty=!0),x.dirty&&(T(Ul(x.time)),x.dirty=!1),y&&(y=!1,Ii.hidden=!0,ue.dataset.state="ready");return}if(R){const ft=qe.clamp((q-R.start)/860,0,1),_t=ft*ft*(3-2*ft),{a:ct,b:st,from:Dt,to:kt}=R;w.set(Math.exp(qe.lerp(Math.log(ct.radius),Math.log(st.radius),_t)),qe.lerp(ct.phi,st.phi,_t),qe.lerp(ct.theta,st.theta,_t)),o.target.copy(Dt).lerp(kt,_t),e.position.copy(o.target).add(u.setFromSpherical(w)),ft>=1&&(R=null)}const ht=e.position.distanceTo(o.target);if(o.maxPolarAngle=$r(R?"cabin":D,o.target.y,ht),o.update(),e.position.y<2.3&&(o.maxPolarAngle=$r(D,o.target.y,e.position.distanceTo(o.target)),o.update()),z=tr.matches?Number(U):qe.lerp(z,Number(U),1-Math.exp(-O*5.4)),Z!==Number(G)){const ft=Number(G),_t=tr.matches?ft:qe.lerp(Z,ft,1-Math.exp(-O*6.2));Z=Math.abs(_t-ft)<.001?ft:_t,n.setShield(Z),i.shadowMap.needsUpdate=!0}s.tick(tr.matches?0:(q-I)*.001,z),i.render(t,e),Ft(),y&&(y=!1,Ii.hidden=!0,ue.dataset.state="ready")}i.setAnimationLoop(Ut)}try{E0()}catch(i){bc(i)}
