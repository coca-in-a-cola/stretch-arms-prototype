import{_ as Uo}from"./index-CmqfzV1K.js";const Rc="180",Sf=0,uh=1,bf=2,Yd=1,$d=2,ri=3,Ii=0,cn=1,qe=2,Ri=0,Hs=1,fh=2,ph=3,mh=4,Ef=5,Zi=100,wf=101,Tf=102,Af=103,Rf=104,Cf=200,Pf=201,Df=202,If=203,wl=204,Tl=205,Lf=206,Uf=207,Nf=208,Ff=209,kf=210,zf=211,Of=212,Bf=213,Hf=214,Al=0,Rl=1,Cl=2,Ys=3,Pl=4,Dl=5,Il=6,Ll=7,Kd=0,Gf=1,Vf=2,Ci=0,Wf=1,Xf=2,qf=3,Yf=4,$f=5,Kf=6,jf=7,jd=300,$s=301,Ks=302,Ul=303,Nl=304,Mo=306,io=1e3,ts=1001,Fl=1002,kn=1003,Zf=1004,la=1005,Wn=1006,No=1007,es=1008,$n=1009,Zd=1010,Jd=1011,Hr=1012,Cc=1013,ls=1014,di=1015,ta=1016,Pc=1017,Dc=1018,Gr=1020,Qd=35902,tu=35899,eu=1021,nu=1022,Fn=1023,Vr=1026,Wr=1027,iu=1028,Ic=1029,su=1030,Lc=1031,Uc=1033,ja=33776,Za=33777,Ja=33778,Qa=33779,kl=35840,zl=35841,Ol=35842,Bl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,$l=37812,Kl=37813,jl=37814,Zl=37815,Jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,cc=36285,hc=36286,Jf=3200,ru=3201,au=0,Qf=1,wi="",fe="srgb",js="srgb-linear",so="linear",se="srgb",ms=7680,gh=519,tp=512,ep=513,np=514,ou=515,ip=516,sp=517,rp=518,ap=519,dc=35044,_h="300 es",Xn=2e3,ro=2001;class ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xh=1234567;const Gs=Math.PI/180,Xr=180/Math.PI;function ui(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function Nc(n,t){return(n%t+t)%t}function op(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lp(n,t,e){return n!==t?(e-n)/(t-n):0}function Ur(n,t,e){return(1-e)*n+e*t}function cp(n,t,e,i){return Ur(n,t,1-Math.exp(-e*i))}function hp(n,t=1){return t-Math.abs(Nc(n,t*2)-t)}function dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pp(n,t){return n+Math.random()*(t-n)}function mp(n){return n*(.5-Math.random())}function gp(n){n!==void 0&&(xh=n);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _p(n){return n*Gs}function xp(n){return n*Xr}function vp(n){return(n&n-1)===0&&n!==0}function yp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sp(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Sn={DEG2RAD:Gs,RAD2DEG:Xr,generateUUID:ui,clamp:$t,euclideanModulo:Nc,mapLinear:op,inverseLerp:lp,lerp:Ur,damp:cp,pingpong:hp,smoothstep:dp,smootherstep:up,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:_p,radToDeg:xp,isPowerOfTwo:vp,ceilPowerOfTwo:yp,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:Sp,normalize:ne,denormalize:In};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ea{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),A=Math.atan2(P,p*E);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}const S=a*E;if(c=c*m+u*S,l=l*m+f*S,h=h*m+g*S,d=d*m+_*S,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fo=new L,vh=new ea;class Bt{constructor(t,e,i,s,r,o,a,c,l){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],b=s[4],S=s[7],P=s[2],A=s[5],w=s[8];return r[0]=o*_+a*E+c*P,r[3]=o*m+a*b+c*A,r[6]=o*p+a*S+c*w,r[1]=l*_+h*E+d*P,r[4]=l*m+h*b+d*A,r[7]=l*p+h*S+d*w,r[2]=u*_+f*E+g*P,r[5]=u*m+f*b+g*A,r[8]=u*p+f*S+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ko.makeScale(t,e)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ko=new Bt;function lu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bp(){const n=qr("canvas");return n.style.display="block",n}const yh={};function Yr(n){n in yh||(yh[n]=!0,console.warn(n))}function Ep(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Mh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){const n={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[js]:{primaries:t,whitePoint:i,transfer:so,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),n}const Jt=wp();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gs;class Tp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=qr("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ap=0;class Fc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zo(s[o].image)):r.push(zo(s[o]))}else r=zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rp=0;const Oo=new L;class Oe extends ir{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=ts,s=ts,r=Wn,o=es,a=Fn,c=$n,l=Oe.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ui(),this.name="",this.source=new Fc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=jd;Oe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,S=(f+1)/2,P=(p+1)/2,A=(h+u)/4,w=(d+_)/4,I=(g+m)/4;return b>S&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=w/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=I/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=w/r,s=I/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cp extends ir{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Oe(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends Cp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class cu extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pp extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ha.subVectors(this.max,ur),_s.subVectors(t.a,ur),xs.subVectors(t.b,ur),vs.subVectors(t.c,ur),_i.subVectors(xs,_s),xi.subVectors(vs,xs),Oi.subVectors(_s,vs);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!Bo(e,_s,xs,vs,ha)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,_s,xs,vs,ha))?!1:(da.crossVectors(_i,xi),e=[da.x,da.y,da.z],Bo(e,_s,xs,vs,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,ca=new sr,_s=new L,xs=new L,vs=new L,_i=new L,xi=new L,Oi=new L,ur=new L,ha=new L,da=new L,Bi=new L;function Bo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Dp=new sr,fr=new L,Ho=new L;class na{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ho)),this.expandByPoint(fr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new L,Go=new L,ua=new L,vi=new L,Vo=new L,fa=new L,Wo=new L;class So{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Go.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Go);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=vi.dot(this.direction),c=-vi.dot(ua),l=vi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Go).addScaledVector(ua,u),f}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){Vo.subVectors(e,t),fa.subVectors(i,t),Wo.crossVectors(Vo,fa);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);const c=a*this.direction.dot(fa.crossVectors(vi,fa));if(c<0)return null;const l=a*this.direction.dot(Vo.cross(vi));if(l<0||c+l>o)return null;const h=-a*vi.dot(Wo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Lp)}lookAt(t,e,i){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),yi.crossVectors(i,un),yi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),yi.crossVectors(i,un)),yi.normalize(),pa.crossVectors(un,yi),s[0]=yi.x,s[4]=pa.x,s[8]=un.x,s[1]=yi.y,s[5]=pa.y,s[9]=un.y,s[2]=yi.z,s[6]=pa.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],b=i[7],S=i[11],P=i[15],A=s[0],w=s[4],I=s[8],M=s[12],v=s[1],R=s[5],N=s[9],O=s[13],V=s[2],Y=s[6],G=s[10],Q=s[14],W=s[3],st=s[7],ht=s[11],yt=s[15];return r[0]=o*A+a*v+c*V+l*W,r[4]=o*w+a*R+c*Y+l*st,r[8]=o*I+a*N+c*G+l*ht,r[12]=o*M+a*O+c*Q+l*yt,r[1]=h*A+d*v+u*V+f*W,r[5]=h*w+d*R+u*Y+f*st,r[9]=h*I+d*N+u*G+f*ht,r[13]=h*M+d*O+u*Q+f*yt,r[2]=g*A+_*v+m*V+p*W,r[6]=g*w+_*R+m*Y+p*st,r[10]=g*I+_*N+m*G+p*ht,r[14]=g*M+_*O+m*Q+p*yt,r[3]=E*A+b*v+S*V+P*W,r[7]=E*w+b*R+S*Y+P*st,r[11]=E*I+b*N+S*G+P*ht,r[15]=E*M+b*O+S*Q+P*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*f-i*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,b=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,S=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,P=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,A=e*E+i*b+s*S+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=E*w,t[1]=(_*u*r-d*m*r-_*s*f+i*m*f+d*s*p-i*u*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*w,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*f-i*c*f)*w,t[4]=b*w,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*w,t[8]=S*w,t[9]=(g*d*r-h*_*r-g*i*f+e*_*f+h*i*p-e*d*p)*w,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*w,t[12]=P*w,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*m+e*d*m)*w,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*w,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,E=c*l,b=c*h,S=c*d,P=i.x,A=i.y,w=i.z;return s[0]=(1-(_+p))*P,s[1]=(f+S)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(u+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+b)*w,s[9]=(m-E)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const l=1/r,h=1/o,d=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Xn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ro)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Xn,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ro)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ys=new L,Tn=new he,Ip=new L(0,0,0),Lp=new L(1,1,1),yi=new L,pa=new L,un=new L,bh=new he,Eh=new ea;class Kn{constructor(t=0,e=0,i=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Up=0;const wh=new L,Ms=new ea,ni=new he,ma=new L,pr=new L,Np=new L,Fp=new ea,Th=new L(1,0,0),Ah=new L(0,1,0),Rh=new L(0,0,1),Ch={type:"added"},kp={type:"removed"},Ss={type:"childadded",child:null},Xo={type:"childremoved",child:null};class Re extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new L,e=new Kn,i=new ea,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Bt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(pr,ma,this.up):ni.lookAt(ma,pr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ni),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Re.DEFAULT_UP=new L(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new L,ii=new L,qo=new L,si=new L,bs=new L,Es=new L,Ph=new L,Yo=new L,$o=new L,Ko=new L,jo=new ae,Zo=new ae,Jo=new ae;class gn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),ii.subVectors(i,e),qo.subVectors(t,e);const o=An.dot(An),a=An.dot(ii),c=An.dot(qo),l=ii.dot(ii),h=ii.dot(qo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return jo.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),jo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,i),Jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jo,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector(Jo,r.z),o}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),ii.subVectors(t,e),An.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),An.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;bs.subVectors(s,i),Es.subVectors(r,i),Yo.subVectors(t,i);const c=bs.dot(Yo),l=Es.dot(Yo);if(c<=0&&l<=0)return e.copy(i);$o.subVectors(t,s);const h=bs.dot($o),d=Es.dot($o);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(bs,o);Ko.subVectors(t,r);const f=bs.dot(Ko),g=Es.dot(Ko);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Es,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ph.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Ph,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(bs,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Qo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=Nc(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qo(o,r,t+1/3),this.g=Qo(o,r,t),this.b=Qo(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){const i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Jt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ve.copy(this),e);const i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=fe){Jt.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,s=Ve.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ga);const i=Ur(Mi.h,ga.h,e),s=Ur(Mi.s,ga.s,e),r=Ur(Mi.l,ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Xt;Xt.NAMES=hu;let zp=0;class Ni extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Hs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Tl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Se extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new L,_a=new Nt;let Op=0;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}}class du extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class uu extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bp=0;const Mn=new he,tl=new Re,ws=new L,fn=new sr,mr=new sr,Ue=new L;class Ke extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?uu:du)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(fn.min,mr.min),fn.expandByPoint(Ue),Ue.addVectors(fn.max,mr.max),fn.expandByPoint(Ue)):(fn.expandByPoint(mr.min),fn.expandByPoint(mr.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(t,l),Ue.add(ws)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new L,c[I]=new L;const l=new L,h=new L,d=new L,u=new Nt,f=new Nt,g=new Nt,_=new L,m=new L;function p(I,M,v){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(_),a[M].add(_),a[v].add(_),c[I].add(m),c[M].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,M=E.length;I<M;++I){const v=E[I],R=v.start,N=v.count;for(let O=R,V=R+N;O<V;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const b=new L,S=new L,P=new L,A=new L;function w(I){P.fromBufferAttribute(s,I),A.copy(P);const M=a[I];b.copy(M),b.sub(P.multiplyScalar(P.dot(M))).normalize(),S.crossVectors(A,M);const R=S.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,R)}for(let I=0,M=E.length;I<M;++I){const v=E[I],R=v.start,N=v.count;for(let O=R,V=R+N;O<V;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new bn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dh=new he,Hi=new So,xa=new na,Ih=new L,va=new L,ya=new L,Ma=new L,el=new L,Sa=new L,Lh=new L,ba=new L;class At extends Re{constructor(t=new Ke,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(el.fromBufferAttribute(d,t),o?Sa.addScaledVector(el,h):Sa.addScaledVector(el.sub(e),h))}e.add(Sa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(xa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(xa,Ih)===null||Hi.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,P=b;S<P;S+=3){const A=a.getX(S),w=a.getX(S+1),I=a.getX(S+2);s=Ea(this,p,t,i,l,h,d,A,w,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=Ea(this,o,t,i,l,h,d,E,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,P=b;S<P;S+=3){const A=S,w=S+1,I=S+2;s=Ea(this,p,t,i,l,h,d,A,w,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,b=m+1,S=m+2;s=Ea(this,o,t,i,l,h,d,E,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Hp(n,t,e,i,s,r,o,a){let c;if(t.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ii,a),c===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function Ea(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,va),n.getVertexPosition(c,ya),n.getVertexPosition(l,Ma);const h=Hp(n,t,e,i,va,ya,Ma,Lh);if(h){const d=new L;gn.getBarycoord(Lh,va,ya,Ma,d),s&&(h.uv=gn.getInterpolatedAttribute(s,a,c,l,d,new Nt)),r&&(h.uv1=gn.getInterpolatedAttribute(r,a,c,l,d,new Nt)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};gn.getNormal(va,ya,Ma,u.normal),h.face=u,h.barycoord=d}return h}class jn extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function g(_,m,p,E,b,S,P,A,w,I,M){const v=S/w,R=P/I,N=S/2,O=P/2,V=A/2,Y=w+1,G=I+1;let Q=0,W=0;const st=new L;for(let ht=0;ht<G;ht++){const yt=ht*R-O;for(let Ht=0;Ht<Y;Ht++){const Qt=Ht*v-N;st[_]=Qt*E,st[m]=yt*b,st[p]=V,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),d.push(Ht/w),d.push(1-ht/I),Q+=1}}for(let ht=0;ht<I;ht++)for(let yt=0;yt<w;yt++){const Ht=u+yt+Y*ht,Qt=u+yt+Y*(ht+1),xt=u+(yt+1)+Y*(ht+1),Dt=u+(yt+1)+Y*ht;c.push(Ht,Qt,Dt),c.push(Qt,xt,Dt),W+=6}a.addGroup(f,W,M),f+=W,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){const t={};for(let e=0;e<n.length;e++){const i=Zs(n[e]);for(const s in i)t[s]=i[s]}return t}function Gp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Vp={clone:Zs,merge:Qe};var Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pu extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new L,Uh=new Nt,Nh=new Nt;class mn extends pu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Nh),e.subVectors(Nh,Uh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class qp extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new mn(Ts,As,t,e);r.layers=this.layers,this.add(r);const o=new mn(Ts,As,t,e);o.layers=this.layers,this.add(o);const a=new mn(Ts,As,t,e);a.layers=this.layers,this.add(a);const c=new mn(Ts,As,t,e);c.layers=this.layers,this.add(c);const l=new mn(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mu extends Oe{constructor(t=[],e=$s,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yp extends cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ri});r.uniforms.tEquirect.value=e;const o=new At(s,r),a=e.minFilter;return e.minFilter===es&&(e.minFilter=Wn),new qp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Fe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $p={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class zc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kp extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new L;class ao{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oo extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rs;const gr=new L,Cs=new L,Ps=new L,Ds=new Nt,_r=new Nt,gu=new he,wa=new L,xr=new L,Ta=new L,Fh=new Nt,il=new Nt,kh=new Nt;class uc extends Re{constructor(t=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jp(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new ao(i,3,0,!1)),Rs.setAttribute("uv",new ao(i,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new Nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Aa(wa.set(-.5,-.5,0),Ps,o,Cs,s,r),Aa(xr.set(.5,-.5,0),Ps,o,Cs,s,r),Aa(Ta.set(.5,.5,0),Ps,o,Cs,s,r),Fh.set(0,0),il.set(1,0),kh.set(1,1);let a=t.ray.intersectTriangle(wa,xr,Ta,!1,gr);if(a===null&&(Aa(xr.set(-.5,.5,0),Ps,o,Cs,s,r),il.set(0,1),a=t.ray.intersectTriangle(wa,Ta,xr,!1,gr),a===null))return;const c=t.ray.origin.distanceTo(gr);c<t.near||c>t.far||e.push({distance:c,point:gr.clone(),uv:gn.getInterpolation(gr,wa,xr,Ta,Fh,il,kh,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Aa(n,t,e,i,s,r){Ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Ds.x-s*Ds.y,_r.y=s*Ds.x+r*Ds.y):_r.copy(Ds),n.copy(t),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(gu)}const sl=new L,Zp=new L,Jp=new Bt;class qi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=sl.subVectors(i,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Jp.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new na,Qp=new Nt(.5,.5),Ra=new L;class Oc{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,o=new qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],E=r[12],b=r[13],S=r[14],P=r[15];if(s[0].setComponents(l-o,f-h,p-g,P-E).normalize(),s[1].setComponents(l+o,f+h,p+g,P+E).normalize(),s[2].setComponents(l+a,f+d,p+_,P+b).normalize(),s[3].setComponents(l-a,f-d,p-_,P-b).normalize(),i)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(l-c,f-u,p-m,P-S).normalize();else if(s[4].setComponents(l-c,f-u,p-m,P-S).normalize(),e===Xn)s[5].setComponents(l+c,f+u,p+m,P+S).normalize();else if(e===ro)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=Qp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _u extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lo=new L,co=new L,zh=new he,vr=new So,Ca=new na,rl=new L,Oh=new L;class tm extends Re{constructor(t=new Ke,e=new _u){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)lo.fromBufferAttribute(e,s-1),co.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=lo.distanceTo(co);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;zh.copy(s).invert(),vr.copy(t.ray).applyMatrix4(zh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),E=h.getX(_+1),b=Pa(this,t,vr,c,p,E,_);b&&e.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Pa(this,t,vr,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Pa(this,t,vr,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Pa(this,t,vr,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pa(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(lo.fromBufferAttribute(a,s),co.fromBufferAttribute(a,r),e.distanceSqToSegment(lo,co,rl,Oh)>i)return;rl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(rl);if(!(l<t.near||l>t.far))return{distance:l,point:Oh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Bh=new L,Hh=new L;class em extends tm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Bh.fromBufferAttribute(e,s),Hh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bh.distanceTo(Hh);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xu extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gh=new he,fc=new So,Da=new na,Ia=new L;class nm extends Re{constructor(t=new Ke,e=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;Gh.copy(s).invert(),fc.copy(t.ray).applyMatrix4(Gh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=l.getX(g);Ia.fromBufferAttribute(d,m),Vh(Ia,m,c,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Ia.fromBufferAttribute(d,g),Vh(Ia,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vh(n,t,e,i,s,r,o){const a=fc.distanceSqToPoint(n);if(a<e){const c=new L;fc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class gi extends Oe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vu extends Oe{constructor(t,e,i=ls,s,r,o,a=kn,c=kn,l,h=Vr,d=1){if(h!==Vr&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yu extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hs extends Ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;E(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function E(){const S=new L,P=new L;let A=0;const w=(e-t)/i;for(let I=0;I<=r;I++){const M=[],v=I/r,R=v*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,V=O*c+a,Y=Math.sin(V),G=Math.cos(V);P.x=R*Y,P.y=-v*i+m,P.z=R*G,d.push(P.x,P.y,P.z),S.set(Y,w,G).normalize(),u.push(S.x,S.y,S.z),f.push(O,1-v),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){const v=_[M][I],R=_[M+1][I],N=_[M+1][I+1],O=_[M][I+1];(t>0||M!==0)&&(h.push(v,R,O),A+=3),(e>0||M!==r-1)&&(h.push(R,N,O),A+=3)}l.addGroup(p,A,0),p+=A}function b(S){const P=g,A=new Nt,w=new L;let I=0;const M=S===!0?t:e,v=S===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const V=N/s*c+a,Y=Math.cos(V),G=Math.sin(V);w.x=M*G,w.y=m*v,w.z=M*Y,d.push(w.x,w.y,w.z),u.push(0,v,0),A.x=Y*.5+.5,A.y=G*.5*v+.5,f.push(A.x,A.y),g++}for(let N=0;N<s;N++){const O=P+N,V=R+N;S===!0?h.push(V,V+1,O):h.push(V+1,V,O),I+=3}l.addGroup(p,I,S===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bc extends en{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Bc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const La=new L,Ua=new L,al=new L,Na=new gn;class im extends Ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Gs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:p}=Na;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Na.getNormal(al),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const b=(E+1)%3,S=d[E],P=d[b],A=Na[h[E]],w=Na[h[b]],I=`${S}_${P}`,M=`${P}_${S}`;M in u&&u[M]?(al.dot(u[M].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(w.x,w.y,w.z)),u[M]=null):I in u||(u[I]={index0:l[E],index1:l[b],normal:al.clone()})}}for(const g in u)if(u[g]){const{index0:_,index1:m}=u[g];La.fromBufferAttribute(a,_),Ua.fromBufferAttribute(a,m),f.push(La.x,La.y,La.z),f.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new be(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ke extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*u-o;for(let b=0;b<l;b++){const S=b*d-r;g.push(S,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const b=E+l*p,S=E+l*(p+1),P=E+1+l*(p+1),A=E+1+l*p;f.push(b,S,A),f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class ds extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const E=[],b=p/i;let S=0;p===0&&o===0?S=.5/e:p===i&&c===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+S,1-b),E.push(l++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const b=h[p][E+1],S=h[p][E],P=h[p+1][E],A=h[p+1][E+1];(p!==0||o>0)&&f.push(b,S,A),(p!==i-1||c<Math.PI)&&f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hc extends Ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pi extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mu extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sm extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ol={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class rm{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const am=new rm;class Gc{constructor(t){this.manager=t!==void 0?t:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Is=new WeakMap;class om extends Gc{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ol.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Is.get(o);d===void 0&&(d=[],Is.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=qr("img");function c(){h(),e&&e(this);const d=Is.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),ol.remove(`image:${t}`);const u=Is.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ol.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Su extends Gc{constructor(t){super(t)}load(t,e,i,s){const r=new Oe,o=new om(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Vc extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lm extends Vc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ll=new he,Wh=new L,Xh=new L;class bu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qh=new he,yr=new L,cl=new L;class cm extends bu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(yr),cl.copy(i.position),cl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(cl),i.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),qh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh,i.coordinateSystem,i.reversedDepth)}}class Wc extends Vc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Eu extends pu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hm extends bu{constructor(){super(new Eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dm extends Vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new hm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class um extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class fm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Yh=new he;class pm{constructor(t,e,i=0,s=1/0){this.ray=new So(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,i=[]){return pc(t,this,i,e),i.sort($h),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pc(t[s],this,i,e);return i.sort($h),i}}function $h(n,t){return n.distance-t.distance}function pc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)pc(r[o],t,e,!0)}}function Kh(n,t,e,i){const s=mm(i);switch(e){case eu:return n*t;case iu:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case su:return n*t*2/s.components*s.byteLength;case Lc:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case Uc:return n*t*4/s.components*s.byteLength;case ja:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case kl:case Ol:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case oc:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mm(n){switch(n){case $n:case Zd:return{byteLength:1,components:1};case Hr:case Jd:case ta:return{byteLength:2,components:1};case Pc:case Dc:return{byteLength:2,components:4};case ls:case Cc:case di:return{byteLength:4,components:1};case Qd:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);function wu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gm(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:_m,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:Em,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:km,color_pars_vertex:zm,color_vertex:Om,common:Bm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:$m,envmap_fragment:Km,envmap_common_pars_fragment:jm,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:c0,envmap_vertex:Qm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:d0,lights_phong_fragment:u0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:_0,lights_fragment_end:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:E0,map_particle_fragment:w0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:D0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:k0,normal_vertex:z0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:dg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:yg,cube_frag:Mg,depth_vert:Sg,depth_frag:bg,distanceRGBA_vert:Eg,distanceRGBA_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Dg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:kg,meshphong_vert:zg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:$g,sprite_frag:Kg},at={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Gn={basic:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Qe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Qe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Qe([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Qe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Qe([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Qe([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Qe([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Qe([at.lights,at.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Gn.physical={uniforms:Qe([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Fa={r:0,b:0,g:0},Vi=new Kn,jg=new he;function Zg(n,t,e,i,s,r,o){const a=new Xt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1;const P=g(b);P===null?p(a,c):P&&P.isColor&&(p(P,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,S){const P=g(S);P&&(P.isCubeTexture||P.mapping===Mo)?(h===void 0&&(h=new At(new jn(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Zs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(S.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Vi)),h.material.toneMapped=Jt.getTransfer(P.colorSpace)!==se,(d!==P||u!==P.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=P,u=P.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new At(new ke(2,2),new Li({name:"BackgroundMaterial",uniforms:Zs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(P.colorSpace)!==se,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||u!==P.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=P,u=P.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(Fa,fu(n)),i.buffers.color.setClear(Fa.r,Fa.g,Fa.b,S,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:E}}function Jg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(v,R,N,O,V){let Y=!1;const G=d(O,N,R);r!==G&&(r=G,l(r.object)),Y=f(v,O,N,V),Y&&g(v,O,N,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(v,R,N,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,R,N){const O=N.wireframe===!0;let V=i[v.id];V===void 0&&(V={},i[v.id]=V);let Y=V[R.id];Y===void 0&&(Y={},V[R.id]=Y);let G=Y[O];return G===void 0&&(G=u(c()),Y[O]=G),G}function u(v){const R=[],N=[],O=[];for(let V=0;V<e;V++)R[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,R,N,O){const V=r.attributes,Y=R.attributes;let G=0;const Q=N.getAttributes();for(const W in Q)if(Q[W].location>=0){const ht=V[W];let yt=Y[W];if(yt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(v,R,N,O){const V={},Y=R.attributes;let G=0;const Q=N.getAttributes();for(const W in Q)if(Q[W].location>=0){let ht=Y[W];ht===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor));const yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),V[W]=yt,G++}r.attributes=V,r.attributesNum=G,r.index=O}function _(){const v=r.newAttributes;for(let R=0,N=v.length;R<N;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){const N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),V[v]!==R&&(n.vertexAttribDivisor(v,R),V[v]=R)}function E(){const v=r.newAttributes,R=r.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==v[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function b(v,R,N,O,V,Y,G){G===!0?n.vertexAttribIPointer(v,R,N,V,Y):n.vertexAttribPointer(v,R,N,O,V,Y)}function S(v,R,N,O){_();const V=O.attributes,Y=N.getAttributes(),G=R.defaultAttributeValues;for(const Q in Y){const W=Y[Q];if(W.location>=0){let st=V[Q];if(st===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){const ht=st.normalized,yt=st.itemSize,Ht=t.get(st);if(Ht===void 0)continue;const Qt=Ht.buffer,xt=Ht.type,Dt=Ht.bytesPerElement,X=xt===n.INT||xt===n.UNSIGNED_INT||st.gpuType===Cc;if(st.isInterleavedBufferAttribute){const Z=st.data,ft=Z.stride,Ft=st.offset;if(Z.isInstancedInterleavedBuffer){for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt,Z.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let wt=0;wt<W.locationSize;wt++)b(W.location+wt,yt/W.locationSize,xt,ht,ft*Dt,(Ft+yt/W.locationSize*wt)*Dt,X)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)p(W.location+Z,st.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Z=0;Z<W.locationSize;Z++)b(W.location+Z,yt/W.locationSize,xt,ht,yt*Dt,yt/W.locationSize*Z*Dt,X)}}else if(G!==void 0){const ht=G[Q];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(W.location,ht);break;case 3:n.vertexAttrib3fv(W.location,ht);break;case 4:n.vertexAttrib4fv(W.location,ht);break;default:n.vertexAttrib1fv(W.location,ht)}}}}E()}function P(){I();for(const v in i){const R=i[v];for(const N in R){const O=R[N];for(const V in O)h(O[V].object),delete O[V];delete R[N]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;const R=i[v.id];for(const N in R){const O=R[N];for(const V in O)h(O[V].object),delete O[V];delete R[N]}delete i[v.id]}function w(v){for(const R in i){const N=i[R];if(N[v.id]===void 0)continue;const O=N[v.id];for(const V in O)h(O[V].object),delete O[V];delete N[v.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Qg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Fn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const I=w===ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==$n&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==di&&!I)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:A}}function e_(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new qi,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const E=r?0:i,b=E*4;let S=p.clippingState||null;c.value=S,S=h(g,u,b,f);for(let P=0;P!==b;++P)S[P]=e[P];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==_;++b,S+=4)o.copy(d[b]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function n_(n){let t=new WeakMap;function e(o,a){return a===Ul?o.mapping=$s:a===Nl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ul||a===Nl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Yp(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ks=4,jh=[.125,.215,.35,.446,.526,.582],Ji=20,hl=new Eu,Zh=new Xt;let dl=null,ul=0,fl=0,pl=!1;const Yi=(1+Math.sqrt(5))/2,Ls=1/Yi,Jh=[new L(-Yi,Ls,0),new L(Yi,Ls,0),new L(-Ls,0,Yi),new L(Ls,0,Yi),new L(0,Yi,-Ls),new L(0,Yi,Ls),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],i_=new L;class Qh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=i_}=r;dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,ul,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:ta,format:Fn,colorSpace:js,depthBuffer:!1},s=td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(r)),this._blurMaterial=r_(r,t,e)}return s}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,i,s,r){const c=new mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Zh),d.toneMapping=Ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new Se({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new At(new jn,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Zh),p=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):S===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));const P=this._cubeSize;ka(s,S*P,b>2?P:0,P,P),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===$s||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ka(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,hl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new At(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);const p=[];let E=0;for(let w=0;w<Ji;++w){const I=w/_,M=Math.exp(-I*I/2);p.push(M),w===0?E+=M:w<m&&(E+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-i;const S=this._sizeLods[s],P=3*S*(s>b-ks?s-b+ks:0),A=4*(this._cubeSize-S);ka(e,P,A,3*S,2*S),c.setRenderTarget(e),c.render(d,hl)}}function s_(n){const t=[],e=[],i=[];let s=n;const r=n-ks+1+jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ks?c=jh[o-n+ks-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),b=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,I=A>2?0:-1,M=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];E.set(M,_*g*A),b.set(u,m*g*A);const v=[A,A,A,A,A,A];S.set(v,p*g*A)}const P=new Ke;P.setAttribute("position",new bn(E,_)),P.setAttribute("uv",new bn(b,m)),P.setAttribute("faceIndex",new bn(S,p)),t.push(P),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function td(n,t,e){const i=new cs(n,t,e);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ka(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function r_(n,t,e){const i=new Float32Array(Ji),s=new L(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ed(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function nd(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function a_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ul||c===Nl,h=c===$s||c===Ks;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Qh(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qh(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function o_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function l_(n,t,e,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let b=0,S=E.length;b<S;b+=3){const P=E[b+0],A=E[b+1],w=E[b+2];u.push(P,A,A,w,w,P)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,S=E.length/3-1;b<S;b+=3){const P=b+0,A=b+1,w=b+2;u.push(P,A,A,w,w,P)}}else return;const m=new(lu(u)?uu:du)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function c_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function h_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,t,e){const i=new WeakMap,s=new ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let M=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let S=a.attributes.position.count*b,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*P*4*d),w=new cu(A,S,P,d);w.type=di,w.needsUpdate=!0;const I=b*4;for(let v=0;v<d;v++){const R=m[v],N=p[v],O=E[v],V=S*P*4*v;for(let Y=0;Y<R.count;Y++){const G=Y*I;f===!0&&(s.fromBufferAttribute(R,Y),A[V+G+0]=s.x,A[V+G+1]=s.y,A[V+G+2]=s.z,A[V+G+3]=0),g===!0&&(s.fromBufferAttribute(N,Y),A[V+G+4]=s.x,A[V+G+5]=s.y,A[V+G+6]=s.z,A[V+G+7]=0),_===!0&&(s.fromBufferAttribute(O,Y),A[V+G+8]=s.x,A[V+G+9]=s.y,A[V+G+10]=s.z,A[V+G+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Nt(S,P)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function u_(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Tu=new Oe,id=new vu(1,1),Au=new cu,Ru=new Pp,Cu=new mu,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function rr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bo(n,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function m_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function g_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function __(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;ld.set(i),n.uniformMatrix2fv(this.addr,!1,ld),Ie(e,i)}}function x_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),Ie(e,i)}}function v_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),Ie(e,i)}}function y_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function S_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function b_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function E_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function T_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function A_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function R_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(id.compareFunction=ou,r=id):r=Tu,e.setTexture2D(t||r,s)}function C_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ru,s)}function P_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cu,s)}function D_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Au,s)}function I_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return w_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return D_}}function L_(n,t){n.uniform1fv(this.addr,t)}function U_(n,t){const e=rr(t,this.size,2);n.uniform2fv(this.addr,e)}function N_(n,t){const e=rr(t,this.size,3);n.uniform3fv(this.addr,e)}function F_(n,t){const e=rr(t,this.size,4);n.uniform4fv(this.addr,e)}function k_(n,t){const e=rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z_(n,t){const e=rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O_(n,t){const e=rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function B_(n,t){n.uniform1iv(this.addr,t)}function H_(n,t){n.uniform2iv(this.addr,t)}function G_(n,t){n.uniform3iv(this.addr,t)}function V_(n,t){n.uniform4iv(this.addr,t)}function W_(n,t){n.uniform1uiv(this.addr,t)}function X_(n,t){n.uniform2uiv(this.addr,t)}function q_(n,t){n.uniform3uiv(this.addr,t)}function Y_(n,t){n.uniform4uiv(this.addr,t)}function $_(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tu,r[o])}function K_(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ru,r[o])}function j_(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cu,r[o])}function Z_(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Au,r[o])}function J_(n){switch(n){case 5126:return L_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return k_;case 35675:return z_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Z_}}class Q_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}}class tx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}}class ex{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function cd(n,t){n.seq.push(t),n.map[t.id]=t}function nx(n,t,e){const i=n.name,s=i.length;for(ml.lastIndex=0;;){const r=ml.exec(i),o=ml.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cd(e,l===void 0?new Q_(a,n,t):new tx(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new ex(a),cd(e,d)),e=d}}}class to{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function hd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ix=37297;let sx=0;function rx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const dd=new Bt;function ax(n){Jt._getMatrix(dd,Jt.workingColorSpace,n);const t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case so:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ud(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rx(n.getShaderSource(t),a)}else return r}function ox(n,t){const e=ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lx(n,t){let e;switch(t){case Wf:e="Linear";break;case Xf:e="Reinhard";break;case qf:e="Cineon";break;case Yf:e="ACESFilmic";break;case Kf:e="AgX";break;case jf:e="Neutral";break;case $f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new L;function cx(){Jt.getLuminanceCoefficients(za);const n=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function dx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ux(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ar(n){return n!==""}function fd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(n){return n.replace(fx,mx)}const px=new Map;function mx(n,t){let e=Vt[t];if(e===void 0){const i=px.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mc(e)}const gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(gx,_x)}function _x(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$d?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function vx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Ks:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Mx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kd:t="ENVMAP_BLENDING_MULTIPLY";break;case Gf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Sx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function bx(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=xx(e),l=vx(e),h=yx(e),d=Mx(e),u=Sx(e),f=hx(e),g=dx(r),_=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(m=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,ox("linearToOutputTexel",e.outputColorSpace),cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=mc(o),o=fd(o,e),o=pd(o,e),a=mc(a),a=fd(a,e),a=pd(a,e),o=md(o),a=md(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+m+o,S=E+p+a,P=hd(s,s.VERTEX_SHADER,b),A=hd(s,s.FRAGMENT_SHADER,S);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(P)||"",V=s.getShaderInfoLog(A)||"",Y=N.trim(),G=O.trim(),Q=V.trim();let W=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,A);else{const ht=ud(s,P,"vertex"),yt=ud(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+ht+`
`+yt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||Q==="")&&(st=!1);st&&(R.diagnostics={runnable:W,programLog:Y,vertexShader:{log:G,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(P),s.deleteShader(A),I=new to(s,_),M=ux(s,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,ix)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Ex=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Tx(t),e.set(t,i)),i}}class Tx{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}}function Ax(n,t,e,i,s,r,o){const a=new kc,c=new wx,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,R,N,O){const V=N.fog,Y=O.geometry,G=M.isMeshStandardMaterial?N.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),W=Q&&Q.mapping===Mo?Q.image.height:null,st=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=ht!==void 0?ht.length:0;let Ht=0;Y.morphAttributes.position!==void 0&&(Ht=1),Y.morphAttributes.normal!==void 0&&(Ht=2),Y.morphAttributes.color!==void 0&&(Ht=3);let Qt,xt,Dt,X;if(st){const te=Gn[st];Qt=te.vertexShader,xt=te.fragmentShader}else Qt=M.vertexShader,xt=M.fragmentShader,c.update(M),Dt=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);const Z=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,wt=O.isBatchedMesh===!0,jt=!!M.map,He=!!M.matcap,D=!!Q,me=!!M.aoMap,zt=!!M.lightMap,Lt=!!M.bumpMap,gt=!!M.normalMap,ge=!!M.displacementMap,_t=!!M.emissiveMap,Gt=!!M.metalnessMap,Le=!!M.roughnessMap,Ee=M.anisotropy>0,T=M.clearcoat>0,x=M.dispersion>0,z=M.iridescence>0,$=M.sheen>0,j=M.transmission>0,q=Ee&&!!M.anisotropyMap,bt=T&&!!M.clearcoatMap,it=T&&!!M.clearcoatNormalMap,vt=T&&!!M.clearcoatRoughnessMap,Mt=z&&!!M.iridescenceMap,et=z&&!!M.iridescenceThicknessMap,ct=$&&!!M.sheenColorMap,It=$&&!!M.sheenRoughnessMap,St=!!M.specularMap,ot=!!M.specularColorMap,Ot=!!M.specularIntensityMap,U=j&&!!M.transmissionMap,nt=j&&!!M.thicknessMap,rt=!!M.gradientMap,ut=!!M.alphaMap,J=M.alphaTest>0,K=!!M.alphaHash,mt=!!M.extensions;let kt=Ci;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=n.toneMapping);const le={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Qt,fragmentShader:xt,defines:M.defines,customVertexShaderID:Dt,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:wt,batchingColor:wt&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:js,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:He,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:W,aoMap:me,lightMap:zt,bumpMap:Lt,normalMap:gt,displacementMap:u&&ge,emissiveMap:_t,normalMapObjectSpace:gt&&M.normalMapType===Qf,normalMapTangentSpace:gt&&M.normalMapType===au,metalnessMap:Gt,roughnessMap:Le,anisotropy:Ee,anisotropyMap:q,clearcoat:T,clearcoatMap:bt,clearcoatNormalMap:it,clearcoatRoughnessMap:vt,dispersion:x,iridescence:z,iridescenceMap:Mt,iridescenceThicknessMap:et,sheen:$,sheenColorMap:ct,sheenRoughnessMap:It,specularMap:St,specularColorMap:ot,specularIntensityMap:Ot,transmission:j,transmissionMap:U,thicknessMap:nt,gradientMap:rt,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:J,alphaHash:K,combine:M.combine,mapUv:jt&&_(M.map.channel),aoMapUv:me&&_(M.aoMap.channel),lightMapUv:zt&&_(M.lightMap.channel),bumpMapUv:Lt&&_(M.bumpMap.channel),normalMapUv:gt&&_(M.normalMap.channel),displacementMapUv:ge&&_(M.displacementMap.channel),emissiveMapUv:_t&&_(M.emissiveMap.channel),metalnessMapUv:Gt&&_(M.metalnessMap.channel),roughnessMapUv:Le&&_(M.roughnessMap.channel),anisotropyMapUv:q&&_(M.anisotropyMap.channel),clearcoatMapUv:bt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:et&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(M.sheenRoughnessMap.channel),specularMapUv:St&&_(M.specularMap.channel),specularColorMapUv:ot&&_(M.specularColorMap.channel),specularIntensityMapUv:Ot&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:nt&&_(M.thicknessMap.channel),alphaMapUv:ut&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(gt||Ee),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(jt||ut),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&Jt.getTransfer(M.map.colorSpace)===se,decodeVideoTextureEmissive:_t&&M.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(M.emissiveMap.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qe,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)v.push(R),v.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(E(v,M),b(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){const v=g[M.type];let R;if(v){const N=Gn[v];R=Vp.clone(N.uniforms)}else R=M.uniforms;return R}function P(M,v){let R;for(let N=0,O=h.length;N<O;N++){const V=h[N];if(V.cacheKey===v){R=V,++R.usedTimes;break}}return R===void 0&&(R=new bx(n,v,M,r),h.push(R)),R}function A(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:P,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:I}}function Rx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Cx),i.length>1&&i.sort(u||_d),s.length>1&&s.sort(u||_d)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Px(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new xd,n.set(i,[o])):s>=r.length?(o=new xd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Ix(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Lx=0;function Ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nx(n){const t=new Dx,e=Ix(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new he,o=new he;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,b=0,S=0,P=0,A=0,w=0;l.sort(Ux);for(let M=0,v=l.length;M<v;M++){const R=l[M],N=R.color,O=R.intensity,V=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*O,d+=N.g*O,u+=N.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],O);w++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=R.shadow.matrix,E++}i.directional[f]=G,f++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=V,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[_]=G;const Q=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,Q.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Y,S++}_++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=G,g++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==S||I.numSpotMaps!==P||I.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=S,I.numSpotMaps=P,I.numLightProbes=w,i.version=Lx++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function vd(n){const t=new Nx(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new vd(n),t.set(s,[a])):r>=o.length?(a=new vd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function Ox(n,t,e){let i=new Oc;const s=new Nt,r=new Nt,o=new ae,a=new Mu({depthPacking:ru}),c=new sm,l={},h=e.maxTextureSize,d={[Ii]:cn,[cn]:Ii,[qe]:qe},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:kx,fragmentShader:zx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ke;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let p=this.type;this.render=function(A,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ri),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==ri&&this.type===ri,V=p===ri&&this.type!==ri;for(let Y=0,G=A.length;Y<G;Y++){const Q=A[Y],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||O===!0||V===!0){const yt=this.type!==ri?{minFilter:kn,magFilter:kn}:{};W.map!==null&&W.map.dispose(),W.map=new cs(s.x,s.y,yt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ht=W.getViewportCount();for(let yt=0;yt<ht;yt++){const Ht=W.getViewport(yt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),N.viewport(o),W.updateMatrices(Q,yt),i=W.getFrustum(),S(w,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ri&&E(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,R)};function E(A,w){const I=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new cs(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,I,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,I,f,_,null)}function b(A,w,I,M){let v=null;const R=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const N=v.uuid,O=w.uuid;let V=l[N];V===void 0&&(V={},l[N]=V);let Y=V[O];Y===void 0&&(Y=v.clone(),V[O]=Y,w.addEventListener("dispose",P)),v=Y}if(v.visible=w.visible,v.wireframe=w.wireframe,M===ri?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:d[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=n.properties.get(v);N.light=I}return v}function S(A,w,I,M,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const O=t.update(A),V=A.material;if(Array.isArray(V)){const Y=O.groups;for(let G=0,Q=Y.length;G<Q;G++){const W=Y[G],st=V[W.materialIndex];if(st&&st.visible){const ht=b(A,st,M,v);A.onBeforeShadow(n,A,w,I,O,ht,W),n.renderBufferDirect(I,null,O,ht,A,W),A.onAfterShadow(n,A,w,I,O,ht,W)}}}else if(V.visible){const Y=b(A,V,M,v);A.onBeforeShadow(n,A,w,I,O,Y,null),n.renderBufferDirect(I,null,O,Y,A,null),A.onAfterShadow(n,A,w,I,O,Y,null)}}const N=A.children;for(let O=0,V=N.length;O<V;O++)S(N[O],w,I,M,v)}function P(A){A.target.removeEventListener("dispose",P);for(const I in l){const M=l[I],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const Bx={[Al]:Rl,[Cl]:Il,[Pl]:Ll,[Ys]:Dl,[Rl]:Al,[Il]:Cl,[Ll]:Pl,[Dl]:Ys};function Hx(n,t){function e(){let U=!1;const nt=new ae;let rt=null;const ut=new ae(0,0,0,0);return{setMask:function(J){rt!==J&&!U&&(n.colorMask(J,J,J,J),rt=J)},setLocked:function(J){U=J},setClear:function(J,K,mt,kt,le){le===!0&&(J*=kt,K*=kt,mt*=kt),nt.set(J,K,mt,kt),ut.equals(nt)===!1&&(n.clearColor(J,K,mt,kt),ut.copy(nt))},reset:function(){U=!1,rt=null,ut.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,rt=null,ut=null,J=null;return{setReversed:function(K){if(nt!==K){const mt=t.get("EXT_clip_control");K?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),nt=K;const kt=J;J=null,this.setClear(kt)}},getReversed:function(){return nt},setTest:function(K){K?Z(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(K){rt!==K&&!U&&(n.depthMask(K),rt=K)},setFunc:function(K){if(nt&&(K=Bx[K]),ut!==K){switch(K){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=K}},setLocked:function(K){U=K},setClear:function(K){J!==K&&(nt&&(K=1-K),n.clearDepth(K),J=K)},reset:function(){U=!1,rt=null,ut=null,J=null,nt=!1}}}function s(){let U=!1,nt=null,rt=null,ut=null,J=null,K=null,mt=null,kt=null,le=null;return{setTest:function(te){U||(te?Z(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(te){nt!==te&&!U&&(n.stencilMask(te),nt=te)},setFunc:function(te,Qn,Bn){(rt!==te||ut!==Qn||J!==Bn)&&(n.stencilFunc(te,Qn,Bn),rt=te,ut=Qn,J=Bn)},setOp:function(te,Qn,Bn){(K!==te||mt!==Qn||kt!==Bn)&&(n.stencilOp(te,Qn,Bn),K=te,mt=Qn,kt=Bn)},setLocked:function(te){U=te},setClear:function(te){le!==te&&(n.clearStencil(te),le=te)},reset:function(){U=!1,nt=null,rt=null,ut=null,J=null,K=null,mt=null,kt=null,le=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,S=null,P=null,A=null,w=new Xt(0,0,0),I=0,M=!1,v=null,R=null,N=null,O=null,V=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let st=null,ht={};const yt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Qt=new ae().fromArray(yt),xt=new ae().fromArray(Ht);function Dt(U,nt,rt,ut){const J=new Uint8Array(4),K=n.createTexture();n.bindTexture(U,K),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<rt;mt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(nt+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return K}const X={};X[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Ys),Lt(!1),gt(uh),Z(n.CULL_FACE),me(Ri);function Z(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ft(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ft(U,nt){return d[U]!==nt?(n.bindFramebuffer(U,nt),d[U]=nt,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function wt(U,nt){let rt=f,ut=!1;if(U){rt=u.get(nt),rt===void 0&&(rt=[],u.set(nt,rt));const J=U.textures;if(rt.length!==J.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let K=0,mt=J.length;K<mt;K++)rt[K]=n.COLOR_ATTACHMENT0+K;rt.length=J.length,ut=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(rt)}function jt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const He={[Zi]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Tf]:n.FUNC_REVERSE_SUBTRACT};He[Af]=n.MIN,He[Rf]=n.MAX;const D={[Cf]:n.ZERO,[Pf]:n.ONE,[Df]:n.SRC_COLOR,[wl]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Nf]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[If]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Uf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Of]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function me(U,nt,rt,ut,J,K,mt,kt,le,te){if(U===Ri){_===!0&&(ft(n.BLEND),_=!1);return}if(_===!1&&(Z(n.BLEND),_=!0),U!==Ef){if(U!==m||te!==M){if((p!==Zi||S!==Zi)&&(n.blendEquation(n.FUNC_ADD),p=Zi,S=Zi),te)switch(U){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fh:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,P=null,A=null,w.set(0,0,0),I=0,m=U,M=te}return}J=J||nt,K=K||rt,mt=mt||ut,(nt!==p||J!==S)&&(n.blendEquationSeparate(He[nt],He[J]),p=nt,S=J),(rt!==E||ut!==b||K!==P||mt!==A)&&(n.blendFuncSeparate(D[rt],D[ut],D[K],D[mt]),E=rt,b=ut,P=K,A=mt),(kt.equals(w)===!1||le!==I)&&(n.blendColor(kt.r,kt.g,kt.b,le),w.copy(kt),I=le),m=U,M=!1}function zt(U,nt){U.side===qe?ft(n.CULL_FACE):Z(n.CULL_FACE);let rt=U.side===cn;nt&&(rt=!rt),Lt(rt),U.blending===Hs&&U.transparent===!1?me(Ri):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const ut=U.stencilWrite;a.setTest(ut),ut&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function gt(U){U!==Sf?(Z(n.CULL_FACE),U!==R&&(U===uh?n.cullFace(n.BACK):U===bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),R=U}function ge(U){U!==N&&(G&&n.lineWidth(U),N=U)}function _t(U,nt,rt){U?(Z(n.POLYGON_OFFSET_FILL),(O!==nt||V!==rt)&&(n.polygonOffset(nt,rt),O=nt,V=rt)):ft(n.POLYGON_OFFSET_FILL)}function Gt(U){U?Z(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Le(U){U===void 0&&(U=n.TEXTURE0+Y-1),st!==U&&(n.activeTexture(U),st=U)}function Ee(U,nt,rt){rt===void 0&&(st===null?rt=n.TEXTURE0+Y-1:rt=st);let ut=ht[rt];ut===void 0&&(ut={type:void 0,texture:void 0},ht[rt]=ut),(ut.type!==U||ut.texture!==nt)&&(st!==rt&&(n.activeTexture(rt),st=rt),n.bindTexture(U,nt||X[U]),ut.type=U,ut.texture=nt)}function T(){const U=ht[st];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(U){Qt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function It(U){xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function St(U,nt){let rt=l.get(nt);rt===void 0&&(rt=new WeakMap,l.set(nt,rt));let ut=rt.get(U);ut===void 0&&(ut=n.getUniformBlockIndex(nt,U.name),rt.set(U,ut))}function ot(U,nt){const ut=l.get(nt).get(U);c.get(nt)!==ut&&(n.uniformBlockBinding(nt,ut,U.__bindingPointIndex),c.set(nt,ut))}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,ht={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,S=null,P=null,A=null,w=new Xt(0,0,0),I=0,M=!1,v=null,R=null,N=null,O=null,V=null,Qt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ft,bindFramebuffer:Ft,drawBuffers:wt,useProgram:jt,setBlending:me,setMaterial:zt,setFlipSided:Lt,setCullFace:gt,setLineWidth:ge,setPolygonOffset:_t,setScissorTest:Gt,activeTexture:Le,bindTexture:Ee,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:z,texImage2D:Mt,texImage3D:et,updateUBOMapping:St,uniformBlockBinding:ot,texStorage2D:it,texStorage3D:vt,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:bt,scissor:ct,viewport:It,reset:Ot}}function Gx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):qr("canvas")}function _(T,x,z){let $=1;const j=Ee(T);if((j.width>z||j.height>z)&&($=z/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*j.width),bt=Math.floor($*j.height);d===void 0&&(d=g(q,bt));const it=x?g(q,bt):d;return it.width=q,it.height=bt,it.getContext("2d").drawImage(T,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+bt+")."),it}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,z,$,j=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=x;if(x===n.RED&&(z===n.FLOAT&&(q=n.R32F),z===n.HALF_FLOAT&&(q=n.R16F),z===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.R8UI),z===n.UNSIGNED_SHORT&&(q=n.R16UI),z===n.UNSIGNED_INT&&(q=n.R32UI),z===n.BYTE&&(q=n.R8I),z===n.SHORT&&(q=n.R16I),z===n.INT&&(q=n.R32I)),x===n.RG&&(z===n.FLOAT&&(q=n.RG32F),z===n.HALF_FLOAT&&(q=n.RG16F),z===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RG8UI),z===n.UNSIGNED_SHORT&&(q=n.RG16UI),z===n.UNSIGNED_INT&&(q=n.RG32UI),z===n.BYTE&&(q=n.RG8I),z===n.SHORT&&(q=n.RG16I),z===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(q=n.RGB16UI),z===n.UNSIGNED_INT&&(q=n.RGB32UI),z===n.BYTE&&(q=n.RGB8I),z===n.SHORT&&(q=n.RGB16I),z===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),z===n.UNSIGNED_INT&&(q=n.RGBA32UI),z===n.BYTE&&(q=n.RGBA8I),z===n.SHORT&&(q=n.RGBA16I),z===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){const bt=j?so:Jt.getTransfer($);z===n.FLOAT&&(q=n.RGBA32F),z===n.HALF_FLOAT&&(q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(q=bt===se?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function S(T,x){let z;return T?x===null||x===ls||x===Gr?z=n.DEPTH24_STENCIL8:x===di?z=n.DEPTH32F_STENCIL8:x===Hr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ls||x===Gr?z=n.DEPTH_COMPONENT24:x===di?z=n.DEPTH_COMPONENT32F:x===Hr&&(z=n.DEPTH_COMPONENT16),z}function P(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==Wn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){const x=T.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&h.delete(x)}function w(T){const x=T.target;x.removeEventListener("dispose",w),v(x)}function I(T){const x=i.get(T);if(x.__webglInit===void 0)return;const z=T.source,$=u.get(z);if($){const j=$[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(T),Object.keys($).length===0&&u.delete(z)}i.remove(T)}function M(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const z=T.source,$=u.get(z);delete $[x.__cacheKey],o.memory.textures--}function v(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let j=0;j<x.__webglFramebuffer[$].length;j++)n.deleteFramebuffer(x.__webglFramebuffer[$][j]);else n.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)n.deleteFramebuffer(x.__webglFramebuffer[$]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=T.textures;for(let $=0,j=z.length;$<j;$++){const q=i.get(z[$]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(T)}let R=0;function N(){R=0}function O(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function V(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Y(T,x){const z=i.get(T);if(T.isVideoTexture&&Gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,T,x);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function G(T,x){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){X(z,T,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function Q(T,x){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){X(z,T,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function W(T,x){const z=i.get(T);if(T.version>0&&z.__version!==T.version){Z(z,T,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const st={[io]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},ht={[kn]:n.NEAREST,[Zf]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},yt={[tp]:n.NEVER,[ap]:n.ALWAYS,[ep]:n.LESS,[ou]:n.LEQUAL,[np]:n.EQUAL,[rp]:n.GEQUAL,[ip]:n.GREATER,[sp]:n.NOTEQUAL};function Ht(T,x){if(x.type===di&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Wn||x.magFilter===No||x.magFilter===la||x.magFilter===es||x.minFilter===Wn||x.minFilter===No||x.minFilter===la||x.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,st[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,st[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,st[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ht[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ht[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===kn||x.minFilter!==la&&x.minFilter!==es||x.type===di&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(T,x){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));const $=x.source;let j=u.get($);j===void 0&&(j={},u.set($,j));const q=V(x);if(q!==T.__cacheKey){j[q]===void 0&&(j[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[q].usedTimes++;const bt=j[T.__cacheKey];bt!==void 0&&(j[T.__cacheKey].usedTimes--,bt.usedTimes===0&&M(x)),T.__cacheKey=q,T.__webglTexture=j[q].texture}return z}function xt(T,x,z){return Math.floor(Math.floor(T/z)/x)}function Dt(T,x,z,$){const q=T.updateRanges;if(q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,z,$,x.data);else{q.sort((et,ct)=>et.start-ct.start);let bt=0;for(let et=1;et<q.length;et++){const ct=q[bt],It=q[et],St=ct.start+ct.count,ot=xt(It.start,x.width,4),Ot=xt(ct.start,x.width,4);It.start<=St+1&&ot===Ot&&xt(It.start+It.count-1,x.width,4)===ot?ct.count=Math.max(ct.count,It.start+It.count-ct.start):(++bt,q[bt]=It)}q.length=bt+1;const it=n.getParameter(n.UNPACK_ROW_LENGTH),vt=n.getParameter(n.UNPACK_SKIP_PIXELS),Mt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let et=0,ct=q.length;et<ct;et++){const It=q[et],St=Math.floor(It.start/4),ot=Math.ceil(It.count/4),Ot=St%x.width,U=Math.floor(St/x.width),nt=ot,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Ot,U,nt,rt,z,$,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,it),n.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function X(T,x,z){let $=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=n.TEXTURE_3D);const j=Qt(T,x),q=x.source;e.bindTexture($,T.__webglTexture,n.TEXTURE0+z);const bt=i.get(q);if(q.version!==bt.__version||j===!0){e.activeTexture(n.TEXTURE0+z);const it=Jt.getPrimaries(Jt.workingColorSpace),vt=x.colorSpace===wi?null:Jt.getPrimaries(x.colorSpace),Mt=x.colorSpace===wi||it===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let et=_(x.image,!1,s.maxTextureSize);et=Le(x,et);const ct=r.convert(x.format,x.colorSpace),It=r.convert(x.type);let St=b(x.internalFormat,ct,It,x.colorSpace,x.isVideoTexture);Ht($,x);let ot;const Ot=x.mipmaps,U=x.isVideoTexture!==!0,nt=bt.__version===void 0||j===!0,rt=q.dataReady,ut=P(x,et);if(x.isDepthTexture)St=S(x.format===Wr,x.type),nt&&(U?e.texStorage2D(n.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ct,It,null));else if(x.isDataTexture)if(Ot.length>0){U&&nt&&e.texStorage2D(n.TEXTURE_2D,ut,St,Ot[0].width,Ot[0].height);for(let J=0,K=Ot.length;J<K;J++)ot=Ot[J],U?rt&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,It,ot.data):e.texImage2D(n.TEXTURE_2D,J,St,ot.width,ot.height,0,ct,It,ot.data);x.generateMipmaps=!1}else U?(nt&&e.texStorage2D(n.TEXTURE_2D,ut,St,et.width,et.height),rt&&Dt(x,et,ct,It)):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ct,It,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,St,Ot[0].width,Ot[0].height,et.depth);for(let J=0,K=Ot.length;J<K;J++)if(ot=Ot[J],x.format!==Fn)if(ct!==null)if(U){if(rt)if(x.layerUpdates.size>0){const mt=Kh(ot.width,ot.height,x.format,x.type);for(const kt of x.layerUpdates){const le=ot.data.subarray(kt*mt/ot.data.BYTES_PER_ELEMENT,(kt+1)*mt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,kt,ot.width,ot.height,1,ct,le)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,et.depth,ct,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,St,ot.width,ot.height,et.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,et.depth,ct,It,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,St,ot.width,ot.height,et.depth,0,ct,It,ot.data)}else{U&&nt&&e.texStorage2D(n.TEXTURE_2D,ut,St,Ot[0].width,Ot[0].height);for(let J=0,K=Ot.length;J<K;J++)ot=Ot[J],x.format!==Fn?ct!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,J,St,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,It,ot.data):e.texImage2D(n.TEXTURE_2D,J,St,ot.width,ot.height,0,ct,It,ot.data)}else if(x.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,St,et.width,et.height,et.depth),rt)if(x.layerUpdates.size>0){const J=Kh(et.width,et.height,x.format,x.type);for(const K of x.layerUpdates){const mt=et.data.subarray(K*J/et.data.BYTES_PER_ELEMENT,(K+1)*J/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,ct,It,mt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ct,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,ct,It,et.data);else if(x.isData3DTexture)U?(nt&&e.texStorage3D(n.TEXTURE_3D,ut,St,et.width,et.height,et.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ct,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,ct,It,et.data);else if(x.isFramebufferTexture){if(nt)if(U)e.texStorage2D(n.TEXTURE_2D,ut,St,et.width,et.height);else{let J=et.width,K=et.height;for(let mt=0;mt<ut;mt++)e.texImage2D(n.TEXTURE_2D,mt,St,J,K,0,ct,It,null),J>>=1,K>>=1}}else if(Ot.length>0){if(U&&nt){const J=Ee(Ot[0]);e.texStorage2D(n.TEXTURE_2D,ut,St,J.width,J.height)}for(let J=0,K=Ot.length;J<K;J++)ot=Ot[J],U?rt&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ct,It,ot):e.texImage2D(n.TEXTURE_2D,J,St,ct,It,ot);x.generateMipmaps=!1}else if(U){if(nt){const J=Ee(et);e.texStorage2D(n.TEXTURE_2D,ut,St,J.width,J.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,It,et)}else e.texImage2D(n.TEXTURE_2D,0,St,ct,It,et);m(x)&&p($),bt.__version=q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Z(T,x,z){if(x.image.length!==6)return;const $=Qt(T,x),j=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const q=i.get(j);if(j.version!==q.__version||$===!0){e.activeTexture(n.TEXTURE0+z);const bt=Jt.getPrimaries(Jt.workingColorSpace),it=x.colorSpace===wi?null:Jt.getPrimaries(x.colorSpace),vt=x.colorSpace===wi||bt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Mt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,ct=[];for(let K=0;K<6;K++)!Mt&&!et?ct[K]=_(x.image[K],!0,s.maxCubemapSize):ct[K]=et?x.image[K].image:x.image[K],ct[K]=Le(x,ct[K]);const It=ct[0],St=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),Ot=b(x.internalFormat,St,ot,x.colorSpace),U=x.isVideoTexture!==!0,nt=q.__version===void 0||$===!0,rt=j.dataReady;let ut=P(x,It);Ht(n.TEXTURE_CUBE_MAP,x);let J;if(Mt){U&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ot,It.width,It.height);for(let K=0;K<6;K++){J=ct[K].mipmaps;for(let mt=0;mt<J.length;mt++){const kt=J[mt];x.format!==Fn?St!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,kt.width,kt.height,St,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Ot,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,kt.width,kt.height,St,ot,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Ot,kt.width,kt.height,0,St,ot,kt.data)}}}else{if(J=x.mipmaps,U&&nt){J.length>0&&ut++;const K=Ee(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ot,K.width,K.height)}for(let K=0;K<6;K++)if(et){U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ct[K].width,ct[K].height,St,ot,ct[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ot,ct[K].width,ct[K].height,0,St,ot,ct[K].data);for(let mt=0;mt<J.length;mt++){const le=J[mt].image[K].image;U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,le.width,le.height,St,ot,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Ot,le.width,le.height,0,St,ot,le.data)}}else{U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,St,ot,ct[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ot,St,ot,ct[K]);for(let mt=0;mt<J.length;mt++){const kt=J[mt];U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,St,ot,kt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Ot,St,ot,kt.image[K])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),q.__version=j.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ft(T,x,z,$,j,q){const bt=r.convert(z.format,z.colorSpace),it=r.convert(z.type),vt=b(z.internalFormat,bt,it,z.colorSpace),Mt=i.get(x),et=i.get(z);if(et.__renderTarget=x,!Mt.__hasExternalTextures){const ct=Math.max(1,x.width>>q),It=Math.max(1,x.height>>q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,q,vt,ct,It,x.depth,0,bt,it,null):e.texImage2D(j,q,vt,ct,It,0,bt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,et.__webglTexture,0,ge(x)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,et.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(T,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,j=$&&$.isDepthTexture?$.type:null,q=S(x.stencilBuffer,j),bt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=ge(x);_t(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,q,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,T)}else{const $=x.textures;for(let j=0;j<$.length;j++){const q=$[j],bt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),vt=b(q.internalFormat,bt,it,q.colorSpace),Mt=ge(x);z&&_t(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,vt,x.width,x.height):_t(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,vt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,vt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);const j=$.__webglTexture,q=ge(x);if(x.depthTexture.format===Vr)_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(x.depthTexture.format===Wr)_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function jt(T){const x=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const $=T.texture.mipmaps;$&&$.length>0?wt(x.__webglFramebuffer[0],T):wt(x.__webglFramebuffer,T)}else if(z){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=n.createRenderbuffer(),Ft(x.__webglDepthbuffer[$],T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}else{const $=T.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ft(x.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function He(T,x,z){const $=i.get(T);x!==void 0&&ft($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&jt(T)}function D(T){const x=T.texture,z=i.get(T),$=i.get(x);T.addEventListener("dispose",w);const j=T.textures,q=T.isWebGLCubeRenderTarget===!0,bt=j.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=x.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[it]=[];for(let vt=0;vt<x.mipmaps.length;vt++)z.__webglFramebuffer[it][vt]=n.createFramebuffer()}else z.__webglFramebuffer[it]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)z.__webglFramebuffer[it]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(bt)for(let it=0,vt=j.length;it<vt;it++){const Mt=i.get(j[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&_t(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let it=0;it<j.length;it++){const vt=j[it];z.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[it]);const Mt=r.convert(vt.format,vt.colorSpace),et=r.convert(vt.type),ct=b(vt.internalFormat,Mt,et,vt.colorSpace,T.isXRRenderTarget===!0),It=ge(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,ct,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,z.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)ft(z.__webglFramebuffer[it][vt],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt);else ft(z.__webglFramebuffer[it],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let it=0,vt=j.length;it<vt;it++){const Mt=j[it],et=i.get(Mt);let ct=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,et.__webglTexture),Ht(ct,Mt),ft(z.__webglFramebuffer,T,Mt,n.COLOR_ATTACHMENT0+it,ct,0),m(Mt)&&p(ct)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,$.__webglTexture),Ht(it,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)ft(z.__webglFramebuffer[vt],T,x,n.COLOR_ATTACHMENT0,it,vt);else ft(z.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,it,0);m(x)&&p(it),e.unbindTexture()}T.depthBuffer&&jt(T)}function me(T){const x=T.textures;for(let z=0,$=x.length;z<$;z++){const j=x[z];if(m(j)){const q=E(T),bt=i.get(j).__webglTexture;e.bindTexture(q,bt),p(q),e.unbindTexture()}}}const zt=[],Lt=[];function gt(T){if(T.samples>0){if(_t(T)===!1){const x=T.textures,z=T.width,$=T.height;let j=n.COLOR_BUFFER_BIT;const q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(T),it=x.length>1;if(it)for(let Mt=0;Mt<x.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const vt=T.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);const et=i.get(x[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,j,n.NEAREST),c===!0&&(zt.length=0,Lt.length=0,zt.push(n.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(zt.push(q),Lt.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<x.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);const et=i.get(x[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ge(T){return Math.min(s.maxSamples,T.samples)}function _t(T){const x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Gt(T){const x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Le(T,x){const z=T.colorSpace,$=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==js&&z!==wi&&(Jt.getTransfer(z)===se?($!==Fn||j!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=He,this.setupRenderTarget=D,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=_t}function Vx(n,t){function e(i,s=wi){let r;const o=Jt.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Fn)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===su)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===ja||i===Za||i===Ja||i===Qa)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Ol||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Kl||i===jl||i===Zl||i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sc||i===rc||i===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sc)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oc||i===lc||i===cc||i===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`;class qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new yu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Li({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yx extends ir{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new qx,p={},E=e.getContextAttributes();let b=null,S=null;const P=[],A=[],w=new Nt;let I=null;const M=new mn;M.viewport=new ae;const v=new mn;v.viewport=new ae;const R=[M,v],N=new um;let O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=P[X];return Z===void 0&&(Z=new nl,P[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=P[X];return Z===void 0&&(Z=new nl,P[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=P[X];return Z===void 0&&(Z=new nl,P[X]=Z),Z.getHandSpace()};function Y(X){const Z=A.indexOf(X.inputSource);if(Z===-1)return;const ft=P[Z];ft!==void 0&&(ft.update(X.inputSource,X.frame,l||o),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<P.length;X++){const Z=A[X];Z!==null&&(A[X]=null,P[X].disconnect(Z))}O=null,V=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Ft=null,wt=null;E.depth&&(wt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=E.stencil?Wr:Vr,Ft=E.stencil?Gr:ls);const jt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new cs(u.textureWidth,u.textureHeight,{format:Fn,type:$n,depthTexture:new vu(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new cs(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(X){for(let Z=0;Z<X.removed.length;Z++){const ft=X.removed[Z],Ft=A.indexOf(ft);Ft>=0&&(A[Ft]=null,P[Ft].disconnect(ft))}for(let Z=0;Z<X.added.length;Z++){const ft=X.added[Z];let Ft=A.indexOf(ft);if(Ft===-1){for(let jt=0;jt<P.length;jt++)if(jt>=A.length){A.push(ft),Ft=jt;break}else if(A[jt]===null){A[jt]=ft,Ft=jt;break}if(Ft===-1)break}const wt=P[Ft];wt&&wt.connect(ft)}}const W=new L,st=new L;function ht(X,Z,ft){W.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(ft.matrixWorld);const Ft=W.distanceTo(st),wt=Z.projectionMatrix.elements,jt=ft.projectionMatrix.elements,He=wt[14]/(wt[10]-1),D=wt[14]/(wt[10]+1),me=(wt[9]+1)/wt[5],zt=(wt[9]-1)/wt[5],Lt=(wt[8]-1)/wt[0],gt=(jt[8]+1)/jt[0],ge=He*Lt,_t=He*gt,Gt=Ft/(-Lt+gt),Le=Gt*-Lt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Le),X.translateZ(Gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ee=He+Gt,T=D+Gt,x=ge-Le,z=_t+(Ft-Le),$=me*D/T*Ee,j=zt*D/T*Ee;X.projectionMatrix.makePerspective(x,z,$,j,Ee,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function yt(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,ft=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),N.near=v.near=M.near=Z,N.far=v.far=M.far=ft,(O!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=X.layers.mask|6,M.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;const Ft=X.parent,wt=N.cameras;yt(N,Ft);for(let jt=0;jt<wt.length;jt++)yt(wt[jt],Ft);wt.length===2?ht(N,M,v):N.projectionMatrix.copy(M.projectionMatrix),Ht(X,N,Ft)};function Ht(X,Z,ft){ft===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let Qt=null;function xt(X,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ft=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let D=0;D<ft.length;D++){const me=ft[D];let zt=null;if(f!==null)zt=f.getViewport(me);else{const gt=d.getViewSubImage(u,me);zt=gt.viewport,D===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let Lt=R[D];Lt===void 0&&(Lt=new mn,Lt.layers.enable(D),Lt.viewport=new ae,R[D]=Lt),Lt.matrix.fromArray(me.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(me.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(zt.x,zt.y,zt.width,zt.height),D===0&&(N.matrix.copy(Lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(Lt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const D=d.getDepthInformation(ft[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let D=0;D<ft.length;D++){const me=ft[D].camera;if(me){let zt=p[me];zt||(zt=new yu,p[me]=zt);const Lt=d.getCameraImage(me);zt.sourceTexture=Lt}}}}for(let ft=0;ft<P.length;ft++){const Ft=A[ft],wt=P[ft];Ft!==null&&wt!==void 0&&wt.update(Ft,Z,l||o)}Qt&&Qt(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Dt=new wu;Dt.setAnimationLoop(xt),this.setAnimationLoop=function(X){Qt=X},this.dispose=function(){}}}const Wi=new Kn,$x=new he;function Kx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,Wi.copy(S),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(Wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const S=b.program;i.uniformBlockBinding(E,S)}function l(E,b){let S=s[E.id];S===void 0&&(g(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(E,P);const A=t.render.frame;r[E.id]!==A&&(u(E),r[E.id]=A)}function h(E){const b=d();E.__bindingPointIndex=b;const S=n.createBuffer(),P=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const b=s[E.id],S=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,w=S.length;A<w;A++){const I=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,v=I.length;M<v;M++){const R=I[M];if(f(R,A,M,P)===!0){const N=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let Y=0;Y<O.length;Y++){const G=O[Y],Q=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+V,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,b,S,P){const A=E.value,w=b+"_"+S;if(P[w]===void 0)return typeof A=="number"||typeof A=="boolean"?P[w]=A:P[w]=A.clone(),!0;{const I=P[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[w]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(E){const b=E.uniforms;let S=0;const P=16;for(let w=0,I=b.length;w<I;w++){const M=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,R=M.length;v<R;v++){const N=M[v],O=Array.isArray(N.value)?N.value:[N.value];for(let V=0,Y=O.length;V<Y;V++){const G=O[V],Q=_(G),W=S%P,st=W%Q.boundary,ht=W+st;S+=st,ht!==0&&P-ht<Q.storage&&(S+=P-ht),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=Q.storage}}}const A=S%P;return A>0&&(S+=P-A),E.__size=S,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Zx{constructor(t={}){const{canvas:e=bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let P=!1;this._outputColorSpace=fe;let A=0,w=0,I=null,M=-1,v=null;const R=new ae,N=new ae;let O=null;const V=new Xt(0);let Y=0,G=e.width,Q=e.height,W=1,st=null,ht=null;const yt=new ae(0,0,G,Q),Ht=new ae(0,0,G,Q);let Qt=!1;const xt=new Oc;let Dt=!1,X=!1;const Z=new he,ft=new L,Ft=new ae,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function He(){return I===null?W:1}let D=i;function me(y,F){return e.getContext(y,F)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rc}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",J,!1),D===null){const F="webgl2";if(D=me(F,y),D===null)throw me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let zt,Lt,gt,ge,_t,Gt,Le,Ee,T,x,z,$,j,q,bt,it,vt,Mt,et,ct,It,St,ot,Ot;function U(){zt=new o_(D),zt.init(),St=new Vx(D,zt),Lt=new t_(D,zt,t,St),gt=new Hx(D,zt),Lt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),ge=new h_(D),_t=new Rx,Gt=new Gx(D,zt,gt,_t,Lt,St,ge),Le=new n_(S),Ee=new a_(S),T=new gm(D),ot=new Jg(D,T),x=new l_(D,T,ge,ot),z=new u_(D,x,T,ge),et=new d_(D,Lt,Gt),it=new e_(_t),$=new Ax(S,Le,Ee,zt,Lt,ot,it),j=new Kx(S,_t),q=new Px,bt=new Fx(zt),Mt=new Zg(S,Le,Ee,gt,z,f,c),vt=new Ox(S,z,Lt),Ot=new jx(D,ge,Lt,gt),ct=new Qg(D,zt,ge),It=new c_(D,zt,ge),ge.programs=$.programs,S.capabilities=Lt,S.extensions=zt,S.properties=_t,S.renderLists=q,S.shadowMap=vt,S.state=gt,S.info=ge}U();const nt=new Yx(S,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=zt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=zt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(y){y!==void 0&&(W=y,this.setSize(G,Q,!1))},this.getSize=function(y){return y.set(G,Q)},this.setSize=function(y,F,B=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,Q=F,e.width=Math.floor(y*W),e.height=Math.floor(F*W),B===!0&&(e.style.width=y+"px",e.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(G*W,Q*W).floor()},this.setDrawingBufferSize=function(y,F,B){G=y,Q=F,W=B,e.width=Math.floor(y*B),e.height=Math.floor(F*B),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(R)},this.getViewport=function(y){return y.copy(yt)},this.setViewport=function(y,F,B,H){y.isVector4?yt.set(y.x,y.y,y.z,y.w):yt.set(y,F,B,H),gt.viewport(R.copy(yt).multiplyScalar(W).round())},this.getScissor=function(y){return y.copy(Ht)},this.setScissor=function(y,F,B,H){y.isVector4?Ht.set(y.x,y.y,y.z,y.w):Ht.set(y,F,B,H),gt.scissor(N.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(y){gt.setScissorTest(Qt=y)},this.setOpaqueSort=function(y){st=y},this.setTransparentSort=function(y){ht=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,B=!0){let H=0;if(y){let k=!1;if(I!==null){const tt=I.texture.format;k=tt===Uc||tt===Lc||tt===Ic}if(k){const tt=I.texture.type,lt=tt===$n||tt===ls||tt===Hr||tt===Gr||tt===Pc||tt===Dc,pt=Mt.getClearColor(),dt=Mt.getClearAlpha(),Pt=pt.r,Ut=pt.g,Tt=pt.b;lt?(g[0]=Pt,g[1]=Ut,g[2]=Tt,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Pt,_[1]=Ut,_[2]=Tt,_[3]=dt,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT),B&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",J,!1),Mt.dispose(),q.dispose(),bt.dispose(),_t.dispose(),Le.dispose(),Ee.dispose(),z.dispose(),ot.dispose(),Ot.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Bn),nt.removeEventListener("sessionend",ah),ki.stop()};function rt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const y=ge.autoReset,F=vt.enabled,B=vt.autoUpdate,H=vt.needsUpdate,k=vt.type;U(),ge.autoReset=y,vt.enabled=F,vt.autoUpdate=B,vt.needsUpdate=H,vt.type=k}function J(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function K(y){const F=y.target;F.removeEventListener("dispose",K),mt(F)}function mt(y){kt(y),_t.remove(y)}function kt(y){const F=_t.get(y).programs;F!==void 0&&(F.forEach(function(B){$.releaseProgram(B)}),y.isShaderMaterial&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,B,H,k,tt){F===null&&(F=wt);const lt=k.isMesh&&k.matrixWorld.determinant()<0,pt=gf(y,F,B,H,k);gt.setMaterial(H,lt);let dt=B.index,Pt=1;if(H.wireframe===!0){if(dt=x.getWireframeAttribute(B),dt===void 0)return;Pt=2}const Ut=B.drawRange,Tt=B.attributes.position;let Yt=Ut.start*Pt,ie=(Ut.start+Ut.count)*Pt;tt!==null&&(Yt=Math.max(Yt,tt.start*Pt),ie=Math.min(ie,(tt.start+tt.count)*Pt)),dt!==null?(Yt=Math.max(Yt,0),ie=Math.min(ie,dt.count)):Tt!=null&&(Yt=Math.max(Yt,0),ie=Math.min(ie,Tt.count));const Me=ie-Yt;if(Me<0||Me===1/0)return;ot.setup(k,H,pt,B,dt);let de,oe=ct;if(dt!==null&&(de=T.get(dt),oe=It,oe.setIndex(de)),k.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*He()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(k.isLine){let Ct=H.linewidth;Ct===void 0&&(Ct=1),gt.setLineWidth(Ct*He()),k.isLineSegments?oe.setMode(D.LINES):k.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else k.isPoints?oe.setMode(D.POINTS):k.isSprite&&oe.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ct=k._multiDrawStarts,xe=k._multiDrawCounts,Zt=k._multiDrawCount,hn=dt?T.get(dt).bytesPerElement:1,ps=_t.get(H).currentProgram.getUniforms();for(let dn=0;dn<Zt;dn++)ps.setValue(D,"_gl_DrawID",dn),oe.render(Ct[dn]/hn,xe[dn])}else if(k.isInstancedMesh)oe.renderInstances(Yt,Me,k.count);else if(B.isInstancedBufferGeometry){const Ct=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,xe=Math.min(B.instanceCount,Ct);oe.renderInstances(Yt,Me,xe)}else oe.render(Yt,Me)};function le(y,F,B){y.transparent===!0&&y.side===qe&&y.forceSinglePass===!1?(y.side=cn,y.needsUpdate=!0,oa(y,F,B),y.side=Ii,y.needsUpdate=!0,oa(y,F,B),y.side=qe):oa(y,F,B)}this.compile=function(y,F,B=null){B===null&&(B=y),p=bt.get(B),p.init(F),b.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),y!==B&&y.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const H=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const tt=k.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const pt=tt[lt];le(pt,B,k),H.add(pt)}else le(tt,B,k),H.add(tt)}),p=b.pop(),H},this.compileAsync=function(y,F,B=null){const H=this.compile(y,F,B);return new Promise(k=>{function tt(){if(H.forEach(function(lt){_t.get(lt).currentProgram.isReady()&&H.delete(lt)}),H.size===0){k(y);return}setTimeout(tt,10)}zt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let te=null;function Qn(y){te&&te(y)}function Bn(){ki.stop()}function ah(){ki.start()}const ki=new wu;ki.setAnimationLoop(Qn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(y){te=y,nt.setAnimationLoop(y),y===null?ki.stop():ki.start()},nt.addEventListener("sessionstart",Bn),nt.addEventListener("sessionend",ah),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,F,I),p=bt.get(y,b.length),p.init(F),b.push(p),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),xt.setFromProjectionMatrix(Z,Xn,F.reversedDepth),X=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,X),m=q.get(y,E.length),m.init(),E.push(m),nt.enabled===!0&&nt.isPresenting===!0){const tt=S.xr.getDepthSensingMesh();tt!==null&&Io(tt,F,-1/0,S.sortObjects)}Io(y,F,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(st,ht),jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,jt&&Mt.addToRenderList(m,y),this.info.render.frame++,Dt===!0&&it.beginShadows();const B=p.state.shadowsArray;vt.render(B,y,F),Dt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const tt=F.cameras;if(k.length>0)for(let lt=0,pt=tt.length;lt<pt;lt++){const dt=tt[lt];lh(H,k,y,dt)}jt&&Mt.render(y);for(let lt=0,pt=tt.length;lt<pt;lt++){const dt=tt[lt];oh(m,y,dt,dt.viewport)}}else k.length>0&&lh(H,k,y,F),jt&&Mt.render(y),oh(m,y,F);I!==null&&w===0&&(Gt.updateMultisampleRenderTarget(I),Gt.updateRenderTargetMipmap(I)),y.isScene===!0&&y.onAfterRender(S,y,F),ot.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Dt===!0&&it.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Io(y,F,B,H){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||xt.intersectsSprite(y)){H&&Ft.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Z);const lt=z.update(y),pt=y.material;pt.visible&&m.push(y,lt,pt,B,Ft.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||xt.intersectsObject(y))){const lt=z.update(y),pt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ft.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ft.copy(lt.boundingSphere.center)),Ft.applyMatrix4(y.matrixWorld).applyMatrix4(Z)),Array.isArray(pt)){const dt=lt.groups;for(let Pt=0,Ut=dt.length;Pt<Ut;Pt++){const Tt=dt[Pt],Yt=pt[Tt.materialIndex];Yt&&Yt.visible&&m.push(y,lt,Yt,B,Ft.z,Tt)}}else pt.visible&&m.push(y,lt,pt,B,Ft.z,null)}}const tt=y.children;for(let lt=0,pt=tt.length;lt<pt;lt++)Io(tt[lt],F,B,H)}function oh(y,F,B,H){const k=y.opaque,tt=y.transmissive,lt=y.transparent;p.setupLightsView(B),Dt===!0&&it.setGlobalState(S.clippingPlanes,B),H&&gt.viewport(R.copy(H)),k.length>0&&aa(k,F,B),tt.length>0&&aa(tt,F,B),lt.length>0&&aa(lt,F,B),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function lh(y,F,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new cs(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ta:$n,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[H.id],lt=H.viewport||R;tt.setSize(lt.z*S.transmissionResolutionScale,lt.w*S.transmissionResolutionScale);const pt=S.getRenderTarget(),dt=S.getActiveCubeFace(),Pt=S.getActiveMipmapLevel();S.setRenderTarget(tt),S.getClearColor(V),Y=S.getClearAlpha(),Y<1&&S.setClearColor(16777215,.5),S.clear(),jt&&Mt.render(B);const Ut=S.toneMapping;S.toneMapping=Ci;const Tt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Dt===!0&&it.setGlobalState(S.clippingPlanes,H),aa(y,B,H),Gt.updateMultisampleRenderTarget(tt),Gt.updateRenderTargetMipmap(tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ie=0,Me=F.length;ie<Me;ie++){const de=F[ie],oe=de.object,Ct=de.geometry,xe=de.material,Zt=de.group;if(xe.side===qe&&oe.layers.test(H.layers)){const hn=xe.side;xe.side=cn,xe.needsUpdate=!0,ch(oe,B,H,Ct,xe,Zt),xe.side=hn,xe.needsUpdate=!0,Yt=!0}}Yt===!0&&(Gt.updateMultisampleRenderTarget(tt),Gt.updateRenderTargetMipmap(tt))}S.setRenderTarget(pt,dt,Pt),S.setClearColor(V,Y),Tt!==void 0&&(H.viewport=Tt),S.toneMapping=Ut}function aa(y,F,B){const H=F.isScene===!0?F.overrideMaterial:null;for(let k=0,tt=y.length;k<tt;k++){const lt=y[k],pt=lt.object,dt=lt.geometry,Pt=lt.group;let Ut=lt.material;Ut.allowOverride===!0&&H!==null&&(Ut=H),pt.layers.test(B.layers)&&ch(pt,F,B,dt,Ut,Pt)}}function ch(y,F,B,H,k,tt){y.onBeforeRender(S,F,B,H,k,tt),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(S,F,B,H,y,tt),k.transparent===!0&&k.side===qe&&k.forceSinglePass===!1?(k.side=cn,k.needsUpdate=!0,S.renderBufferDirect(B,F,H,k,y,tt),k.side=Ii,k.needsUpdate=!0,S.renderBufferDirect(B,F,H,k,y,tt),k.side=qe):S.renderBufferDirect(B,F,H,k,y,tt),y.onAfterRender(S,F,B,H,k,tt)}function oa(y,F,B){F.isScene!==!0&&(F=wt);const H=_t.get(y),k=p.state.lights,tt=p.state.shadowsArray,lt=k.state.version,pt=$.getParameters(y,k.state,tt,F,B),dt=$.getProgramCacheKey(pt);let Pt=H.programs;H.environment=y.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(y.isMeshStandardMaterial?Ee:Le).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",K),Pt=new Map,H.programs=Pt);let Ut=Pt.get(dt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===lt)return dh(y,pt),Ut}else pt.uniforms=$.getUniforms(y),y.onBeforeCompile(pt,S),Ut=$.acquireProgram(pt,dt),Pt.set(dt,Ut),H.uniforms=pt.uniforms;const Tt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=it.uniform),dh(y,pt),H.needsLights=xf(y),H.lightsStateVersion=lt,H.needsLights&&(Tt.ambientLightColor.value=k.state.ambient,Tt.lightProbe.value=k.state.probe,Tt.directionalLights.value=k.state.directional,Tt.directionalLightShadows.value=k.state.directionalShadow,Tt.spotLights.value=k.state.spot,Tt.spotLightShadows.value=k.state.spotShadow,Tt.rectAreaLights.value=k.state.rectArea,Tt.ltc_1.value=k.state.rectAreaLTC1,Tt.ltc_2.value=k.state.rectAreaLTC2,Tt.pointLights.value=k.state.point,Tt.pointLightShadows.value=k.state.pointShadow,Tt.hemisphereLights.value=k.state.hemi,Tt.directionalShadowMap.value=k.state.directionalShadowMap,Tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Tt.spotShadowMap.value=k.state.spotShadowMap,Tt.spotLightMatrix.value=k.state.spotLightMatrix,Tt.spotLightMap.value=k.state.spotLightMap,Tt.pointShadowMap.value=k.state.pointShadowMap,Tt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function hh(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=to.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function dh(y,F){const B=_t.get(y);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.batchingColor=F.batchingColor,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.instancingMorph=F.instancingMorph,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function gf(y,F,B,H,k){F.isScene!==!0&&(F=wt),Gt.resetTextureUnits();const tt=F.fog,lt=H.isMeshStandardMaterial?F.environment:null,pt=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:js,dt=(H.isMeshStandardMaterial?Ee:Le).get(H.envMap||lt),Pt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!B.morphAttributes.position,Yt=!!B.morphAttributes.normal,ie=!!B.morphAttributes.color;let Me=Ci;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Me=S.toneMapping);const de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=de!==void 0?de.length:0,Ct=_t.get(H),xe=p.state.lights;if(Dt===!0&&(X===!0||y!==v)){const je=y===v&&H.id===M;it.setState(H,y,je)}let Zt=!1;H.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==xe.state.version||Ct.outputColorSpace!==pt||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==dt||H.fog===!0&&Ct.fog!==tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Tt||Ct.morphNormals!==Yt||Ct.morphColors!==ie||Ct.toneMapping!==Me||Ct.morphTargetsCount!==oe)&&(Zt=!0):(Zt=!0,Ct.__version=H.version);let hn=Ct.currentProgram;Zt===!0&&(hn=oa(H,F,k));let ps=!1,dn=!1,dr=!1;const ve=hn.getUniforms(),vn=Ct.uniforms;if(gt.useProgram(hn.program)&&(ps=!0,dn=!0,dr=!0),H.id!==M&&(M=H.id,dn=!0),ps||v!==y){gt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ve.setValue(D,"projectionMatrix",y.projectionMatrix),ve.setValue(D,"viewMatrix",y.matrixWorldInverse);const rn=ve.map.cameraPosition;rn!==void 0&&rn.setValue(D,ft.setFromMatrixPosition(y.matrixWorld)),Lt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,dn=!0,dr=!0)}if(k.isSkinnedMesh){ve.setOptional(D,k,"bindMatrix"),ve.setOptional(D,k,"bindMatrixInverse");const je=k.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ve.setValue(D,"boneTexture",je.boneTexture,Gt))}k.isBatchedMesh&&(ve.setOptional(D,k,"batchingTexture"),ve.setValue(D,"batchingTexture",k._matricesTexture,Gt),ve.setOptional(D,k,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",k._indirectTexture,Gt),ve.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",k._colorsTexture,Gt));const yn=B.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&et.update(k,B,hn),(dn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,ve.setValue(D,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(vn.envMap.value=dt,vn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(vn.envMapIntensity.value=F.environmentIntensity),dn&&(ve.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ct.needsLights&&_f(vn,dr),tt&&H.fog===!0&&j.refreshFogUniforms(vn,tt),j.refreshMaterialUniforms(vn,H,W,Q,p.state.transmissionRenderTarget[y.id]),to.upload(D,hh(Ct),vn,Gt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(to.upload(D,hh(Ct),vn,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(D,"center",k.center),ve.setValue(D,"modelViewMatrix",k.modelViewMatrix),ve.setValue(D,"normalMatrix",k.normalMatrix),ve.setValue(D,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const je=H.uniformsGroups;for(let rn=0,Lo=je.length;rn<Lo;rn++){const zi=je[rn];Ot.update(zi,hn),Ot.bind(zi,hn)}}return hn}function _f(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function xf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,F,B){const H=_t.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_t.get(y.texture).__webglTexture=F,_t.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const B=_t.get(y);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0};const vf=D.createFramebuffer();this.setRenderTarget=function(y,F=0,B=0){I=y,A=F,w=B;let H=!0,k=null,tt=!1,lt=!1;if(y){const dt=_t.get(y);if(dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(y);else if(dt.__hasExternalTextures)Gt.rebindTextures(y,_t.get(y.texture).__webglTexture,_t.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Tt=y.depthTexture;if(dt.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(y.width!==Tt.image.width||y.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(y)}}const Pt=y.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(lt=!0);const Ut=_t.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?k=Ut[F][B]:k=Ut[F],tt=!0):y.samples>0&&Gt.useMultisampledRTT(y)===!1?k=_t.get(y).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[B]:k=Ut,R.copy(y.viewport),N.copy(y.scissor),O=y.scissorTest}else R.copy(yt).multiplyScalar(W).floor(),N.copy(Ht).multiplyScalar(W).floor(),O=Qt;if(B!==0&&(k=vf),gt.bindFramebuffer(D.FRAMEBUFFER,k)&&H&&gt.drawBuffers(y,k),gt.viewport(R),gt.scissor(N),gt.setScissorTest(O),tt){const dt=_t.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,B)}else if(lt){const dt=F;for(let Pt=0;Pt<y.textures.length;Pt++){const Ut=_t.get(y.textures[Pt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,B,dt)}}else if(y!==null&&B!==0){const dt=_t.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(y,F,B,H,k,tt,lt,pt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt){gt.bindFramebuffer(D.FRAMEBUFFER,dt);try{const Pt=y.textures[pt],Ut=Pt.format,Tt=Pt.type;if(!Lt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-H&&B>=0&&B<=y.height-k&&(y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt),D.readPixels(F,B,H,k,St.convert(Ut),St.convert(Tt),tt))}finally{const Pt=I!==null?_t.get(I).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,F,B,H,k,tt,lt,pt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt)if(F>=0&&F<=y.width-H&&B>=0&&B<=y.height-k){gt.bindFramebuffer(D.FRAMEBUFFER,dt);const Pt=y.textures[pt],Ut=Pt.format,Tt=Pt.type;if(!Lt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.bufferData(D.PIXEL_PACK_BUFFER,tt.byteLength,D.STREAM_READ),y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt),D.readPixels(F,B,H,k,St.convert(Ut),St.convert(Tt),0);const ie=I!==null?_t.get(I).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,ie);const Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ep(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,tt),D.deleteBuffer(Yt),D.deleteSync(Me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,B=0){const H=Math.pow(2,-B),k=Math.floor(y.image.width*H),tt=Math.floor(y.image.height*H),lt=F!==null?F.x:0,pt=F!==null?F.y:0;Gt.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,lt,pt,k,tt),gt.unbindTexture()};const yf=D.createFramebuffer(),Mf=D.createFramebuffer();this.copyTextureToTexture=function(y,F,B=null,H=null,k=0,tt=null){tt===null&&(k!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=k,k=0):tt=0);let lt,pt,dt,Pt,Ut,Tt,Yt,ie,Me;const de=y.isCompressedTexture?y.mipmaps[tt]:y.image;if(B!==null)lt=B.max.x-B.min.x,pt=B.max.y-B.min.y,dt=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,Ut=B.min.y,Tt=B.isBox3?B.min.z:0;else{const yn=Math.pow(2,-k);lt=Math.floor(de.width*yn),pt=Math.floor(de.height*yn),y.isDataArrayTexture?dt=de.depth:y.isData3DTexture?dt=Math.floor(de.depth*yn):dt=1,Pt=0,Ut=0,Tt=0}H!==null?(Yt=H.x,ie=H.y,Me=H.z):(Yt=0,ie=0,Me=0);const oe=St.convert(F.format),Ct=St.convert(F.type);let xe;F.isData3DTexture?(Gt.setTexture3D(F,0),xe=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),xe=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const Zt=D.getParameter(D.UNPACK_ROW_LENGTH),hn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),dr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tt);const ve=y.isDataArrayTexture||y.isData3DTexture,vn=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const yn=_t.get(y),je=_t.get(F),rn=_t.get(yn.__renderTarget),Lo=_t.get(je.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let zi=0;zi<dt;zi++)ve&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(y).__webglTexture,k,Tt+zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(F).__webglTexture,tt,Me+zi)),D.blitFramebuffer(Pt,Ut,lt,pt,Yt,ie,lt,pt,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||_t.has(y)){const yn=_t.get(y),je=_t.get(F);gt.bindFramebuffer(D.READ_FRAMEBUFFER,yf),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mf);for(let rn=0;rn<dt;rn++)ve?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yn.__webglTexture,k,Tt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yn.__webglTexture,k),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,tt,Me+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,tt),k!==0?D.blitFramebuffer(Pt,Ut,lt,pt,Yt,ie,lt,pt,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(xe,tt,Yt,ie,Me+rn,Pt,Ut,lt,pt):D.copyTexSubImage2D(xe,tt,Yt,ie,Pt,Ut,lt,pt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(xe,tt,Yt,ie,Me,lt,pt,dt,oe,Ct,de.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,tt,Yt,ie,Me,lt,pt,dt,oe,de.data):D.texSubImage3D(xe,tt,Yt,ie,Me,lt,pt,dt,oe,Ct,de):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,tt,Yt,ie,lt,pt,oe,Ct,de.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,tt,Yt,ie,de.width,de.height,oe,de.data):D.texSubImage2D(D.TEXTURE_2D,tt,Yt,ie,lt,pt,oe,Ct,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,hn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,dr),tt===0&&F.generateMipmaps&&D.generateMipmap(xe),gt.unbindTexture()},this.initRenderTarget=function(y){_t.get(y).__webglFramebuffer===void 0&&Gt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Gt.setTextureCube(y,0):y.isData3DTexture?Gt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Gt.setTexture2DArray(y,0):Gt.setTexture2D(y,0),gt.unbindTexture()},this.resetState=function(){A=0,w=0,I=null,gt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const $r=6,Ce=(n,t,e,i,s,r,o,a,c,l,h)=>({sprite:n,name:t,w:e,h:i,inset:s,mass:r,damage:o,grab:a,throw:c,breakable:l,shards:h}),Ne={hat:Ce("gen_hat.png","котелок",.78,.975,[.03,.97,0,.54],.5,0,6,10,!1),bottle:Ce("gen_bottle.png","бутылка",.62,.82,[.26,.74,0,.96],1,15,6,10,!0,["#3aa860","#e8f6ee","#f7c56d"]),barrel:Ce("gen_barrel.png","бочонок",.7,.82,[.1,.9,0,.96],3,25,7,12,!1),mug:Ce("gen_mug.png","кружка",.56,.7,[.03,.97,0,.97],1,15,6,10,!0,["#ffd23f","#ffffff","#bfe6f2"]),whiskey:Ce("gen_whiskey.png","виски",.5,.82,[.28,.72,0,.97],1,15,6,10,!0,["#d07a2a","#bfe6f2","#f4e3b5"]),stool:Ce("gen_stool.png","табурет",.8,1,[.073,.927,.006,.969],3,25,7,12,!1),spittoon:Ce("gen_spittoon.png","плевательница",.6,.75,[.031,.969,.006,.694],2.5,20,6,11,!1),shaker:Ce("gen_shaker.png","шейкер",.36,.45,[.197,.803,.006,.969],1,12,6,10,!1),eggs:Ce("gen_eggs.png","банка яиц",.5,.62,[.103,.897,.006,.969],1.5,15,6,10,!0,["#ffe680","#bfe6f2","#e8475f"]),plunger:Ce("gen_plunger.png","вантуз",.56,.7,[.211,.789,.006,.969],.8,10,6,10,!1),hydrant:Ce("gen_hydrant.png","гидрант",.72,.9,[.094,.906,.006,.969],5,35,9,16,!1),tire:Ce("gen_tire.png","шина",.72,.9,[.031,.969,.006,.899],3,20,7,12,!1),melon:Ce("gen_melon.png","арбуз",.64,.8,[.031,.969,.006,.821],2.5,20,6,11,!0,["#3aa860","#ff4f6d","#1f1f1f"]),fish:Ce("gen_fish.png","рыба",.72,.9,[.031,.969,.006,.514],1,12,6,10,!1),anvil:Ce("gen_anvil.png","наковальня",.8,1,[.031,.969,.006,.531],7,45,11,18,!1),chicken:Ce("gen_chicken.png","резиновая курица",.5,.62,[.252,.748,.006,.969],.5,3,6,10,!1),bowling:Ce("gen_bowling.png","шар для боулинга",.4,.5,[.031,.969,.006,.75],4,30,8,14,!1),flowerpot:Ce("gen_flowerpot.png","цветочный горшок",.56,.7,[.137,.863,.006,.969],1.5,15,6,10,!0,["#e07a3a","#6b4a32","#ffffff"]),pie:Ce("gen_pie.png","кремовый пирог",.56,.7,[.031,.969,.006,.577],.8,10,6,10,!0,["#fff3d6","#ff4f6d","#f1c27d"])},Jx=Object.keys(Ne),yd={mole:{w:1.3,h:1.625,inset:[.1,.9,.006,.66]},granny:{w:1.3,h:1.625,inset:[.165,.835,.006,.81]},kitten:{w:.9,h:1.125,inset:[.113,.887,.006,.7]},pigeon:{w:.9,h:1.125,inset:[.151,.849,.006,.69]},drunk:{w:1.4,h:1.75,inset:[.2,.8,.006,.85]},bartender:{w:1.52,h:1.9,inset:[.22,.78,.03,.78]}},Md={rat:{w:1.8,h:2.25,inset:[.17,.83,.006,.63]},gang:{w:1.8,h:2.25,inset:[.134,.866,.006,.69]},kid:{w:1.8,h:2.25,inset:[.25,.75,.006,.73]}},Sd=120,gc=.6,Qx={mole:["ОЙ! МОЯ КАСКА!","ХУЛИГАН!","Я ЖЕ ПОД ЗЕМЛЁЙ ЖИВУ!"],granny:["ХАМ! ПОЛИЦИЯ!","ВОТ Я ТЕБЕ ЗОНТИКОМ!","В МОЁ ВРЕМЯ ТАК НЕ БИЛИ!"],kitten:["ПФФФ! МЯУ!!","ШШШ! НАХАЛ!","МЯ-А-АУ?!"],pigeon:["ПИСЬМА ПОМЯЛ!","ЖАЛОБА ПОЧТОЙ!","КУРЛЫ-ХАМ!"],drunk:["ЧЕГО-О?! ИК!","КТО ТУТ ДЕРЁТСЯ?! ИК!","Я НЕ СПЛЮ! ИК!"],bartender:["ПОСУДУ НЕ БЕЙ!","В МОЁМ БАРЕ НЕ ДРАТЬСЯ!","ЗА СТОЙКУ НЕ ЗАХОДИ!"]},tn={period:6.5,rise:[2.2,2.5],dig:[5.6,5.9],depth:1.15,hittable:.35};function tv(n,t){const e=Math.floor(n/tn.period),i=n-e*tn.period,s=i<tn.rise[0]||i>tn.dig[1]?0:i<tn.rise[1]?(i-tn.rise[0])/(tn.rise[1]-tn.rise[0]):i<tn.dig[0]?1:1-(i-tn.dig[0])/(tn.dig[1]-tn.dig[0]);return{hole:(e%t+t)%t,rise:s,lantern:e%2===1,look:Math.sin(i*2.4)>0?1:-1}}const _c=n=>n*n*(3-2*n);function ev(n,t,e,i){const s=(n/i%1+1)%1,r=.2;return s<r/2?{x:t,walking:!1,facing:1}:s<.5-r/2?{x:t+(e-t)*_c((s-r/2)/(.5-r)),walking:!0,facing:e>=t?1:-1}:s<.5+r/2?{x:e,walking:!1,facing:-1}:{x:e+(t-e)*_c((s-.5-r/2)/(.5-r)),walking:!0,facing:e>=t?-1:1}}function qc(n,t,e=!0){if(n.who==="mole"&&n.spots?.length){const s=tv(e?t:tn.rise[1]+.5,n.spots.length),r=n.spots[s.hole];return{x:r.x,y:n.y-tn.depth*(1-s.rise),z:r.z,rise:s.rise,walking:!1,facing:s.look,lantern:s.lantern}}if(n.x0===n.x1||!e)return{x:n.x0,y:n.y,z:n.z,rise:1,walking:!1,facing:1,lantern:!1};const i=ev(t,n.x0,n.x1,n.period);return{x:i.x,y:n.y,z:n.z,rise:1,walking:i.walking,facing:i.facing,lantern:!1}}const Ln={appear:.45,attack:2.5,strike:2.85,every:6.5,first:4,depth:5.6},nv={rat:{what:"stamina",line:"КРЫСА СПЁРЛА СИЛЫ! −35"},gang:{what:"splat",line:"ПЛЮХ! ГОЛУБЬ ЗАЛЯПАЛ ЭКРАН!"},kid:{what:"heart",line:"ЩЁЛК! ИЗ РОГАТКИ В ЛОБ! −♥"}},iv=35;function sv(n,t,e=!0){const i=e?_c(Math.min(1,t/Ln.appear)):1;return n.from==="manhole"?{x:n.x,y:-1.3*(1-i),z:n.z}:{x:n.x+n.side*1.8*(1-i),y:0,z:n.z}}const Ws=(n,t,e,i,s,r,o,a)=>({id:n,kind:t,min:{x:e-r/2,y:i-o/2,z:s-a/2},max:{x:e+r/2,y:i+o/2,z:s+a/2}}),$e={enemy:{w:1.52,h:1.9,inset:[.2,.82,.03,.95]},dog:{w:1.1,h:1.375,inset:[.14,.9,.03,.95]},...Ne},Eo={cat:$e.enemy.inset,walrus:[.08,.92,.03,.93],bulldog:[.14,.86,.03,.75],weasel:[.22,.78,.03,.78]},rv=.82,nn=(n,t,e,i,s,r,o,a,c,l)=>({id:n,look:t,layer:e,color:l,min:{x:i-o/2,y:s,z:r-c/2},max:{x:i+o/2,y:s+a,z:r+c/2}});function Pu(n,t,e,i,s,r,o){const a=[];let l=0,h=0;const d=(u,f,g,_)=>{f-u>.01&&_-g>.01&&a.push({id:`${n}-${h++}`,look:"wall",layer:"background",color:o,min:{x:u,y:g,z:t-.3/2},max:{x:f,y:_,z:t+.3/2}})};for(const u of r){d(e,i,l,u.sill);let f=e;for(const g of u.xs)d(f,g-u.w/2,u.sill,u.sill+u.h),f=g+u.w/2,a.push({id:`${n}-room-${h++}`,look:"interior",layer:"background",color:"#33403f",min:{x:g-u.w/2-.5,y:u.sill-1.2,z:t-1.35},max:{x:g+u.w/2+.5,y:u.sill+u.h+.6,z:t-1.2}});d(f,i,u.sill,u.sill+u.h),l=u.sill+u.h}return d(e,i,l,s),a}function av(n,t,e,i,s,r){const o=[];for(let a=e,c=0;a+.26<=i+1e-6;a+=.36,c++)o.push(nn(`${n}-p${c}`,"plank","midground",a+.13,0,t,.26,s-c%2*.08,.07,r));return o.push(nn(`${n}-rail`,"rail","midground",(e+i)/2,s*.62,t-.07,i-e,.12,.07,"#6e4d36")),o}const bd=(n,t)=>({...n,min:{...n.min,x:n.min.x+t},max:{...n.max,x:n.max.x+t}}),Ed=(n,t)=>({...n,x:n.x+t,hideX:n.hideX+t}),oi=-8,ai=8,wd={covers:[nn("barrel-a","barrel","foreground",-2.75,0,3,.92,1.15,.92,"#c83c32"),nn("barrel-b","barrel","foreground",-1.92,0,3.35,.8,.98,.8,"#2f6f73"),nn("crate-a","crate","foreground",2.9,0,3.05,1.15,1.15,1.1,"#c9944f"),nn("crate-b","crate","foreground",3.05,1.15,3.05,.72,.72,.72,"#d9a862"),...av("fence",-1.6,-4.6,4.6,1.3,"#a8754c"),...Pu("block",-9,-13,8,9,[{sill:1.7,h:1.65,w:1.7,xs:[-4.2,0,4.2]},{sill:4.6,h:1.5,w:1.5,xs:[-6.5,-2.1,2.1,6.5]}],"#c9c3ae")],slots:[{x:-2.45,y:0,z:2.25,layer:"foreground",hideX:-2.45,hideY:-1.2},{x:-2,y:0,z:-2.35,layer:"midground",hideX:-2,hideY:-1.05},{x:4.2,y:.72,z:-9.5,layer:"background",hideX:4.2,hideY:-.35},{x:1.95,y:0,z:2.35,layer:"foreground",hideX:2.9,hideY:-.85},{x:.95,y:0,z:-2.35,layer:"midground",hideX:.95,hideY:-1.05},{x:-4.2,y:.72,z:-9.5,layer:"background",hideX:-4.2,hideY:-.35}]},Td={covers:[nn("dumpster","dumpster","foreground",-2.6,0,3,2,1.22,1.1,"#3f7b55"),nn("pallets","pallet","foreground",2.95,0,3.15,1.3,1.3,1.1,"#b98a52"),nn("van","van","midground",-2.1,.25,-2.6,3.4,1.85,1.7,"#e9e2cd"),nn("barrier","barrier","midground",2.55,0,-1.9,2.5,1.02,.55,"#b8b7ac"),...Pu("shop",-11,-7,7,9,[{sill:1.3,h:1.6,w:2,xs:[-2.8,2.8]},{sill:4.3,h:1.6,w:1.6,xs:[0]}],"#d58f86")],slots:[{x:2.45,y:0,z:2.45,layer:"foreground",hideX:3.15,hideY:-1.1},{x:-2.6,y:0,z:2.15,layer:"foreground",hideX:-2.6,hideY:-1.15},{x:0,y:3.45,z:-11.5,layer:"background",hideX:0,hideY:2.25},{x:.25,y:0,z:-3.3,layer:"midground",hideX:-1.05,hideY:0},{x:2.8,y:.45,z:-11.5,layer:"background",hideX:2.8,hideY:-.75},{x:2.9,y:0,z:-2.55,layer:"midground",hideX:2.9,hideY:-1},{x:-2.8,y:.45,z:-11.5,layer:"background",hideX:-2.8,hideY:-.75}]},ov={name:"БАР «ДЛИННЫЕ РУКИ»",look:"bar",pan:0,goal:9,deadline:5.2,maxAlive:3,covers:[nn("piano","piano","foreground",-2.75,0,3,1.9,1.3,.75,"#3b2c24"),nn("table","table","foreground",2.95,0,3.1,1.3,1.05,1.1,"#ece6d2"),nn("counter","counter","midground",.3,0,-2.4,6.4,1.15,.8,"#6b4a32"),nn("shelves","shelves","background",-.4,0,-6.4,5.2,2.9,.5,"#2e241c"),nn("doorwall","wall","background",6.7,0,-7.4,2.6,3.4,.3,"#4a3f36")],slots:[{x:-2.55,y:.34,z:2.2,layer:"foreground",hideX:-2.55,hideY:-1.25,skin:"walrus"},{x:-1.1,y:.3,z:-3.15,layer:"midground",hideX:-1.1,hideY:-.9,skin:"bulldog"},{x:2.55,y:0,z:2.3,layer:"foreground",hideX:3,hideY:-1.15,skin:"walrus"},{x:4.6,y:0,z:-7.85,layer:"background",hideX:6.7,hideY:0,skin:"bulldog"},{x:1.9,y:.3,z:-3.15,layer:"midground",hideX:1.9,hideY:-.9,skin:"walrus"}],order:[0,1,2,3,4],dogs:[{x:.2,y:0,z:-.7}],props:[{kind:"mug",x:-3.25,y:1.3,z:3},{kind:"whiskey",x:2.6,y:1.05,z:3.05},{kind:"eggs",x:3.3,y:1.05,z:3.25},{kind:"mug",x:-2.3,y:1.15,z:-2.12},{kind:"shaker",x:-1.5,y:1.15,z:-2.12},{kind:"whiskey",x:3.05,y:1.15,z:-2.12},{kind:"stool",x:-.95,y:0,z:3.9},{kind:"spittoon",x:1.95,y:0,z:4},{kind:"plunger",x:-1.6,y:0,z:1.1},{kind:"mug",x:.5,y:0,z:1.05},{kind:"whiskey",x:-4.4,y:0,z:1.5},{kind:"stool",x:3.55,y:0,z:.35},{kind:"eggs",x:-3.3,y:0,z:-.3}],gags:[{id:"piano",kind:"piano"},Ws("gag-cuckoo","cuckoo",6.1,2.6,-7.12,.66,.82,.12),Ws("gag-lamp-0","lamp",-3,5.7,-3.2,1.1,.6,1.1),Ws("gag-lamp-1","lamp",2.5,5.7,-3.2,1.1,.6,1.1)],hat:{x:.95,y:.78,z:3.45},landing:{cover:"counter",band:.4},friends:[{who:"mole",x0:0,x1:0,y:0,z:0,period:0,spots:[{x:2.3,z:-1.3},{x:.1,z:1.7},{x:-1.25,z:-1.3},{x:-.75,z:2.6},{x:3.7,z:-.9}]},{who:"kitten",x0:-2.5,x1:2.75,y:1.15,z:-2.25,period:17},{who:"drunk",x0:4.75,x1:4.75,y:0,z:1.75,period:0},{who:"bartender",x0:.3,x1:.3,y:.3,z:-3.15,period:0}]},lv={name:"УЛИЦА: ДВОР И ПЕРЕУЛОК",look:"street",pan:8,goal:22,deadline:5.4,maxAlive:5,covers:[...wd.covers.map(n=>bd(n,oi)),...Td.covers.map(n=>bd(n,ai))],slots:[...wd.slots.map(n=>Ed(n,oi)),...Td.slots.map(n=>Ed(n,ai))],order:[0,6,4,9,2,7,3,11,1,8,5,12,10],dogs:[{x:.45+oi,y:0,z:-.85},{x:2.3+ai,y:0,z:-1.25}],gags:[Ws("gag-bell-0","bell",ai-3.5,5.75,-5,1,.7,.8),Ws("gag-bell-1","bell",ai+3.5,5.75,-5,1,.7,.8),Ws("gag-laundry","laundry",oi,3.85,-4.5,12,1.2,.2)],props:[{kind:"bottle",x:-8.6,y:0,z:3.8},{kind:"barrel",x:-12.7,y:0,z:3.6},{kind:"melon",x:-7.2,y:0,z:1.2},{kind:"fish",x:-4.95,y:1.87,z:3.05},{kind:"flowerpot",x:-10.75,y:1.15,z:3},{kind:"pie",x:-9.92,y:.98,z:3.35},{kind:"chicken",x:-6.1,y:0,z:.4},{kind:"tire",x:-13.6,y:0,z:1},{kind:"bowling",x:-3.1,y:0,z:3.9},{kind:"bottle",x:-11.6,y:0,z:.3},{kind:"hydrant",x:.6,y:0,z:2.7},{kind:"bottle",x:-1.1,y:0,z:1},{kind:"anvil",x:2.3,y:0,z:3.9},{kind:"barrel",x:3.4,y:0,z:3.6},{kind:"bottle",x:4.9,y:1.22,z:3},{kind:"melon",x:7.7,y:0,z:1},{kind:"fish",x:10.8,y:1.3,z:3.15},{kind:"pie",x:9,y:0,z:3.9},{kind:"tire",x:12.7,y:0,z:3.5},{kind:"flowerpot",x:10,y:1.02,z:-1.9},{kind:"chicken",x:8.1,y:0,z:-.2},{kind:"bowling",x:13.7,y:0,z:1.4},{kind:"bottle",x:14.3,y:0,z:3.7}],friends:[{who:"mole",x0:0,x1:0,y:0,z:0,period:0,spots:[{x:oi-1.6,z:-.95},{x:ai+.4,z:-1},{x:oi+2,z:4.4},{x:ai-2.4,z:4.3},{x:oi+.95,z:-.95},{x:ai+2.9,z:-1.2}]},{who:"granny",x0:-14,x1:14,y:0,z:.55,period:56},{who:"pigeon",x0:3.6,x1:13.2,y:0,z:1.75,period:19}],thugs:!0},pe={1:ov,2:lv},Kr=2,eo=(n,t)=>{const e=pe[n]?.pan??0;return Math.max(-e,Math.min(e,t))};function ho(n,t,e){const i=pe[n],s=i?.landing;if(!s||t!==s.cover||!e)return!1;const r=i.covers.find(o=>o.id===s.cover);return r?e.y>=r.max.y-s.band&&e.x>=r.min.x&&e.x<=r.max.x:!1}const Yc=.32,xc=[{at:1.35,len:.8},{at:3.3,len:.75}],Js=.9,Du=n=>1-(1-n)**3;function cv(n,t=1/0,e=!0){if(!e)return 1;let i=Du(Math.min(1,n/Yc));for(const s of xc)n>s.at&&n<s.at+s.len&&s.at+s.len<t-Js&&(i*=1-.62*Math.sin(Math.PI*(n-s.at)/s.len));return i}function $c(n,t=!0){if(!t)return{dx:0,walking:!1,facing:1};const e=9,i=n%e,s=-.7,r=.7,o=a=>a*a*(3-2*a);return i<3.5?{dx:s,walking:!1,facing:1}:i<4.5?{dx:s+(r-s)*o(i-3.5),walking:!0,facing:1}:i<8?{dx:r,walking:!1,facing:-1}:{dx:r+(s-r)*o(i-8),walking:!0,facing:-1}}const pn={period:23,start:15,up:1.4,hold:2.2,down:1.4,height:1.6};function Iu(n,t=!0){if(!t)return 0;const e=n%pn.period-pn.start;if(e<0)return 0;const i=r=>r*r*(3-2*r);if(e<pn.up)return pn.height*i(e/pn.up);if(e<pn.up+pn.hold)return pn.height;const s=e-pn.up-pn.hold;return s<pn.down?pn.height*(1-i(s/pn.down)):0}function Un(n,t,e=!0){if(t.kind==="dog")return{x:t.x+$c(t.age,e).dx,y:t.y+Iu(t.age,e),z:t.z??0};if(t.kind==="friend"){const r=pe[n].friends[t.plan??0];if(r)return qc(r,t.age,e)}if(t.kind==="thug")return sv({x:t.x,z:t.z??0,side:t.side??1,from:t.from??"edge"},t.age,e);const i=t.slot===void 0?void 0:pe[n].slots[t.slot];if(!i)return{x:t.x,y:t.y,z:t.z??0};const s=t.antic||t.blind?e?Du(Math.min(1,t.age/Yc)):1:cv(t.age,t.deadline,e);return{x:i.hideX+(i.x-i.hideX)*s,y:i.hideY+(i.y-i.hideY)*s,z:i.z}}function wo(n,t){return n==="friend"&&t&&t in yd?yd[t]:n==="thug"&&t&&t in Md?Md[t]:$e[n]??$e.enemy}const hv=1.2;function dv(n,t,e,i){const s=wo(n,i),[r,o,a,c]=e?Eo[e]:s.inset,l=n==="enemy"||n==="thug"?hv:1,h=t.x-s.w/2+s.w*(r+o)/2,d=t.y+s.h*(a+c)/2,u=s.w*(o-r)/2*l,f=s.h*(c-a)/2*l;return{min:{x:h-u,y:d-f,z:t.z-.04},max:{x:h+u,y:d+f,z:t.z+.04}}}function uv(n,t,e=!0,i=[]){const s=pe[n].covers.map(r=>({id:r.id,kind:"cover",min:r.min,max:r.max}));for(const r of pe[n].gags)r.min&&r.max&&s.push({id:r.id,kind:"cover",min:r.min,max:r.max});for(const r of t){if(r.kind==="friend"&&r.who==="mole"){const a=pe[n].friends[r.plan??0];if(a&&qc(a,r.age,e).rise<tn.hittable)continue}const o=dv(r.kind,Un(n,r,e),r.kind==="enemy"?r.skin:void 0,r.who);r.kind==="dog"&&$c(r.age,e).walking&&(o.max.y=o.min.y+$e.dog.h*(rv-$e.dog.inset[2])),s.push({id:r.id,kind:r.kind==="enemy"||r.kind==="dog"||r.kind==="friend"||r.kind==="thug"?r.kind:"prop",...o})}return s.concat(i)}function Lu(n,t,e=0){const s=n/Math.max(1,t),r=Math.atan(Math.tan(50*Math.PI/360)*s),o=Math.max(9.5,3+3.1/Math.tan(r));return{fov:50,position:{x:e,y:2.3+(o-9.5)*.12,z:o},look:{x:e,y:1.35+(o-9.5)*.1,z:-3}}}const uo=n=>Math.min(1,Math.max(0,n)),zs=n=>uo(n)**2*(3-2*uo(n));function fv(n="cat",t,e,i,s,r){if(!r)return{stretch:0,lean:0,reach:0,hurt:!1};const o=n==="bulldog",c=e*(n==="walrus"?3.8:o?5:6.4),l=Math.sin(c),h=uo(t/(Yc+.18)),d=Math.sin(h*Math.PI*2)*(1-h),u=zs(i/.65),f=zs((i-.84)/.16),g=uo(s/(o?.43:.34)),_=Math.cos(2.6*Math.PI*g)*(1-g)**2,m=(1-u)*(1-Math.abs(_));return{stretch:.024*l*m+.13*d-.064*u+.1*f-.15*_,lean:.036*Math.sin(c*.5)*m+.08*u-.14*f+.125*_,reach:(.034*Math.cos(c+.6)+.048*l)*m+.09*u-.18*f-.15*_,hurt:s<.22}}function pv(n,t="cat",e,i){const{position:s,uv:r}=n.attributes,{width:o,height:a}=n.parameters;for(let c=0;c<s.count;c++){const l=r.getX(c),h=r.getY(c),u=zs(t==="walrus"?(l-.5)*3:(.5-l)*3)*zs((h-.32)*4),f=zs((h-.12)/.8);s.setXY(c,(l-.5)*o+e*f+u*i*.35,h*a+u*i)}s.needsUpdate=!0}class Uu{constructor(t,e){this.make=t,this.capacity=e}make;capacity;live=[];spare=[];get(){if(this.live.length>=this.capacity){const e=this.live.shift();return this.live.push(e),e}const t=this.spare.pop()??this.make();return this.live.push(t),t}release(t){const[e]=this.live.splice(t,1);e&&this.spare.push(e)}sweep(t){for(let e=this.live.length-1;e>=0;e--)t(this.live[e])||this.release(e)}clear(){this.spare.push(...this.live),this.live.length=0}get allocated(){return this.live.length+this.spare.length}}const gl=26,mv=.9;function Nu(n,t,e,i){let s=0,r=1/0;for(const o of["x","y","z"]){if(Math.abs(t[o])<1e-9){if(n[o]<e[o]||n[o]>i[o])return null;continue}let a=(e[o]-n[o])/t[o],c=(i[o]-n[o])/t[o];if(a>c&&([a,c]=[c,a]),s=Math.max(s,a),r=Math.min(r,c),s>r)return null}return s}const Fu=n=>{const t=Math.hypot(n.x,n.y,n.z)||1;return{x:n.x/t,y:n.y/t,z:n.z/t}},Oa=(n,t,e)=>({x:n.x+t.x*e,y:n.y+t.y*e,z:n.z+t.z*e});function To(n,t,e,i="punch"){const s=Fu(t);let r=null;for(const c of e){let l=c.min,h=c.max;if(i==="grab"&&c.kind==="prop"){const u=(l.x+h.x)/2,f=(l.y+h.y)/2,g=(h.x-l.x)/2*1.8,_=(h.y-l.y)/2*1.8;l={x:u-g,y:f-_,z:l.z-.25},h={x:u+g,y:f+_,z:h.z+.25}}const d=Nu(n,s,l,h);d!==null&&d<=gl*2&&(!r||d<r.distance)&&(r={kind:c.kind,id:c.id,point:Oa(n,s,d),distance:d})}if(i==="grab"&&r?.kind!=="prop"){const c=r?r.point:(()=>{const h=s.y<-1e-6?-n.y/s.y:1/0;return Oa(n,s,Math.min(h,gl))})();let l=null;for(const h of e){if(h.kind!=="prop")continue;const d={x:(h.min.x+h.max.x)/2,y:(h.min.y+h.max.y)/2,z:(h.min.z+h.max.z)/2},u={x:d.x-n.x,y:d.y-n.y,z:d.z-n.z},f=u.x*s.x+u.y*s.y+u.z*s.z;if(f<=0)continue;const g=Oa(n,s,f),_=Math.hypot(d.x-g.x,d.y-g.y,d.z-g.z),m=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),p=Math.min(_,m);p<=mv&&(!l||p<l.dist)&&(l={h,dist:p,center:d,proj:f})}if(l)return{kind:"prop",id:l.h.id,point:l.center,distance:l.proj}}if(r)return r;const o=s.y<-1e-6?-n.y/s.y:1/0,a=Math.min(o,gl);return{kind:"whiff",point:Oa(n,s,a),distance:a}}const ku=-9.5;function gv(n,t){const e=22/Math.sqrt(Math.max(.5,Ne[n].mass));return Math.max(.3,Math.min(1,t/e))}const zu={above:2.4,hang:.16},Ba={radius:.2,minSpeed:6.5,friction:.3,stop:.9};function _v(n,t,e,i){const s=t==="anvil"?{...i,y:i.y+zu.above,z:i.z-.04}:i,r={x:s.x-e.x,y:s.y-e.y,z:s.z-e.z},o=gv(t,Math.hypot(r.x,r.y,r.z)),a={x:r.x/o,y:r.y/o-.5*ku*o,z:r.z/o},c={id:n,kind:t,pos:{...e},vel:a,age:0,angle:0,spin:(s.x>=e.x?-1:1)*11/Math.sqrt(Ne[t].mass),struck:!1};return t==="anvil"&&(c.drop=o),t==="bowling"&&(c.hits=[]),c}const _l=new Set(["enemy","dog","friend","thug"]),xv=(n,t)=>n.x>t.min.x&&n.x<t.max.x&&n.y>t.min.y&&n.y<t.max.y&&n.z>t.min.z&&n.z<t.max.z,Mr=.001;function vv(n,t,e){const i=[];let s=t;for(;s>1e-9;){const r=Math.min(s,.008333333333333333);if(s-=r,n.age+=r,n.angle+=n.spin*r,n.drop!==void 0&&!n.dropped&&n.age>=n.drop){if(n.vel={x:0,y:0,z:0},n.spin=0,n.angle=0,n.age<n.drop+zu.hang)continue;n.dropped=!0,n.vel.y=-3}if(n.rolling){const u=Math.hypot(n.vel.x,n.vel.z),f=Math.max(0,1-Ba.friction*r);if(n.vel.x*=f,n.vel.z*=f,n.spin=-u*2.5,u<Ba.stop)return i.push({type:"rest",point:{x:n.pos.x,y:0,z:n.pos.z},on:"ground"}),i}const o={x:n.pos.x+n.vel.x*r,y:n.pos.y+n.vel.y*r,z:n.pos.z+n.vel.z*r};n.rolling||(n.vel.y+=ku*r);const a={x:o.x-n.pos.x,y:o.y-n.pos.y,z:o.z-n.pos.z},c=Math.hypot(a.x,a.y,a.z),l=Fu(a);let h=null;for(const u of e){if(u.kind==="prop"||xv(n.pos,u)||_l.has(u.kind)&&(n.hits?n.hits.includes(u.id):n.struck))continue;const f=Nu(n.pos,l,u.min,u.max);f!==null&&f<=c&&(!h||f<h.t)&&(h={t:f,hit:u})}const d=o.y<=0&&n.pos.y>0?c*n.pos.y/(n.pos.y-o.y):1/0;if(h&&h.t<=d){const u=h.hit,f={x:n.pos.x+l.x*h.t,y:n.pos.y+l.y*h.t,z:n.pos.z+l.z*h.t};if(_l.has(u.kind)&&n.hits){n.struck=!0,n.hits.push(u.id),i.push({type:"hit",kind:u.kind,id:u.id,point:f}),n.vel.x*=.85,n.vel.z*=.85;continue}if(_l.has(u.kind)){n.struck=!0,i.push({type:"hit",kind:u.kind,id:u.id,point:f}),n.pos={x:f.x,y:f.y,z:u.max.z+.08},n.vel={x:n.vel.x*.12,y:1.6,z:1.4},n.spin*=-.6;continue}if(l.y<0&&f.y>=u.max.y-Mr)return i.push({type:"rest",point:{x:f.x,y:u.max.y,z:Math.min(u.max.z-.06,Math.max(u.min.z+.06,f.z))},on:u.id}),i;n.struck||(n.struck=!0,i.push({type:"hit",kind:u.kind,id:u.id,point:f}));const g=Math.abs(f.z-u.max.z)<Mr?{z:1}:Math.abs(f.z-u.min.z)<Mr?{z:-1}:Math.abs(f.x-u.max.x)<Mr?{x:1}:Math.abs(f.x-u.min.x)<Mr?{x:-1}:{y:-1};n.vel={x:n.vel.x*.25,y:Math.min(n.vel.y,0)*.3,z:n.vel.z*.25},"z"in g?n.vel.z=g.z*Math.max(.6,Math.abs(n.vel.z)):"x"in g?n.vel.x=g.x*Math.max(.6,Math.abs(n.vel.x)):n.vel.y=-Math.abs(n.vel.y),n.pos={x:f.x+("x"in g?g.x*.05:0),y:f.y+("y"in g?g.y*.05:0),z:f.z+("z"in g?g.z*.05:0)},n.spin*=-.5;continue}if(d!==1/0&&n.hits&&!n.rolling){const u=d/Math.max(c,1e-9),f=Math.hypot(n.vel.x,n.vel.z)||1,g=Math.max(Ba.minSpeed,f);n.pos={x:n.pos.x+a.x*u,y:Ba.radius,z:n.pos.z+a.z*u},n.vel={x:n.vel.x/f*g,y:0,z:n.vel.z/f*g},n.rolling=!0;continue}if(d!==1/0){const u=d/Math.max(c,1e-9);return i.push({type:"rest",point:{x:n.pos.x+a.x*u,y:0,z:n.pos.z+a.z*u},on:"ground"}),i}if(n.pos=o,n.age>5)return i.push({type:"rest",point:{x:n.pos.x,y:0,z:n.pos.z},on:"ground"}),i}return i}const Rr=[{who:"ТЫ — БАРМЕНУ",text:"«Спорим, бармен, на триста баксов, что я нассу вон в ту шляпу и не пролью ни капли?»",at:.5,len:3.1},{who:"БАРМЕН-ЛАСКА",text:"«Идёт. Ставлю триста.»",at:3.6,len:1.7}],Us={share:.6,prize:300,perSecond:40},yv=n=>Rr.find(t=>n>=t.at&&n<t.at+t.len)??null,Sr={origin:{x:.5,y:1.12},lag:6.5,arc:.2,segments:26};class Mv{tip;constructor(t={x:.5,y:.8}){this.tip={...t}}update(t,e){const i=1-Math.exp(-t*Sr.lag);return this.tip.x+=(e.x-this.tip.x)*i,this.tip.y+=(e.y-this.tip.y)*i,this.tip}controls(){const t=Sr.origin,e=this.tip,i=e.x-t.x,s=.07*Math.tanh(i*6)+.04,r=Sr.arc+Math.abs(i)*.12;return[{x:t.x+i*.2,y:e.y-r*.9},{x:e.x+s,y:e.y-r*1.15}]}points(t=Sr.segments){const e=Sr.origin,[i,s]=this.controls(),r=this.tip,o=[];for(let a=0;a<=t;a++){const c=a/t,l=1-c,h=l*l*l,d=3*l*l*c,u=3*l*c*c,f=c*c*c;o.push({x:h*e.x+d*i.x+u*s.x+f*r.x,y:h*e.y+d*i.y+u*s.y+f*r.y})}return o}}const Qi={enter:.7,torn:.55,mad:1.7,leave:1.1,read:14,penalty:120},Ad=["ЭЙ, ПОЛЕГЧЕ! Я ТУТ ГЛАШАТАЙ!","ХАМЬЁ! КОТЕЛОК ПОМЯЛ!","ПО ЛИСТОВКЕ БЕЙ, ДУБИНА!","НУ И МАНЕРЫ! ЧИТАЙ ДАЛЬШЕ!"],Sv="ЧЕСТЬ ИМЕЮ!";function bv(n,t){return n===1?[{art:"tall",title:"Как ударить",lines:t?["Веди рукой по экрану. Проведи по задире, чтобы ударить."]:["Наведи курсор на задиру и нажми ЛКМ или ПРОБЕЛ."]},{art:"tag",title:"Как бросить",lines:t?["Проведи по предмету — захват. Отпусти палец над задирой — бросок."]:["Нажми ПКМ или E, чтобы взять предмет. Прицелься и нажми ещё раз для броска."]},{art:"taped",title:"Береги силы",lines:["Промах тоже отнимает силы. Сделай паузу между ударами, чтобы их восстановить."]},{art:"pinned",title:"Не бей своих",lines:["Пёс и другие друзья отмечены сердечком. Заденешь их — потеряешь сердце и очки."]},{art:"wide",title:"Секрет шляпы",lines:[t?"Возьми котелок со стула и отпусти палец над барной стойкой.":"Возьми котелок со стула и брось его на барную стойку."]}]:[{art:"wide",title:"УЛИЦА",lines:[t?"Веди палец к краю экрана, чтобы осмотреть улицу.":"Стрелки или A и D двигают камеру. Можно держать курсор у края экрана."]},{art:"tag",title:"ПОЛОСКИ ЗДОРОВЬЯ",lines:["Один удар снимает одно деление. Тяжёлый предмет может сразу сбить задиру с ног."]},{art:"pinned",title:"ШПАНА",lines:["Крыса, голубь и мальчишка нападают вблизи. Бей сразу, хватит одного удара!"]},{art:"taped",title:"Не бей своих",lines:["Бабушка, почтовый голубь, крот и пёс — друзья. Ищи сердечко над головой."]}]}class Ev{constructor(t,e,i=!1){this.level=t,this.flyers=e,this.reduced=i,i&&(this.phase="show")}level;flyers;reduced;index=0;phase="enter";t=0;offences=0;line="";get flyer(){return this.flyers[this.index]??null}get done(){return this.phase==="done"}get live(){return this.phase==="show"||this.phase==="mad"}tick(t){this.done||(this.t+=t,this.phase==="enter"&&this.t>=Qi.enter?this.go("show"):this.phase==="show"&&this.t>=Qi.read?this.next():this.phase==="torn"&&this.t>=Qi.torn?this.next():this.phase==="mad"&&this.t>=Qi.mad?this.go("show"):this.phase==="leave"&&this.t>=Qi.leave&&this.go("done"))}tear(){return this.phase!=="show"?!1:(this.reduced?this.next():this.go("torn"),!0)}offend(){return this.phase!=="show"?!1:(this.line=Ad[this.offences++%Ad.length],this.go("mad"),!0)}skip(){this.phase!=="leave"&&!this.done&&this.go(this.reduced?"done":"leave")}next(){this.index++,this.go(this.index>=this.flyers.length?this.reduced?"done":"leave":"show")}go(t){this.phase=t,this.t=0}}const Rn={start:.45,len:2.6,kinds:["dance","sandwich","selfie"],bonus:2},Pe={pie:{blind:3},plunger:{stun:2},chicken:{combo:2,bonus:100},seeds:{radius:3.2,damage:5,max:3},geyser:{radius:2.4,life:4.5,damage:10,stagger:1.5}},Cr={first:9,every:13,warn:1.9,radius:1.3},wv={3:"ОГО!",5:"ВОТ ЭТО ДА!",8:"МАМА!",12:"ЧУДЕСА НА ВИРАЖАХ!"},Tv=n=>["spin","stars","birds"][n%3],$i={intro:Rr[Rr.length-1].at+Rr[Rr.length-1].len,length:6,soakRate:1.9,dogCooldown:1.5},Ou="long-arms.progress.v2",Av="long-arms.progress.v1",Bu=()=>({version:2,unlocked:2,best:0});function Rv(n){try{const t=JSON.parse(n??"null"),e=Number.isFinite(t?.best)&&t.best>=0?Math.floor(t.best):-1;if(t?.version===2&&Number.isInteger(t.unlocked)&&t.unlocked>=1&&t.unlocked<=Kr&&e>=0)return{version:2,unlocked:t.unlocked,best:e};if(t?.version===1&&Number.isInteger(t.unlocked)&&t.unlocked>=1&&t.unlocked<=3&&e>=0)return{version:2,unlocked:t.unlocked>=2?2:1,best:e}}catch{}return Bu()}const Hu=n=>{const t=n(Ou);return Rv(t??n(Av))};function Cv(n){return n.won&&n.level<Kr&&n.progress.unlocked>n.level?[{id:"next",label:"СЛЕДУЮЩИЙ УРОВЕНЬ",primary:!0},{id:"retry",label:"ЕЩЁ РАЗ",primary:!1},{id:"select",label:"ВЫБОР УРОВНЯ",primary:!1}]:n.won?[{id:"menu",label:"В МЕНЮ",primary:!0},{id:"retry",label:"ЕЩЁ РАЗ",primary:!1}]:[{id:"retry",label:"ЕЩЁ РАЗ",primary:!0},{id:"select",label:"ВЫБОР УРОВНЯ",primary:!1}]}const Pv=(n,t,e)=>n==="punch"?24:t?e?Ne[e].throw:10:$r,Dv=10,Iv={cat:30,walrus:30,bulldog:40,weasel:20},Lv={1:29.4,2:21};function Uv(n,t){return 1}const Ha=n=>n>1.5?"foreground":n>-5?"midground":"background";class Nv{constructor(t=Bu(),e=()=>{}){this.save=e,this.progress=t}save;mode="menu";level=1;hp=5;stamina=100;score=0;combo=0;elapsed=0;held=null;ult={phase:"none",t:0,meter:0,hat:0};dogSoak=0;dogLeft=!1;hatRest=null;actors=[];events=[];flights=[];riffs=0;laundry=5;progress;won=!1;defeated=0;spawned=0;spawnClock=0;nextId=1;message="Двор ждёт своих героев";cam={x:0,z:9.5,half:2.6};thugClock=0;thugs=0;geysers=[];hazards=[];hazardClock=0;hazardCount=0;briefings=!1;briefing=null;briefed=new Set;touch=!1;reduced=!1;get layout(){return pe[this.level]}get openingTip(){return this.layout.look==="bar"?"Бей задир, когда они выглянут!":this.touch?"Веди палец к краю экрана.":"Нажимай A и D, чтобы осмотреть улицу."}get goal(){return this.layout.goal}start(t){if(!Number.isInteger(t)||t<1||t>Kr)return!1;this.level=t,this.hp=5,this.stamina=100,this.score=0,this.combo=0,this.elapsed=0,this.held=null,this.actors=[],this.events=[],this.flights=[],this.riffs=0,this.laundry=5,this.won=!1,this.defeated=0,this.spawned=0,this.spawnClock=0,this.nextId=1,this.thugClock=0,this.thugs=0,this.geysers=[],this.hazards=[],this.hazardClock=0,this.hazardCount=0,this.mode="play",this.message=this.openingTip,this.ult={phase:"none",t:0,meter:0,hat:0},this.dogSoak=0,this.dogLeft=!1,this.hatRest=null;for(const e of this.layout.props)this.actors.push({id:this.nextId++,kind:e.kind,x:e.x,y:e.y,z:e.z,layer:Ha(e.z),age:0,deadline:1/0});return this.layout.friends.forEach((e,i)=>this.actors.push({id:this.nextId++,kind:"friend",who:e.who,plan:i,x:e.x0,y:e.y,z:e.z,layer:Ha(e.z),age:0,deadline:1/0})),this.briefing=null,this.briefings&&!this.briefed.has(t)?(this.briefed.add(t),this.briefing=new Ev(t,bv(t,this.touch),this.reduced),this.message="Читай листовки или нажми «Пропустить»."):this.spawn(),this.placeHat(),!0}endBriefing(){this.briefing=null,this.message=this.openingTip,this.spawn()}skipBriefing(){this.briefing&&(this.briefing.skip(),this.briefing.done&&this.endBriefing())}briefPunch(t){const e=this.briefing;return!e||this.mode!=="play"?null:t==="flyer"&&e.tear()?(this.events.push({type:"tear",id:0,combo:this.combo,amount:e.index}),this.message="ТРЕСЬ! Следующая листовка.",e.done&&this.endBriefing(),"tear"):t==="herald"?e.offend()?(this.score=Math.max(0,this.score-Qi.penalty),this.hp=Math.max(0,this.hp-1),this.combo=0,this.events.push({type:"offend",id:0,combo:0,who:"herald",text:e.line}),this.message=`${e.line} −${Qi.penalty} очков и −1 сердце.`,this.hp||this.finish(!1),"protected"):(this.message="Он и так обижен! Оставь в покое.","miss"):(this.message="Бей по листовке — будет следующая.","miss")}get ultActive(){return this.ult.phase==="intro"||this.ult.phase==="pour"}placeHat(){const t=this.layout.hat;!t||this.ult.phase!=="none"||this.held==="hat"||this.actors.some(e=>e.kind==="hat")||this.flights.some(e=>e.kind==="hat")||this.actors.push({id:this.nextId++,kind:"hat",...t,layer:"foreground",age:0,deadline:1/0})}soak(t,e){if(this.mode!=="play"||this.ult.phase!=="pour")return null;const i=typeof t.id=="number"?this.actors.find(s=>s.id===t.id):void 0;return i?i.kind==="dog"?this.dogSoak>0||i.mad?null:(this.dogSoak=$i.dogCooldown,this.dogHit(i),"dog"):i.kind==="friend"?i.mad?null:(this.friendHit(i),"dog"):i.kind!=="enemy"?null:(i.wet=Math.min(1,(i.wet??0)+e*$i.soakRate),i.wet<1?(this.message="ФУ-У-У! Задиры в ужасе.","soak"):(this.actors=this.actors.filter(s=>s.id!==i.id),this.combo++,this.defeated++,this.score+=120+Math.min(this.combo-1,9)*25,this.events.push({type:"ko",id:i.id,combo:this.combo}),this.message="Смыло!",this.defeated>=this.goal&&this.finish(!0),"ko")):null}gag(t,e){const i=this.layout.gags.find(r=>r.id===t);if(!i)return!1;const s={type:"gag",id:0,combo:this.combo,gag:i.kind,gagId:i.id,point:e};if(i.kind==="piano")s.amount=this.riffs++,this.message="ТРЫНЬ! Пианино само заиграло рэгтайм.";else if(i.kind==="cuckoo")this.message="КУ-КУ! Кукушка высунулась и обозвала тебя.";else if(i.kind==="lamp")this.message="Лампа раскачалась — свет мигает!";else if(i.kind==="bell")this.message="ДЗИИНЬ! Фонарь звенит, как колокол.";else if(i.kind==="laundry"){if(this.laundry<=0)return this.message="Верёвка пуста — всё бельё уже на задирах.",!0;this.laundry--;const r=e?.x??(i.min.x+i.max.x)/2,o=this.actors.filter(a=>a.kind==="enemy"&&a.age>.3&&a.x>i.min.x-1&&a.x<i.max.x+1).sort((a,c)=>Math.abs(a.x-r)-Math.abs(c.x-r))[0];if(o)return s.id=o.id,this.events.push(s),this.hurt(o,10),this.message="Трусы на голову! Задира ослеп.",!0;this.message="Бельё шлёпнулось в пыль. Мимо!"}return this.events.push(s),!0}pourInHat(t){if(this.mode!=="play"||this.ult.phase!=="pour")return!1;const e=Math.floor(this.ult.hat*Us.perSecond);return this.ult.hat+=t,this.score+=Math.floor(this.ult.hat*Us.perSecond)-e,this.message="Прямо в шляпу! Ни капли мимо…",!0}pause(){this.mode==="play"?this.mode="pause":this.mode==="pause"&&(this.mode="play")}suspend(){this.mode==="play"&&(this.mode="pause")}spawn(){if(this.spawned>=this.goal)return;const{order:t,slots:e,dogs:i,deadline:s,maxAlive:r}=this.layout,o=t[this.spawned%t.length];if(this.actors.some(h=>h.kind==="enemy"&&h.slot===o)||r&&this.actors.filter(h=>h.kind==="enemy").length>=r)return;const a=e[o],c=Iv[a.skin??"cat"],l=this.spawned%3===2?Rn.kinds[Math.floor(this.spawned/3)%Rn.kinds.length]:void 0;if(this.actors.push({id:this.nextId++,kind:"enemy",x:a.x,y:a.y,z:a.z,slot:o,skin:a.skin,layer:a.layer,age:0,deadline:s+(l?Rn.len:0),hp:c,maxHp:c,antic:l}),this.spawned++,!this.dogLeft&&!this.actors.some(h=>h.kind==="dog"))for(const h of i)this.actors.push({id:this.nextId++,kind:"dog",...h,layer:"midground",age:0,deadline:1/0})}tick(t){if(this.mode!=="play")return;if(this.briefing){this.briefing.tick(t),this.briefing.done&&this.endBriefing();return}if(this.ult.phase==="intro"){this.ult.t+=t,this.ult.t>=$i.intro&&(this.ult={phase:"pour",t:0,meter:1,hat:0},this.message="Держи струю в шляпе! Задир можно и окатить. Пса не задень.");return}const e=this.ult.phase==="pour";if(e&&(this.ult.t+=t,this.ult.meter=Math.max(0,1-this.ult.t/$i.length),this.dogSoak=Math.max(0,this.dogSoak-t),this.ult.t>=$i.length)){const i=this.ult.hat>=$i.length*Us.share;this.ult={...this.ult,phase:"done",t:0,meter:0},this.events.push({type:"ultEnd",id:0,combo:this.combo,amount:i?Us.prize:0}),i?(this.score+=Us.prize,this.message=`Ни капли мимо! Бармен платит ${Us.prize}.`):this.message="Пролил! Бармен забирает свои триста."}this.elapsed+=t,this.stamina=Math.min(100,this.stamina+t*(Lv[this.level]??21)),this.spawnClock+=t;for(const i of[...this.actors]){if((i.kind==="friend"||i.kind==="dog")&&i.mad){i.mad=Math.max(0,i.mad-t),i.mad<=0&&(this.actors=this.actors.filter(s=>s.id!==i.id),i.kind==="dog"&&(this.dogLeft=!0));continue}if(i.age+=t,i.kind==="thug"&&i.age>=Ln.strike){this.nuisance(i);continue}i.kind==="enemy"&&(i.blind&&(i.blind=Math.max(0,i.blind-t),i.deadline=Math.max(i.deadline,i.age+Js+.4)),i.antic&&i.age>Rn.start+Rn.len&&(i.antic=void 0)),e&&i.kind==="enemy"&&(i.age=Math.min(i.age,Math.max(i.age-t,i.deadline-1))),i.kind==="enemy"&&this.updateEnemy(i)}if(this.hp<=0){this.finish(!1);return}if(this.defeated>=this.goal){this.finish(!0);return}for(;this.spawnClock>=1.55;)this.spawnClock-=1.55,this.spawn();this.stepGeysers(t),this.stepHazards(t,e),this.mode==="play"&&this.layout.thugs&&!e&&(this.thugClock+=t,this.thugClock>=(this.thugs?Ln.every:Ln.first)&&(this.thugClock=0,this.spawnThug()))}updateEnemy(t){const e=t.layer??(t.slot!==void 0&&this.layout.slots?.[t.slot]?this.layout.slots[t.slot].layer:Ha(t.z??0));if(t.layer=e,t.slot===void 0||e==="foreground"||!this.layout.slots?.length){t.age>=t.deadline&&(this.actors=this.actors.filter(s=>s.id!==t.id),this.hp--,this.combo=0,this.defeated++,this.events.push({type:"attack",id:t.id,combo:0}),this.message="Прилетело! Следи за замахом.");return}const i=t.antic?Rn.start+Rn.len:xc[0].at+xc[0].len;for(;t.layer!=="foreground"&&t.age>=i;){const s=t.layer==="background"?"midground":"foreground",r=[];for(let o=0;o<this.layout.slots.length;o++)this.layout.slots[o].layer===s&&!this.actors.some(a=>a.kind==="enemy"&&a.id!==t.id&&a.slot===o)&&r.push(o);if(r.length>0){r.sort((c,l)=>Math.abs(this.layout.slots[c].x-t.x)-Math.abs(this.layout.slots[l].x-t.x));const o=r[0],a=this.layout.slots[o];t.slot=o,t.x=a.x,t.y=a.y,t.z=a.z,t.layer=a.layer,t.age-=i,t.deadline=this.layout.deadline+(t.antic?Rn.len:0),this.events.push({type:"advance",id:t.id,combo:this.combo,point:{x:t.x,y:t.y,z:t.z??0}}),this.message=s==="foreground"?"Задира совсем близко!":"Задира подбирается ближе!"}else{t.age>=t.deadline&&(t.age=0,t.deadline=this.layout.deadline+(t.antic?Rn.len:0),this.events.push({type:"taunt",id:t.id,combo:this.combo,point:{x:t.x,y:t.y,z:t.z??0}}),this.message=t.layer==="background"?"Задира дразнится в окне!":"Задира выглядывает и дразнит!");break}}t.layer==="foreground"&&t.age>=t.deadline&&(this.actors=this.actors.filter(s=>s.id!==t.id),this.hp--,this.combo=0,this.defeated++,this.events.push({type:"attack",id:t.id,combo:0}),this.message="Прилетело! Следи за замахом.")}bump(t=1){for(let e=0;e<t;e++){this.combo++;const i=wv[this.combo];i&&this.events.push({type:"milestone",id:0,combo:this.combo,text:i})}}stepGeysers(t){for(const e of this.geysers){e.age+=t;for(const i of this.actors.filter(s=>s.kind==="enemy"&&!e.hit.includes(s.id))){const s=Un(this.level,i);if(!(Math.hypot(s.x-e.x,s.z-e.z)>Pe.geyser.radius)&&(e.hit.push(i.id),this.events.push({type:"knock",id:i.id,combo:this.combo,point:{x:e.x,y:0,z:e.z}}),this.hurt(i,Pe.geyser.damage,!0)||(i.deadline+=Pe.geyser.stagger,this.message="Гидрант бьёт фонтаном — задиру сдуло!"),this.mode!=="play"))return}}this.geysers=this.geysers.filter(e=>e.age<Pe.geyser.life)}stepHazards(t,e){if(e||(this.hazardClock+=t),this.hazardClock>=(this.hazardCount?Cr.every:Cr.first)){const i=this.actors.filter(s=>s.kind==="enemy"&&s.age>.6).map(s=>({t:s,p:Un(this.level,s)})).sort((s,r)=>Math.abs(s.p.x-this.cam.x)-Math.abs(r.p.x-this.cam.x));i.length?(this.hazardClock=0,this.dropFromSky(i[0].p.x,i[0].p.z)):this.hazardClock-=1}for(const i of[...this.hazards]){if(i.age+=t,i.age<Cr.warn)continue;this.hazards=this.hazards.filter(r=>r!==i);const s=this.actors.filter(r=>r.kind==="enemy").filter(r=>{const o=Un(this.level,r);return Math.hypot(o.x-i.x,o.z-i.z)<=Cr.radius});this.events.push({type:"crash",id:i.id,combo:this.combo,hazard:i.kind,point:{x:i.x,y:0,z:i.z},ids:s.map(r=>r.id)});for(const r of s)if(this.hurt(r,999,!1,"pancake"),this.mode!=="play")return;this.message=s.length?i.kind==="piano"?"БДЫЩЬ! Рояль с неба — задира в лепёшку!":"БУМ! Сейф на голову — в лепёшку!":"Мимо! Но грохоту-то сколько."}}dropFromSky(t,e){const i={id:this.nextId++,kind:this.hazardCount++%2?"safe":"piano",x:t,z:e,age:0};return this.hazards.push(i),this.events.push({type:"hazard",id:i.id,combo:this.combo,hazard:i.kind,point:{x:t,y:0,z:e}}),i}seeds(t,e){const i=this.actors.filter(s=>s.kind==="enemy"&&s.id!==e).map(s=>({t:s,d:Math.hypot(Un(this.level,s).x-t.x,Un(this.level,s).z-t.z)})).filter(s=>s.d<=Pe.seeds.radius).sort((s,r)=>s.d-r.d).slice(0,Pe.seeds.max).map(s=>s.t);this.events.push({type:"seeds",id:0,combo:this.combo,point:t,ids:i.map(s=>s.id)});for(const s of i)if(this.hurt(s,Pe.seeds.damage,!0),this.mode!=="play")return}propHit(t,e,i){const s=Ne[t.kind];if(!s.damage){this.combo=0,this.message="Шляпу — не в задиру!";return}if(t.kind==="anvil"){this.hurt(e,Math.max(s.damage,e.hp??0),!0,"pancake"),this.message="НАКОВАЛЬНЯ! Задира — блин.";return}t.kind==="chicken"&&(this.bump(Pe.chicken.combo),this.score+=Pe.chicken.bonus,this.events.push({type:"squeak",id:e.id,combo:this.combo,point:i})),t.kind==="pie"&&(e.blind=Pe.pie.blind,this.events.push({type:"blind",id:e.id,combo:this.combo,point:i})),t.kind==="plunger"&&(e.plunger=!0,e.deadline+=Pe.plunger.stun,this.events.push({type:"stick",id:e.id,combo:this.combo,point:i})),this.hurt(e,Math.max(s.damage*(e.antic?Rn.bonus:1),e.hp??0),!0),t.kind==="bowling"&&t.hits?.length===2?(this.events.push({type:"strike",id:e.id,combo:this.combo,point:i}),this.message="СТРАЙК! Двоих одним шаром!"):t.kind==="pie"?this.message="Пирог в лицо! Ничего не видит, шатается.":t.kind==="plunger"?this.message="ЧПОК! Вантуз прилип к физиономии.":t.kind==="chicken"&&(this.message=`ПИ-И-ИСК! Комбо +${Pe.chicken.combo}!`)}spawnThug(){if(this.actors.filter(l=>l.kind==="thug").length>=(this.elapsed>30?2:1))return null;const e=this.thugs++,i=["rat","gang","kid"][e%3],s=e%2?1:-1,r=e%3===1?"manhole":"edge",o=this.cam.z-Ln.depth,a=this.cam.x+s*this.cam.half*(r==="manhole"?.3:.62),c={id:this.nextId++,kind:"thug",who:i,side:s,from:r,x:a,y:0,z:o,layer:"foreground",age:0,deadline:Ln.strike,hp:1,maxHp:1};return this.actors.push(c),this.message=r==="manhole"?"Из люка лезет шпана — бей сразу!":"Шпана под носом — бей сразу!",c}nuisance(t){this.actors=this.actors.filter(i=>i.id!==t.id);const e=nv[t.who];e.what==="stamina"&&(this.stamina=Math.max(0,this.stamina-iv)),e.what==="heart"&&(this.hp--,this.combo=0),this.events.push({type:"nuisance",id:t.id,combo:this.combo,who:t.who}),this.message=e.line}thugKo(t,e=!1){this.actors=this.actors.filter(i=>i.id!==t.id),this.bump(),this.score+=60+Math.min(this.combo-1,9)*15,this.events.push({type:"ko",id:t.id,combo:this.combo,who:t.who}),this.message=e?"Шпану — с одного броска!":["ШМЯК! Шпана — в нокауте.","Мелочь, а приятно!","Брысь!"][this.combo%3]}friendHit(t){if(t.mad){this.message="Он и так обижен! Оставь в покое.";return}const e=Qx[t.who],i=e[this.events.length%e.length];this.score=Math.max(0,this.score-Sd),this.hp=Math.max(0,this.hp-1),this.combo=0,t.mad=gc,this.events.push({type:"offend",id:t.id,combo:0,who:t.who,text:i}),this.message=`${i} −${Sd} очков и −1 сердце.`,this.hp||this.finish(!1)}spend(t){if(this.mode!=="play")return!1;if(this.briefing)return!0;if(this.ultActive)return this.message="Не до кулаков — идёт ульта!",!1;const e=Pv(t,t==="grab"&&this.held!==null,this.held);return this.stamina<e?(this.message="Мало сил! Подожди немного.",!1):(this.stamina-=e,!0)}resolve(t,e){if(this.mode!=="play"||this.briefing)return"blocked";const i=t==="grab"&&this.held!==null,s=this.held;if(i&&(this.held=null),s==="hat"){if(e.kind==="cover"&&ho(this.level,e.id,e.point)&&this.ult.phase==="none")return this.hatRest={...e.point,y:pe[this.level].covers.find(o=>o.id===e.id).max.y,flipped:!0},this.ult={phase:"intro",t:0,meter:1,hat:0},this.combo=0,this.events.push({type:"ult",id:0,combo:0,point:this.hatRest}),this.message="ДИНЬ! Шляпа на стойке…","ult";this.placeHat(),this.events.push({type:"hatBack",id:0,combo:0})}const r=typeof e.id=="number"?this.actors.find(o=>o.id===e.id):void 0;if(i&&s&&s!=="hat"&&(!r||r.kind!=="enemy")&&e.point&&this.rest(s,{x:e.point.x,y:0,z:e.point.z}),e.kind==="cover"&&typeof e.id=="string"&&this.gag(e.id,e.point))return this.combo=0,"cover";if(e.kind==="cover")return this.combo=0,this.message=i?"Бросок в укрытие. Жди, пока высунется!":"ТУК! Укрытие. Бей, когда высунется.","cover";if(!r)return this.combo=0,this.message=e.kind==="scenery"?"Только стену поцарапал.":i?"Бросок в никуда.":"Мимо!","miss";if(r.kind==="dog")return this.dogHit(r),"protected";if(r.kind==="friend")return this.friendHit(r),"protected";if(r.kind==="thug")return t==="punch"||i?(this.thugKo(r,i),i?"throw":"hit"):(this.combo=0,this.message="Шпану — кулаком!","miss");if(r.kind==="hat"&&!(t==="grab"&&!i))return this.combo=0,this.message="Шляпу не бьют. Шляпу берут.","miss";if(r.kind!=="enemy")return this.actors=this.actors.filter(o=>o.id!==r.id),t==="grab"&&!i?(this.held=r.kind,this.stamina=Math.max(0,this.stamina-Math.max(0,Ne[r.kind].grab-$r)),this.message=r.kind==="hat"?"Котелок! Ему явно где-то здесь место…":Ne[r.kind].mass>=4?`Ух, ${Ne[r.kind].name}! Тяжело, но больно.`:"Целься в задиру и бросай!","grab"):(this.score+=25,this.events.push({type:"smash",id:r.id,combo:this.combo}),this.message="ДЗЫНЬ! Минус реквизит, плюс 25.","smash");if(t==="punch"||i){const o=r.antic?Rn.bonus:1;i&&s==="chicken"&&(this.bump(Pe.chicken.combo),this.score+=Pe.chicken.bonus,this.events.push({type:"squeak",id:r.id,combo:this.combo,point:e.point})),i&&s==="pie"&&(r.blind=Pe.pie.blind,this.events.push({type:"blind",id:r.id,combo:this.combo,point:e.point})),i&&s==="plunger"&&(r.plunger=!0,r.deadline+=Pe.plunger.stun,this.events.push({type:"stick",id:r.id,combo:this.combo,point:e.point}));const a=i&&s?Math.max(Ne[s].damage*o,r.hp??0):Dv*o;return this.hurt(r,a,i),i&&s==="pie"?this.message="Пирог в лицо! Ничего не видит, шатается.":i&&s==="plunger"?this.message="ЧПОК! Вантуз прилип к физиономии.":i&&s==="chicken"?this.message=`ПИ-И-ИСК! Комбо +${Pe.chicken.combo}!`:!i&&o>1&&(this.message="ПОДЛОВИЛ! Урон ×2."),i?"throw":"hit"}return this.combo=0,this.message="Задиру — кулаком. Предмет — хватай!","miss"}launch(t,e){if(this.mode!=="play"||!this.held)return null;const i=_v(this.nextId++,this.held,t,e);return this.held=null,this.flights.push(i),this.message="Полетел!",i}fly(t,e){const i=[];if(this.mode!=="play")return i;for(const s of[...this.flights])for(const r of vv(s,t,e)){if(i.push({flight:s,impact:r}),this.mode!=="play")return i;const o=Ne[s.kind];if(r.type==="hit"){const a=typeof r.id=="number"?this.actors.find(c=>c.id===r.id):void 0;if(a?.kind==="enemy"?this.propHit(s,a,r.point):a?.kind==="dog"?this.dogHit(a):a?.kind==="friend"?this.friendHit(a):a?.kind==="thug"?this.thugKo(a,!0):typeof r.id=="string"&&this.gag(r.id,r.point)||(this.combo=0,this.message=r.kind==="cover"?"Бросок в укрытие. Жди, пока высунется!":"Только стену задел."),this.mode!=="play")return i;if(s.kind==="melon"&&this.seeds(r.point,a?.kind==="enemy"?a.id:void 0),s.kind==="plunger"&&a?.kind==="enemy"&&a.plunger){this.flights=this.flights.filter(c=>c!==s);break}if(o.breakable){this.flights=this.flights.filter(c=>c!==s),this.events.push({type:"shatter",id:s.id,combo:this.combo,point:r.point,prop:s.kind});break}}else this.flights=this.flights.filter(a=>a!==s),this.landed(s,r.point,r.on)}return i}landed(t,e,i){if(t.kind==="hat"){if(ho(this.level,i,e)&&this.ult.phase==="none"){this.hatRest={...e,flipped:!0},this.ult={phase:"intro",t:0,meter:1,hat:0},this.combo=0,this.events.push({type:"ult",id:0,combo:0,point:e}),this.message="ДИНЬ! Шляпа на стойке — вверх дном.";return}const s=this.layout.covers.find(r=>r.id===this.layout.landing?.cover);if(s&&e.z<s.min.z){this.placeHat(),this.events.push({type:"hatBack",id:0,combo:0});return}}if(t.kind==="hydrant"){const s={id:this.nextId++,x:e.x,z:e.z,age:0,hit:[]};this.geysers.push(s),this.events.push({type:"geyser",id:s.id,combo:this.combo,point:e}),this.message="Гидрант сорвало — фонтан!",this.rest(t.kind,e);return}t.kind==="chicken"&&this.events.push({type:"squeak",id:0,combo:this.combo,point:e}),t.struck||(this.combo=0,this.message=t.kind==="hat"?"Мимо стойки. Подбери котелок и ещё раз!":`Мимо! ${Ne[t.kind].name[0].toUpperCase()+Ne[t.kind].name.slice(1)} лежит — подбери.`),this.rest(t.kind,e)}rest(t,e){const i={id:this.nextId++,kind:t,x:e.x,y:e.y,z:e.z,layer:Ha(e.z),age:0,deadline:1/0};this.actors.push(i),this.events.push({type:"land",id:i.id,combo:this.combo,point:e,prop:t})}dogHit(t){t.mad||(this.score=Math.max(0,this.score-150),this.hp=Math.max(0,this.hp-1),this.combo=0,t.mad=gc,this.events.push({type:"dog",id:t.id,combo:0}),this.message="Не бей пса! −150 очков и −1 сердце.",this.hp||this.finish(!1))}hurt(t,e,i=!1,s){const r=Math.min(e,t.hp??1);return t.hp=Math.max(0,(t.hp??1)-e),t.hurtAt=this.elapsed,this.events.push({type:"hurt",id:t.id,combo:this.combo,amount:r}),t.hp>0?(this.score+=20,t.deadline=Math.max(t.deadline,t.age+Js+1.2),this.message=i?`Прямое попадание! −${e}`:["БАМ! Ещё разок!","Шатается!","Добавь!"][Math.floor(t.hp/10)%3],!1):(this.actors=this.actors.filter(o=>o.id!==t.id),this.bump(),this.score+=(i?180:100)+Math.min(this.combo-1,9)*25,this.defeated++,this.events.push({type:"ko",id:t.id,combo:this.combo,how:s??Tv(this.defeated)}),this.message=i?"Точный бросок. Нокаут!":["Нокаут! Так держать.","Вот это размах!","Чистый нокаут!"][this.combo%3],this.defeated>=this.goal&&this.finish(!0),!0)}act(t,e,i=!1){if(this.mode!=="play")return"blocked";if(!i&&!this.spend(t))return"tired";const s=this.actors.find(r=>r.id===e);return this.resolve(t,s?{kind:s.kind==="enemy"||s.kind==="dog"||s.kind==="friend"||s.kind==="thug"?s.kind:"prop",id:e}:{kind:"whiff"})}get canUlt(){return this.ult.phase==="none"}get pouring(){return this.ult.phase==="pour"}winNow(){this.mode==="play"&&(this.defeated=this.goal,this.finish(!0))}finish(t){this.won=t,this.mode="result",this.held=null,this.briefing=null,t&&(this.progress.unlocked=Math.min(Kr,Math.max(this.progress.unlocked,this.level+1)),this.score+=this.hp*100),this.ultActive&&(this.ult={...this.ult,phase:"done",t:0,meter:0}),this.progress.best=Math.max(this.progress.best,this.score),this.save({...this.progress})}}function Fv(n,t){const e=Math.max(1,n.width-t.left-t.right),i=Math.max(1,n.height-t.top-t.bottom),s=e<520,r=s?0:Math.min(160,Math.max(104,e*.14)),o=Math.min(Math.max(1,e-r*2),Math.max(1,i-(s?240:0))*16/9),a=o*9/16;return{left:n.left+t.left+(e-o)/2,top:n.top+t.top+(i-a)/2,width:o,height:a,stacked:s}}function Kc(n,t){if(n.width<=0||n.height<=0||t.x<n.left||t.y<n.top||t.x>=n.left+n.width||t.y>=n.top+n.height)return null;const e=t.x-n.left,i=t.y-n.top;return{x:e,y:i,ndcX:e/n.width*2-1,ndcY:1-i/n.height*2}}function Ao(n,t){return{x:n.left+t.x,y:n.top+t.y}}function Gu(n,t){return Ao(n,{x:(t.x+1)*.5*n.width,y:(1-t.y)*.5*n.height})}const Rd={lean:"gen_herald_lean.png",point:"gen_herald_point.png",mad:"gen_herald_mad.png"},kv=Object.assign({"/public/assets/gen_herald_nopaper_lean.png":()=>Uo(()=>import("./gen_herald_nopaper_lean-sWeu0_E1.js"),[],import.meta.url),"/public/assets/gen_herald_nopaper_mad.png":()=>Uo(()=>import("./gen_herald_nopaper_mad-CjappM9r.js"),[],import.meta.url),"/public/assets/gen_herald_nopaper_point.png":()=>Uo(()=>import("./gen_herald_nopaper_point-BPwhuxHF.js"),[],import.meta.url)}),zv=n=>`./assets/${n}`,Ga=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ov(n,t){n.innerHTML='<canvas class="hd-canvas" aria-hidden="true"></canvas><div class="hd-semantic" role="status" aria-live="polite"></div><button id="heraldSkip" class="hd-skip primary" type="button">Пропустить</button>';const e=n.querySelector("canvas"),i=e.getContext("2d"),s=n.querySelector(".hd-semantic"),r=n.querySelector("#heraldSkip");n.closest("#app").append(r),r.addEventListener("click",w=>{w.stopPropagation(),t()});const o=new Map,a=new Map;for(const w of Object.keys(Rd)){const I=`gen_herald_nopaper_${w}.png`,M=`/public/assets/${I}`in kv,v=new Image;v.src=zv(M?I:Rd[w]),o.set(w,v),v.decode().then(()=>{const R=document.createElement("canvas");R.width=v.naturalWidth,R.height=v.naturalHeight;const N=R.getContext("2d",{willReadFrequently:!0});N&&(N.drawImage(v,0,0),a.set(w,N.getImageData(0,0,R.width,R.height)))}).catch(()=>{})}let c="lean",l=null,h={x:0,y:0,w:0,h:0},d="",u=null,f=null,g=[],_=0;const m=document.createElement("canvas"),p=(w,I)=>w?`400 ${I}px "Russo One", Arial, sans-serif`:`600 ${I}px "Golos Text Variable", Arial, sans-serif`;function E(w,I,M){const v=[];let R="";for(const N of I.split(/\s+/)){const O=R?R+" "+N:N;R&&w.measureText(O).width>M?(v.push(R),R=N):R=O}return R&&v.push(R),v}function b(w,I,M,v){const R=Math.max(8,M*.045),N=M-R*2;let O=[],V=Math.min(30,M/12);for(;V>=7;V-=.25){let Y=R;O=[];for(const G of I){const Q=G.title?V*1.25:V;w.font=p(G.title,Q);for(const W of E(w,G.text,N))Y+=Q*1.19,O.push({text:W,size:Q,y:Y,title:G.title});Y+=V*.3}if(Y<=v-R&&O.every(G=>(w.font=p(G.title,G.size),w.measureText(G.text).width<=N))){for(const G of O)G.y+=(v-R-Y)/2;break}}return{rows:O,font:V,margin:R}}function S(w,I){if(n.hidden=!w,r.hidden=!w,u=w,!w){d="",f=null,l=null;return}n.dataset.phase=w.phase,n.dataset.paused=String(I);const M=n.getBoundingClientRect(),v=M.width,R=M.height,N=Math.min(devicePixelRatio||1,2),O=Math.round(v*N),V=Math.round(R*N);(e.width!==O||e.height!==V)&&(e.width=O,e.height=V),i.setTransform(N,0,0,N,0,0),i.clearRect(0,0,v,R),c=w.phase==="mad"?"mad":"lean";const Y=!w.reduced&&w.phase==="enter"?(1-Math.min(1,w.t/.7))*R:0,G=!w.reduced&&w.phase==="leave"?Math.min(1,w.t/1.1)*R:0,Q=!w.reduced&&w.phase==="show"?Math.sin(w.t*2)*R*.006:0,W=R*.96;h={x:v*.012,y:R*.02+Y+G+Q,w:W,h:W};const st=o.get(c);n.dataset.artGate=st.src.includes("nopaper")?"source-reviewed-runtime-pending-point-rejected":"OPEN-baked-sheet-fallback",st.complete&&st.naturalWidth&&i.drawImage(st,h.x,h.y,h.w,h.h);const ht=h.x+h.w*.74;l=w.flyer&&["show","mad","enter"].includes(w.phase)?{x:ht,y:h.y+h.h*.04,w:v-ht-v*.025,h:h.h*.77}:null;const yt=`${w.level}|${w.index}|${w.phase}|${v}|${R}|${N}|${document.fonts.status}`,Ht=yt!==d,Qt=w.phase==="mad"?w.line:w.phase==="leave"?Sv:"";if(Ht&&(d=yt,s.innerHTML=w.flyer?`<h3>${Ga(w.flyer.title)}</h3>${w.flyer.lines.map(xt=>`<p>${Ga(xt)}</p>`).join("")}<small>${w.index+1} / ${w.flyers.length} · Бей по листовке</small><p>${Ga(Qt)}</p>`:Ga(Qt)),Ht&&l&&w.flyer){const xt=m.getContext("2d");m.width=Math.ceil(l.w*N),m.height=Math.ceil(l.h*N),xt.scale(N,N),xt.fillStyle="#fff8d6",xt.fillRect(0,0,l.w,l.h),xt.strokeStyle="#301909",xt.lineWidth=3,xt.strokeRect(2,2,l.w-4,l.h-4),xt.strokeStyle="#b38b38",xt.lineWidth=1,xt.strokeRect(5,5,l.w-10,l.h-10);const Dt=b(xt,[{text:w.flyer.title,title:!0},...w.flyer.lines.map(X=>({text:X,title:!1})),{text:`${w.index+1} / ${w.flyers.length} · Бей по листовке`,title:!1}],l.w,l.h);g=Dt.rows,_=Dt.font,xt.textAlign="center",xt.textBaseline="alphabetic";for(const X of g)xt.fillStyle=X.title?"#86151c":"#211207",xt.font=p(X.title,X.size),xt.fillText(X.text,l.w/2,X.y)}if(l&&w.flyer&&(i.fillStyle="#160c0766",i.fillRect(l.x+4,l.y+4,l.w,l.h),i.drawImage(m,l.x,l.y,l.w,l.h)),Qt){const xt={x:v*.02,y:R*.025,w:v*.37,h:R*.27};i.fillStyle="#fff8d6",i.fillRect(xt.x,xt.y,xt.w,xt.h);const Dt=b(i,[{text:Qt,title:!0}],xt.w,xt.h);i.textAlign="center",i.fillStyle="#86151c";for(const X of Dt.rows)i.font=p(X.title,X.size),i.fillText(X.text,xt.x+xt.w/2,xt.y+X.y)}if(f){I||(f.age=w.phase==="torn"?w.t:f.age+.016);const xt=f.age/.85,Dt=f.box;if(xt>=1||w.reduced)f=null;else for(const X of[-1,1])i.save(),i.globalAlpha=1-xt,i.translate(Dt.x+Dt.w/2+X*xt*v*.5,Dt.y+Dt.h/2-xt*R*.25),i.rotate(X*xt),i.beginPath(),i.rect(X<0?-Dt.w/2:0,-Dt.h/2,Dt.w/2,Dt.h),i.clip(),i.drawImage(f.image,-Dt.w/2,-Dt.h/2,Dt.w,Dt.h),i.restore()}n.dataset.geometry=JSON.stringify({paper:l,guy:h,font:_,rows:g,pose:c,width:v,height:R,sheetVisible:!!l})}function P(w,I){let M="none";const v=Kc(n.getBoundingClientRect(),{x:w,y:I});if(!n.hidden&&v)if(l&&v.x>=l.x&&v.x<=l.x+l.w&&v.y>=l.y&&v.y<=l.y+l.h)M="flyer";else{const R=a.get(c),N=R&&Math.floor((v.x-h.x)/h.w*R.width),O=R&&Math.floor((v.y-h.y)/h.h*R.height);R&&N!==void 0&&O!==void 0&&N>=0&&O>=0&&N<R.width&&O<R.height&&R.data[(O*R.width+N)*4+3]>60&&(M="herald")}return n.dataset.hit=M,M}function A(w){if(!l||!w||u?.reduced)return;const I=document.createElement("canvas");I.width=m.width,I.height=m.height,I.getContext("2d").drawImage(m,0,0),f={image:I,box:{...l},age:0},l=null}return{sync:S,hit:P,tear:A}}function Bv({left:n=!0}={}){const t=new Fe;function e(o,a,c,l=!1){const h=l?new Se({color:c,fog:!1}):new pi({color:c,roughness:.9}),d=new At(new jn(...o),h);return d.position.set(...a),d.castShadow=!l,d.receiveShadow=!l,t.add(d),d}function i(o,a){e([.16,6,.16],[o*4.9,3,a],"#1f1a2a"),e([1.6,.15,.15],[o*4.25,6,a],"#1f1a2a");const c=e([.65,.14,.45],[o*3.5,5.85,a],"#fff1b2",!0);a===-5&&(c.userData.bell=o<0?0:1);const l=new Wc("#ffffff",160,12,2);l.position.set(o*3.3,5.2,a),t.add(l)}e([70,.25,85],[0,-.2,-20],"#4a4552");for(let o=-36;o<-5;o+=4)e([.14,.02,2],[0,-.055,o],"#f2b45c");for(let o=-3.8;o<=3.8;o+=1.25)e([.7,.025,2.5],[o,-.05,-3.3],"#b9a9a8");for(const o of[-1,1]){if(o<0&&!n){e([.22,.36,60],[o*4.45,.05,-19],"#a99a92");for(const a of[-5,-20])i(o,a);continue}e([7,.3,60],[o*8,-.04,-19],"#6c5f6c"),e([.22,.36,60],[o*4.45,.05,-19],"#a99a92");for(let a=0;a<4;a++){const c=-7-a*8,l=6+(a+(o>0?1:0))%3*2.5;e([5,l,6.5],[o*8,l/2,c],a%2?"#5a4560":"#3e4a66"),e([5.35,.25,6.8],[o*8,l,c],"#221c30"),e([1.3,.22,5.5],[o*5.1,3,c],a%2?"#e0574f":"#2f9c8f");for(let h=-2;h<=2;h+=1)e([1.3,.24,.4],[o*5.1,3.02,c+h],"#f1e5bf");e([.15,1.3,2],[o*5.44,1.5,c],a%3?"#ffd27a":"#ff9f6a",!0),e([.15,1.3,2],[o*5.44,l-1.5,c],(a+o)%2?"#ffe3a1":"#3a3550",(a+o)%2!==0),a%2===0&&e([.6,1.2,.6],[o*7,l+.6,c+1.5],"#221c30")}for(const a of[-5,-20])i(o,a)}for(let o=0;o<9;o++){const a=7+o*7%5*2.2;e([3.2,a,2],[-14+o*3.5,a/2,-40],"#2a2140")}const s=["#ffd36e","#ff6fa8","#8ff0d0","#ffd36e","#ff9a5c"];for(const o of[-4.5,-9]){const a=new At(new en(.012,.012,10,4),new Se({color:"#141018"}));a.rotation.z=Math.PI/2,a.position.set(0,5.6,o),t.add(a);for(let c=-4.5,l=0;c<=4.5;c+=.75,l++){const h=new At(new ds(.08,8,6),new Se({color:s[l%s.length],fog:!1}));h.position.set(c,5.6-Math.cos(c/4.5*Math.PI/2)*.45,o),h.userData.blink=l,t.add(h)}}e([2.3,.18,4],[-6,3.7,-2],"#3a2f48");for(const o of[-3.7,-.3])e([.12,3.6,.12],[-6.8,1.8,o],"#3a2f48");e([.12,2.8,3.5],[-7,1.8,-2],"#7fd4c8",!0),e([.8,.18,2.8],[-6.2,.85,-2],"#e5af79"),e([.7,1.1,.7],[5.3,.55,1],"#2d4a46"),e([2.3,1.8,4],[6.6,1.2,-13],"#c9894f"),e([2.3,1.1,1.5],[6.6,2,-10.9],"#2e3346");const r=(o,a,c,l,h=0)=>{const d=document.createElement("canvas");d.width=512,d.height=128;const u=d.getContext("2d");u&&(u.fillStyle="#17121f",u.fillRect(0,0,512,128),u.font="900 64px Arial",u.textAlign="center",u.shadowColor=c,u.shadowBlur=22,u.fillStyle=c,u.fillText(o,256,86),u.fillStyle="#fff6f0",u.shadowBlur=0,u.fillText(o,256,84),u.strokeStyle=c,u.lineWidth=8,u.strokeRect(8,8,496,112));const f=new gi(d);f.colorSpace=fe;const g=new At(new ke(a,a/4),new Se({map:f,fog:!1}));g.position.set(...l),g.rotation.y=h,g.userData.neon=!0,t.add(g)};return r("ПЕРЕУЛОК",4.3,"#ff4fa3",[-5.9,4.55,-4]),r("ЧЕБУРЕКИ",3.2,"#5ef0c8",[5.42,4.2,-7],-Math.PI/2),n&&r("ШУМ",2.2,"#ffcf4a",[-5.42,4.8,-12.5],Math.PI/2),t}const jc="#191c27",Zc=["#ff474a","#ffce47","#5be3cf","#ffeb89"];function Pr(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t;const s=i.getContext("2d");s.lineJoin=s.lineCap="round",s.strokeStyle=jc,e(s);const r=new gi(i);return r.colorSpace=fe,new Se({map:r,transparent:!0,depthWrite:!1,fog:!1})}function Nr(n,t,e,i,s){n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fill()}function fo(n,t,e,i,s){Nr(n,t,e,i+2,jc),Nr(n,t,e,i,s),Nr(n,t-i*.34,e-i*.34,i*.27,"#fffce5")}function Hv(n){n.lineWidth=7,n.fillStyle="#784634",n.fillRect(174,560,52,126),n.strokeRect(174,560,52,126);for(let t=0;t<4;t++){n.save(),n.translate(200,604-109*t),n.scale(1-t*.17,1-t*.09),n.beginPath(),n.moveTo(0,-256),n.quadraticCurveTo(85,-90,188,-15),n.quadraticCurveTo(170,10,112,4),n.lineTo(129,25),n.quadraticCurveTo(68,31,34,11),n.lineTo(36,33),n.quadraticCurveTo(-40,33,-75,8),n.lineTo(-71,28),n.quadraticCurveTo(-150,23,-189,-9),n.quadraticCurveTo(-78,-96,0,-256),n.fillStyle=["#18534a","#1d6e54","#21815f","#31946b"][t],n.fill(),n.stroke(),n.beginPath(),n.moveTo(-145,-45),n.quadraticCurveTo(-18,10,129,-65),n.lineWidth=6,n.strokeStyle="#ffd869",n.stroke();for(let e=-2;e<=2;e++)fo(n,e*54,-13-e*e*7-e*4,14,Zc[(e+2+t)%4]);n.restore()}n.beginPath();for(let t=0;t<10;t++){const e=t*Math.PI/5,i=t%2?26:57;n.lineTo(200+Math.sin(e)*i,66-Math.cos(e)*i)}n.closePath(),n.fillStyle="#ffcb36",n.fill(),n.stroke();for(const[t,e,i,s]of[[48,611,103,"#db3d3d"],[238,627,119,"#ecad3e"],[119,653,89,"#d72f40"]])n.fillStyle=s,n.fillRect(t,e,i,710-e),n.strokeRect(t,e,i,710-e),n.fillStyle="#fff1aa",n.fillRect(t+i*.4,e,i*.2,710-e),n.fillRect(t,e+14,i,9)}function Gv(n){const t=e=>25+109*Math.sin(Math.PI*e/1024);n.lineWidth=7,n.beginPath();for(let e=0;e<=1024;e+=4)n.lineTo(e,t(e));n.stroke();for(let e=0;e<16;e++){const i=32+e*64,s=t(i),r=Zc[e%4];n.fillStyle=jc,n.fillRect(i-7,s-3,14,21),n.shadowColor=r,n.shadowBlur=20,fo(n,i,s+26,13,r),n.shadowBlur=0}}function Vv(n){for(let t=0;t<36;t++){const e=t*Math.PI/18;Nr(n,128+Math.cos(e)*89,128+Math.sin(e)*89,32,t%2?"#237558":"#11453b")}for(let t=0;t<12;t++){const e=t*Math.PI/6;fo(n,128+Math.cos(e)*89,128+Math.sin(e)*89,12,Zc[t%2])}n.fillStyle="#ed3945",n.lineWidth=5;for(const t of[-1,1])n.beginPath(),n.moveTo(128,40),n.quadraticCurveTo(128+t*84,-32,128+t*57,71),n.closePath(),n.fill(),n.stroke();fo(n,128,40,18,"#ffb636")}function Wv(){const t=new bn(new Float32Array(1860),3),e=new Ke;e.setAttribute("position",t);const i=Pr(32,32,o=>Nr(o,16,16,15,"#ffffff")),s=new nm(e,new xu({size:.077,map:i.map,transparent:!0,opacity:.8,depthWrite:!1}));s.frustumCulled=!1;function r(o){for(let a=0;a<620;a++){const c=a*13.127%44-22+.45*Math.sin(o+a),l=10-(a*7.63+o*(.56+a%5*.11))%10;t.setXYZ(a,c,l,a*4.697%14-9)}t.needsUpdate=!0}return{snow:s,update:r}}function Xv(n){const t=new Fe,e=new Fe;n[1].add(t),n[2].add(e);const i=Pr(400,720,Hv),s=Pr(1024,200,Gv),r=Pr(256,256,Vv),o=new ke;function a(h,d,u,f,g,_,m){const p=new At(o,d);p.position.set(u,f,g),p.scale.set(_,m,1),h.add(p)}for(const h of[-6.6,6.6])a(t,i,h,2.38,-4.7,2.65,4.76);for(const h of[-6,6])a(t,s,h,5.75,-3.9,12,2.34);a(t,r,0,4.33,-6,1.98,1.98),a(t,s,.3,.76,-1.8,6.4,.74);for(const h of[-13.6,-2.25,3.8,12])a(e,i,h,2.26,-5.7,2.5,4.52);for(const h of[-14,0,14])a(e,s,h,5.87,-3.6,14,2.4);a(e,r,5.52,1.3,-1.66,1.17,1.17),a(e,s,-8,.89,-1.5,9.2,1.04);const c=Pr(512,64,h=>{h.fillStyle="#f3fcff",h.beginPath(),h.moveTo(0,0),h.lineTo(512,0);for(let d=512;d>=0;d-=8)h.lineTo(d,31+9*Math.sin(d*.06)+10*Math.cos(d*.15));h.fill()});for(const h of pe[2].covers){if(!["van","crate","dumpster","pallet","barrier","rail"].includes(h.look))continue;const{min:d,max:u}=h;a(e,c,(d.x+u.x)/2,u.y-.05,u.z+.065,u.x-d.x,.21)}const l=Wv();return e.add(l.snow),{show(h){t.visible=e.visible=h},tick(h,d){l.snow.visible=d,d&&n[2].visible&&l.update(h),s.opacity=d?.94+.06*Math.sin(h*3):1}}}function qv(n){const t=new Fe,e=h=>new pi({color:h,roughness:.85});function i(h,d,u){const f=new At(new jn(...h),e(u));return f.position.set(...d),f.castShadow=f.receiveShadow=!0,t.add(f),f}const s=document.createElement("canvas");s.width=s.height=128;const r=s.getContext("2d");r&&(r.fillStyle="#d9d4c8",r.fillRect(0,0,128,128),r.fillStyle="#3b3733",r.fillRect(0,0,64,64),r.fillRect(64,64,64,64));const o=new gi(s);o.wrapS=o.wrapT=io,o.repeat.set(14,11),o.colorSpace=fe,o.anisotropy=4;const a=new At(new ke(28,22),new pi({map:o,roughness:.6}));a.rotation.x=-Math.PI/2,a.position.set(0,0,1.6),a.receiveShadow=!0,t.add(a);const c=new At(new ke(21,21),new Se({map:n,fog:!1}));c.position.set(0,21/2-4.6,-9.4),t.add(c);for(const h of[-1,1]){i([.4,12,18],[h*10.4,6,0],h<0?"#5d554c":"#4d463f");for(let d=-8;d<8;d+=2.2)i([.06,2.2,.14],[h*10.18,1.1,d],"#2f2a26")}for(let h=-8;h<=6;h+=3.5)i([22,.45,.5],[0,8.2,h],"#2a2622");i([22,.2,18],[0,8.6,-.5],"#1b1917");const l=(h,d,u)=>{i([.12,u,.12],[h,u/2,d],"#2f2a26");const f=new At(new en(.32,.3,.14,18),e("#7a3b2f"));f.position.set(h,u,d),f.castShadow=f.receiveShadow=!0,t.add(f);const g=new At(new Hc(.24,.025,6,18),e("#9a9a9a"));g.rotation.x=Math.PI/2,g.position.set(h,u*.35,d),t.add(g)};for(const h of[-2.3,2.7])l(h,-1.55,.95);l(.95,3.45,.7),[-3,2.5].forEach((h,d)=>{const u=new Fe;u.position.set(h,8.4,-3.2),u.userData.lamp=d,t.add(u);const f=new At(new en(.015,.015,2.6,4),new Se({color:"#111111"}));f.position.set(0,-1.3,0),u.add(f);const g=new At(new Bc(.55,.45,18,1,!0),new Se({color:"#f4efe0",side:qe}));g.position.set(0,-2.7,0),u.add(g);const _=new Wc("#ffffff",55,11,1.6);_.position.set(0,-3.2,0),_.userData.base=55,u.add(_)});for(const h of[-1,1]){const d=new Fe;d.position.set(h<0?3.55:5.35,0,-7.2),t.add(d);const u=new At(new jn(.85,1.25,.06),e("#8e6b4a"));u.position.set(-h*.44,1.2,0),u.castShadow=!0,d.add(u),d.userData.swing=h}return t}const Yv=[[0,76,1],[1,79,2],[3,76,1],[4,72,2],[6,76,1],[7,79,1],[8,81,2],[10,79,1],[11,76,2],[13,72,1],[14,74,2],[16,73,1],[17,76,2],[19,79,1],[20,81,2],[22,79,1],[23,76,1],[24,73,2],[26,76,1],[27,69,3],[30,71,2],[32,79,1],[33,77,1],[34,76,1],[35,74,1],[36,72,1],[37,71,1],[38,74,2],[40,79,2],[42,77,2],[44,76,2],[46,74,2]],$v=[{bass:[48,43],chord:[64,67,72]},{bass:[45,40],chord:[61,64,67]},{bass:[43,38],chord:[59,65,67]}],Cd={step:48,notes:[36,48,60,64,67,72]},Va=[{key:0,step:.095,lift:0},{key:5,step:.09,lift:12},{key:-3,step:.1,lift:0},{key:2,step:.088,lift:12}];function Kv(n=0){const t=Va[(n%Va.length+Va.length)%Va.length],e=[],i=s=>s*t.step+(s%2?t.step*.18:0);for(const[s,r,o]of Yv)e.push({t:i(s),midi:r+t.key+(s>=32?0:t.lift),dur:o*t.step*1.1,vel:s%4===0?1:.8});$v.forEach((s,r)=>{const o=r*16;e.push({t:i(o),midi:s.bass[0]+t.key,dur:t.step*3.5,vel:.95},{t:i(o+8),midi:s.bass[1]+t.key,dur:t.step*3.5,vel:.9});for(const a of[o+4,o+12])for(const c of s.chord)e.push({t:i(a),midi:c+t.key-12,dur:t.step*2,vel:.6})});for(const s of Cd.notes)e.push({t:i(Cd.step),midi:s+t.key,dur:.7,vel:.9});return e.sort((s,r)=>s.t-r.t)}const Vu=(n,t,e)=>.2126*n+.7152*t+.0722*e;function vc(n){const t=Vu(n.r,n.g,n.b);return n.setRGB(t,t,t)}function Wu(n){const t=n.getContext("2d",{willReadFrequently:!0});if(!t)return;const e=t.getImageData(0,0,n.width,n.height),i=e.data;for(let s=0;s<i.length;s+=4){const r=Math.round(Vu(i[s],i[s+1],i[s+2]));i[s]=i[s+1]=i[s+2]=r}t.putImageData(e,0,0)}const Pd=new WeakSet;function jv(n){return n.traverse(t=>{const e=t.material;if(e)for(const i of Array.isArray(e)?e:[e]){if(Pd.has(i))continue;Pd.add(i),i.color&&vc(i.color),i.emissive&&vc(i.emissive);const s=i.map?.image;typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement&&(Wu(s),i.map.needsUpdate=!0),i.userData.world=!0}}),n}const po={street:{sky:[[0,"#4a4a4a"],[.5,"#9c9c9c"],[.8,"#d4d4d4"],[1,"#ececec"]],fog:"#a8a8a8",near:16,far:50,hemi:["#ececec","#4e4e4e",1.8],sun:["#f6f6f6",2.6],sunAt:[-7,13,10]},bar:{sky:[[0,"#0b0b0b"],[.6,"#1e1e1e"],[1,"#3a3a3a"]],fog:"#1a1a1a",near:20,far:48,hemi:["#dcdcdc","#2a2a2a",1.5],sun:["#ffffff",2.3],sunAt:[-4,9,9]}},Jc={base:"#2c55c9",shine:"#6d93ee",dark:"#1a3486"};function Ti(n,t){const e=Math.max(34,Math.min(78,Math.min(n*.095,t*.078)));return{r:e,hose:e*1.02,ink:Math.max(3,e*.09),rim:Math.max(2,e*.05)}}const xl=1.45;function Dd(n,t){return n.x>=t/2?1:-1}function Qc(n,t,e,i,s=0){const{r,hose:o}=Ti(t,e),a=Math.max(r*2,t*.12),c=n>0?t-a:a;let l=e-r*2.3;i&&i.right>c-r*xl&&i.left<c+r*xl&&(l=Math.min(l,i.top-r*xl-6)),l=Math.max(l,e*.45)+s;const d={x:Math.min(t-o,Math.max(o,c-n*r*1.5)),y:e+o*.7},u={x:c,y:l},f={x:c+n*r*.55,y:(d.y+l)/2+r*.2};return{side:n,shoulder:d,ctrl:f,glove:u,r,w0:o,w1:o*.74,open:!1,squash:0}}const vl=(n,t,e)=>({x:n.x+(t.x-n.x)*e,y:n.y+(t.y-n.y)*e}),Zv=n=>{const e=n-1;return 1+(1.9+1)*e**3+1.9*e**2};function yl(n,t,e,i,s,r,o={}){const a=Qc(n,t,e,o.avoid),c=o.depth??1,l=!!o.throwing;let h,d=0,u=0,f=0,g=!1;if(s<.08){const I=Math.sin(s/.08*Math.PI/2)*(l?1.8:1);h={x:a.glove.x+n*a.r*.25*I,y:a.glove.y+a.r*.45*I},u=.1*I,f=.08*I}else if(s<r.arrive){const I=(s-.08)/(r.arrive-.08);d=Zv(I),h=vl(a.glove,i,d),u=l?.55*Math.cos(I*Math.PI):.22*Math.sin(I*Math.PI)+.05,f=-.12*Math.sin(I*Math.PI),g=!!o.grab&&!l}else if(s<r.release){const I=(s-r.arrive)/(r.release-r.arrive);d=1,h={...i},u=.07*Math.sin(I*Math.PI*5)*(1-I)+(l?-.3*(1-I):0),f=.22*Math.max(0,1-I*3),g=!!o.grab||l}else{const I=Math.min(1,(s-r.release)/(1-r.release)),M=(1-I)**2*Math.cos(I*Math.PI*2.5),v=M<0?Math.max(M,-.25*a.r/(Math.hypot(i.x-a.glove.x,i.y-a.glove.y)||1)):M;d=Math.max(0,v),h=vl(a.glove,i,v),u=-.18*(1-I)*Math.sin(I*Math.PI*3+.5),g=l&&I<.3}const _=1+(Math.min(1.15,Math.max(.6,c))-1)*Math.min(1,Math.max(0,d)),m=a.r*_,p=a.shoulder,E=h.x-p.x,b=h.y-p.y,S=Math.hypot(E,b)||1,P=vl(p,h,.45),A={x:-b/S*n,y:E/S*n},w=s<.08?{x:a.ctrl.x+A.x*u*S,y:a.ctrl.y+A.y*u*S}:{x:P.x+A.x*u*S,y:P.y+A.y*u*S};return{side:n,shoulder:p,ctrl:w,glove:h,r:m,w0:a.w0,w1:a.w1*Math.max(.55,_),open:g,squash:f}}const Wa="#151715",Id="rgba(255,248,226,.92)",Jv=Jc.base,Qv=Jc.shine,ty=Jc.dark,Ld="#fdfaf0",ey="#ddd6c4";function ny(n,t,e,i){const s=1-i;return{x:s*s*n.x+2*s*i*t.x+i*i*e.x,y:s*s*n.y+2*s*i*t.y+i*i*e.y}}function Xu(n,t,e,i){const s=1-i,r=2*s*(t.x-n.x)+2*i*(e.x-t.x),o=2*s*(t.y-n.y)+2*i*(e.y-t.y),a=Math.hypot(r,o)||1;return{x:r/a,y:o/a}}function Ml(n,t,e,i,s,r,o){const c=[],l=[];for(let h=0;h<=24;h++){const d=h/24,u=ny(t,e,i,d),f=Xu(t,e,i,d),g=(s+(r-s)*d)/2,_=-f.y,m=f.x,[p,E]=o??[-1,1];c.push({x:u.x+_*g*E,y:u.y+m*g*E}),l.push({x:u.x+_*g*p,y:u.y+m*g*p})}n.beginPath(),c.forEach((h,d)=>d?n.lineTo(h.x,h.y):n.moveTo(h.x,h.y));for(let h=l.length-1;h>=0;h--)n.lineTo(l[h].x,l[h].y);n.closePath()}function iy(n,t){const e=(s,r,o,a,c=0)=>({path:l=>{l.beginPath(),l.ellipse(s,r,o,a,c,0,Math.PI*2)}}),i=(s,r,o,a=.35)=>{const c=Math.sin(s),l=-Math.cos(s);return{line:o,path:h=>{h.beginPath(),h.moveTo(c*a,l*a),h.lineTo(c*(a+r),l*(a+r))}}};return n?[e(0,.1,.82,.78),i(-.5,.72,.38),i(-.17,.86,.38),i(.17,.86,.38),i(.5,.72,.38),i(t*1.35,.55,.36,.45)]:[e(0,.05,.88,.84),e(0,-.5,.8,.46),e(t*.8,.05,.3,.5,t*.35)]}const sy=[{path:n=>{n.beginPath(),n.moveTo(-.5,.55),n.lineTo(.5,.55),n.lineTo(.74,1.02),n.ellipse(0,1.02,.74,.3,0,0,Math.PI),n.lineTo(-.5,.55),n.closePath()}}];function br(n,t,e,i,s){n.strokeStyle=i,n.fillStyle=i;for(const r of t){if(r.path(n),r.line){n.lineWidth=r.line+e*2,n.stroke();continue}e>0&&(n.lineWidth=e*2,n.stroke()),s&&n.fill()}}function ry(n,t,e,i){const{shoulder:s,ctrl:r,glove:o,r:a,side:c}=t,l=Xu(s,r,o,1),h={x:o.x+l.x*-a*.95,y:o.y+l.y*-a*.95},d=Math.atan2(l.y,l.x)+Math.PI/2,u=-c;n.save(),n.lineJoin="round",n.lineCap="round",Ml(n,s,r,h,t.w0,t.w1),n.strokeStyle=Id,n.lineWidth=(e+i)*2,n.stroke(),n.strokeStyle=Wa,n.lineWidth=e*2,n.stroke(),n.fillStyle=Jv,n.fill(),Ml(n,s,r,h,t.w0,t.w1,[c>0?.35:-1,c>0?1:-.35]),n.fillStyle=ty,n.fill(),Ml(n,s,r,h,t.w0,t.w1,c>0?[-.62,-.3]:[.3,.62]),n.fillStyle=Qv,n.fill(),n.translate(o.x,o.y),n.rotate(d),n.scale(a*(1+t.squash*.6),a*(1-t.squash));const f=1/a,g=iy(t.open,u),_=sy;if(br(n,[...g,..._],(e+i)*f,Id,!1),br(n,g,e*f,Wa,!1),br(n,g,0,Ld,!0),n.save(),g[0].path(n),n.clip(),n.fillStyle=ey,n.beginPath(),n.ellipse(-u*.45,.55,.8,.55,0,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle=Wa,n.lineWidth=e*f*.55,n.lineCap="round",t.open)n.beginPath(),n.arc(0,.2,.38,Math.PI*1.15,Math.PI*1.85),n.stroke();else{for(const m of[-.32,0,.32])n.beginPath(),n.moveTo(m*1.05,-.94+Math.abs(m)*.2),n.quadraticCurveTo(m*.9,-.78,m*.8,-.62),n.stroke();n.lineWidth=e*f*.8;for(const m of[-.27,0,.27])n.beginPath(),n.moveTo(m,-.22),n.lineTo(m*1.08,.3),n.stroke()}br(n,_,e*f,Wa,!1),br(n,_,0,Ld,!0),n.beginPath(),n.moveTo(-.56,.7),n.quadraticCurveTo(0,.82,.56,.7),n.stroke(),n.restore()}function qu(n,t,e=18){const i=t.x-n.x,s=t.y-n.y,r=Math.hypot(i,s);if(r<1e-4)return[{...t}];const o=Math.max(1,Math.ceil(r/Math.max(1,e))),a=[];for(let c=1;c<=o;c++){const l=c/o;a.push({x:n.x+i*l,y:n.y+s*l})}return a}class ay{constructor(t=.35){this.cooldownSeconds=t}cooldownSeconds;lastHitTimes=new Map;canHit(t,e){const i=this.lastHitTimes.get(t);return i===void 0?!0:e-i>=this.cooldownSeconds}recordHit(t,e){this.lastHitTimes.set(t,e)}clear(){this.lastHitTimes.clear()}}const oy=.35;class ly{activeTouchId=null;lastPos=null;cooldowns;constructor(t=oy){this.cooldowns=new ay(t)}get isTouching(){return this.activeTouchId!==null}get touchId(){return this.activeTouchId}begin(t,e){this.activeTouchId=t,this.lastPos={...e}}updatePos(t){this.lastPos={...t}}getLastPos(){return this.lastPos?{...this.lastPos}:null}evaluateContact(t,e,i,s){if(t.kind==="enemy"||t.kind==="thug"){const r=t.id??"enemy";return e!==null?this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"sweep_throw",entity:t,heldProp:e,point:s}):{action:"cooldown",entity:t,heldProp:e,point:s}:this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"punch",entity:t,heldProp:null,point:s}):{action:"cooldown",entity:t,heldProp:null,point:s}}if(t.kind==="prop"){const r=t.id??"prop";return e===null?this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"grab",entity:t,heldProp:null,point:s}):{action:"cooldown",entity:t,heldProp:null,point:s}:this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"chain_swap",entity:t,heldProp:e,point:s}):{action:"cooldown",entity:t,heldProp:e,point:s}}if(t.kind==="dog"||t.kind==="friend"){const r=t.id??t.kind;return this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"scold",entity:t,heldProp:e,point:s}):{action:"cooldown",entity:t,heldProp:e,point:s}}if(t.kind==="cover"){const r=t.id??"cover";return this.cooldowns.canHit(r,i)?(this.cooldowns.recordHit(r,i),{action:"cover",entity:t,heldProp:e,point:s}):{action:"cooldown",entity:t,heldProp:e,point:s}}return t.kind==="flyer"?{action:"tear_flyer",entity:t,heldProp:e,point:s}:t.kind==="herald"?this.cooldowns.canHit("herald",i)?(this.cooldowns.recordHit("herald",i),{action:"offend_herald",entity:t,heldProp:e,point:s}):{action:"cooldown",entity:t,heldProp:e,point:s}:{action:"none",entity:t,heldProp:e,point:s}}evaluateSegment(t,e,i,s,r,o=16,a){const c=qu(t,e,o),l=[];for(const h of c){const d=s(),u=i(h),f=this.evaluateContact(u,d,r,h);f.action!=="none"&&f.action!=="cooldown"&&(l.push(f),a?.(f))}return this.lastPos={...e},l}evaluateRelease(t,e,i){return e===null?(this.reset(),{action:"none",point:t}):i&&(i.kind==="enemy"||i.kind==="thug")?(this.reset(),{action:"release_throw",entity:i,heldProp:e,point:t}):(this.reset(),{action:"none",heldProp:e,point:t})}reset(){this.activeTouchId=null,this.lastPos=null}resetAll(){this.reset(),this.cooldowns.clear()}}const Yu="long-arms.settings.v1",$u=matchMedia("(prefers-reduced-motion: reduce)");let zn=!1,mi=!1,jr;try{const n=JSON.parse(localStorage.getItem(Yu)??"null");typeof n=="object"&&n!==null&&("newYear"in n&&n.newYear===!0&&(mi=!0),"muted"in n&&typeof n.muted=="boolean"&&(zn=n.muted),"reducedMotion"in n&&typeof n.reducedMotion=="boolean"&&(jr=n.reducedMotion))}catch{zn=!1,jr=void 0}const ia=()=>jr??$u.matches;function th(){document.documentElement.dataset.reducedMotion=String(ia())}th();$u.addEventListener("change",th);let _n,Sl=!0;function sa(){if(!(zn||!Sl))try{_n??=new AudioContext,_n.state==="suspended"&&_n.resume().catch(()=>{Sl=!1})}catch{Sl=!1}}const cy={ui:[["sine",520,300,.1,.05,0]],whoosh:[["sine",180,420,.16,.02,.9]],hit:[["triangle",150,48,.16,.09,.5],["square",420,160,.05,.025,0]],throw:[["triangle",300,70,.18,.08,.4]],ko:[["sine",660,1320,.22,.035,0],["sine",990,1980,.22,.02,0]],grab:[["sine",230,380,.1,.06,0]],cover:[["square",110,60,.09,.05,.6]],miss:[["sine",260,90,.2,.03,.5]],dog:[["sine",880,520,.32,.05,0],["sine",700,400,.3,.03,0]],attack:[["sawtooth",90,40,.25,.07,.7]],windup:[["sine",300,520,.18,.025,0]],ding:[["sine",1568,1560,1.2,.08,0],["sine",3136,3120,.7,.03,0],["triangle",784,780,.9,.03,0]],slide:[["sine",1400,260,.9,.06,0]],yuck:[["sawtooth",210,120,.28,.035,.3]],toss:[["sine",260,620,.14,.03,.8]],thud:[["triangle",120,55,.14,.07,.5]],bell:[["sine",988,980,1.6,.07,0],["sine",1976,1960,.9,.025,0],["triangle",494,490,1.4,.035,0]],cuckoo:[["sine",784,780,.2,.06,0,0],["sine",622,620,.35,.06,0,.24],["sine",784,780,.2,.05,0,.75],["sine",622,620,.35,.05,0,.99]],buzz:[["sawtooth",110,108,.45,.03,.5],["square",220,218,.3,.012,0,.1]],flop:[["sine",320,110,.35,.04,.6]],shatter:[["square",2400,1800,.18,.02,.9],["triangle",1600,900,.25,.025,.6],["sine",3200,2600,.12,.015,0]],huff:[["sawtooth",330,180,.12,.04,.4],["sawtooth",300,150,.2,.035,.5,.14]],squeak:[["square",1300,1900,.09,.035,0],["square",1900,1100,.16,.03,0,.09]],harp:[0,4,7,12,16,19,24,28].map((n,t)=>["triangle",523*2**(n/12),523*2**(n/12)*.995,.9,.035,0,t*.07]),whistle:[["sine",2300,500,1.1,.045,0]],crash:[["sawtooth",90,35,.6,.09,.8],["square",1200,300,.4,.03,.9,.03],["triangle",60,40,.7,.08,.3]],strike:[["square",900,300,.12,.04,.8],["triangle",200,60,.4,.06,.7,.05],["square",1400,500,.2,.02,.9,.12]],splat:[["sine",240,60,.25,.07,.7]],zing:[["sawtooth",400,1400,.12,.03,.2]],steal:[["sine",600,1200,.08,.04,0],["sine",1200,600,.12,.03,0,.08]],pop:[["sine",220,660,.09,.05,.2]],geyser:[["sine",300,900,.9,.04,.95]],iris:[["triangle",880,440,.25,.03,0],["triangle",660,330,.3,.03,0,.12]],boing:[["sine",140,420,.35,.06,0]]};let Xa;function Et(n){if(zn||document.hidden||!_n||_n.state!=="running")return;const t=_n;if(t.currentTime,!Xa){Xa=t.createBuffer(1,t.sampleRate*.4,t.sampleRate);const e=Xa.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}for(const[e,i,s,r,o,a,c]of cy[n]){const l=t.currentTime+(c??0),h=t.createGain();h.connect(t.destination),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(o,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+r);const d=t.createOscillator();d.type=e,d.frequency.setValueAtTime(i,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,s),l+r*.8);const u=t.createGain();if(u.gain.value=1-a*.7,d.connect(u),u.connect(h),d.start(l),d.stop(l+r+.02),d.onended=()=>{d.disconnect(),u.disconnect(),h.disconnect()},a>0){const f=t.createBufferSource(),g=t.createBiquadFilter(),_=t.createGain();f.buffer=Xa,g.type="bandpass",g.frequency.setValueAtTime(i*4,l),g.frequency.exponentialRampToValueAtTime(Math.max(60,s*4),l+r),_.gain.value=a,f.connect(g),g.connect(_),_.connect(h),f.start(l),f.stop(l+r),f.onended=()=>{f.disconnect(),g.disconnect(),_.disconnect()}}}}let Er;function hy(n){if(!(n&&!zn&&!document.hidden&&_n?.state==="running")){if(Er){const d=Er;Er=void 0,d.gain.gain.setTargetAtTime(0,_n.currentTime,.05),setTimeout(()=>{d.src.stop(),d.lfo.stop(),d.src.disconnect(),d.gain.disconnect()},300)}return}if(Er||!_n)return;const e=_n,i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let d=0;d<i;d++)r[d]=Math.random()*2-1;const o=e.createBufferSource();o.buffer=s,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=2200,a.Q.value=1.4;const c=e.createGain();c.gain.value=0,c.gain.setTargetAtTime(.05,e.currentTime,.08);const l=e.createOscillator(),h=e.createGain();l.frequency.value=9,h.gain.value=900,l.connect(h),h.connect(a.frequency),o.connect(a),a.connect(c),c.connect(e.destination),o.start(),l.start(),Er={src:o,gain:c,lfo:l}}function bl(){try{localStorage.setItem(Yu,JSON.stringify({muted:zn,newYear:mi,reducedMotion:jr}))}catch{document.querySelector("#settings-note")?.replaceChildren("Настройки действуют до закрытия вкладки.")}}function dy(){const n=(t,e,i)=>`<button id="${t}" aria-pressed="${i}">${e}<i aria-hidden="true"></i></button>`;return`<div class="settings" role="group" aria-label="Настройки">
    ${n("new-year","Новый год",mi)}
    ${n("mute","Без звука",zn)}
    ${n("motion","Меньше движения",ia())}
    <span id="settings-note" role="status"></span>
  </div>`}function uy(n){document.getElementById("new-year")?.addEventListener("click",()=>{mi=!mi,bl(),n()}),document.getElementById("mute")?.addEventListener("click",()=>{zn=!zn,bl(),zn||(sa(),Et("ui")),n()}),document.getElementById("motion")?.addEventListener("click",()=>{jr=!ia(),th(),bl(),n()})}let El;function fy(n){if(zn||document.hidden||!_n||_n.state!=="running")return!1;const t=_n,e=t.currentTime+.03;if(El){const r=El;r.gain.setTargetAtTime(0,t.currentTime,.03),setTimeout(()=>r.disconnect(),400)}const i=t.createGain();i.gain.value=.9;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=3200,s.Q.value=.4,i.connect(s),s.connect(t.destination),El=i;for(const r of n){const o=440*2**((r.midi-69)/12),a=e+r.t,c=a+r.dur+.25,l=t.createGain();l.connect(i),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.045*r.vel,a+.005),l.gain.exponentialRampToValueAtTime(.012*r.vel,a+Math.min(.18,r.dur)),l.gain.exponentialRampToValueAtTime(1e-4,c);for(const[h,d,u]of[["triangle",-9,1],["triangle",9,1],["square",3,.12]]){const f=t.createOscillator(),g=t.createGain();f.type=h,f.frequency.value=o,f.detune.value=d,g.gain.value=u,f.connect(g),g.connect(l),f.start(a),f.stop(c+.02),f.onended=()=>{f.disconnect(),g.disconnect()}}}return!0}let Ku=Hu(()=>null);try{Ku=Hu(n=>localStorage.getItem(n))}catch{}const C=new Nv(Ku,n=>{try{localStorage.setItem(Ou,JSON.stringify(n))}catch{C.message="Сохранение недоступно в этом браузере."}}),qn=document.querySelector("#app");qn.innerHTML='<div id="safe-probe"></div><div id="stage"><canvas id="scene" aria-label="Трёхмерный двор и задиры"></canvas><div id="film" aria-hidden="true"></div><div id="herald" hidden></div><canvas id="arm" aria-hidden="true"></canvas></div><div id="ui"></div><div id="orientation-prompt" class="orientation-overlay" hidden></div>';const an=document.querySelector("#ui"),bi=document.querySelector("#orientation-prompt");let Ud=!1;function ar(){if(!bi)return;if(!(window.innerHeight>window.innerWidth&&!Ud)){bi.hidden=!0,bi.innerHTML="";return}(bi.hidden||!bi.querySelector("#portrait-bypass"))&&(bi.hidden=!1,bi.innerHTML='<div class="orientation-card" role="dialog" aria-modal="true" aria-labelledby="orient-title"><div class="orientation-icon" aria-hidden="true"><svg viewBox="0 0 48 48" width="52" height="52"><rect x="13" y="7" width="22" height="34" rx="4" fill="none" stroke="#f4f1e8" stroke-width="3"/><line x1="20" y1="35" x2="28" y2="35" stroke="#f4f1e8" stroke-width="3" stroke-linecap="round"/><path d="M 37 15 A 13 13 0 0 1 37 31" fill="none" stroke="#c7f653" stroke-width="3" stroke-dasharray="4 2"/><polyline points="34,31 38,33 40,28" fill="none" stroke="#c7f653" stroke-width="3" stroke-linejoin="round"/></svg></div><div class="eyebrow" style="justify-content:center">ГОРИЗОНТАЛЬНЫЙ РЕЖИМ</div><h2 id="orient-title">ПОВЕРНИТЕ<br><em>УСТРОЙСТВО</em></h2><p>Пожалуйста, переверните устройство в горизонтальный режим</p><div class="buttons" style="justify-content:center"><button id="portrait-bypass" class="secondary" type="button">Продолжить</button></div></div>',bi.querySelector("#portrait-bypass")?.addEventListener("click",()=>{sa(),Et("ui"),Ud=!0,ar()}))}C.briefings=!0;C.touch=matchMedia("(pointer: coarse)").matches;addEventListener("pointerdown",n=>{C.touch=n.pointerType==="touch"},{capture:!0});const Ro=Ov(document.querySelector("#herald"),()=>ju());function ju(){!C.briefing||C.mode!=="play"||(sa(),Et("ui"),C.skipBriefing(),ce())}{const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");if(t){const e=t.createImageData(128,128);for(let i=0;i<e.data.length;i+=4){const s=Math.random()*255;e.data[i]=e.data[i+1]=e.data[i+2]=s,e.data[i+3]=255}t.putImageData(e,0,0)}document.getElementById("film")?.style.setProperty("--grain",`url(${n.toDataURL()})`)}const Rt=document.querySelector("#scene"),On=new Zx({canvas:Rt,antialias:!0,alpha:!1});On.setPixelRatio(Math.min(devicePixelRatio,2));On.shadowMap.enabled=!0;On.shadowMap.type=$d;On.outputColorSpace=fe;On.autoClear=!1;On.info.autoReset=!1;const ln=new Kp;ln.background=new Xt("#e2e2e2");ln.fog=new zc("#e2e2e2",14,42);const ue=new mn(50,1,.3,90),Dr=new lm("#ffffff","#6e6e6e",2.4);ln.add(Dr);const Be=new dm("#ffffff",3);Be.position.set(-7,14,10);Be.castShadow=!0;Be.shadow.mapSize.set(2048,2048);Be.shadow.bias=-6e-4;Be.shadow.normalBias=.02;Be.shadow.camera.left=-16;Be.shadow.camera.right=16;Be.shadow.camera.top=16;Be.shadow.camera.bottom=-16;ln.add(Be);function yc(n){const t=document.createElement("canvas");t.width=4,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(const[r,o]of n)i.addColorStop(r,o);e.fillStyle=i,e.fillRect(0,0,4,256);const s=new gi(t);return s.colorSpace=fe,s}const py={street:yc(po.street.sky),bar:yc(po.bar.sky)},Zu=()=>C.mode==="menu"||C.mode==="select"?1:C.level,eh=(n=C.level)=>pe[n].look==="bar";let Mc;const my=yc([[0,"#112342"],[.6,"#526f97"],[1,"#f4cad0"]]);function gy(n){const t=pe[n].look,e=po[t];if(ln.background=py[t],ln.fog.color.set(e.fog),ln.fog.near=e.near,ln.fog.far=e.far,Dr.color.set(e.hemi[0]),Dr.groundColor.set(e.hemi[1]),Dr.intensity=e.hemi[2],Be.color.set(e.sun[0]),Be.intensity=e.sun[1],no=e.sunAt,mi){Mc??=Xv(Yn);const i=t==="street";i&&(ln.background=my),ln.fog.color.set(i?"#90a9cc":"#462e28"),Dr.color.set(i?"#b7d9ff":"#ffebbc"),Be.color.set(i?"#93b9f4":"#ffc581")}Mc?.show(mi)}let no=po.bar.sunAt;ln.add(Be.target);function Nd(n){Be.position.set(no[0]+n,no[1],no[2]),Be.target.position.set(n,0,0),Be.target.updateMatrixWorld()}const mo=n=>"./assets/"+n,Ju=new _u({color:"#202320"}),Fd=new Map;function Pn(n){let t=Fd.get(n);return t||(t=new pi({color:n,roughness:.9,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),Fd.set(n,t)),t}function qt(n,t,e,i,s,r,o,a,c=!0){const l=new At(new jn(t,e,i),Pn(s));return l.position.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,n.add(l),c&&l.add(new em(new im(l.geometry),Ju)),l}const _y=n=>new L((n.min.x+n.max.x)/2,(n.min.y+n.max.y)/2,(n.min.z+n.max.z)/2),xy=n=>new L(n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z),or=new Map;function vy(n,t){const e=new Fe,i=_y(t),s=xy(t);if(e.position.set(i.x,t.min.y,i.z),n.add(e),or.set(t.id,e),t.look==="barrel"){const r=new At(new en(s.x/2,s.x/2*.94,s.y,20),Pn(t.color));r.position.y=s.y/2,r.castShadow=r.receiveShadow=!0,e.add(r);for(const a of[.18,.82]){const c=new At(new en(s.x/2+.018,s.x/2+.018,.07,20,1,!0),Pn("#2a2e2a"));c.position.y=s.y*a,e.add(c)}const o=new At(new hs(s.x/2*.9,20),Pn("#1f2422"));o.rotation.x=-Math.PI/2,o.position.y=s.y+.004,e.add(o)}else if(t.look==="crate"||t.look==="pallet"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0);const r=t.look==="crate"?3:5;for(let o=0;o<r;o++)qt(e,s.x*.96,.05,.03,"#7b5532",0,s.y*(o+.5)/r,s.z/2+.02,!1)}else if(t.look==="dumpster")qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0),qt(e,s.x+.08,.09,s.z+.08,"#2b4f39",0,s.y+.045,0),qt(e,s.x*.8,.16,.03,"#f1e7c3",0,s.y*.55,s.z/2+.02,!1);else if(t.look==="van"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0),qt(e,.9,.6,.03,"#2d3a40",s.x/2-.6,s.y*.72,s.z/2+.02,!1),qt(e,s.x*.55,.2,.03,"#f359a4",-.4,s.y*.38,s.z/2+.02,!1);for(const r of[-s.x/2+.55,s.x/2-.55]){const o=new At(new en(.34,.34,.25,16),Pn("#1f2321"));o.rotation.x=Math.PI/2,o.position.set(r,.09-t.min.y+.25,s.z/2-.1),e.add(o)}}else if(t.look==="barrier"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0);for(let r=0;r<4;r++)qt(e,.32,s.y*.7,.03,"#e55a3a",-s.x/2+.35+r*.6,s.y*.5,s.z/2+.02,!1)}else if(t.look==="piano"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0),qt(e,s.x+.1,.08,s.z+.1,"#241a15",0,s.y+.04,0),qt(e,s.x*.92,.1,.32,"#efe9da",0,s.y*.6,s.z/2+.16);for(let r=0;r<14;r++)qt(e,.045,.05,.18,"#161311",-s.x*.42+r*s.x*.065,s.y*.6+.07,s.z/2+.12,!1);qt(e,s.x*.7,s.y*.3,.03,"#5a4436",0,s.y*.8,s.z/2+.02,!1)}else if(t.look==="table"){const r=new At(new en(s.x/2,s.x/2+.08,s.y,24),Pn(t.color));r.position.y=s.y/2,r.castShadow=r.receiveShadow=!0,e.add(r);const o=new At(new en(s.x/2+.06,s.x/2+.06,.06,24),Pn("#4a3a2e"));o.position.y=s.y+.03,e.add(o);const a=new At(new en(.05,.05,.25,8),Pn("#f2efe6"));a.position.set(.2,s.y+.18,0),e.add(a)}else if(t.look==="counter"){qt(e,s.x,s.y-.1,s.z,t.color,0,(s.y-.1)/2,0),qt(e,s.x+.2,.1,s.z+.2,"#3a2a1e",0,s.y-.05,.05);for(let o=0;o<6;o++)qt(e,s.x/6-.2,s.y*.55,.03,"#7d5a40",-s.x/2+(o+.5)*s.x/6,s.y*.45,s.z/2+.02,!1);const r=new At(new en(.04,.04,s.x,8),Pn("#b9b9b9"));r.rotation.z=Math.PI/2,r.position.set(0,.22,s.z/2+.2),e.add(r)}else if(t.look==="shelves"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0);for(let r=0;r<3;r++){qt(e,s.x*.94,.06,.2,"#2c221a",0,.9+r*.7,s.z/2+.08,!1);for(let o=0;o<11;o++){const a=new At(new en(.07,.08,.38+o%3*.06,8),Pn(["#3d4a35","#5a3a26","#77705e"][(o+r)%3]));a.position.set(-s.x*.43+o*s.x*.086,1.13+r*.7,s.z/2+.1),e.add(a)}}}else if(t.look==="interior"){qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0,!1);const r=new At(new ke(s.x*.5,s.y*.4),new Se({color:"#f7d58a",fog:!0}));r.position.set(s.x*.18,s.y*.62,s.z/2+.01),e.add(r)}else qt(e,s.x,s.y,s.z,t.color,0,s.y/2,0,t.look!=="wall")}function yy(n,t){const e=t.filter(s=>s.look==="wall");if(!e.length)return;const i=e[0].max.z+.04;for(const s of t.filter(r=>r.look==="interior")){const r=s.min.x+.5,o=s.max.x-.5,a=s.min.y+1.2,c=s.max.y-.6;qt(n,o-r+.3,.14,.1,"#efe7cc",(r+o)/2,a-.07,i),qt(n,o-r+.3,.14,.1,"#efe7cc",(r+o)/2,c+.07,i);for(const l of[r-.08,o+.08])qt(n,.14,c-a,.1,"#efe7cc",l,(a+c)/2,i)}}function My(n,t){const e=[];let i=0;return n.updateMatrixWorld(!0),n.traverse(s=>{if(!(s instanceof At)||t.has(s))return;const r=new sr().setFromObject(s);r.max.y-r.min.y<.5||e.push({id:"scenery-"+i++,kind:"scenery",min:r.min.clone(),max:r.max.clone()})}),e}function Sy(){const n=new Fe;qt(n,41.5,.25,60,"#a7aaa0",-11.25,-.125,-10,!1),qt(n,.3,.14,60,"#c9cbc2",9.5,.07,-10),qt(n,12,.02,9,"#bdbdb0",0,.01,2.5,!1),qt(n,4,9,16,"#a9afa5",-9.5,4.5,-2);for(let i=2;i<8;i+=2.6)for(let s=-8;s<5;s+=3.2)qt(n,.1,1.5,1.1,"#59675f",-7.47,i,s);qt(n,21,2,.3,"#9da497",-2.5,10,-9);for(const i of[-4.2,-6.6])qt(n,.9,5.2,.9,"#8f8a80",7.4,2.6,i);qt(n,.9,.7,3.3,"#8f8a80",7.4,5.55,-5.4),qt(n,1.6,10,3,"#a3a59b",8.6,5,-10.1),qt(n,.1,4.6,.1,"#596358",-6.5,2.3,-4.5),qt(n,.1,4.6,.1,"#596358",6.5,2.3,-4.5);const t=new At(new en(.015,.015,13,4),Pn("#2b2f2b"));t.rotation.z=Math.PI/2,t.position.set(0,4.45,-4.5),n.add(t),["#f359a4","#c7f653","#f4f1e8","#6fb6c6","#f6c453"].forEach((i,s)=>{const r=new At(new ke(.9,1.1),new pi({color:i,side:qe,roughness:1}));r.position.set(-4.6+s*2.2,3.85,-4.5+s%2*.02),r.rotation.z=s%2?.05:-.04,r.castShadow=!0,n.add(r),r.userData.sway=s,r.userData.cloth=i}),qt(n,.16,5.6,.16,"#596358",-5.4,2.8,-6);const e=new At(new ds(.28,14,10),new Se({color:"#f7ffe0"}));return e.position.set(-5.4,5.7,-6),n.add(e),n}const nh=[],Yn={},Qu={},tf=[],ef=[],ss=new Map,Co=[],go=new Oe;go.colorSpace=fe;new Su().load(mo("gen_bar_backdrop.png"),n=>{go.image=n.image,go.needsUpdate=!0},void 0,()=>{});const ih=[1,2];for(const n of ih){const t=new Fe;ln.add(t),Yn[n]=t;const e=new Fe;if(t.add(e),eh(n))e.add(qv(go));else{const s=Sy(),r=Bv({left:!1});s.position.x=oi,r.position.x=ai,e.add(s,r)}e.traverse(s=>{s.userData.sway!==void 0&&tf.push(s),s.userData.swing!==void 0&&ef.push(s),s.userData.lamp!==void 0&&ss.set("gag-lamp-"+s.userData.lamp,s),s.userData.bell!==void 0&&ss.set("gag-bell-"+s.userData.bell,s),s.userData.cloth&&Co.push(s)});const i=pe[n];for(const s of i.covers)vy(t,s);yy(t,i.covers),Qu[n]=My(e,new Set)}function nf(n){const t=document.createElement("canvas");t.width=512,t.height=640;const e=t.getContext("2d");e.lineJoin="round",e.lineCap="round",e.strokeStyle="#202522",e.lineWidth=12;function i(o,a,c,l,h){e.fillStyle=h,e.beginPath(),e.ellipse(o,a,c,l,0,0,Math.PI*2),e.fill(),e.stroke()}function s(o,a){e.fillStyle=a,e.beginPath(),o.forEach(([c,l],h)=>h?e.lineTo(c,l):e.moveTo(c,l)),e.closePath(),e.fill(),e.stroke()}n==="enemy"?(s([[130,420],[120,591],[208,591],[240,450],[277,590],[368,590],[355,410]],"#3e4741"),s([[157,232],[100,252],[42,377],[100,411],[155,330],[148,465],[365,465],[354,327],[405,386],[465,347],[392,250],[333,229]],"#b6d451"),i(259,167,91,105,"#f1cbae"),s([[165,137],[177,69],[254,43],[333,76],[353,126],[285,103],[236,122]],"#444b43"),i(221,180,6,9,"#222722"),i(297,179,6,9,"#222722")):n==="dog"?(e.strokeStyle="#d3ed64",e.lineWidth=15,e.beginPath(),e.ellipse(260,95,88,26,-.15,0,Math.PI*2),e.stroke(),e.strokeStyle="#222722",e.lineWidth=12,i(253,420,118,150,"#e7ddbd"),i(260,262,108,100,"#e7ddbd"),i(263,280,28,19,"#262e26")):n==="bottle"?(s([[210,103],[300,103],[302,235],[354,296],[354,600],[160,600],[160,297],[209,237]],"#94be6a"),s([[207,103],[207,70],[306,70],[306,105]],"#f7c56d"),s([[163,333],[350,333],[350,462],[163,462]],"#eee9d3"),e.fillStyle="#252d24",e.font="bold 37px Arial",e.fillText("КВАС",195,410)):n==="barrel"?(s([[133,178],[379,178],[402,600],[111,600]],"#d63434"),i(256,180,123,35,"#f05050"),s([[128,260],[385,260],[389,293],[125,293]],"#272d28"),s([[117,470],[396,470],[399,504],[114,504]],"#272d28"),e.fillStyle="#f9d846",e.fillRect(145,330,222,70),e.font="900 46px Arial",e.fillStyle="#263126",e.fillText("БАМ!",200,382)):(s([[15,120],[495,120],[495,480],[15,480]],"#c7f653"),e.fillStyle="#222722",e.textAlign="center",e.font="900 75px Arial",e.fillText("ДВОР",256,270),e.fillText("№ 02",256,370));const r=new gi(t);return r.colorSpace=fe,r}const by=new Su;function Te(n,t){const e=nf(t);return by.load(mo(n),i=>{e.image=i.image,e.needsUpdate=!0},void 0,()=>{}),e}const Zn={enemy:Te("bully.png","enemy"),dog:Te("gen_dog_sit.png","dog"),...Object.fromEntries(Jx.map(n=>[n,Te(Ne[n].sprite,n==="barrel"||n==="hat"?"barrel":"bottle")]))},sf={walrus:Te("gen_walrus.png","enemy"),bulldog:Te("gen_bulldog.png","enemy")},Xe={windup:Te("gen_cat_windup.png","enemy"),hurt:Te("gen_cat_hurt.png","enemy"),ko:Te("gen_cat_ko.png","enemy"),walk:Te("gen_dog_walk.png","dog"),sad:Te("gen_dog_sad.png","dog")},lr=Object.fromEntries(["granny","kitten","pigeon","drunk"].map(n=>[n,{idle:Te(`gen_${n}_idle.png`,"dog"),mad:Te(`gen_${n}_mad.png`,"dog"),fury:Te(`gen_${n}_fury.png`,"dog")}]));{const n=Te("gen_mole_hurt.png","dog");lr.mole={idle:Te("gen_mole_up.png","dog"),lantern:Te("gen_mole_lantern.png","dog"),mad:n,fury:n}}{const n=Te("gen_weasel.png","dog");lr.bartender={idle:n,mad:n,fury:n}}const Qs=Object.fromEntries(["rat","gang","kid"].map(n=>[n,{appear:Te(`gen_${n}_appear.png`,"enemy"),attack:Te(`gen_${n}_attack.png`,"enemy"),ko:Te(`gen_${n}_ko.png`,"enemy")}]));for(const n of[...Object.values(Zn),...Object.values(Xe),...Object.values(sf),...Object.values(lr).flatMap(t=>Object.values(t)),...Object.values(Qs).flatMap(t=>Object.values(t))])n.colorSpace=fe,n.anisotropy=4;const rf=new Map([[Zn.enemy,"idle"],[Zn.dog,"sit"],...Object.entries(Xe).map(([n,t])=>[t,n]),...Object.values(lr).flatMap(n=>Object.entries(n).map(([t,e])=>[e,t])),...Object.values(Qs).flatMap(n=>Object.entries(n).map(([t,e])=>[e,t]))]);function ci(n,t){if(n.skin&&n.kind==="enemy"){n.frame=t===Xe.windup?"windup":t===Xe.hurt?"hurt":t===Xe.ko?"ko":"idle";return}n.sprite.material.map!==t&&(n.frame=rf.get(t),n.sprite.material.map=t,n.sprite.customDepthMaterial.map=t)}nh.push(nf("sign"));const af=new At(new ke(1.6,1.25),new Se({map:nh[0],alphaTest:.5}));af.position.set(-6.3+oi,2.5,-8.8);Yn[2].add(af);const Ai=pe[1].covers.find(n=>n.id===pe[1].landing?.cover),_o=1.35,Ey=$e.hat.h*$e.hat.inset[3]*_o,En=new At(new ke($e.hat.w,$e.hat.h).translate(0,$e.hat.h/2,0),new Se({map:Zn.hat,alphaTest:.5,side:qe}));En.visible=!1;En.renderOrder=2;En.scale.set(_o,-_o,1);function Sc(){if(!En.visible)return null;const n=En.position,t=Wt({x:n.x,y:n.y-.04,z:n.z}),e=Wt({x:n.x+$e.hat.w*_o*.36,y:n.y-.04,z:n.z});return{x:t.x,y:t.y,r:Math.abs(e.x-t.x)}}for(const n of nh)Wu(n.image);for(const n of ih)jv(Yn[n]);vc(Ju.color);for(const n of Co)n.material=n.material.clone(),n.material.color.set(n.userData.cloth);{const n=pe[1].gags.find(l=>l.id==="gag-cuckoo"),t=.66/.852,e=t/.8,i=new At(new ke(t,e).translate(0,e/2,0),new Se({map:Te("gen_cuckoo.png","barrel"),alphaTest:.5}));i.material.map.colorSpace=fe,i.position.set((n.min.x+n.max.x)/2,n.min.y-.02,n.max.z-.02),Yn[1].add(i),ss.set("gag-cuckoo",i);const s=document.createElement("canvas");s.width=256,s.height=150;const r=s.getContext("2d");if(r){r.fillStyle="#fff4d6",r.fillRect(0,0,256,150),r.strokeStyle="#3a2a1e",r.lineWidth=2;for(let l=34;l<=114;l+=16)r.beginPath(),r.moveTo(14,l),r.lineTo(242,l),r.stroke();r.font="900 54px Georgia",["#e8475f","#2f6fe0","#e8475f","#2f9c5a","#2f6fe0"].forEach((l,h)=>{r.fillStyle=l,r.fillText("♪",22+h*46,96-h%3*14)}),r.strokeStyle="#151715",r.lineWidth=6,r.strokeRect(3,3,250,144)}const o=new gi(s);o.colorSpace=fe;const a=pe[1].covers.find(l=>l.id==="piano"),c=new At(new ke(.62,.36),new Se({map:o}));c.position.set((a.min.x+a.max.x)/2,a.max.y*.8,a.max.z+.045),c.rotation.x=-.12,Yn[1].add(c);for(const l of["gag-bell-0","gag-bell-1"]){const h=ss.get(l);if(!h)continue;const d=h.getWorldPosition(new L),u=new At(new ds(.17,16,8,0,Math.PI*2,0,Math.PI/2),new pi({color:"#e0a83a",metalness:.6,roughness:.3,side:qe}));u.position.set(d.x,d.y-.3,d.z),Yn[2].add(u),u.userData.ringer=l;const f=new At(new ds(.05,8,6),new pi({color:"#c8742a"}));f.position.y=-.04,u.add(f),ss.set(l,u)}}{const n=new At(new jn(1.1,.02,.5),new pi({color:"#7c3ae6",roughness:.7}));n.position.set(.9,Ai.max.y+.01,(Ai.min.z+Ai.max.z)/2+.05),Yn[1].add(n,En);const t=new At(new ds(.13,16,8,0,Math.PI*2,0,Math.PI/2),new pi({color:"#e0a83a",metalness:.6,roughness:.3}));t.position.set(-.1,Ai.max.y,n.position.z),Yn[1].add(t)}function wy(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.lineWidth=20,t.strokeStyle="#202320",t.beginPath(),t.arc(64,64,44,0,Math.PI*2),t.stroke(),t.fillStyle="#ffcb3e",t.fill(),t.lineWidth=8,t.strokeStyle="#ff4936",t.stroke(),t.fillStyle="#201714",t.font="900 78px Arial",t.textAlign="center",t.fillText("!",64,91);const e=new gi(n);return e.colorSpace=fe,e}const kd=wy(),of=new Se({color:"#262626",transparent:!0,opacity:.28,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function cr(n,t=256,e=128){const i=document.createElement("canvas");i.width=t,i.height=e;const s=i.getContext("2d");s.lineJoin="round",s.lineCap="round",n(s);const r=new gi(i);return r.colorSpace=fe,r}const Ty=cr(n=>{n.lineWidth=22,n.strokeStyle="#3a2f18",n.beginPath(),n.ellipse(128,64,92,30,0,0,Math.PI*2),n.stroke(),n.lineWidth=13,n.strokeStyle="#ffe27a",n.stroke()});function Ay(n,t,e,i){n.beginPath();for(let s=0;s<=10;s++){const r=-Math.PI/2+s*Math.PI/5,o=s%2?i*.45:i;n.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}n.closePath(),n.fillStyle="#ffe14d",n.fill(),n.lineWidth=6,n.strokeStyle="#1c1d1a",n.stroke()}const Ry=cr(n=>{for(let t=0;t<5;t++){const e=t/5*Math.PI*2;Ay(n,128+Math.cos(e)*92,64+Math.sin(e)*34,20)}}),Cy=cr(n=>{n.strokeStyle="#1c1d1a",n.lineWidth=7,n.fillStyle="#9aa6b4",n.beginPath(),n.arc(90,52,30,Math.PI*.5,Math.PI*1.6),n.arc(130,38,34,Math.PI*1.05,Math.PI*1.95),n.arc(172,54,28,Math.PI*1.4,Math.PI*.5),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#3d7fd6",n.lineWidth=6;for(const t of[96,124,152,176])n.beginPath(),n.moveTo(t,92),n.lineTo(t-6,116),n.stroke()}),zd=cr(n=>{n.beginPath(),n.arc(64,64,56,0,Math.PI*2),n.fillStyle="#fff9e2",n.fill(),n.strokeStyle="#202320",n.lineWidth=10,n.stroke(),n.beginPath(),n.moveTo(64,99),n.bezierCurveTo(-15,45,43,13,64,47),n.bezierCurveTo(85,13,143,45,64,99),n.fillStyle="#de2148",n.fill()},128,128),Py=cr(n=>{n.font="900 54px Georgia",n.lineWidth=7,n.strokeStyle="#1c1d1a",n.fillStyle="#9fd3ff",[[30,110,1],[100,72,.8],[170,40,.6]].forEach(([t,e,i])=>{n.save(),n.translate(t,e),n.scale(i,i),n.strokeText("Z",0,0),n.fillText("Z",0,0),n.restore()})}),Dy=cr(n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"rgba(255,240,170,0)"),t.addColorStop(.25,"rgba(255,240,170,.55)"),t.addColorStop(1,"rgba(255,240,170,.1)"),n.fillStyle=t,n.beginPath(),n.moveTo(90,0),n.lineTo(166,0),n.lineTo(240,512),n.lineTo(16,512),n.closePath(),n.fill()},256,512);function Xi(n,t,e,i=2){const s=new uc(new oo({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(t,e,1),s.renderOrder=i,s}const us=new Fe;ln.add(us);const sn=new Map,Ki=[],Fr=new Map;function Iy(n){const t=wo(n.kind,n.who),e=new Fe,i=new Fe;e.add(i);const s=n.kind==="enemy"?new ke(t.w,t.h,10,14):new ke(t.w,t.h);s.translate(0,t.h/2,0);const r=n.kind==="enemy"&&n.skin&&(n.skin==="walrus"||n.skin==="bulldog")?n.skin:void 0,o=r?sf[r]:n.kind==="friend"?lr[n.who].idle:n.kind==="thug"?Qs[n.who].appear:Zn[n.kind],a=new Se({map:o,alphaTest:.5,side:qe}),c=new At(s,a);if(c.castShadow=!0,c.customDepthMaterial=new Mu({depthPacking:ru,map:o,alphaTest:.5}),i.add(c),n.y<=.01&&n.who!=="mole"){const h=new At(new hs(t.w*.36,24),of);h.rotation.x=-Math.PI/2,h.position.y=.035,h.scale.y=.45,h.renderOrder=1,e.add(h)}const l={kind:n.kind,group:e,body:i,sprite:c,flash:0,sad:0,skin:r,who:n.who,facing:n.kind==="enemy"&&n.x<0?-1:n.kind==="thug"?-(n.side??1):1};return n.kind==="friend"&&(l.badge=Xi(zd,.44,.44),i.add(l.badge),n.who==="drunk"&&(l.zzz=Xi(Py,.7,.35),l.zzz.position.set(.45,t.h*.95,0),i.add(l.zzz))),n.kind==="thug"&&(l.warning=new uc(new oo({map:kd,depthWrite:!1})),l.warning.position.set(0,t.h*.82,0),i.add(l.warning),n.from==="manhole"&&(l.hole=new At(new hs(.62,24),new Se({color:"#141414"})),l.hole.rotation.x=-Math.PI/2,l.hole.scale.y=.5,l.hole.renderOrder=1,e.add(l.hole))),l.frame=r?"idle":rf.get(o),n.kind==="enemy"&&(l.warning=new uc(new oo({map:kd,depthWrite:!1})),l.warning.position.set(0,t.h+.3,0),i.add(l.warning),l.stars=Xi(Ry,1.1,.55),l.stars.position.set(0,t.h*.97,.05),l.stars.visible=!1,i.add(l.stars)),n.kind==="dog"&&(l.halo=Xi(Ty,.62,.31),i.add(l.halo),l.badge=Xi(zd,.44,.44),i.add(l.badge),l.cloud=Xi(Cy,.8,.4),l.cloud.visible=!1,i.add(l.cloud),l.beam=Xi(Dy,1.6,6,1),l.beam.visible=!1,e.add(l.beam)),us.add(e),sn.set(n.id,l),l}function Os(n){us.remove(n.group),n.group.traverse(t=>{t instanceof At&&t.geometry&&t.geometry.dispose()}),n.sprite.material.dispose()}const Ly=[{id:-1,kind:"enemy",skin:"walrus",x:-2.55,y:0,z:2.2,age:1,deadline:60},{id:-2,kind:"dog",x:.2,y:0,z:-.7,age:1,deadline:1/0},{id:-3,kind:"friend",who:"bartender",x:.3,y:.3,z:-3.15,age:1,deadline:60}],Uy=()=>C.mode==="menu"||C.mode==="select"?Ly:C.actors;function ns(n,t=0){const e=Uy(),i=!ia();for(const[s,r]of sn)if(!e.some(o=>o.id===s)){sn.delete(s);const o=Fr.get(s);Fr.delete(s),o&&i?Ki.push({view:r,age:0,spin:r.facing,how:o}):Os(r)}for(const s of e){const r=sn.get(s.id),o=s.kind==="enemy"&&s.skin&&(s.skin==="walrus"||s.skin==="bulldog")?s.skin:void 0;r&&(r.kind!==s.kind||r.skin!==o||r.who!==s.who)&&(sn.delete(s.id),Os(r));const a=sn.get(s.id)??Iy(s),c=wo(s.kind,s.who),l=Un(C.level,s,i);a.group.position.set(l.x,l.y,l.z);const h=i?(s.id<0?n:s.age)+s.id*.7:0;let d=1,u=1,f=0,g=0;const _=new Xt(1,1,1);if(s.kind==="enemy"){_.setRGB(1,.88,.88);const m=s.layer==="foreground"||s.layer===void 0,p=s.deadline-s.age,E=m?Sn.clamp(1-p/Js,0,1):0,b=s.hurtAt===void 0?1/0:C.elapsed-s.hurtAt,S=fv(s.skin,s.age,h,E,b,i);if(pv(a.sprite.geometry,s.skin,S.lean,S.reach),d=1-S.stretch*.72,u=1+S.stretch,E>0&&!a.wound&&s.id>0&&Et("windup"),a.wound=E>0,ci(a,S.hurt?Xe.hurt:E>0?Xe.windup:Zn.enemy),E>0&&(f=i?Math.sin(n*36)*.012*E:0,_.setRGB(1,.88-.35*E,.88-.47*E)),a.warning&&(a.warning.visible=s.id>0&&m&&p<Js*1.6,a.warning.position.y=c.h*(a.skin?Eo[a.skin][3]:c.inset[3])+.72,a.warning.scale.setScalar(i?.61+E*.26+Math.sin(n*13)*.035:.76)),a.stars&&(a.stars.visible=!1),a.body.position.x=0,s.antic&&i&&!S.hurt){if(!a.antic&&s.age>.45&&s.id>0){a.antic=!0;const A=Wt(hr(a));re({dance:"ПЛЯШЕТ! БЕЙ!",sandwich:"ОБЕДАЕТ! БЕЙ!",selfie:"СЕЛФИ! БЕЙ!"}[s.antic],A.x,A.y-20,"combo")}if(s.antic==="dance"){const A=Math.abs(Math.sin(n*9));g=A*.16,f=Math.sin(n*9)*.22,a.facing=Math.sin(n*4.5)>0?1:-1,d*=1+(1-A)*.08,u*=1-(1-A)*.08}else if(s.antic==="sandwich"){const A=Math.abs(Math.sin(n*11));u*=1-A*.05,d*=1+A*.04,f=.04}else f=Math.sin(n*1.5)*.05-.06*a.facing,g=.03}else a.antic=!1;s.blind&&i&&(ci(a,Xe.hurt),a.body.position.x=Math.sin(n*5.5)*.2,f=Math.sin(n*7)*.16,g=0),a.knock&&i&&(a.knock=Math.max(0,a.knock-t*1.5),g+=Math.sin(a.knock*Math.PI)*.9,f+=a.knock*.5*a.facing);const P=s.wet??0;if(a.wet=P,P>0){if(!a.yuck){a.yuck=!0,Et("yuck");const w=Wt({x:a.group.position.x,y:a.group.position.y+1.6,z:a.group.position.z});re(["ФУ-У!","БЕ-Е!","ФИ!"][s.id%3],w.x,w.y,"bad")}f=i?Math.sin(n*70+s.id)*.05*(.4+P):0,d*=1+.08*P,u*=1-.14*P,g=0,_.setRGB(1-.45*P,1,1-.55*P)}}else if(s.kind==="dog"){_.setRGB(.92,1,.94);const m=$c(i?s.id<0?n:s.age:0,i);if(a.facing=-m.facing,m.walking){const S=Math.abs(Math.sin(h*11));g=S*.09,u=1+S*.04,f=Math.sin(h*11)*.06}else{const S=Math.sin(h*2.6);u=1+S*.025,d=1-S*.012,f=Math.sin(h*.9)*.03}a.sad=Math.max(0,a.sad-t);const p=Math.min(1,a.sad);ci(a,p>0?Xe.sad:m.walking?Xe.walk:Zn.dog),p>0&&(u*=1-.12*p,d*=1+.05*p,f=i?Math.sin(n*20)*.03*p:0,g=0,_.setRGB(.85,.95,.98));const E=.1*a.facing;a.halo&&(a.halo.position.set(E,c.h*1+(i?Math.sin(n*3+s.id)*.04:0)-p*.12,0),a.halo.material.rotation=p*.45*Math.sin(n*6),a.halo.material.color.setRGB(1,1,1-p*.5)),a.badge&&(a.badge.visible=!0,a.badge.position.set(E,c.h*1+.34+(i?Math.sin(n*3+s.id)*.02:0)-p*.12,.02)),a.cloud&&(a.cloud.visible=p>0,a.cloud.position.set(E,c.h*1.25+Math.sin(n*4)*.03,0));const b=Iu(i?s.id<0?n:s.age:0,i);if(b>0&&!a.ascending&&s.id>0){a.ascending=!0,Et("harp");const S=Wt({x:l.x,y:l.y+2.2,z:l.z});re("♪ АЛЛИЛУЙЯ! ♪",S.x,S.y,"combo")}b<=0&&(a.ascending=!1),a.beam&&(a.beam.visible=b>0,a.beam.position.set(0,3-l.y+b*.2,-.05),a.beam.material.opacity=Math.min(1,b/.5)),b>0&&(f=Math.sin(n*2)*.05,g+=Math.sin(n*3)*.03)}else if(s.kind==="friend"){_.setRGB(.92,1,.94);const m=pe[C.level].friends[s.plan??0],p=m?qc(m,s.age,i):null,E=lr[s.who],b=s.mad??0;ci(a,b>0?b>gc*.5?E.mad:E.fury:p?.lantern&&E.lantern?E.lantern:E.idle),p&&(a.facing=p.facing),b>0?(f=i?Math.sin(n*40)*.04:0,d=1.06,u=.96,_.setRGB(.96,.92,.86)):p?.walking?(g=Math.abs(Math.sin(h*7))*.05,f=Math.sin(h*7)*.05):s.who==="drunk"?f=Math.sin(h*.9)*.07:u=1+Math.sin(h*2.6)*.02,a.badge&&(a.badge.visible=(p?.rise??1)>.5,a.badge.position.set(0,c.h*c.inset[3]+.22+(i?Math.sin(n*3+s.id)*.02:0),.02)),a.zzz&&(a.zzz.visible=b<=0,a.zzz.position.y=c.h*.95+(i?n*.25%.3:0))}else if(s.kind==="thug"){_.setRGB(1,.88,.88);const m=Qs[s.who],p=s.age>=Ln.attack,E=Sn.clamp((s.age-1.2)/(Ln.attack-1.2),0,1);if(ci(a,p?m.attack:m.appear),g=Math.abs(Math.sin(h*9))*.04,f=Math.sin(h*9)*.04,E>0&&i&&(f+=Math.sin(n*50)*.03*E,_.setRGB(1,(1-.4*E*(.5+.5*Math.sin(n*18)))*.88,(1-.45*E)*.88)),i){const S=Math.sin(Math.PI*E)*.09,P=Sn.smoothstep(s.age,Ln.attack,Ln.attack+.12);d+=S+.15*P,u+=.1*P-S,f+=a.facing*(S-.09*P)}a.warning&&(a.warning.visible=s.age>.9,a.warning.scale.setScalar(.34+E*.26)),a.hole&&(a.hole.position.y=-l.y+.03)}else f=i?Math.sin(h*1.6)*.04:0,s.kind==="hat"&&i&&(g=Math.abs(Math.sin(h*2.4))*.05,f=Math.sin(h*2.4)*.08);if(a.badge){const p=Math.max(1,ue.position.z-l.z)*Math.tan(ue.fov*Math.PI/360)*32/Math.max(1,Rt.clientHeight);a.badge.scale.setScalar(Math.max(.44,p))}a.flash>0&&(i&&s.kind!=="enemy"&&(d*=1+a.flash*.2,u*=1-a.flash*.18),_.setRGB(1,1-a.flash*.55,1-a.flash*.45)),a.flash=Math.max(0,a.flash-t/.19),a.body.position.y=g,a.body.rotation.z=f,a.sprite.scale.set(d*a.facing,u,1),a.sprite.material.color.copy(_)}}function Ny(n,t){for(let e=Ki.length-1;e>=0;e--){const i=Ki[e];i.age+=n;const s=i.view,r=s.sprite.material;if(s.warning&&(s.warning.visible=!1),i.how==="pancake"){if(ci(s,Xe.ko),s.body.position.x=0,i.age<.9)s.sprite.scale.set(1.6*s.facing,.2,1),s.body.rotation.set(0,0,0),s.body.position.y=0;else{const o=Math.min(1,(i.age-.9)/.8);s.sprite.scale.set(1.45*s.facing,.1+.5*o,1),s.body.rotation.x=-.9*(1-o),s.body.rotation.z=Math.sin(i.age*9)*.5*o,s.body.position.y=o*o*2.6,s.group.position.x+=n*Math.sin(i.age*4)*1.2}s.stars&&(s.stars.visible=!1),i.age>1.4&&(r.transparent=!0,r.opacity=Math.max(0,1-(i.age-1.4)*2.5)),i.age>1.8&&(Os(s),Ki.splice(e,1));continue}if(i.how==="stars"||i.how==="birds"){if(ci(s,i.age<.22?Xe.hurt:Xe.ko),s.stars&&(s.stars.visible=!0,s.stars.material.rotation=t*8),i.how==="stars"&&i.age>.18){const o=i.age-.18;s.body.position.y=o*o*22,s.body.rotation.z=o*14*i.spin;const a=Math.max(.2,1-o*1.3);s.sprite.scale.set(a*s.facing,a,1)}if(i.age>(i.how==="stars"?.62:.3)&&!i.done){i.done=!0;const o=Wt({x:s.group.position.x,y:s.group.position.y+1,z:s.group.position.z});i.how==="stars"?Qy(o.x):tM(o.x,o.y),Os(s),Ki.splice(e,1)}continue}if(i.how==="ko"){const o=s.kind==="thug"?Qs[s.who]:null;if(ci(s,o?o.ko:i.age<.22?Xe.hurt:Xe.ko),i.age<.09)s.sprite.scale.set(1.4*s.facing,.6,1);else{const a=i.age-.09;s.sprite.scale.set(.9*s.facing,1.12,1),s.body.rotation.z=-i.spin*a*7,s.body.position.y=a*3.2-a*a*7,s.group.position.z-=n*3.5,s.group.position.x+=n*i.spin*-1.5}s.stars&&(s.stars.visible=!0,s.stars.material.rotation=t*8),i.age>.45&&(r.transparent=!0,r.opacity=Math.max(0,1-(i.age-.45)*4)),i.age>.75&&(Os(s),Ki.splice(e,1))}else{ci(s,s.kind==="thug"?Qs[s.who].attack:Xe.windup);const o=Math.min(1,i.age/.16);s.group.position.z+=n*(i.age<.16?5:-2),s.body.rotation.z=s.facing*.35*o,s.sprite.scale.set((1+.25*o)*s.facing,1+.2*o,1),i.age>.2&&(s.body.position.y-=n*6,r.transparent=!0,r.opacity=Math.max(0,1-(i.age-.2)*3.5)),i.age>.5&&(Os(s),Ki.splice(e,1))}}}const Xs=document.querySelector("#arm"),Fy=Xs.getContext("2d");function Cn(n,t,e,i=12){const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d");r.translate(128,128),r.lineJoin="round",r.beginPath();for(let o=0;o<=i*2;o++){const a=o%2?62:118-o%4*9,c=o/(i*2)*Math.PI*2;r.lineTo(Math.cos(c)*a,Math.sin(c)*a)}r.closePath(),r.fillStyle=t,r.fill(),r.lineWidth=9,r.strokeStyle="#151715",r.stroke(),r.beginPath();for(let o=0;o<=i*2;o++){const a=o%2?36:70,c=o/(i*2)*Math.PI*2+.2;r.lineTo(Math.cos(c)*a,Math.sin(c)*a)}return r.closePath(),r.fillStyle=e,r.fill(),r.rotate(-.12),r.font="900 46px Arial",r.textAlign="center",r.textBaseline="middle",r.lineWidth=8,r.strokeStyle="#151715",r.strokeText(n,0,2,238),r.fillStyle="#fffbe8",r.fillText(n,0,2,238),s}const qa={hit:Cn("БАМ!","#ffd84a","#f3388f"),throw:Cn("ХРЯСЬ!","#ffd84a","#8fdc2a"),protected:Cn("АЙ!","#ff9fb0","#e2324e",9),cover:Cn("ТУК!","#f4c27a","#c9772e",8),smash:Cn("ДЗЫНЬ!","#9fe7ff","#2f9be0",14),miss:Cn("ВЖУХ","#eef0ea","#b9c0b5",7),ult:Cn("ДИНЬ!","#c9a6ff","#7c3ae6",16),crash:Cn("БДЫЩЬ!","#ffd84a","#ff6b3d",16),strike:Cn("СТРАЙК!","#9fe7ff","#f3388f",14),squeak:Cn("ПИ-И-ИСК!","#fff36b","#ff9f2a",10),splat:Cn("ШМЯК!","#fff6e0","#ff9fb0",11)},tr=new pm,Dn=new Nt(0,0);let xo="",Od=C.hp;const ky=.42,Ir=.36,zy=.62,Zr={duration:.34,arrive:.3,release:.46,reach:.38};let _e=null,ye=0,Ui=0,Oy=1;const we=[];let Ye=0,Ns=0;function By(){return{w:960,h:540}}function er(){ra();const n=window.visualViewport,t={left:n?.offsetLeft??0,top:n?.offsetTop??0,width:n?.width??innerWidth,height:n?.height??innerHeight},e=getComputedStyle(document.getElementById("safe-probe")),i=Fv(t,{left:parseFloat(e.paddingLeft),top:parseFloat(e.paddingTop),right:parseFloat(e.paddingRight),bottom:parseFloat(e.paddingBottom)});qn.style.cssText=`left:${t.left}px;top:${t.top}px;width:${t.width}px;height:${t.height}px;--stage-x:${i.left-t.left}px;--stage-y:${i.top-t.top}px;--stage-w:${i.width}px;--stage-h:${i.height}px;--safe-left:${e.paddingLeft};--safe-right:${e.paddingRight};--safe-top:${e.paddingTop};--safe-bottom:${e.paddingBottom}`,qn.dataset.stacked=String(i.stacked);const s=i.width,r=i.height,o=Math.min(devicePixelRatio||1,2);On.setPixelRatio(o),On.setSize(s,r,!1);const a=Lu(960,540,C.mode==="menu"||C.mode==="select"?0:Ye);ue.aspect=s/r,ue.fov=a.fov,ue.updateProjectionMatrix(),ue.position.set(a.position.x,a.position.y,a.position.z),ue.lookAt(a.look.x,a.look.y,a.look.z),(C.mode==="menu"||C.mode==="select")&&(ue.position.x-=s<650?0:1.2,ue.lookAt(a.look.x-(s<650?0:1.8),a.look.y,a.look.z)),ue.updateMatrixWorld(),Xs.width=Math.round(s*o),Xs.height=Math.round(r*o),Po()}addEventListener("resize",()=>{er(),nr(),ar()});addEventListener("orientationchange",()=>{er(),nr(),ar()});window.visualViewport&&(window.visualViewport.addEventListener("resize",()=>{er(),nr(),ar()}),window.visualViewport.addEventListener("scroll",()=>{er(),nr()}));function Fi(n,t){const e=Kc(Rt.getBoundingClientRect(),{x:n,y:t});return e?new Nt(e.ndcX,e.ndcY):null}function lf(n,t){const e=Fi(n,t);return e?Do(e):null}function Bs(n,t){const e=Rt.getBoundingClientRect();return Ao(e,{x:n*e.width,y:t*e.height})}function Po(){const n=document.querySelector(".crosshair");if(n){const t=Gu(Rt.getBoundingClientRect(),Dn),e=qn.getBoundingClientRect();n.style.left=t.x-e.left+"px",n.style.top=t.y-e.top+"px"}}const Kt=()=>!ia();function fs(){return uv(C.level,C.actors,Kt(),Qu[C.level])}function Jr(n){tr.setFromCamera(n,ue);const{origin:t,direction:e}=tr.ray;return{origin:{x:t.x,y:t.y,z:t.z},direction:{x:e.x,y:e.y,z:e.z}}}const Do=n=>{const t=Jr(n);return To(t.origin,t.direction,fs())};function Qr(n){if(C.mode!=="play"||(sa(),_e&&!_e.resolved))return;if(C.briefing){const o=Jr(Dn);Et("whoosh"),_e={action:"punch",throwing:!1,brief:!0,spot:{x:(Dn.x+1)/2,y:(1-Dn.y)/2},ray:o,shot:{kind:"whiff",distance:3,point:o.origin},phase:0,resolved:!1,held:null,staminaBefore:C.stamina,staminaAfter:C.stamina},Kt()||wc(_e);return}const t=n==="grab"&&C.held!==null,e=C.held,i=C.stamina;if(!C.spend(n)){xn(),Et("ui");return}const s=Jr(Dn);Et("whoosh");const r={x:(Dn.x+1)/2,y:(1-Dn.y)/2};_e={action:n,throwing:t,spot:r,ray:s,shot:To(s.origin,s.direction,fs(),t?"punch":n),phase:0,resolved:!1,held:e,staminaBefore:i,staminaAfter:C.stamina},Kt()||(t?hf(_e):wc(_e)),xn()}function re(n,t,e,i="pop"){const s=document.createElement("div");s.className="callout "+i,s.textContent=n,an.append(s);const r=Rt.getBoundingClientRect(),o=qn.getBoundingClientRect(),a=Math.min(r.width/2,s.offsetWidth*.62+16),c=s.offsetHeight*.7+16;s.style.left=Sn.clamp(t,r.left+a,r.right-a)-o.left+"px",s.style.top=Sn.clamp(e,r.top+c,r.bottom-c)-o.top+"px",setTimeout(()=>s.remove(),900)}const Hy=["","","ДВОЙНОЙ!","ТРОЙНОЙ!","РАЗМАШИСТО!","НЕУДЕРЖИМ!"];function hi(n){for(const t of C.events){const e=sn.get(t.id),i=n??(e?Wt({x:e.group.position.x,y:e.group.position.y+1.2,z:e.group.position.z}):Bs(.5,.5));if(t.type==="hurt"&&t.amount){const s=C.actors.find(r=>r.id===t.id)??(e?{x:e.group.position.x,y:e.group.position.y,z:e.group.position.z}:null);if(s){const r=e?hr(e):{x:s.x,y:s.y+2,z:s.z??0};Br.push({...r,amount:t.amount,age:0,big:t.amount>10})}e&&(e.flash=1)}if((t.type==="ko"||t.type==="smash")&&(Fr.set(t.id,t.type==="ko"&&t.how&&t.how!=="spin"?t.how:"ko"),t.type==="ko"&&Et("ko")),t.type==="ko"&&t.who&&re(["ШМЯК!","БРЫСЬ!","ПШЁЛ!"][t.id%3],i.x,i.y-20,"pop"),t.type==="ko"&&t.combo>=2&&re(`КОМБО ×${t.combo} ${Hy[Math.min(t.combo,5)]}`,i.x,i.y-70,"combo"),t.type==="attack"&&(Fr.set(t.id,"attack"),Et("attack"),re("БАЦ! −♥",i.x,i.y,"bad"),Kt()&&(ye=.22)),t.type==="dog"&&(e&&(e.sad=2.4),Et("dog"),re(C.ult.phase==="pour"?"ПЁС ОСКОРБЛЁН!":"ПСА НЕ ТРОГАЙ!",i.x,i.y-60,"bad")),t.type==="tear"&&Ro.tear(Kt()),t.type==="offend"&&t.who==="herald"){Et("huff"),Kt()&&(ye=Math.max(ye,.14));continue}if(t.type==="offend"&&(e&&(e.flash=1),Et("huff"),re(t.text??"ХАМ!",i.x,i.y-60,"bad"),Kt()&&(ye=Math.max(ye,.12))),t.type==="nuisance")if(Fr.set(t.id,"attack"),t.who==="rat")Et("steal"),re("КРЫСА СПЁРЛА СИЛЫ! −35",i.x,i.y,"bad");else if(t.who==="gang"){Et("splat"),Gy();const s=Bs(.5,.4);re("ПЛЮХ!",s.x,s.y,"bad")}else Et("zing"),re("ЩЁЛК! −♥",i.x,i.y,"bad"),Kt()&&(ye=.2);if(t.type==="squeak"&&(Et("squeak"),t.point&&li("squeak",t.point,.8),t.id&&re(`ПИ-И-ИСК! КОМБО +${Pe.chicken.combo}`,i.x,i.y-50,"combo")),t.type==="blind"&&(Et("splat"),t.point&&(li("splat",t.point,.9),Bd(t.point,["#fff6e0","#ffffff","#ff4f6d"])),re("ПИРОГ В ЛИЦО!",i.x,i.y-40,"combo")),t.type==="stick"&&(Et("pop"),re("ЧПОК!",i.x,i.y-40,"pop")),t.type==="strike"){Et("strike"),t.point&&li("strike",t.point,1.3);const s=Bs(.5,.35);re("СТРАЙК!",s.x,s.y,"combo"),Kt()&&(ye=.2)}if(t.type==="seeds"&&t.point&&(Et("pop"),jy(t.point,t.ids??[])),t.type==="geyser"&&t.point){Et("geyser");const s=Wt(t.point);re("ФОНТАН!",s.x,s.y-80,"pop")}if(t.type==="knock"&&(e&&(e.flash=1,e.knock=1),Et("splat"),re("ПЛЮХ!",i.x,i.y-30,"pop")),t.type==="hazard"&&t.point){Et("whistle");const s=Wt(t.point);re("БЕРЕГИСЬ!",s.x,s.y-30,"bad")}if(t.type==="crash"&&t.point){Et("crash"),li("crash",{...t.point,y:.6},1.6);const s=os.get(t.id);s&&(s.wreck=2.4),Kt()&&(ye=.35)}if(t.type==="milestone"&&t.text&&aM(t.text),t.type==="ult"&&mM(),t.type==="land"&&t.point&&(Et("thud"),t.prop==="anvil"&&Kt()&&(ye=Math.max(ye,.22),li("cover",t.point,.9))),t.type==="gag"&&Yy(t),t.type==="shatter"&&t.point&&t.prop&&(Bd(t.point,Ne[t.prop].shards??["#ffffff"]),li("smash",t.point,.8)),t.type==="ultEnd"){Et("slide");const s=Bs(.5,.6);re(t.amount?`НИ КАПЛИ МИМО! +${t.amount}`:"ПРОЛИЛ… ПЛАТИ ТРИСТА",s.x,s.y,t.amount?"combo":"bad")}t.type==="advance"&&(Et("whoosh"),re("БЛИЖЕ!",i.x,i.y-30,"bad")),t.type==="taunt"&&(Et("pop"),re(["ЭЙ ТЫ!","НЕ ДОСТАНЕШЬ!","ХА-ХА!"][t.id%3],i.x,i.y-30,"bad"))}C.events.length=0}function cf(n){const t=Rt.getBoundingClientRect(),e=t.width,i=t.height,s=Qc(1,e,i,Ei).glove;return{x:t.left+s.x+(n.spot.x*e-s.x)*Zr.reach,y:t.top+s.y+(n.spot.y*i-s.y)*Zr.reach-i*.05}}function hf(n){n.launched=!0,n.resolved=!0;const t=cf(n);Rt.getBoundingClientRect();const e=Fi(t.x,t.y);if(!e)return;tr.setFromCamera(e,ue);const i=tr.ray.at(1.7,new L),s=C.launch({x:i.x,y:i.y,z:i.z},n.shot.point);n.outcome="throw",we.push({action:"grab",outcome:"throw",kind:"flight",id:s?.id??null,staminaBefore:n.staminaBefore,staminaAfter:n.staminaAfter}),we.length>20&&we.shift(),Et("toss"),ce()}const rs=[];function Gy(){for(let n=0;n<3;n++)rs.push({x:.25+Math.random()*.5,y:.2+Math.random()*.4,r:.09+Math.random()*.06,age:0,seed:Math.random()*10});for(;rs.length>6;)rs.shift()}function Vy(n,t,e,i,s){const r=Math.min(t,e);for(let o=rs.length-1;o>=0;o--){const a=rs[o];if(a.age+=i,a.age>3.2){rs.splice(o,1);continue}const c=a.x*t,l=a.y*e+a.age*r*.03,h=a.r*r;n.save(),n.globalAlpha=Math.min(1,(3.2-a.age)*1.5)*.93,n.translate(c,l),n.beginPath();for(let d=0;d<=16;d++){const u=d/16*Math.PI*2,f=h*(d%2?.62+.2*Math.sin(a.seed+d):1+.15*Math.sin(a.seed*2+d));n.lineTo(Math.cos(u)*f,Math.sin(u)*f)}n.closePath(),n.fillStyle="#f4f2e6",n.fill(),n.lineWidth=Math.max(2,s*.4),n.strokeStyle="#151715",n.stroke(),n.beginPath(),n.ellipse(h*.1,h*.05,h*.32,h*.26,0,0,Math.PI*2),n.fillStyle="#9a9a8a",n.fill(),n.beginPath(),n.ellipse(-h*.3,-h*.3,h*.14,h*.08,-.6,0,Math.PI*2),n.fillStyle="#ffffff",n.fill(),n.restore()}}const Pi=[],kr=new Uu(()=>({x:0,y:0,vx:0,vy:0,rot:0,vr:0,size:0,color:"",life:0}),180);function li(n,t,e=1){const i=Wt(t),s=Wt({...t,x:t.x+1}),r=Math.abs(s.x-i.x);Pi.push({key:n,x:i.x,y:i.y,size:Sn.clamp(r*1.6,70,260)*e,age:0})}function Bd(n,t){const e=Wt(n),i=Wt({...n,x:n.x+1}),s=Sn.clamp(Math.abs(i.x-e.x),30,200);for(let r=0;r<14;r++){const o=-Math.PI/2+(Math.random()-.5)*2.6,a=s*(2+Math.random()*3),c=kr.get();c.x=e.x,c.y=e.y,c.vx=Math.cos(o)*a,c.vy=Math.sin(o)*a,c.rot=Math.random()*6,c.vr=(Math.random()-.5)*18,c.size=s*(.07+Math.random()*.09),c.color=t[r%t.length],c.life=.7+Math.random()*.4}}const Ya=new Map;function Wy(){for(const[n,t]of Ya)C.flights.some(e=>e.id===n)||(us.remove(t.mesh,t.shadow),t.mesh.geometry.dispose(),t.mesh.material.dispose(),Ya.delete(n));for(const n of C.flights){let t=Ya.get(n.id);const e=$e[n.kind];if(!t){const s=new At(new ke(e.w,e.h),new Se({map:Zn[n.kind],alphaTest:.5,side:qe}));s.castShadow=!0;const r=new At(new hs(e.w*.3,18),of);r.rotation.x=-Math.PI/2,r.renderOrder=1,us.add(s,r),t={mesh:s,shadow:r},Ya.set(n.id,t)}t.mesh.position.set(n.pos.x,n.pos.y+e.h*.35,n.pos.z),t.mesh.rotation.z=Kt()?n.angle:0,n.dropped&&!t.whistled&&(t.whistled=!0,Et("whistle")),t.shadow.position.set(n.pos.x,.035,n.pos.z);const i=Math.max(.35,1-n.pos.y/6);t.shadow.scale.set(i,i*.45,1)}}function Xy(n){if(!(C.mode!=="play"||Ui>0)){for(const{flight:t,impact:e}of C.fly(n,fs())){if(e.type==="rest")continue;const i=e.id;if(e.kind==="enemy")Et("throw"),li("throw",e.point),Kt()&&(ye=.16,Ui=.06);else if(e.kind==="dog")li("protected",e.point);else{if(Et("cover"),li("cover",e.point,.7),typeof i=="string"){const s=or.get(i);s&&(s.userData.wobble=1)}Kt()&&(ye=.06)}if(typeof i=="number"){const s=sn.get(i);s&&(s.flash=1)}Ne[t.kind].breakable&&Et("shatter")}hi()}}const Hd=["КУ-КУ, МАЗИЛА!","КУ-КУ! РУКИ-КРЮКИ!","КУ-КУ! ИДИ ДОМОЙ!","КУ-КУ! НУ ТЫ И ЛОПУХ!"];let qy=0,Lr=0;const zr=[];function Yy(n){const t=n.gagId?ss.get(n.gagId):void 0,e=n.point??(t?t.getWorldPosition(new L):null),i=e?Wt(e):Bs(.5,1/3);if(Rt.dataset.gag=`${n.gag}:${C.riffs}`,n.gag==="piano"){fy(Kv(n.amount??0)),re("♪ ТРЫНЬ-ТЫН-ТЫН ♪",i.x,i.y-40,"combo");const s=or.get("piano");s&&(s.userData.wobble=1),bc=3.5}else if(n.gag==="cuckoo")Et("cuckoo"),re(Hd[qy++%Hd.length],i.x,i.y-30,"bad"),t&&(t.userData.pop=1);else if(n.gag==="lamp")Et("buzz"),t&&(t.userData.swingV=(t.userData.swingV??0)+(Math.random()<.5?-1:1)*2.2),Lr=1.2;else if(n.gag==="bell")Et("bell"),re("ДЗИИИНЬ!",i.x,i.y,"pop"),t&&(t.userData.ring=1);else if(n.gag==="laundry"){Et("flop");const s=Co.find(r=>r.visible);s&&(s.visible=!1,n.id&&zr.push({from:s.getWorldPosition(new L),id:n.id,color:s.userData.cloth,age:0})),n.id&&re("ТРУСЫ НА ГОЛОВУ!",i.x,i.y+30,"combo")}}let bc=0;function $y(n,t){for(const[e,i]of ss)if(e.startsWith("gag-lamp")){const s=(i.userData.swingV??0)-i.rotation.z*9*n;i.userData.swingV=s*(1-n*.45),i.rotation.z+=i.userData.swingV*n,i.traverse(r=>{r instanceof Wc&&(r.intensity=r.userData.base*(Lr>0&&Math.sin(t*61)>-.2+(1-Lr)?.15:1))})}else if(i.userData.ring)i.userData.ring=Math.max(0,i.userData.ring-n*.9),i.rotation.z=Math.sin(t*26)*.5*i.userData.ring;else if(i.userData.pop){i.userData.pop=Math.max(0,i.userData.pop-n*1.6);const s=Math.sin(i.userData.pop*Math.PI*3)*i.userData.pop;i.scale.set(1+s*.18,1+s*.18,1)}if(Lr=Math.max(0,Lr-n),bc>0&&(bc-=n,Math.random()<n*5)){const e=pe[1].covers.find(s=>s.id==="piano"),i=Wt({x:e.min.x+Math.random()*(e.max.x-e.min.x),y:e.max.y+.3,z:e.max.z});re(["♪","♫","♬"][Math.floor(Math.random()*3)],i.x,i.y,"pop")}}function Ky(n,t,e){for(let i=zr.length-1;i>=0;i--){const s=zr[i];s.age+=t;const r=sn.get(s.id),o=r?hr(r):null;if(s.age>2.6||!o&&s.age>.5){zr.splice(i,1);continue}const a=Math.min(1,s.age/.5),c=o??s.from,l={x:s.from.x+(c.x-s.from.x)*a,y:s.from.y+(c.y-.35-s.from.y)*a*a,z:s.from.z+(c.z-s.from.z)*a},h=Wt(l),d=Wt({...l,x:l.x+1}),u=Sn.clamp(Math.abs(d.x-h.x),20,160)*.5;n.save(),n.translate(h.x,h.y),n.rotate(a<1?Math.sin(s.age*20)*.4:Math.sin(s.age*6)*.08),n.globalAlpha=Math.min(1,(2.6-s.age)*2),n.beginPath(),n.moveTo(-u*.6,-u*.3),n.lineTo(u*.6,-u*.3),n.lineTo(u*.55,u*.25),n.lineTo(u*.15,u*.3),n.lineTo(0,u*.05),n.lineTo(-u*.15,u*.3),n.lineTo(-u*.55,u*.25),n.closePath(),n.fillStyle=s.color,n.fill(),n.lineWidth=Math.max(2,e*.4),n.strokeStyle="#151715",n.lineJoin="round",n.stroke(),n.fillStyle="#ffffff";for(const[f,g]of[[-.3,-.05],[.25,.02],[0,-.18]])n.beginPath(),n.arc(f*u,g*u,u*.06,0,Math.PI*2),n.fill();n.restore()}}const Di=new Uu(()=>({kind:"drop",x:0,y:0,vx:0,vy:0,life:0,max:1,size:1,tx:0,ty:0,phase:0}),260),sh=n=>{const t=Wt(n),e=Wt({...n,x:n.x+1});return{p:t,u:Sn.clamp(Math.abs(e.x-t.x),20,260)}};function jy(n,t){const{p:e,u:i}=sh(n);for(let s=0;s<10;s++){const r=Di.get(),o=Math.random()*Math.PI*2;r.kind="seed",r.x=e.x,r.y=e.y,r.tx=e.x+Math.cos(o)*i*1.4,r.ty=e.y+Math.sin(o)*i,r.life=r.max=.45,r.size=i*.05,r.phase=o}for(const s of t){const r=sn.get(s);if(!r)continue;const o=Wt(hr(r));for(let a=0;a<4;a++){const c=Di.get();c.kind="seed",c.x=e.x,c.y=e.y,c.tx=o.x+(Math.random()-.5)*30,c.ty=o.y+30+Math.random()*30,c.life=c.max=.35+a*.05,c.size=i*.05,c.phase=a}setTimeout(()=>re("ТЬФУ!",o.x,o.y,"pop"),300)}}const as=[],Zy=[[0,-1.2],[-.5,-.4],[.5,-.4],[0,0],[-.6,1],[.6,1],[-1,-.9],[1,-.9]],Jy=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[1,6],[2,7]];function Qy(n){const t=Rt.getBoundingClientRect(),e=t.width,i=t.height,s=Sn.clamp(n,t.left+e*.15,t.left+e*.85),r=Math.min(e,i)*.07;as.push({x:s,pts:Zy.map(([o,a])=>({x:s+o*r+(Math.random()-.5)*r*.2,y:t.top+i*.26+a*r})),age:0}),as.length>3&&as.shift(),Et("harp")}function tM(n,t){Et("pop");for(let e=0;e<5;e++){const i=Di.get();i.kind="bird",i.x=n+(Math.random()-.5)*40,i.y=t+(Math.random()-.5)*30,i.vx=(e-2)*50+(Math.random()-.5)*40,i.vy=-140-Math.random()*80,i.life=i.max=2,i.size=14+Math.random()*8,i.phase=Math.random()*6}re("ФЬЮТЬ!",n,t-40,"pop")}function eM(n,t,e,i){n.lineCap="round",n.lineJoin="round";for(let s=Di.live.length-1;s>=0;s--){const r=Di.live[s];if(r.life-=t,r.life<=0){Di.release(s);continue}const o=1-r.life/r.max;if(r.kind==="seed"){const a=r.x+(r.tx-r.x)*o,c=r.y+(r.ty-r.y)*o-Math.sin(o*Math.PI)*30;n.save(),n.translate(a,c),n.rotate(r.phase+o*9),n.beginPath(),n.ellipse(0,0,r.size,r.size*.6,0,0,Math.PI*2),n.fillStyle="#1b1b1b",n.fill(),n.restore()}else if(r.kind==="drop")r.vy+=900*t,r.x+=r.vx*t,r.y+=r.vy*t,n.beginPath(),n.arc(r.x,r.y,r.size,0,Math.PI*2),n.fillStyle="#8fd8ff",n.fill(),n.lineWidth=1.5,n.strokeStyle="#151715",n.stroke();else{r.x+=r.vx*t,r.y+=r.vy*t,r.vy*=1-t*.3;const a=Math.sin(i*18+r.phase)*.6;n.save(),n.globalAlpha=Math.min(1,r.life*1.5),n.translate(r.x,r.y),n.beginPath(),n.moveTo(-r.size,-r.size*a*.8),n.quadraticCurveTo(-r.size*.4,-r.size*.2,0,0),n.quadraticCurveTo(r.size*.4,-r.size*.2,r.size,-r.size*a*.8),n.lineWidth=Math.max(2.5,e*.45),n.strokeStyle="#151715",n.stroke(),n.restore()}}for(let s=as.length-1;s>=0;s--){const r=as[s];if(r.age+=t,r.age>3.4){as.splice(s,1);continue}const o=Math.min(1,r.age*3,(3.4-r.age)*1.5);n.save(),n.globalAlpha=o,n.setLineDash([6,7]),n.strokeStyle="#fff6c8",n.lineWidth=2;for(const[a,c]of Jy)n.beginPath(),n.moveTo(r.pts[a].x,r.pts[a].y),n.lineTo(r.pts[c].x,r.pts[c].y),n.stroke();n.setLineDash([]),r.pts.forEach((a,c)=>{const l=8+3*Math.sin(i*6+c);n.beginPath();for(let h=0;h<=10;h++){const d=-Math.PI/2+h*Math.PI/5,u=h%2?l*.45:l;n.lineTo(a.x+Math.cos(d)*u,a.y+Math.sin(d)*u)}n.closePath(),n.fillStyle="#ffe14d",n.fill(),n.lineWidth=2,n.strokeStyle="#151715",n.stroke()}),n.font="900 15px Georgia",n.textAlign="center",n.lineWidth=4,n.strokeStyle="#151715",n.strokeText("СОЗВЕЗДИЕ «ЗАДИРА»",r.x,r.pts[5].y+34),n.fillStyle="#fff6c8",n.fillText("СОЗВЕЗДИЕ «ЗАДИРА»",r.x,r.pts[5].y+34),n.restore()}}function nM(n,t,e){for(const i of C.geysers){const s=Math.min(1,i.age/.35),r=Math.min(1,(Pe.geyser.life-i.age)/.6),o=2.8*s*r,a=Wt({x:i.x,y:0,z:i.z}),c=Wt({x:i.x,y:o,z:i.z}),{u:l}=sh({x:i.x,y:0,z:i.z}),h=l*.32;n.save(),n.beginPath();for(let d=0;d<=10;d++){const u=d/10,f=a.y+(c.y-a.y)*u;n.lineTo(a.x-h*(1-u*.35)+Math.sin(t*20+u*9)*h*.15,f)}for(let d=10;d>=0;d--){const u=d/10,f=a.y+(c.y-a.y)*u;n.lineTo(a.x+h*(1-u*.35)+Math.sin(t*23+u*7)*h*.15,f)}if(n.closePath(),n.fillStyle="#7fd0ff",n.globalAlpha=.9,n.fill(),n.globalAlpha=1,n.lineWidth=Math.max(2,e*.45),n.strokeStyle="#151715",n.stroke(),n.beginPath(),n.moveTo(a.x-h*.3,a.y),n.lineTo(c.x-h*.2,c.y),n.strokeStyle="#ffffff",n.lineWidth=h*.18,n.stroke(),n.beginPath(),n.ellipse(c.x,c.y,h*1.2,h*.45,0,0,Math.PI*2),n.fillStyle="#bfeaff",n.fill(),n.lineWidth=Math.max(2,e*.4),n.strokeStyle="#151715",n.stroke(),n.restore(),Kt()&&r>.3&&Math.random()<.7){const d=Di.get();d.kind="drop",d.x=c.x,d.y=c.y,d.vx=(Math.random()-.5)*h*9,d.vy=-Math.random()*260,d.life=d.max=.8,d.size=Math.max(2,h*.09)}}}function iM(n,t,e){for(const i of C.actors){if(i.kind!=="enemy"||!(i.blind||i.plunger||i.antic))continue;const s=sn.get(i.id);if(!s)continue;const r=hr(s),o={x:r.x+s.body.position.x,y:r.y-.5+s.body.position.y,z:r.z+.05},{p:a,u:c}=sh(o),l=c*.26;if(n.save(),n.lineJoin="round",n.lineWidth=Math.max(2,e*.45),n.strokeStyle="#151715",i.blind){n.beginPath();for(let h=0;h<=14;h++){const d=h/14*Math.PI*2,u=l*(h%2?.82:1.05);n.lineTo(a.x+Math.cos(d)*u*1.2,a.y+Math.sin(d)*u)}n.closePath(),n.fillStyle="#fffaf0",n.fill(),n.stroke();for(const h of[-.5,.1,.6])n.beginPath(),n.ellipse(a.x+h*l,a.y+l*(1+(h+.5)*.3)+Math.sin(t*2+h)*2,l*.14,l*.3,0,0,Math.PI*2),n.fillStyle="#fffaf0",n.fill(),n.stroke();n.beginPath(),n.arc(a.x+l*.2,a.y-l*1.05,l*.2,0,Math.PI*2),n.fillStyle="#e8243c",n.fill(),n.stroke()}if(i.plunger){const h=Zn.plunger.image,d=l*3,u=d*.8;n.translate(a.x,a.y+l*.2),n.rotate(-.5+Math.sin(t*6)*.1),n.drawImage(h,-u/2,-d*.25,u,d),n.setTransform(n.getTransform())}if(n.restore(),n.save(),n.lineJoin="round",n.lineWidth=Math.max(2,e*.4),n.strokeStyle="#151715",i.antic==="sandwich"){const h=a.x+s.facing*l*1.1,d=a.y+l*.5+Math.sin(t*11)*l*.12;[["#e8b46a",.3],["#5fbf4a",.12],["#e8475f",.12],["#f7d36b",.12],["#e8b46a",.3]].forEach(([u,f],g)=>{n.beginPath(),n.roundRect(h-l*.9,d-l*.5+g*l*.22,l*1.8,l*f,l*.1),n.fillStyle=u,n.fill(),n.stroke()})}else if(i.antic==="selfie"){const h=a.x+s.facing*l*2.2,d=a.y-l*1.4;if(n.beginPath(),n.moveTo(a.x+s.facing*l*.6,a.y+l),n.lineTo(h,d+l*.5),n.lineWidth=Math.max(2,e*.5),n.stroke(),n.lineWidth=Math.max(2,e*.4),n.beginPath(),n.roundRect(h-l*.7,d-l*.5,l*1.4,l,l*.12),n.fillStyle="#2b2b2b",n.fill(),n.stroke(),n.beginPath(),n.arc(h-s.facing*l*.1,d,l*.32,0,Math.PI*2),n.fillStyle="#9fd3ff",n.fill(),n.stroke(),t%1.3<.12){n.beginPath();for(let f=0;f<=16;f++){const g=f/16*Math.PI*2,_=f%2?l*.6:l*1.7;n.lineTo(h+Math.cos(g)*_,d-l*.7+Math.sin(g)*_)}n.closePath(),n.fillStyle="#fffbd0",n.fill(),n.stroke()}}else if(i.antic==="dance"){n.font=`900 ${Math.round(l*1.3)}px Georgia`,n.textAlign="center";for(let h=0;h<3;h++){const d=t*2+h*2.1,u=a.x+Math.cos(d)*l*2.4,f=a.y-l*1.6+Math.sin(d*1.3)*l*.6;n.lineWidth=4,n.strokeText("♪♫♬"[h],u,f),n.fillStyle=["#ff6fa8","#5ef0c8","#ffd84a"][h],n.fillText("♪♫♬"[h],u,f)}}n.restore()}}function Gd(n){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");if(e.lineJoin="round",e.lineWidth=9,e.strokeStyle="#151715",n==="piano"){e.fillStyle="#3a2418",e.beginPath(),e.roundRect(24,40,208,170,14),e.fill(),e.stroke(),e.fillStyle="#f4efe0",e.fillRect(34,130,188,44),e.strokeRect(34,130,188,44),e.fillStyle="#151715";for(let s=0;s<9;s++)e.fillRect(48+s*20,130,9,26);e.fillStyle="#5a3a26",e.fillRect(40,210,22,36),e.strokeRect(40,210,22,36),e.fillRect(194,210,22,36),e.strokeRect(194,210,22,36),e.fillStyle="#ffd84a",e.font="900 34px Georgia",e.fillText("♪",110,105)}else e.fillStyle="#4f7a64",e.beginPath(),e.roundRect(38,30,180,200,12),e.fill(),e.stroke(),e.strokeRect(56,48,144,164),e.fillStyle="#d9c46a",e.beginPath(),e.arc(128,130,34,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(128,130),e.lineTo(150,108),e.stroke(),e.fillStyle="#151715",e.font="900 26px Arial",e.textAlign="center",e.fillText("100 т",128,205);const i=new gi(t);return i.colorSpace=fe,i}const sM={piano:Gd("piano"),safe:Gd("safe")},os=new Map;function Ec(n){const t=os.get(n);t&&(us.remove(t.group),t.obj.geometry.dispose(),t.shadow.geometry.dispose(),t.obj.material.dispose(),t.shadow.material.dispose(),os.delete(n))}function rM(n){for(const t of C.hazards){let e=os.get(t.id);if(!e){const s=t.kind==="piano"?2.1:1.4,r=new Fe;r.position.set(t.x,0,t.z+.15);const o=new At(new ke(s,s).translate(0,s/2,0),new Se({map:sM[t.kind],alphaTest:.5,side:qe})),a=new At(new hs(s*.55,28),new Se({color:"#1c1c1c",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));a.rotation.x=-Math.PI/2,a.position.y=.06,r.add(a,o),us.add(r),e={group:r,obj:o,shadow:a},os.set(t.id,e)}const i=Math.min(1,t.age/Cr.warn);e.obj.position.y=8.5*(1-i*i),e.obj.rotation.z=Math.sin(t.age*3)*.15*(1-i),e.shadow.scale.setScalar(.25+1.15*i)}for(const[t,e]of os)if(!C.hazards.some(i=>i.id===t)){if(e.wreck===void 0){Ec(t);continue}e.wreck-=n,e.obj.position.y=0,e.obj.rotation.z=.08,e.obj.scale.set(1.2,.62,1),e.shadow.scale.setScalar(1.3),e.wreck<=0&&Ec(t)}}function aM(n){document.querySelector(".iris")?.remove(),Et("iris");const t=document.createElement("div");t.className="iris",t.setAttribute("role","status"),t.innerHTML=`<div>${n}</div>`,an.append(t),Rt.dataset.milestone=n,setTimeout(()=>t.remove(),1500)}function wc(n){if(n.resolved=!0,n.brief){const s=Rt.getBoundingClientRect(),r=Ao(s,{x:n.spot.x*s.width,y:n.spot.y*s.height}),o=C.briefPunch(Ro.hit(r.x,r.y));o==="tear"?(Et("flop"),Kt()&&(ye=.06,Ui=.04)):o!=="protected"&&Et("miss"),n.outcome=o==="tear"?"hit":o==="protected"?"protected":"miss",hi(r),ce();return}n.shot=To(n.ray.origin,n.ray.direction,fs(),n.throwing?"punch":n.action);const t=typeof n.shot.id=="number"?n.shot.id:void 0,e=C.resolve(n.action,{kind:n.shot.kind,id:n.shot.id,point:n.shot.point});if(n.outcome=e,we.push({action:n.action,outcome:e,kind:n.shot.kind,id:n.shot.id??null,staminaBefore:n.staminaBefore,staminaAfter:n.staminaAfter}),we.length>20&&we.shift(),e==="hit"||e==="throw"?Et(e):e==="smash"||e==="grab"?Et("grab"):e==="ult"?Et("ding"):e==="cover"?Et("cover"):e!=="protected"&&Et("miss"),t!==void 0){const s=sn.get(t);s&&(s.flash=1)}if(e==="cover"&&typeof n.shot.id=="string"){const s=or.get(n.shot.id);s&&(s.userData.wobble=1)}const i=e==="hit"||e==="throw"||e==="protected";Kt()&&(ye=i?.16:e==="cover"||e==="smash"?.08:.02,Ui=i?.06:e==="cover"?.035:0),hi(Wt(n.shot.point)),ns(on),ce()}const is=new Set;let vo=-1,$a=0;const oM=14,Vn=.07,Tc=11;let ze=null;const yo=()=>C.mode==="play"&&pe[C.level].pan>0,Jn=new ly(.35),We=Jn.cooldowns;let ee=null;function Ac(n,t=!1){if(C.mode!=="play"||!C.held)return;const e=C.held,i=Fi(n.x,n.y);if(!i)return;const s=Do(i),r=e==="hat"&&s.kind==="cover"&&ho(C.level,s.id,s.point)&&s.point.y>=Ai.max.y-.001;if(!t&&s.kind!=="enemy"&&s.kind!=="thug"&&!r)return;const o=s.point,a=C.stamina;if(!C.spend("grab")){xn(),Et("ui");return}tr.setFromCamera(new Nt(.45,-.65),ue);const c=tr.ray.at(1.7,new L),l=C.launch({x:c.x,y:c.y,z:c.z},o);we.push({action:"grab",outcome:"throw",kind:"flight",id:l?.id??null,staminaBefore:a,staminaAfter:C.stamina}),we.length>20&&we.shift(),Et("toss");const h=new L(o.x,o.y,o.z).project(ue);_e={action:"grab",throwing:!0,launched:!0,resolved:!0,spot:{x:(h.x+1)/2,y:(1-h.y)/2},ray:Jr(new Nt(h.x,h.y)),shot:{kind:"whiff",distance:6,point:o},phase:0,held:e,staminaBefore:a,staminaAfter:C.stamina},xn(),ce()}function df(n,t,e,i){if(C.mode!=="play")return;const s=Rt.getBoundingClientRect(),r=qu({x:n,y:t},{x:e,y:i},16);for(const o of r){const a=Fi(o.x,o.y);if(!a)continue;if(C.briefing){const h=Ro.hit(o.x,o.y);if(h==="flyer"){const d=performance.now()/1e3;if(!We.canHit("herald-flyer",d))break;const u=C.briefPunch("flyer");u==="tear"&&We.recordHit("herald-flyer",d),u==="tear"&&(Et("flop"),Kt()&&(ye=.06,Ui=.04)),ce();break}else if(h==="herald"&&We.canHit("herald",C.elapsed)){We.recordHit("herald",C.elapsed),C.briefPunch("herald"),ce();break}continue}const c=Do(a),l=typeof c.id=="number"?c.id:void 0;if(c.kind==="enemy"||c.kind==="thug"){if(C.held!==null)l!==void 0&&We.canHit(l,C.elapsed)&&(We.recordHit(l,C.elapsed),Ac(o));else if(l!==void 0&&We.canHit(l,C.elapsed)&&C.spend("punch")){We.recordHit(l,C.elapsed);const h=C.resolve("punch",{kind:c.kind,id:c.id,point:c.point});if(we.push({action:"punch",outcome:h,kind:c.kind,id:c.id??null,staminaBefore:C.stamina+24,staminaAfter:C.stamina}),we.length>20&&we.shift(),h==="hit"&&Et("hit"),l!==void 0){const d=sn.get(l);d&&(d.flash=1)}Kt()&&(ye=.16,Ui=.06),Pi.push({key:"hit",x:o.x,y:o.y,size:Ti(s.width,s.height).r*2.6,age:0}),hi(Wt(c.point)),ns(on),xn(),ce()}}else if(c.kind==="prop"){if(C.held===null){if(l!==void 0&&We.canHit(l,C.elapsed)&&C.spend("grab")){We.recordHit(l,C.elapsed);const h=C.resolve("grab",{kind:c.kind,id:c.id,point:c.point});we.push({action:"grab",outcome:h,kind:c.kind,id:c.id??null,staminaBefore:C.stamina+$r,staminaAfter:C.stamina}),we.length>20&&we.shift(),Et("grab"),Pi.push({key:"grab",x:o.x,y:o.y,size:Ti(s.width,s.height).r*2.2,age:0}),hi(Wt(c.point)),ns(on),xn(),ce()}}else if(l!==void 0&&We.canHit(l,C.elapsed)&&(Ac(o,!0),We.recordHit(l,C.elapsed),C.spend("grab"))){const h=C.resolve("grab",{kind:c.kind,id:c.id,point:c.point});we.push({action:"grab",outcome:h,kind:c.kind,id:c.id??null,staminaBefore:C.stamina+$r,staminaAfter:C.stamina}),we.length>20&&we.shift(),Et("grab"),Pi.push({key:"grab",x:o.x,y:o.y,size:Ti(s.width,s.height).r*2.2,age:0}),hi(Wt(c.point)),ns(on),xn(),ce()}}else if(c.kind==="dog"||c.kind==="friend")l!==void 0&&We.canHit(l,C.elapsed)&&(We.recordHit(l,C.elapsed),C.resolve("punch",{kind:c.kind,id:c.id,point:c.point}),Kt()&&(ye=.14),hi(Wt(c.point)),ns(on),xn(),ce());else if(c.kind==="cover"&&typeof c.id=="string"&&We.canHit(c.id,C.elapsed)){if(We.recordHit(c.id,C.elapsed),C.gag(c.id,c.point)){const h=or.get(c.id);h&&(h.userData.wobble=1)}hi(Wt(c.point))}}}function lM(){const n=Rt.getBoundingClientRect(),t=ue.position.z+2;return 2*(Math.tan(ue.fov*Math.PI/360)*t*ue.aspect)/Math.max(1,n.width)}function cM(){let n=(is.has("ArrowRight")||is.has("KeyD")?1:0)-(is.has("ArrowLeft")||is.has("KeyA")?1:0);if(!n&&vo>=0){const t=Rt.getBoundingClientRect(),e=(vo-t.left)/Math.max(1,t.width);e<Vn?n=-(1-e/Vn):e>1-Vn&&(n=(e-(1-Vn))/Vn)}return n}function hM(n){if(!yo()){Ns=0,$a=0;return}const t=ze?.moved?0:cM();$a=t?Math.min(1,$a+n*1.6):0;const e=t*Tc*(.35+.65*$a),i=1-Math.exp(-n*(t?6:10));Ns+=(e-Ns)*i,Math.abs(Ns)>.01&&(Ye=eo(C.level,Ye+Ns*n))}function qs(n){const t=Fi(n.clientX,n.clientY);t&&(Dn.copy(t),Po())}Rt.addEventListener("pointermove",n=>{if(!Fi(n.clientX,n.clientY)){ra();return}if(n.pointerType==="mouse"&&(vo=n.clientX),ee&&n.pointerId===ee.id){if(ee.prevX=ee.currentX,ee.prevY=ee.currentY,ee.currentX=n.clientX,ee.currentY=n.clientY,Jn.updatePos({x:n.clientX,y:n.clientY}),C.ultActive){qs(n);return}if(df(ee.prevX,ee.prevY,ee.currentX,ee.currentY),qs(n),yo()){const t=Rt.getBoundingClientRect(),e=(n.clientX-t.left)/Math.max(1,t.width);e<Vn?Ye=eo(C.level,Ye-(1-e/Vn)*Tc*.02):e>1-Vn&&(Ye=eo(C.level,Ye+(e-(1-Vn))/Vn*Tc*.02))}return}if(ze&&n.pointerId===ze.id){const t=n.clientX-ze.x;if(!ze.moved&&Math.hypot(t,n.clientY-ze.y)>oM&&yo()&&!C.ultActive&&(ze.moved=!0),ze.moved){Ye=eo(C.level,ze.pan-t*lM());return}}(n.pointerType!=="touch"||C.ultActive)&&qs(n)});function ra(){vo=-1,ee=null,ze=null,Jn.reset(),Rt.dataset.touching="false"}Rt.addEventListener("pointerleave",ra);Rt.addEventListener("pointerdown",n=>{if(C.mode==="play"){if(!Fi(n.clientX,n.clientY)){ra();return}if(n.pointerType==="touch"){if(n.preventDefault(),ee){Jn.reset();return}if(C.touch=!0,document.documentElement.dataset.touch="true",ee={id:n.pointerId,currentX:n.clientX,currentY:n.clientY,prevX:n.clientX,prevY:n.clientY,moved:!1},Jn.begin(n.pointerId,{x:n.clientX,y:n.clientY}),Rt.dataset.touching="true",qs(n),C.ultActive)return;df(n.clientX,n.clientY,n.clientX,n.clientY),xn();return}qs(n),!C.ultActive&&Qr(n.button===2?"grab":"punch")}});const dM=n=>{if(!Fi(n.clientX,n.clientY)){ra();return}if(ee&&n.pointerId===ee.id&&(n.preventDefault(),C.mode==="play"&&C.held!==null&&!C.ultActive&&!C.briefing&&Ac({x:n.clientX,y:n.clientY}),ee=null,Jn.reset(),Rt.dataset.touching="false",xn()),ze&&n.pointerId===ze.id){const t=!ze.moved;if(ze=null,t&&C.mode!=="play")return;if(qs(n),C.briefing){Qr("punch");return}}};Rt.addEventListener("pointerup",dM);Rt.addEventListener("pointercancel",n=>{ee&&n.pointerId===ee.id&&(ee=null,Jn.reset(),Rt.dataset.touching="false",xn()),ze&&n.pointerId===ze.id&&(ze=null)});addEventListener("keyup",n=>is.delete(n.code));addEventListener("blur",()=>{is.clear(),Jn.reset(),ee=null,Rt.dataset.touching="false"});Rt.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{C.mode==="play"&&(n.code==="F8"||n.code==="KeyW")&&(n.preventDefault(),C.winNow(),ce()),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(n.code)&&(is.add(n.code),yo()&&n.preventDefault()),n.code==="Escape"&&!document.hidden&&(C.briefing&&C.mode==="play"?ju():(C.pause(),ce())),(n.code==="Space"||n.code==="KeyE")&&!(n.target instanceof HTMLButtonElement)&&(n.preventDefault(),n.repeat||Qr(n.code==="Space"?"punch":"grab"))});function uf(){const n=Zu();for(const t of ih)Yn[t].visible=n===t}function rh(){Jn.reset(),ee=null,Rt.dataset.touching="false",C.suspend(),ce()}document.addEventListener("visibilitychange",()=>{document.hidden&&rh()});document.addEventListener("freeze",rh);addEventListener("pagehide",rh);function Je(n,t){document.getElementById(n)?.addEventListener("click",()=>{sa(),Et("ui"),t()})}function Ka(n){if(C.reduced=!Kt(),C.start(n)){for(const t of Co)t.visible=!0;zr.length=0,Ye=0,Ns=0,xo="",Br.length=0,Pi.length=0,kr.clear(),rs.length=0,Di.clear(),as.length=0;for(const t of[...os.keys()])Ec(t);document.querySelector(".iris")?.remove()}ce()}function uM(){return`<div class="poster">
    <div class="record">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffca48" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 5H2q0 7 6 7m10-7h4q0 7-6 7M6 3h12q0 13-6 13T6 3ZM12 16v5m-5 0h10"/>
      </svg>Рекорд <b>${C.progress.best}</b>
    </div>
    <div class="cast" aria-hidden="true">
      <div class="sunburst"></div>
      <svg viewBox="0 0 100 100" fill="#fffdf4" stroke="#211c1a" stroke-width=".65">
        <path id="spark" d="M13 16Q14 23 19 24Q14 25 13 32Q12 25 7 24Q12 23 13 16Z"/>
        <use href="#spark" transform="translate(78 30) scale(.8)"/>
        <use href="#spark" transform="translate(1 51) scale(.65)"/>
        <path d="M75 12l6 -9 3 2 -8 8zm4 4 11 -4 1 4 -12 1z" fill="#ffcc43"/>
      </svg>
      <img class="fighter" src="${mo("bully.png")}" alt="">
      <img class="pup" src="${mo("gen_dog_sit.png")}" alt="">
    </div>
    <section class="intro">
      <div class="kicker">Двор да дело</div>
      <h1>Длинные<br><em>руки</em></h1>
      <p>Бей задир, пока они не спрятались. Бросай всё, что под рукой. Только пса не трогай!</p>
      <div class="buttons"><button id="start" class="primary">Играть <i></i></button><button id="how" class="secondary">Как играть</button></div>
    </section>
  </div>`}function fM(){const n=C.touch?["Проведи пальцем по задире, чтобы ударить.","Проведи по предмету, чтобы взять его. Для броска проведи по задире или отпусти палец над ним.","Веди палец к краю экрана, чтобы осмотреть улицу."]:["Наведи курсор на задиру. Нажми левую кнопку мыши или пробел, чтобы ударить.","Возьми предмет правой кнопкой мыши или клавишей E. Прицелься и нажми ещё раз для броска.","Чтобы осмотреть улицу, нажимай стрелки или A и D. Можно подвести мышь к краю экрана."];an.innerHTML=`<div class="shade"></div><section class="panel centerpanel help">
    <h2>Как играть</h2>
    ${n.map(t=>`<p>${t}</p>`).join("")}
    <p><b>Береги сердца!</b> Увидишь «!» — бей первым. Не трогай друзей с сердечком, иначе потеряешь сердце и очки.</p>
    <button id="close" class="primary">Понятно</button></section>`,Je("close",ce)}function ce(){C.mode!=="play"&&(Jn.reset(),ee=null,Rt.dataset.touching="false");const n=C.mode;if(n!==xo&&(xo=n,er()),gy(Zu()),qn.dataset.newYear=String(mi),uf(),qn.dataset.mode=n,qn.dataset.level=String(C.level),n==="menu")an.innerHTML=uM(),Je("start",()=>{C.mode="select",ce()}),Je("how",fM);else if(n==="select")an.innerHTML=`<div class="shade"></div><section class="panel centerpanel">
      <h2>Выбери уровень</h2>
      <div class="levels">
        <button id="level1" class="primary level"><span>01. Бар «Длинные руки»<small>${pe[1].goal} задир и одна шляпа с секретом.</small></span></button>
        <button id="level2" class="secondary level"><span>02. Улица<small>Во дворе и переулке тебя ждут ${pe[2].goal} задиры.</small></span></button>
      </div>
      <div class="buttons"><button id="back" class="secondary">Назад</button></div></section>`,Je("level1",()=>Ka(1)),Je("level2",()=>Ka(2)),Je("back",()=>{C.mode="menu",ce()});else{const e=C.touch?"":'<div class="controls"><button id="punch" class="primary">Удар<small>ЛКМ / пробел · −24</small></button><button id="grab" class="secondary">Взять</button></div>';if(an.innerHTML='<div class="hud"><div class="hudbox"><div id="hearts" class="hearts"></div><div class="energy"><i id="energy"></i></div><div class="small" style="margin-top:6px">СИЛЫ <span id="stamina"></span></div></div><div class="hudbox"><div id="score" class="score"></div><div id="combo" class="small"></div></div><button id="pause" class="pause" aria-label="Пауза"><i aria-hidden="true"></i></button></div><div id="ultmeter" class="ultmeter" hidden><b>УЛЬТА</b><span><i id="ultfill"></i></span></div><div id="progress" class="progress"></div><div class="crosshair"></div><div id="message" class="message" role="status"></div>'+(pe[C.level].pan>0?'<div id="panL" class="panhint left" aria-hidden="true"><b></b><span></span></div><div id="panR" class="panhint right" aria-hidden="true"><b></b><span></span></div>':"")+e,Je("punch",()=>Qr("punch")),Je("grab",()=>Qr("grab")),Je("pause",()=>{C.pause(),ce()}),n==="pause"||n==="result"){const i=n==="result",s=i&&C.won,r=i?Cv(C):[{id:"resume",label:"ПРОДОЛЖИТЬ",primary:!0},{id:"autowin",label:"АВТОПОБЕДА",primary:!1},{id:"select",label:"ВЫБОР УРОВНЯ",primary:!1}],o=s?C.level<Kr?"Дальше — двор и переулок.":"Улица чиста. Бар открыт до утра.":"Ещё попытка — все сердца снова с тобой.";an.innerHTML+='<div class="shade"></div><section class="panel centerpanel"><span class="note">'+(i?s?"ПОРЯДОК НАВЕДЁН":"БЫВАЕТ И ТАК":pe[C.level].name)+"</span><h2>"+(i?s?"КРАСИВО<br>РАЗОБРАЛСЯ!":"НЕ ТОТ<br>РАЗМАХ.":"Пауза")+"</h2><p>"+(i?"Счёт: <b>"+C.score+"</b> · Рекорд: "+C.progress.best+"<br>"+o:"Задиры подождут.")+'</p><div class="buttons">'+r.map(a=>`<button id="${a.id}" class="${a.primary?"primary":"secondary"}">${a.label}</button>`).join("")+"</div></section>",Je("resume",()=>{C.pause(),ce()}),Je("autowin",()=>{C.pause(),C.winNow(),ce()}),Je("next",()=>Ka(C.level+1)),Je("retry",()=>Ka(C.level)),Je("select",()=>{C.mode="select",ce()}),Je("menu",()=>{C.mode="menu",ce()})}xn()}ns(on),n!=="play"&&(an.insertAdjacentHTML("beforeend",dy()),uy(ce));const t=an.querySelector(".hud");if(t){const e=document.createElement("aside"),i=document.createElement("aside");e.className="game-rail rail-left",i.className="game-rail rail-right";const s=t.querySelectorAll(".hudbox");s[0]&&e.append(s[0]),s[1]&&i.append(s[1]);for(const r of["progress","ultmeter","panL"]){const o=document.getElementById(r);o&&e.append(o)}for(const r of["#pause","#message","#panR",".controls"]){const o=an.querySelector(r);o&&i.append(o)}t.remove(),an.prepend(e,i)}Po(),nr(),ar()}function Wt(n){const t=new L(n.x,n.y,n.z).project(ue);return Gu(Rt.getBoundingClientRect(),t)}function ff(n,t=fs()){const e=wo(n.kind,n.who),i=Un(C.level,n,Kt()),[s,r,o,a]=n.kind==="enemy"&&n.skin?Eo[n.skin]:e.inset,c=Rt.getBoundingClientRect();for(const l of[.8,.65,.9,.5,.35])for(const h of[.5,.38,.62]){const d={x:i.x-e.w/2+e.w*(s+(r-s)*h),y:i.y+e.h*(o+(a-o)*l),z:i.z},u=Wt(d),f=Kc(c,u);if(!f)continue;const g=Jr(new Nt(f.ndcX,f.ndcY));if(To(g.origin,g.direction,t).id===n.id)return{x:Math.round(u.x),y:Math.round(u.y)}}return null}let Vd="";function xn(){const t=C.actors.filter(g=>g.kind==="enemy").map(g=>(g.x<Ye-.5?"слева":g.x>Ye+.5?"справа":"в центре")+(g.layer==="foreground"?" вблизи":g.layer==="background"?" вдали":" за укрытием"));Rt.setAttribute("aria-label",`Уровень ${C.level}. Задиры: ${t.join(", ")||"нет"}. ${C.touch?"Веди рукой: по врагу — удар, по предмету — захват. С предметом проведи по врагу или отпусти над ним — бросок.":"Наведи прицел, затем нажми Удар."}`);const e=fs(),i=JSON.stringify(C.mode==="play"?C.actors.map(g=>({id:g.id,kind:g.kind,layer:g.layer,frame:sn.get(g.id)?.frame??null,at:g.kind!=="enemy"||g.age>=.4?ff(g,e):null})):[]);i!==Vd&&(Vd=i,Rt.dataset.aim=i);const s=(g,_)=>{const m=document.getElementById(g);m&&m.textContent!==_&&(m.textContent=_)};s("hearts","♥".repeat(Math.max(0,C.hp))+"♡".repeat(5-Math.max(0,C.hp))),s("stamina",Math.floor(C.stamina)+""),s("score",C.score.toString().padStart(5,"0")),s("combo",C.combo>1?"КОМБО ×"+C.combo:"ОЧКИ"),s("progress",`${eh()?"БАР":"УЛИЦА"} / ${C.defeated} ИЗ ${C.goal}`),pM();const r=document.getElementById("ultmeter");if(r){r.hidden=!C.ultActive;const g=document.getElementById("ultfill");g&&(g.style.width=Math.round(C.ult.meter*100)+"%")}const o=C.mode==="play"&&C.held==="hat"?JSON.stringify(gM()):"";Rt.dataset.zone!==o&&(Rt.dataset.zone=o);const a=JSON.stringify({phase:C.ult.phase,meter:+C.ult.meter.toFixed(2),tip:Nn&&C.ult.phase==="pour"?Bs(Nn.tip.x,Nn.tip.y):null});Rt.dataset.ult!==a&&(Rt.dataset.ult=a);const c=C.held??"";Rt.dataset.held!==c&&(Rt.dataset.held=c);const l=String(!!ee);Rt.dataset.touching!==l&&(Rt.dataset.touching=l);const h=we.length>0?JSON.stringify(we[we.length-1]):"";Rt.dataset.strike!==h&&(Rt.dataset.strike=h);const d=String(C.flights.length);Rt.dataset.flights!==d&&(Rt.dataset.flights=d),C.touch&&(!C.message||C.message.includes("Прицел стоит")||C.message.includes("Двор ждёт"))&&(C.message=C.held==="hat"?"Отпусти шляпу над столешницей стойки — секрет!":C.held?"Проведи по врагу или отпусти над ним — бросок. Мимо — держи.":"Веди пальцем — бей задир! Через предмет — захват."),s("message",C.message);const u=document.getElementById("energy");u&&(u.style.width=C.stamina+"%");const f=document.getElementById("grab");f&&f.dataset.held!==c&&(f.dataset.held=c,f.innerHTML=C.held?`Бросить<small>${Ne[C.held].name}<br>ПКМ / E · −${Ne[C.held].throw}</small>`:`Взять<small>ПКМ / E · −${$r}</small>`)}function pM(){const n=pe[C.level].pan;if(!n)return;const t={L:{n:0,hot:!1},R:{n:0,hot:!1}};for(const e of C.actors){if(e.kind!=="enemy")continue;const i=Rt.getBoundingClientRect(),s=Wt(Un(C.level,e,Kt())).x,r=s<i.left?t.L:s>i.right?t.R:null;r&&(r.n++,e.deadline-e.age<Js*1.6&&(r.hot=!0))}for(const[e,i,s]of[["panL",Ye>-n+.05,t.L],["panR",Ye<n-.05,t.R]]){const r=document.getElementById(e);if(!r)continue;const o=(i||s.n?"on":"")+(s.hot?" hot":"");r.dataset.state!==o&&(r.dataset.state=o,r.classList.toggle("on",i||s.n>0),r.classList.toggle("hot",s.hot));const a=s.n?String(s.n):"",c=r.querySelector("span");c&&c.textContent!==a&&(c.textContent=a)}}let Ei=null,Wd=0;function nr(){const n=document.querySelector(".controls button")?document.querySelector(".controls")?.getBoundingClientRect():null,t=Rt.getBoundingClientRect();Ei=n&&n.width&&n.right>t.left&&n.left<t.right&&n.bottom>t.top&&n.top<t.bottom?{left:n.left-t.left,right:n.right-t.left,top:n.top-t.top}:null;const e=document.getElementById("message");if(Ei&&e?.textContent){const i=document.createRange();i.selectNodeContents(e);const s=i.getBoundingClientRect();s.width&&(Ei={left:Math.min(Ei.left,s.left-18),right:Math.max(Ei.right,s.right+18),top:Math.min(Ei.top,s.top-10)})}}let Nn=null,Or=0;const Hn=[],ji=[];function mM(){const n=C.hatRest;n&&(En.position.set(n.x,Ai.max.y+Ey,Math.min(n.z,Ai.max.z-.1)),En.visible=!0),Nn=null,Hn.length=0;const t=document.createElement("div");t.className="ultflash",an.append(t),setTimeout(()=>t.remove(),800),Kt()&&(ye=.25)}function gM(){const n=Ai;Rt.getBoundingClientRect();for(const t of[.55,.42,.68,.3,.8])for(const e of[.5,.3,.7]){const i=Wt({x:n.min.x+(n.max.x-n.min.x)*t,y:n.max.y,z:n.min.z+(n.max.z-n.min.z)*e}),s=lf(i.x,i.y);if(s?.kind==="cover"&&s.point.y>=n.max.y-.001&&ho(C.level,s.id,s.point))return{x:Math.round(i.x),y:Math.round(i.y)}}return null}function _M(n){const t=Rt.getBoundingClientRect();hy(C.pouring&&C.mode==="play"),C.ult.phase==="none"&&(ji.length||En.visible)&&(ji.length=0,Hn.length=0,En.visible=!1,Nn=null,Or=0);const e=document.getElementById("ulttitle"),i=C.ult.phase==="intro"?yv(C.ult.t):null;if(e&&e.dataset.who!==i?.who&&e.remove(),i&&!document.getElementById("ulttitle")&&an.insertAdjacentHTML("beforeend",`<div id="ulttitle" class="intertitle dialog" role="status" data-who="${i.who}"><div><small>❦ ${i.who} ❦</small><b>${i.text}</b></div></div>`),C.ult.phase==="pour"&&!Nn){const h=Sc(),d=h?{x:(h.x-t.left)/t.width,y:(h.y-t.top)/t.height}:{x:.5,y:.6};Nn=new Mv(d),Dn.set(d.x*2-1,1-d.y*2),Po()}for(let h=Hn.length-1;h>=0;h--){const d=Hn[h];d.life-=n,d.vy+=2.4*n,d.x+=d.vx*n,d.y+=d.vy*n,d.life<=0&&Hn.splice(h,1)}if(!Nn||!C.pouring||C.mode!=="play")return;const s=Nn.update(n,{x:(Dn.x+1)/2,y:(1-Dn.y)/2}),r=new Map;let o=null;for(const h of[0,-.018,.018]){const d=Do(new Nt((s.x+h)*2-1,1-s.y*2));typeof d.id=="number"&&!r.has(d.id)&&r.set(d.id,d.kind),h===0&&(d.kind==="whiff"||d.point.y<.2)&&(o=d.point)}for(const[h,d]of r)(d==="enemy"||d==="dog")&&C.soak({kind:d,id:h},n);const a=Sc(),c=Ao(t,{x:s.x*t.width,y:s.y*t.height}),l=!!a&&Math.hypot(c.x-a.x,(c.y-a.y)*1.6)<a.r;if(l&&(C.pourInHat(n),Or=Math.min(1,Or+n/($i.length*.8))),Rt.dataset.inhat=String(l),Kt()&&Math.random()<.7&&Hn.push({x:s.x+(Math.random()-.5)*.02,y:s.y,vx:(Math.random()-.5)*.22,vy:-.18-Math.random()*.22,life:.22+Math.random()*.2}),Hn.length>40&&Hn.splice(0,Hn.length-40),o&&o.y<.2){const h=Wt(o),d=(h.x-t.left)/t.width,u=(h.y-t.top)/t.height,f=Math.min(t.width,t.height),g=ji.find(_=>Math.hypot((_.x-d)*t.width,(_.y-u)*t.height)<f*.06);g?g.r=Math.min(g.max,g.r+n*f*.08):(ji.push({x:d,y:u,r:f*.015,max:f*(.07+Math.random()*.04)}),ji.length>14&&ji.shift())}}const Br=[];function hr(n){const t=n.skin?Eo[n.skin][3]:$e.enemy.inset[3];return{x:n.group.position.x,y:n.group.position.y+$e.enemy.h*t+.16,z:n.group.position.z}}function wr(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function xM(n,t,e){for(const i of C.actors){if(i.kind!=="enemy"||!i.maxHp)continue;const s=sn.get(i.id),r=Uv(i,C.elapsed);if(!s||r<=0)continue;const o=hr(s),a=Wt(o),c=Wt({...o,x:o.x+1}),l=Math.abs(c.x-a.x),h=Sn.clamp(l*.95,36,150),d=Math.max(8,h*.16),u=a.x-h/2,f=a.y-d,g=(i.hp??0)/i.maxHp;s.ghost=Math.max(g,(s.ghost??1)-t*.9),n.save(),n.globalAlpha=r,wr(n,u,f,h,d,d/2),n.fillStyle="#260a0a",n.fill(),s.ghost>g&&(wr(n,u,f,h*s.ghost,d,d/2),n.fillStyle="#ff8585",n.fill()),wr(n,u,f,Math.max(d,h*g),d,d/2),n.fillStyle=g>.6?"#e61e1e":g>.3?"#cc1414":"#990c0c",g>0&&n.fill(),s.flash>.3&&(wr(n,u,f,h,d,d/2),n.fillStyle=`rgba(255,255,255,${(s.flash-.3)*.9})`,n.fill()),n.strokeStyle="#180404",n.lineWidth=Math.max(1.5,e*.3);for(let _=10;_<i.maxHp;_+=10){const m=u+h*_/i.maxHp;n.beginPath(),n.moveTo(m,f+2),n.lineTo(m,f+d-2),n.stroke()}wr(n,u,f,h,d,d/2),n.lineWidth=Math.max(2,e*.45),n.strokeStyle="#180404",n.stroke(),n.beginPath(),n.moveTo(u+d*.6,f+d*.3),n.lineTo(u+h*Math.max(.1,g)-d*.4,f+d*.3),n.strokeStyle="rgba(255,200,200,.6)",n.lineWidth=Math.max(1,d*.16),n.lineCap="round",n.stroke(),n.restore()}for(let i=Br.length-1;i>=0;i--){const s=Br[i];if(s.age+=t,s.age>1){Br.splice(i,1);continue}const r=Wt({x:s.x,y:s.y+s.age*.7,z:s.z}),o=Wt({x:s.x+1,y:s.y,z:s.z}),a=Math.abs(o.x-r.x),c=s.age<.12?.6+s.age/.12*.6:1.2-Math.min(.2,s.age-.12),l=Math.max(16,Sn.clamp(a*(s.big?.55:.42),16,64)*c);n.save(),n.globalAlpha=Math.min(1,(1-s.age)*2.5),n.font=`900 ${l}px Arial`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round",n.lineWidth=Math.max(3,l*.16),n.strokeStyle="#151715",n.strokeText("−"+s.amount,r.x+(s.big?0:l*.3),r.y-16),n.fillStyle=s.big?"#ff6b3d":"#ffd84a",n.fillText("−"+s.amount,r.x+(s.big?0:l*.3),r.y-16),n.restore()}}const Tr="#ffd400",Xd="#fff6b8";function vM(n,t,e,i,s){const r=Math.min(t,e),o=Rt.getBoundingClientRect(),a=Sc(),c=a?{...a,x:a.x-o.left,y:a.y-o.top}:null;c&&Or>0&&(n.beginPath(),n.ellipse(c.x,c.y+c.r*.05,c.r*(.55+.4*Or),c.r*.22,0,0,Math.PI*2),n.fillStyle=Tr,n.fill(),n.lineWidth=Math.max(1.5,s*.35),n.strokeStyle="#151715",n.stroke());for(const l of ji)n.beginPath(),n.ellipse(l.x*t,l.y*e,l.r,l.r*.3,0,0,Math.PI*2),n.fillStyle=Tr,n.globalAlpha=.9,n.fill(),n.globalAlpha=1,n.lineWidth=Math.max(2,s*.45),n.strokeStyle="#151715",n.stroke(),n.beginPath(),n.ellipse(l.x*t-l.r*.25,l.y*e-l.r*.08,l.r*.35,l.r*.07,0,0,Math.PI*2),n.fillStyle=Xd,n.fill();if(Nn&&C.ult.phase==="pour"){const l=Nn.points().map(m=>({x:m.x*t,y:m.y*e})),h=l.length-1,d=[],u=[],f=[],g=Kt()?1:0;for(let m=0;m<=h;m++){const p=l[Math.max(0,m-1)],E=l[Math.min(h,m+1)],b=E.x-p.x,S=E.y-p.y,P=Math.hypot(b,S)||1,A=-S/P,w=b/P,I=m/h,M=r*(.068*(1-I)+.03*I)*(1+g*.12*Math.sin(I*9-i*17)),v=g*Math.sin(I*15-i*24)*r*.007*(.3+I),R=l[m].x+A*v,N=l[m].y+w*v;f.push({x:R,y:N,w:M,nx:A,ny:w}),d.push({x:R+A*M/2,y:N+w*M/2}),u.push({x:R-A*M/2,y:N-w*M/2})}n.beginPath(),d.forEach((m,p)=>p?n.lineTo(m.x,m.y):n.moveTo(m.x,m.y));for(let m=h;m>=0;m--)n.lineTo(u[m].x,u[m].y);n.closePath(),n.fillStyle=Tr,n.fill(),n.lineJoin="round",n.lineWidth=Math.max(2,s*.55),n.strokeStyle="#151715",n.stroke(),n.beginPath();for(let m=1;m<h;m++){const p=f[m],E=p.x+p.nx*p.w*.2,b=p.y+p.ny*p.w*.2;m===1?n.moveTo(E,b):n.lineTo(E,b)}n.lineCap="round",n.lineWidth=r*.007,n.strokeStyle=Xd,n.stroke(),n.fillStyle="#ffffff";for(let m=0;m<6;m++){const p=(i*1.7+m/6)%1,E=Math.min(h-1,Math.floor(p*h)),b=f[E];n.beginPath(),n.ellipse(b.x-b.nx*b.w*.15,b.y-b.ny*b.w*.15,b.w*.16,b.w*.07,Math.atan2(b.ny,b.nx)+Math.PI/2,0,Math.PI*2),n.fill()}const _=l[h];n.strokeStyle="#151715",n.lineWidth=Math.max(2,s*.4),n.fillStyle=Tr;for(let m=0;m<5;m++){const p=-Math.PI/2+(m-2)*.45+(g?Math.sin(i*30+m)*.1:0),E=r*.02,b=r*(.045+.012*Math.sin(i*40+m*2)*g);n.beginPath(),n.moveTo(_.x+Math.cos(p)*E,_.y+Math.sin(p)*E),n.lineTo(_.x+Math.cos(p)*b,_.y+Math.sin(p)*b),n.stroke()}}for(const l of Hn)n.beginPath(),n.arc(l.x*t,l.y*e,r*.0045+1,0,Math.PI*2),n.fillStyle=Tr,n.fill(),n.lineWidth=1.5,n.strokeStyle="#151715",n.stroke()}let qd=0;const pf={left:{mode:"rest",x:0,y:0,open:!1,item:""},right:{mode:"rest",x:0,y:0,open:!1,item:""}};function yM(n){const t=Rt.getBoundingClientRect(),e=t.width,i=t.height,s=Fy,r=Xs.width/Math.max(1,e),o=Math.max(0,Math.min(.05,n-qd));if(qd=n,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,Xs.width,Xs.height),C.mode!=="play"&&C.mode!=="pause")return;s.setTransform(r,0,0,r,0,0),eh()&&vM(s,e,i,n,Ti(e,i).ink);const{ink:a,rim:c}=Ti(e,i),l=C.briefing?null:Ei,h=_e,d=h?h.phase:1;s.save(),s.translate(-t.left,-t.top),nM(s,n,a),iM(s,n,a),xM(s,o,a),Ky(s,o,a),eM(s,o,a,n),s.restore();const u=h?{x:h.spot.x*e,y:h.spot.y*i}:{x:0,y:0},f=h&&d<1?h.throwing?1:Dd(u,e):0;for(let g=Pi.length-1;g>=0;g--){const _=Pi[g];if(_.age+=o,_.age>.5){Pi.splice(g,1);continue}const m=_.age/.5,p=_.size*(m<.15?.6+m*4:1.2-m*.2);s.save(),s.globalAlpha=Math.max(0,1-Math.max(0,m-.5)*2),s.translate(_.x-t.left,_.y-t.top),s.drawImage(qa[_.key]??qa.miss,-p/2,-p/2,p,p),s.restore()}for(let g=kr.live.length-1;g>=0;g--){const _=kr.live[g];if(_.life-=o,_.life<=0){kr.release(g);continue}_.vy+=i*2.2*o,_.x+=_.vx*o,_.y+=_.vy*o,_.rot+=_.vr*o,s.save(),s.translate(_.x-t.left,_.y-t.top),s.rotate(_.rot),s.globalAlpha=Math.min(1,_.life*3),s.beginPath(),s.moveTo(-_.size,_.size*.6),s.lineTo(0,-_.size),s.lineTo(_.size*.8,_.size*.4),s.closePath(),s.fillStyle=_.color,s.fill(),s.lineWidth=Math.max(1.5,a*.3),s.strokeStyle="#151715",s.stroke(),s.restore()}if(h&&h.resolved&&!h.throwing&&d<.8){const g=(d-Ir)/(.8-Ir),_=h.outcome&&qa[h.outcome]?h.outcome:"miss",m=(_==="miss"?.9:1.6)*Ti(e,i).r*2*Math.max(.5,Math.min(1.2,6.5/Math.max(3,h.shot.distance)))*(g<.2?.6+g*3:1.2-g*.2);s.save(),s.globalAlpha=Math.max(0,1-Math.max(0,g-.5)*2),s.translate(u.x,u.y),s.rotate(-h.ray.direction.x*.4),s.drawImage(qa[_],-m/2,-m/2,m,m),s.restore()}for(const g of[-1,1]){const _=(Kt()?Math.sin(n*2.4+(g>0?0:1.3))*i*.006:0)+(C.briefing?Ti(e,i).r*1.7:0);let m=Qc(g,e,i,l,_),p="rest";if(h&&g===f){const P=cf(h);m=h.throwing?yl(g,e,i,{x:P.x-t.left,y:P.y-t.top},d,Zr,{throwing:!0,avoid:l}):yl(g,e,i,u,d,{arrive:Ir,release:zy},{depth:6.5/Math.max(3,h.shot.distance),grab:h.action==="grab",avoid:l}),p=h.throwing?"throw":"swing"}else if(ee&&!h){const P=C.held?-1:Dd({x:ee.currentX-t.left,y:ee.currentY-t.top},e);if(g===P){const A={x:ee.currentX-t.left,y:ee.currentY-t.top};m=yl(g,e,i,A,.5,{arrive:.1,release:.9},{depth:1,avoid:null}),p="touch"}}const E=C.held&&g===1&&!(h&&h.throwing&&f===1);if(E&&(m={...m,open:!0}),h&&g===f&&d>.08&&d<Ir&&Kt()){const P=m.glove.x-m.ctrl.x,A=m.glove.y-m.ctrl.y,w=Math.hypot(P,A)||1,I=P/w,M=A/w;s.strokeStyle="#151715",s.lineWidth=Math.max(2,a*.5),s.lineCap="round";for(const v of[-1,1]){const R=m.w1/2+m.r*.45,N=-M*v*R,O=I*v*R;s.beginPath(),s.moveTo(m.glove.x-I*m.r*2.4+N,m.glove.y-M*m.r*2.4+O),s.lineTo(m.glove.x-I*m.r*1.25+N,m.glove.y-M*m.r*1.25+O),s.stroke()}}ry(s,m,a,c);const b=E?C.held:h&&h.throwing&&h.held&&g===f&&!h.launched?h.held:null,S=pf[g===1?"right":"left"];if(S.mode=p,S.x=m.glove.x,S.y=m.glove.y,S.open=m.open,S.item=b??"",b){const P=Zn[b].image,A=m.r*2.2,w=A*$e[b].w/$e[b].h;s.save(),s.translate(m.glove.x,m.glove.y-m.r*.5),s.rotate(Kt()?Math.sin(n*2)*.07:0),s.drawImage(P,-w/2,-A*.8,w,A),s.restore()}}Vy(s,e,i,o,a)}const MM=new fm;let on=0;const Fs=new L;function mf(){requestAnimationFrame(mf);const n=Math.min(MM.getDelta(),.05)*Oy;C.mode!=="pause"&&(on+=n),Ui>0?Ui-=n:C.tick(n),C.mode!==xo&&ce();{const t=C.mode==="play"||C.mode==="pause"?C.briefing:null;Ro.sync(t,C.mode==="pause");const e=String(!!t);qn.dataset.brief!==e&&(qn.dataset.brief=e)}if(_M(C.mode==="play"?n:0),C.events.length&&hi(),uf(),Od>C.hp&&Kt()){const t=document.createElement("div");t.className="flash",an.append(t),setTimeout(()=>t.remove(),400)}Od=C.hp,ns(on,C.mode==="pause"?0:n),hM(C.mode==="play"?n:0),C.mode==="play"&&(xn(),(Wd-=n)<=0&&(Wd=.25,nr())),_e&&C.mode!=="pause"&&(_e.phase=Math.min(1,_e.phase+n/(_e.throwing?Zr.duration:ky)),_e.throwing&&!_e.launched&&_e.phase>=Zr.arrive?hf(_e):!_e.throwing&&!_e.resolved&&_e.phase>=Ir&&wc(_e),_e.phase>=1&&(_e=null)),C.mode!=="play"&&C.mode!=="pause"&&(_e=null),Xy(n),Wy(),$y(n,on),rM(C.mode==="play"?n:0),C.mode!=="pause"&&Ny(n,on);for(const t of or.values()){const e=t.userData.wobble;e&&(t.scale.set(1+Math.sin(e*30)*e*.05,1-Math.sin(e*30)*e*.04,1),t.userData.wobble=Math.max(0,e-n*3))}if(Kt())for(const t of tf)t.rotation.z=Math.sin(on*1.7+t.userData.sway)*.08;if(Kt())for(const t of ef)t.rotation.y=t.userData.swing*(.35+.3*Math.sin(on*2.3+t.userData.swing));SM(n);{const t=Ln.depth,e=Math.tan(ue.fov*Math.PI/360)*t*ue.aspect;C.cam={x:Fs.x||Ye,z:ue.position.z,half:Math.max(1.2,e-.6)}}mi&&Mc?.tick(on,Kt()),On.info.reset(),C.mode!=="menu"&&(On.clear(),On.render(ln,ue)),yM(on)}function SM(n){if(C.mode==="menu"||C.mode==="select"){Nd(0);return}const{w:t,h:e}=By(),i=Lu(t,e,Ye);Nd(Ye),Fs.set(i.position.x,i.position.y,i.position.z),ye>0?(ye=Math.max(0,ye-n*.9),ue.position.set(Fs.x+(Math.random()-.5)*ye,Fs.y+(Math.random()-.5)*ye,Fs.z)):ue.position.copy(Fs),ue.updateMatrixWorld()}er();ar();ce();mf();Object.assign(window,{__interaction:{actors:()=>{const n=fs();return C.actors.map(t=>{const e=n.find(o=>o.id===t.id),i=e?Wt({x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,z:(e.min.z+e.max.z)/2}):null,s=e?[e.min.x,e.max.x].flatMap(o=>[e.min.y,e.max.y].flatMap(a=>[e.min.z,e.max.z].map(c=>Wt({x:o,y:a,z:c})))):[],r=e?{x:Math.min(...s.map(o=>o.x)),y:Math.min(...s.map(o=>o.y)),width:Math.max(...s.map(o=>o.x))-Math.min(...s.map(o=>o.x)),height:Math.max(...s.map(o=>o.y))-Math.min(...s.map(o=>o.y))}:null;return{id:t.id,kind:t.kind,at:ff(t,n),center:Wt(Un(C.level,t,Kt())),targetCenter:i,bounds:r,world:Un(C.level,t,Kt())}})},shot(n,t){const e=lf(n,t);return{kind:e?.kind??"outside",id:e?.id??null,point:e?{...e.point}:null}},hat:()=>({rest:C.hatRest?{...C.hatRest}:null,trophyVisible:En.visible,scaleY:En.scale.y,phase:C.ult.phase}),arms:()=>pf,flights:()=>C.flights.map(n=>({id:n.id,kind:n.kind,pos:{...n.pos},vel:{...n.vel},age:n.age,struck:n.struck}))}});
