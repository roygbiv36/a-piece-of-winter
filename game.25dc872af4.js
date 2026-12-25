(async()=>{const FILES_=window.FILES||{},load_=f=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=FILES_[f]||f;s.onload=ok;s.onerror=()=>no(new Error("not there: "+f));document.head.append(s);});const ice_=load_("assets/ice.js");window.SOUNDS_=load_("assets/sound.js").then(()=>window.SLIDE);await ice_;
var tf=0,Fu=1,ef=2;var Uo=1,nf=2,Gr=3,xs=0,xn=1,Ze=2,Js=0,Hr=1,Nu=2,Uu=3,Ou=4,vs=5;var $s=100,sf=101,rf=102,of=103,af=104,_s=200,ki=201,lf=202,cf=203,Vi=204,ys=205,uf=206,hf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,vf=214,Ya=0,Pr=1,Za=2,Dr=3,Ka=4,Ja=5,Fr=6,$a=7,Bu=0,_f=1,yf=2,yi=0,zu=1,ku=2,Vu=3,Gu=4,Hu=5,Wu=6,qu=7;var Xu=300,Gi=301,Ss=302,Oo=303,Bo=304,hs=1e3,Mn=1001,ja=1002,ce=1003,Sl=1004;var Yu=1005;var Le=1006,Sf=1007;var Gn=1008;var ke=1009,Zu=1010,Ku=1011,Ms=1012,Ml=1013,Fn=1014,an=1015,vn=1016,bl=1017,wl=1018,js=1020,Ju=35902,$u=35899,ju=1021,Qu=1022,bn=1023,fi=1026,Si=1027,Qs=1028,Tl=1029,bs=1030,Al=1031;var El=1033,zo=33776,ko=33777,Vo=33778,Go=33779,Rl=35840,Cl=35841,Ll=35842,Il=35843,Pl=36196,Dl=37492,Fl=37496,Nl=37488,Ul=37489,Ho=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Vl=37811,Gl=37812,Hl=37813,Wl=37814,ql=37815,Xl=37816,Yl=37817,Zl=37818,Kl=37819,Jl=37820,$l=37821,jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,Wo=36285,ic=36286;var Mo=2300,Qa=2301,qa=2302,Ru=2303,Cu=2400,Lu=2401,Iu=2402;var Mf=3200;var th=0,bf=1,Hi="",Pn="srgb",Hs="srgb-linear",bo="linear",pe="srgb";var Xa=7680;var wf=519,Tf=512,Af=513,Ef=514,qo=515,Rf=516,Cf=517,eh=518,nh=519,Lf=35044,ws=35048;var ln="300 es",zn=2e3,wo=2001;function $m(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jm.Float16Array=Float16Array);function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=To("canvas");return i.style.display="block",i}var Rd={},Nr=null;function ih(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function Pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Pf(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Pf(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in Rd||(Rd[t]=!0,Vt(...i))}function Df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ff={[Ya]:Ya,[Za]:Fr,[Ka]:Ka,[Dr]:Ja,[Pr]:Pr,[Fr]:Za,[$a]:$a,[Ja]:Dr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,tl=180/Math.PI;function Xo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function t0(i,t){return(i%t+t)%t}function iu(i,t,e){return(1-e)*i+e*t}function sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function n0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(h!==v||c!==d||l!==p||u!==x){let m=c*d+l*p+u*x+h*v;m<0&&(d=-d,p=-p,x=-x,v=-v,m=-m);let f=1-a;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);f=Math.sin(f*y)/A,a=Math.sin(a*y)/A,c=c*f+d*a,l=l*f+p*a,u=u*f+x*a,h=h*f+v*a}else{c=c*f+d*a,l=l*f+p*a,u=u*f+x*a,h=h*f+v*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*p-l*d,t[e+1]=c*x+u*d+l*h-a*p,t[e+2]=l*x+u*p+a*d-c*h,t[e+3]=u*x-a*h-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"YZX":this._x=d*u*h+l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h-d*p*x;break;case"XZY":this._x=d*u*h-l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h+d*p*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new k,Cd=new mi,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],y=s[1],A=s[4],T=s[7],w=s[2],_=s[5],g=s[8];return r[0]=o*v+a*y+c*w,r[3]=o*m+a*A+c*_,r[6]=o*f+a*T+c*g,r[1]=l*v+u*y+h*w,r[4]=l*m+u*A+h*_,r[7]=l*f+u*T+h*g,r[2]=d*v+p*y+x*w,r[5]=d*m+p*A+x*_,r[8]=d*f+p*T+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,x=e*h+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Gt,Ld=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:Ld,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ld,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var ie=i0();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=To("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s0=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Xo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var r0=0,au=new k,on=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Le,o=Gn,a=bn,c=ke,l=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Xo(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Xu;on.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],x=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,T=(p+1)/2,w=(f+1)/2,_=(u+d)/4,g=(h+v)/4,S=(x+m)/4;return A>T&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=g/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=_/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ao=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ws=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Eo=class extends $e{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ws(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,u,h,d,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,p,x,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,p,x,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,x=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+x*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*h,x=l*u,v=l*h;e[0]=d+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*h,x=l*u,v=l*h;e[0]=d-v*a,e[4]=-o*h,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*h,x=a*u,v=a*h;e[0]=c*u,e[4]=x*l-p,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=x*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+x,e[10]=d-v*h}else if(t.order==="XZY"){let d=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=o*u,e[9]=p*h-x,e[2]=x*h-p,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),as.crossVectors(n,Ln),as.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),as.crossVectors(n,Ln)),as.normalize(),ya.crossVectors(Ln,as),s[0]=as.x,s[4]=ya.x,s[8]=Ln.x,s[1]=as.y,s[5]=ya.y,s[9]=Ln.y,s[2]=as.z,s[6]=ya.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],y=n[3],A=n[7],T=n[11],w=n[15],_=s[0],g=s[4],S=s[8],C=s[12],R=s[1],D=s[5],F=s[9],P=s[13],O=s[2],W=s[6],Z=s[10],H=s[14],K=s[3],z=s[7],I=s[11],tt=s[15];return r[0]=o*_+a*R+c*O+l*K,r[4]=o*g+a*D+c*W+l*z,r[8]=o*S+a*F+c*Z+l*I,r[12]=o*C+a*P+c*H+l*tt,r[1]=u*_+h*R+d*O+p*K,r[5]=u*g+h*D+d*W+p*z,r[9]=u*S+h*F+d*Z+p*I,r[13]=u*C+h*P+d*H+p*tt,r[2]=x*_+v*R+m*O+f*K,r[6]=x*g+v*D+m*W+f*z,r[10]=x*S+v*F+m*Z+f*I,r[14]=x*C+v*P+m*H+f*tt,r[3]=y*_+A*R+T*O+w*K,r[7]=y*g+A*D+T*W+w*z,r[11]=y*S+A*F+T*Z+w*I,r[15]=y*C+A*P+T*H+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],p=t[14],x=t[3],v=t[7],m=t[11],f=t[15],y=c*p-l*d,A=a*p-l*h,T=a*d-c*h,w=o*p-l*u,_=o*d-c*u,g=o*h-a*u;return e*(v*y-m*A+f*T)-n*(x*y-m*w+f*_)+s*(x*A-v*w+f*g)-r*(x*T-v*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],p=t[11],x=t[12],v=t[13],m=t[14],f=t[15],y=e*a-n*o,A=e*c-s*o,T=e*l-r*o,w=n*c-s*a,_=n*l-r*a,g=s*l-r*c,S=u*v-h*x,C=u*m-d*x,R=u*f-p*x,D=h*m-d*v,F=h*f-p*v,P=d*f-p*m,O=y*P-A*F+T*D+w*R-_*C+g*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return t[0]=(a*P-c*F+l*D)*W,t[1]=(s*F-n*P-r*D)*W,t[2]=(v*g-m*_+f*w)*W,t[3]=(d*_-h*g-p*w)*W,t[4]=(c*R-o*P-l*C)*W,t[5]=(e*P-s*R+r*C)*W,t[6]=(m*T-x*g-f*A)*W,t[7]=(u*g-d*T+p*A)*W,t[8]=(o*F-a*R+l*S)*W,t[9]=(n*R-e*F-r*S)*W,t[10]=(x*_-v*T+f*y)*W,t[11]=(h*T-u*_-p*y)*W,t[12]=(a*C-o*D-c*S)*W,t[13]=(e*D-n*C+s*S)*W,t[14]=(v*A-x*w-m*y)*W,t[15]=(u*w-h*A+d*y)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,x=r*h,v=o*u,m=o*h,f=a*h,y=c*l,A=c*u,T=c*h,w=n.x,_=n.y,g=n.z;return s[0]=(1-(v+f))*w,s[1]=(p+T)*w,s[2]=(x-A)*w,s[3]=0,s[4]=(p-T)*_,s[5]=(1-(d+f))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(x+A)*g,s[9]=(m-y)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),c=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let l=1/o,u=1/a,h=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===zn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===zn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===wo)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new k,ti=new fe,o0=new k(0,0,0),a0=new k(1,1,1),as=new k,ya=new k,Ln=new k,Pd=new fe,Dd=new mi,ds=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,Fd=new k,yr=new mi,Di=new fe,Sa=new k,vo=new k,c0=new k,u0=new mi,Nd=new k(1,0,0),Ud=new k(0,1,0),Od=new k(0,0,1),Bd={type:"added"},h0={type:"removed"},Sr={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,uu=!0,gi=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new ds,n=new mi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Gt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=uu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(vo,Sa,this.up):Di.lookAt(Sa,vo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Di),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu=t}};gi.DEFAULT_UP=new k(0,1,0);var Gs=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Os={h:0,s:0,l:0};function hu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=t0(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hu(o,r,t+1/3),this.g=hu(o,r,t),this.b=hu(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return ie.workingToColorSpace(rn.copy(this),t),Math.round(ee(rn.r*255,0,255))*65536+Math.round(ee(rn.g*255,0,255))*256+Math.round(ee(rn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Pn){ie.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Os),ei.s===0&&(ei.h=Os.h),Os.s===0&&(Os.h=ei.h);let n=iu(ei.h,Os.h,e),s=iu(ei.s,Os.s,e),r=iu(ei.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new se;se.NAMES=Nf;var ri=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new k,Fi=new k,du=new k,Ni=new k,Mr=new k,br=new k,zd=new k,fu=new k,pu=new k,mu=new k,gu=new ue,xu=new ue,vu=new ue,Co=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Fi.subVectors(n,e),du.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Fi),c=ni.dot(du),l=Fi.dot(Fi),u=Fi.dot(du),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,x=(o*u-a*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),vu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(xu,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Fi.subVectors(t,e),ni.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),br.subVectors(r,n),fu.subVectors(t,n);let c=Mr.dot(fu),l=br.dot(fu);if(c<=0&&l<=0)return e.copy(n);pu.subVectors(t,s);let u=Mr.dot(pu),h=br.dot(pu);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Mr,o);mu.subVectors(t,r);let p=Mr.dot(mu),x=br.dot(mu);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(br,a);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return zd.subVectors(r,s),a=(h-u)/(h-u+(p-x)),e.copy(s).addScaledVector(zd,a);let f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_o),ba.subVectors(this.max,_o),wr.subVectors(t.a,_o),Tr.subVectors(t.b,_o),Ar.subVectors(t.c,_o),!_u(f0,wr,Tr,Ar,ba)))return!1;ls.subVectors(Tr,wr),cs.subVectors(Ar,Tr),Bs.subVectors(wr,Ar);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Bs.z,Bs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Bs.z,0,-Bs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Bs.y,Bs.x,0];return _u(e,wr,Tr,Ar,ba)?(wa.crossVectors(ls,cs),e=[wa.x,wa.y,wa.z],_u(e,wr,Tr,Ar,ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new k,new k,new k,new k,new k,new k,new k,new k],ii=new k,Ma=new xi,wr=new k,Tr=new k,Ar=new k,ls=new k,cs=new k,Bs=new k,_o=new k,ba=new k,wa=new k,zs=new k,f0=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Fe=new k,Ta=new Wt,p0=0,Ne=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var qs=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vi=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},m0=new xi,yo=new k,yu=new k,fs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(yu)),this.expandByPoint(yo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g0=0,Bn=new fe,Su=new gi,Er=new k,In=new xi,So=new xi,ui=new k,Aa=new k,Ea=new k,ge=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($m(t)?vi:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Su.lookAt(t),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,In.min),Ea.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ea)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Aa.addVectors(In.min,So.min),Ea.addVectors(In.max,So.max),In.expandByPoint(Aa),In.expandByPoint(Ea)):(In.expandByPoint(So.min),In.expandByPoint(So.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ui.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(t,l),ui.add(Er)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new k,c[C]=new k;let u=new k,h=new k,d=new k,p=new Wt,x=new Wt,v=new Wt,m=new k,f=new k;function y(C,R,D){l[C]=l[R]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),h.sub(u),d.sub(u),x.sub(p),v.sub(p);let F=1/(x.x*v.y-v.x*x.y);isFinite(F)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(F),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(F),a[C].add(m),a[R].add(m),a[D].add(m),c[C].add(f),c[R].add(f),c[D].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,R=A.length;C<R;++C){let D=A[C],F=D.start,P=D.count;for(let O=F,W=Math.min(t.count,F+P);O<W;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new k,w=new k,_=new k,g=new k;function S(C){_.fromBufferAttribute(s,C),g.copy(_);let R=a[C];T.copy(R),T.sub(_.multiplyScalar(_.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),w.crossVectors(g,R);let F=w.dot(c[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,F)}for(let C=0,R=n.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)d[x++]=l[p++]}return new Ne(d,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mu=new k,x0=new k,v0=new Gt,si=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mu.subVectors(n,e).cross(x0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v0.getNormalMatrix(t),s=this.coplanarPoint(Mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_0=0,Xs=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Hr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vi,this.blendDst=ys,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new k,bu=new k,Ra=new k,Ca=new k,il=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bu.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(bu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),c=-Ca.dot(Ra),l=Ca.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*c-a,d=o*a-c,x=r*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=x?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bu).addScaledVector(Ra,d),p}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,x=e.x-o.x,v=e.y-o.y,m=e.z-o.z,f=n.x-o.x,y=n.y-o.y,A=n.z-o.z,T=Math.abs(c),w=Math.abs(l),_=Math.abs(u),g,S,C,R,D,F,P,O,W,Z,H,K;if(T>=w&&T>=_?(C=c,F=h,W=x,K=f,c>=0?(g=l,S=u,R=d,D=p,P=v,O=m,Z=y,H=A):(g=u,S=l,R=p,D=d,P=m,O=v,Z=A,H=y)):w>=_?(C=l,F=d,W=v,K=y,l>=0?(g=u,S=c,R=p,D=h,P=m,O=x,Z=A,H=f):(g=c,S=u,R=h,D=p,P=x,O=m,Z=f,H=A)):(C=u,F=p,W=m,K=A,u>=0?(g=c,S=l,R=h,D=d,P=x,O=v,Z=f,H=y):(g=l,S=c,R=d,D=h,P=v,O=x,Z=y,H=f)),C===0)return null;let z=g/C,I=S/C,tt=1/C,J=R-z*F,at=D-I*F,B=P-z*W,nt=O-I*W,ot=Z-z*K,vt=H-I*K,Y=ot*nt-vt*B,ct=J*vt-at*ot,Tt=B*at-nt*J;if(s){if(Y<0||ct<0||Tt<0)return null}else if((Y<0||ct<0||Tt<0)&&(Y>0||ct>0||Tt>0))return null;let At=Y+ct+Tt;if(At===0)return null;let qt=tt*(Y*F+ct*W+Tt*K);return(At>0?qt<0:qt>0)?null:this.at(qt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sl=class extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kd=new fe,ks=new il,La=new fs,Vd=new k,Ia=new k,Pa=new k,Da=new k,Gd=new k,Hd=new k,Wd=new k,Fa=new Wt,Na=new Wt,Ua=new Wt,wu=new ue,Oa=new ue,qd=new k,Ba=new k,me=class extends gi{constructor(t=new ge,e=new sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Oa.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(wu.fromBufferAttribute(o[l],e),a?Oa.addScaledVector(wu,h):Oa.addScaledVector(wu.sub(n),h))}n.add(Oa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(La.containsPoint(ks.origin)===!1&&(ks.intersectSphere(La,Vd)===null||ks.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(kd),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],y=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=y,w=A;T<w;T+=3){let _=a.getX(T),g=a.getX(T+1),S=a.getX(T+2);s=za(this,f,t,n,l,u,h,_,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let y=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);s=za(this,o,t,n,l,u,h,y,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],y=Math.max(m.start,p.start),A=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let T=y,w=A;T<w;T+=3){let _=T,g=T+1,S=T+2;s=za(this,f,t,n,l,u,h,_,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let y=m,A=m+1,T=m+2;s=za(this,o,t,n,l,u,h,y,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function y0(i,t,e,n,s,r,o,a){let c;if(t.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xs,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:i}}function za(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ia),i.getVertexAttribute("position",c,Pa),i.getVertexAttribute("position",l,Da);let u=y0(i,t,e,n,Ia,Pa,Da,qd);if(u){let h=new k;Co.getBarycoord(qd,Ia,Pa,Da,h),s&&(i.getVertexAttribute("uv",a,Fa),i.getVertexAttribute("uv",c,Na),i.getVertexAttribute("uv",l,Ua),u.uv=new Wt().addScaledVector(Fa,h.x).addScaledVector(Na,h.y).addScaledVector(Ua,h.z)),r&&(i.getVertexAttribute("uv1",a,Fa),i.getVertexAttribute("uv1",c,Na),i.getVertexAttribute("uv1",l,Ua),u.uv1=new Wt().addScaledVector(Fa,h.x).addScaledVector(Na,h.y).addScaledVector(Ua,h.z)),o&&(i.getVertexAttribute("normal",a,Gd),i.getVertexAttribute("normal",c,Hd),i.getVertexAttribute("normal",l,Wd),u.normal=new k().addScaledVector(Gd,h.x).addScaledVector(Hd,h.y).addScaledVector(Wd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};Co.getNormal(Ia,Pa,Da,d.normal),u.face=d,u.barycoord=h}return u}var Br=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ce,u=ce,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Vs=new fs,S0=new Wt(.5,.5),ka=new k,Ys=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],v=r[9],m=r[10],f=r[11],y=r[12],A=r[13],T=r[14],w=r[15];if(s[0].setComponents(l-o,p-u,f-x,w-y).normalize(),s[1].setComponents(l+o,p+u,f+x,w+y).normalize(),s[2].setComponents(l+a,p+h,f+v,w+A).normalize(),s[3].setComponents(l-a,p-h,f-v,w-A).normalize(),n)s[4].setComponents(c,d,m,T).normalize(),s[5].setComponents(l-c,p-d,f-m,w-T).normalize();else if(s[4].setComponents(l-c,p-d,f-m,w-T).normalize(),e===zn)s[5].setComponents(l+c,p+d,f+m,w+T).normalize();else if(e===wo)s[5].setComponents(c,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=S0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new fe,rl=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lo=class extends on{constructor(t=[],e=Gi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vn=class extends on{constructor(t,e,n=Fn,s,r,o,a=ce,c=ce,l,u=fi,h=1){if(u!==fi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends Vn{constructor(t,e=Fn,n=Gi,s,r,o=ce,a=ce,c,l=fi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zr=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function x(v,m,f,y,A,T,w,_,g,S,C){let R=T/g,D=w/S,F=T/2,P=w/2,O=_/2,W=g+1,Z=S+1,H=0,K=0,z=new k;for(let I=0;I<Z;I++){let tt=I*D-P;for(let J=0;J<W;J++){let at=J*R-F;z[v]=at*y,z[m]=tt*A,z[f]=O,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=_>0?1:-1,u.push(z.x,z.y,z.z),h.push(J/g),h.push(1-I/S),H+=1}}for(let I=0;I<S;I++)for(let tt=0;tt<g;tt++){let J=d+tt+W*I,at=d+tt+W*(I+1),B=d+(tt+1)+W*(I+1),nt=d+(tt+1)+W*I;c.push(J,at,nt),c.push(at,B,nt),K+=6}a.addGroup(p,K,C),p+=K,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ol=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],x=0,v=[],m=n/2,f=0;y(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function y(){let T=new k,w=new k,_=0,g=(e-t)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,D=R*(e-t)+t;for(let F=0;F<=s;F++){let P=F/s,O=P*c+a,W=Math.sin(O),Z=Math.cos(O);w.x=D*W,w.y=-R*n+m,w.z=D*Z,h.push(w.x,w.y,w.z),T.set(W,g,Z).normalize(),d.push(T.x,T.y,T.z),p.push(P,1-R),C.push(x++)}v.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=v[C][S],D=v[C+1][S],F=v[C+1][S+1],P=v[C][S+1];(t>0||C!==0)&&(u.push(R,D,P),_+=3),(e>0||C!==r-1)&&(u.push(D,F,P),_+=3)}l.addGroup(f,_,0),f+=_}function A(T){let w=x,_=new Wt,g=new k,S=0,C=T===!0?t:e,R=T===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),x++;let D=x;for(let F=0;F<=s;F++){let O=F/s*c+a,W=Math.cos(O),Z=Math.sin(O);g.x=C*Z,g.y=m*R,g.z=C*W,h.push(g.x,g.y,g.z),d.push(0,R,0),_.x=W*.5+.5,_.y=Z*.5*R+.5,p.push(_.x,_.y),x++}for(let F=0;F<s;F++){let P=w+F,O=D+F;T===!0?u.push(O,O+1,P):u.push(O+1,O,P),S+=3}l.addGroup(f,S,T===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends ol{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var al=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Wt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new fe;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yd=new k,Zd=new k,Tu=new rh,Au=new rh,Eu=new rh,zi=class extends al{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Zd.subVectors(s[0],s[1]).add(s[0]),l=Zd);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Tu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,x,v,m),Au.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,x,v,m),Eu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Au.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Eu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Tu.calc(c),Au.calc(c),Eu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Fo=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,p=[],x=[],v=[],m=[];for(let f=0;f<u;f++){let y=f*d-o;for(let A=0;A<l;A++){let T=A*h-r;x.push(T,-y,0),v.push(0,0,1),m.push(A/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let A=y+l*f,T=y+l*(f+1),w=y+1+l*(f+1),_=y+1+l*f;p.push(A,T,_),p.push(T,w,_)}this.setIndex(p),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function M0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Uf={clone:tr,merge:cn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},je=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ll=class extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-n;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,c=2*n-e;break;case Iu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,f=-d*m+2*d*v-d*x,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,A=(-1-p)*m+(1.5+p)*v+.5*x,T=p*m-p*v;for(let w=0;w!==a;++w)r[w]=f*o[u+w]+y*o[l+w]+A*o[c+w]+T*o[h+w];return r}},hl=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},dl=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-e)/(s-e),v=1-x;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*x;return r}let d=a*2,p=t-1;for(let x=0;x!==a;++x){let v=o[l+x],m=o[c+x],f=p*d+x*2,y=h[f],A=h[f+1],T=t*d+x*2,w=u[T],_=u[T+1],g=A0(n,e,y,w,s);r[x]=Of(g,v,A,_,m)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function T0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function A0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=T0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Va(t.settings)&&(n.settings={inTangents:Rr(t.settings.inTangents,Array),outTangents:Rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Va(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Va(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let v=e[h+x];if(v!==e[d+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Qa;var ms=class extends Dn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Mo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}},No=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Dn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Mo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new vl,_l=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=new k,Ha=new mi,hi=new k,Zs=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ga,Ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new k,jd=new Wt,Qd=new Wt,gn=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var kr=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Lr=1,Vr=class extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Cr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new gn(Cr,Lr,t,e);r.layers=this.layers,this.add(r);let o=new gn(Cr,Lr,t,e);o.layers=this.layers,this.add(o);let a=new gn(Cr,Lr,t,e);a.layers=this.layers,this.add(a);let c=new gn(Cr,Lr,t,e);c.layers=this.layers,this.add(c);let l=new gn(Cr,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},yl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",E0=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",R0="[^"+ah.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",lh),L0=/(WCOD+)?/.source.replace("WCOD",R0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),D0=new RegExp("^"+C0+L0+I0+P0+"$"),F0=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],Pu=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(t){let e=D0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);F0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(n)||Wa.includes(e.objectIndex)||Wa.includes(s)||Wa.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Pu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var Du=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ch(i,t,e,n){let s=N0(n);switch(e){case ju:return i*t;case Qs:return i*t/s.components*s.byteLength;case Tl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Qu:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Dl:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Ho:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jl:case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wo:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(i){switch(i){case ke:case Zu:return{byteLength:1,components:1};case Ms:case Ku:case vn:return{byteLength:2,components:1};case bl:case wl:return{byteLength:2,components:4};case Fn:case Ml:case an:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let v=d[p],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,pg=`vec3 transformedNormal = objectNormal;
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
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ANISOTROPY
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform float backgroundBlurriness;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,fv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,xv=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:W0,alphahash_pars_fragment:q0,alphamap_fragment:X0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:K0,aomap_fragment:J0,aomap_pars_fragment:$0,batching_pars_vertex:j0,batching_vertex:Q0,begin_vertex:tg,beginnormal_vertex:eg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:lg,color_fragment:cg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:dg,common:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:vg,colorspace_fragment:_g,colorspace_pars_fragment:yg,envmap_fragment:Sg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:bg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ng,envmap_vertex:Tg,fog_vertex:Ag,fog_pars_vertex:Eg,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Fg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Bg,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Hg,lights_fragment_end:Wg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Kg,map_fragment:Jg,map_pars_fragment:$g,map_particle_fragment:jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:tx,metalnessmap_pars_fragment:ex,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:lx,normal_pars_fragment:cx,normal_pars_vertex:ux,normal_vertex:hx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:xx,packing:vx,premultiplied_alpha_fragment:_x,project_vertex:yx,dithering_fragment:Sx,dithering_pars_fragment:Mx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ax,shadowmap_vertex:Ex,shadowmask_pars_fragment:Rx,skinbase_vertex:Cx,skinning_pars_vertex:Lx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Dx,specularmap_pars_fragment:Fx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Ux,transmission_fragment:Ox,transmission_pars_fragment:Bx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Hx,background_frag:Wx,backgroundCube_vert:qx,backgroundCube_frag:Xx,cube_vert:Yx,cube_frag:Zx,depth_vert:Kx,depth_frag:Jx,distance_vert:$x,distance_frag:jx,equirect_vert:Qx,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:uv,meshphong_vert:hv,meshphong_frag:dv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:vv,shadow_vert:_v,shadow_frag:yv,sprite_vert:Sv,sprite_frag:Mv},Ko=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zr(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Js});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Le),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new me(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(i,t,e){return new Ko(i,{minFilter:Gn,generateMipmaps:t,type:vn,colorSpace:Hs,depthBuffer:e})}function qr(i,t,e){return new _i({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:xn,blending:Js,depthTest:!1,depthWrite:!1})}function zf(i){return qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(i){return qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bv=256,Vf=256,wv=512,dh=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sc(6/r),16),bv),a=Math.min(2*o,Vf),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lc(o,!1,!1),n.texture.minFilter=Le);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sc(s),Vf),wv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tv(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},bi={basic:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:cn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:cn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:cn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:cn([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:cn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:cn([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:cn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:cn([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:cn([Mt.common,Mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:cn([Mt.lights,Mt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bi.physical={uniforms:cn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var rc={r:0,b:0,g:0},Av=new fe,ap=new Gt;ap.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t,e,n,s,r){let o=new se(0),a=s===!0?0:1,c,l,u=null,h=0,d=null,p=new WeakMap,x=null;function v(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Gi||g===Ss||g===Oo||g===Bo)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(w):_=t.get(_)}return _}function m(w){let _=w.background,g=p.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(w,g));let S=w.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new dh(i)),g.renderTarget=x.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function f(w){let _=!1,g=v(w);g===null?A(o,a):g&&g.isColor&&(A(g,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,_){let g=v(_);g&&g.isCubeTexture?(l===void 0&&(l=new me(new zr(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:tr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ap),l.material.toneMapped=ie.getTransfer(g.colorSpace)!==pe,(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new me(new Fo(2,2),new _i({name:"BackgroundMaterial",uniforms:tr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(g.colorSpace)!==pe,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function A(w,_){w.getRGB(rc,oh(i)),e.buffers.color.setClear(rc.r,rc.g,rc.b,_,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),a=_,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:f,addToRenderList:y,dispose:T}}function Rv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,F,P,O,W){let Z=!1,H=h(D,O,P,F);r!==H&&(r=H,l(r.object)),Z=p(D,O,P,W),Z&&x(D,O,P,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,T(D,F,P,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,F,P,O){let W=O.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let H=D.isInstancedMesh===!0?D.id:0,K=Z[H];K===void 0&&(K={},Z[H]=K);let z=K[P.id];z===void 0&&(z={},K[P.id]=z);let I=z[W];return I===void 0&&(I=d(c()),z[W]=I),I}function d(D){let F=[],P=[],O=[];for(let W=0;W<e;W++)F[W]=0,P[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function p(D,F,P,O){let W=r.attributes,Z=F.attributes,H=0,K=P.getAttributes();for(let z in K)if(K[z].location>=0){let tt=W[z],J=Z[z];if(J===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),tt===void 0||tt.attribute!==J||J&&tt.data!==J.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function x(D,F,P,O){let W={},Z=F.attributes,H=0,K=P.getAttributes();for(let z in K)if(K[z].location>=0){let tt=Z[z];tt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let J={};J.attribute=tt,tt&&tt.data&&(J.data=tt.data),W[z]=J,H++}r.attributes=W,r.attributesNum=H,r.index=O}function v(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function m(D){f(D,0)}function f(D,F){let P=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;P[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),W[D]!==F&&(i.vertexAttribDivisor(D,F),W[D]=F)}function y(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,O=F.length;P<O;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function A(D,F,P,O,W,Z,H){H===!0?i.vertexAttribIPointer(D,F,P,W,Z):i.vertexAttribPointer(D,F,P,O,W,Z)}function T(D,F,P,O){v();let W=O.attributes,Z=P.getAttributes(),H=F.defaultAttributeValues;for(let K in Z){let z=Z[K];if(z.location>=0){let I=W[K];if(I===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let tt=I.normalized,J=I.itemSize,at=t.get(I);if(at===void 0)continue;let B=at.buffer,nt=at.type,ot=at.bytesPerElement,vt=nt===i.INT||nt===i.UNSIGNED_INT||I.gpuType===Ml;if(I.isInterleavedBufferAttribute){let Y=I.data,ct=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Tt=I.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let At=0;At<z.locationSize;At++)f(z.location+At,Y.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let At=0;At<z.locationSize;At++)m(z.location+At);i.bindBuffer(i.ARRAY_BUFFER,B);for(let At=0;At<z.locationSize;At++)A(z.location+At,J/z.locationSize,nt,tt,ct*ot,(Tt+J/z.locationSize*At)*ot,vt)}else{if(I.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)f(z.location+Y,I.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Y=0;Y<z.locationSize;Y++)m(z.location+Y);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Y=0;Y<z.locationSize;Y++)A(z.location+Y,J/z.locationSize,nt,tt,J*ot,J/z.locationSize*Y*ot,vt)}}else if(H!==void 0){let tt=H[K];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(z.location,tt);break;case 3:i.vertexAttrib3fv(z.location,tt);break;case 4:i.vertexAttrib4fv(z.location,tt);break;default:i.vertexAttrib1fv(z.location,tt)}}}}y()}function w(){C();for(let D in n){let F=n[D];for(let P in F){let O=F[P];for(let W in O){let Z=O[W];for(let H in Z)u(Z[H].object),delete Z[H];delete O[W]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let O=F[P];for(let W in O){let Z=O[W];for(let H in Z)u(Z[H].object),delete Z[H];delete O[W]}}delete n[D.id]}function g(D){for(let F in n){let P=n[F];for(let O in P){let W=P[O];if(W[D.id]===void 0)continue;let Z=W[D.id];for(let H in Z)u(Z[H].object),delete Z[H];delete W[D.id]}}}function S(D){for(let F in n){let P=n[F],O=D.isInstancedMesh===!0?D.id:0,W=P[O];if(W!==void 0){for(let Z in W){let H=W[Z];for(let K in H)u(H[K].object),delete H[K];delete W[Z]}delete P[O],Object.keys(P).length===0&&delete n[F]}}}function C(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Cv(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ke&&g!==an&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Vt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:T,maxSamples:w,samples:_}}function Iv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,A=y*4,T=f.clippingState||null;c.value=T,T=u(x,d,A,p);for(let w=0;w!==A;++w)T[w]=e[w];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let f=p+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,T=p;A!==v;++A,T+=4)o.copy(h[A]).applyMatrix4(y,a),o.normal.toArray(m,T),m[T+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Gf=256,Pv=3,Dv=20,lp=256,cp=16,Fv=3,Nv=new k,Uv=new se,cc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nv}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Uv));let m=new Vr(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=x,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gf,sc(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===Ss?this._setSize(t.image.length===0?Gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lc(t,!1,!1),n=Math.log2(t)-Pv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=Bv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ov(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function Bv(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function zv(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Oo||p===Bo)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new Ko(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===Oo||p===Bo,v=p===Gi||p===Ss;if(x||v){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new cc(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return x&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new cc(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Oo?d.mapping=Gi:p===Bo&&(d.mapping=Ss),d}function c(d){let p=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&p++;return p===x}function l(d){let p=d.target;p.removeEventListener("dispose",l);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Vv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(x){let v=x.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(x){let v=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,A=m.count>=65535?vi:qs,T=new A(Math.ceil(y/3)*6,1),w=T.array;if(v!==null){let g=v.array;f=v.version;for(let S=0,C=0;S<y;S+=3){let R=g[S+0],D=g[S+1],F=g[S+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=F,w[C++]=F,w[C++]=R}}else{f=m.version;for(let g=0,S=0;g<y;g+=3){let C=g+0,R=g+1,D=g+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=C}}T.version=f;let _=r.get(x);_&&t.remove(_),r.set(x,T)}function d(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&h(x)}else h(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function Hv(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let T=a.attributes.position.count*A,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let _=new Float32Array(T*w*4*h),g=new Ao(_,T,w,h);g.type=an,g.needsUpdate=!0;let S=A*4;for(let R=0;R<h;R++){let D=m[R],F=f[R],P=y[R],O=T*w*4*R;for(let W=0;W<D.count;W++){let Z=W*S;p===!0&&(s.fromBufferAttribute(D,W),_[O+Z+0]=s.x,_[O+Z+1]=s.y,_[O+Z+2]=s.z,_[O+Z+3]=0),x===!0&&(s.fromBufferAttribute(F,W),_[O+Z+4]=s.x,_[O+Z+5]=s.y,_[O+Z+6]=s.z,_[O+Z+7]=0),v===!0&&(s.fromBufferAttribute(P,W),_[O+Z+8]=s.x,_[O+Z+9]=s.y,_[O+Z+10]=s.z,_[O+Z+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new Wt(T,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xv(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Yv={[zu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function Zv(i,t,e,n,s,r){let o=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ge;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new je({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(u,h),p=new Ks(-1,1,1,-1,0,1),x=null,v=null,m=!1,f,y=null,A=[],T=!1,w=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),c!==null&&c.setSize(_,g);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(_,g)}},this.setEffects=function(_){A=_,T=A.length>0&&A[0].isRenderPass===!0;let g=o.width,S=o.height;A.length>0&&a===null&&(a=new $e(g,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new $e(g,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Vn(g,S),r===!0&&(l.format=Si,l.type=js)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<A.length;R++){let D=A[R];D.setSize&&D.setSize(g,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(_,g){if(m||_.toneMapping===yi&&A.length===0)return!1;if(y=g,g!==null){let S=g.width,C=g.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return T===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=yi,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=f,m=!0;let g=performance.now(),S=(g-w)/1e3;w=g;let C=o,R=a;for(let D=0;D<A.length;D++){let F=A[D];F.enabled!==!1&&(F.render(_,R,C,S),F.needsSwap!==!1&&(C=R,R=R===a?c:a))}if(x!==_.outputColorSpace||v!==_.toneMapping){x=_.outputColorSpace,v=_.toneMapping,h.defines={},ie.getTransfer(x)===pe&&(h.defines.SRGB_TRANSFER="");let D=Yv[v];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(y),_.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var up=new on,hp=new Vn(1,1),dp=new Io(1),fp=new Ao,pp=new Ws,mp=new Lo,Hf=[],Wf=[],qf=new Float32Array(16),Xf=new Float32Array(9),Yf=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hc(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),Ge(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),Ge(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),Ge(e,n)}}function n_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function dc(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dc(hp):r=up,e.setTexture2D(t||r,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pp,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dc(dp):r=mp,e.setTextureCube(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fp,s)}function p_(i){switch(i){case 5126:return Kv;case 35664:return Jv;case 35665:return $v;case 35666:return jv;case 35674:return Qv;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(i,t){i.uniform1fv(this.addr,t)}function g_(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function v_(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y_(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S_(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M_(i,t){i.uniform1iv(this.addr,t)}function b_(i,t){i.uniform2iv(this.addr,t)}function w_(i,t){i.uniform3iv(this.addr,t)}function T_(i,t){i.uniform4iv(this.addr,t)}function A_(i,t){i.uniform1uiv(this.addr,t)}function E_(i,t){i.uniform2uiv(this.addr,t)}function R_(i,t){i.uniform3uiv(this.addr,t)}function C_(i,t){i.uniform4uiv(this.addr,t)}function L_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dc(hp):o=up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pp,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dc(dp):o=mp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function D_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function F_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return v_;case 35674:return __;case 35675:return y_;case 35676:return S_;case 5124:case 35670:return M_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return D_}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function N_(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(e,l===void 0?new fh(a,i,t):new ph(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new mh(a),Zf(e,h)),e=h}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);N_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U_=37297,O_=0;function B_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new Gt;function z_(i){ie._getMatrix(Jf,ie.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B_(i.getShaderSource(t),a)}else return r}function k_(i,t){let e=z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[zu]:"Linear",[ku]:"Reinhard",[Vu]:"Cineon",[Gu]:"ACESFilmic",[Wu]:"AgX",[qu]:"Neutral",[Hu]:"Custom"};function G_(i,t){let e=V_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oc=new k;function H_(){ie.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function q_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zo(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Y_,Z_)}function Z_(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(K_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $_={[Uo]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function j_(i){return $_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[Ss]:"ENVMAP_MODE_REFRACTION"};function ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ey={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ey[i.combine]||"ENVMAP_BLENDING_NONE"}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=j_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ty(e),h=ny(e),d=W_(e),p=q_(r),x=s.createProgram(),v,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(v=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==yi?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),H_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=gh(o),o=jf(o,e),o=Qf(o,e),a=gh(a),a=jf(a,e),a=Qf(a,e),o=tp(o),a=tp(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ln?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ln?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+v+o,A=f+m+a,T=Kf(s,s.VERTEX_SHADER,y),w=Kf(s,s.FRAGMENT_SHADER,A);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(w)||"",O=D.trim(),W=F.trim(),Z=P.trim(),H=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{let z=$f(s,T,"vertex"),I=$f(s,w,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+z+`
`+I)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(W===""||Z==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(T),s.deleteShader(w),g=new Wr(s,x),S=X_(s,x)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,U_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var sy=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i){return i===bs||i===Ho||i===Wo}function oy(i,t,e,n,s,r){let o=new Ro,a=new xh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,S,C,R,D,F){let P=R.fog,O=D.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||W,Z),K=d[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Vt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let I=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,tt=I!==void 0?I.length:0,J=0;O.morphAttributes.position!==void 0&&(J=1),O.morphAttributes.normal!==void 0&&(J=2),O.morphAttributes.color!==void 0&&(J=3);let at,B,nt,ot;if(K){let St=bi[K];at=St.vertexShader,B=St.fragmentShader}else{at=g.vertexShader,B=g.fragmentShader;let St=a.getVertexShaderStage(g),jt=a.getFragmentShaderStage(g);a.update(g,St,jt),nt=St.id,ot=jt.id}let vt=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),ct=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,At=!!g.map,qt=!!g.matcap,Kt=!!H,Ut=Kt&&H.isPMREMTexture===!0,le=!!g.aoMap,he=!!g.lightMap,Re=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,pn=!!g.displacementMap,Pe=!!g.emissiveMap,Cn=!!g.metalnessMap,Nn=!!g.roughnessMap,Un=g.anisotropy>0,U=g.clearcoat>0,On=g.diffuseRoughness>0,Te=g.dispersion>0,Ae=g.retroreflectivity>0,pt=g.iridescence>0,Be=g.sheen>0,Bt=g.transmission>0,Yt=Un&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,M=U&&!!g.clearcoatNormalMap,V=U&&!!g.clearcoatRoughnessMap,it=On&&!!g.diffuseRoughnessMap,et=pt&&!!g.iridescenceMap,dt=pt&&!!g.iridescenceThicknessMap,mt=Be&&!!g.sheenColorMap,j=Be&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ft=!!g.specularColorMap,Et=!!g.specularIntensityMap,L=Bt&&!!g.transmissionMap,$=Bt&&!!g.thicknessMap,st=!!g.gradientMap,ht=!!g.alphaMap,_t=g.alphaTest>0,yt=!!g.alphaHash,zt=!!g.extensions,rt=yi;g.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let $t=Ut?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Pt={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:at,fragmentShader:B,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:ct,instancingColor:ct&&D.instanceColor!==null,instancingMorph:ct&&D.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:qt,envMap:Kt,envMapMode:Kt&&H.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?$t.length-1:null,envMapSize:Ut?$t[0].width:null,aoMap:le,lightMap:he,bumpMap:Re,normalMap:oe,displacementMap:pn,emissiveMap:Pe,normalMapObjectSpace:oe&&g.normalMapType===bf,normalMapTangentSpace:oe&&g.normalMapType===th,packedNormalMap:oe&&g.normalMapType===th&&ry(g.normalMap.format),metalnessMap:Cn,roughnessMap:Nn,anisotropy:Un,anisotropyMap:Yt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:On,diffuseRoughnessMap:it,dispersion:Te,retroreflection:Ae,iridescence:pt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Be,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ft,specularIntensityMap:Et,transmission:Bt,transmissionMap:L,thicknessMap:$,gradientMap:st,opaque:g.transparent===!1&&g.blending===Hr&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:_t,alphaHash:yt,combine:g.combine,mapUv:At&&p(g.map.channel),aoMapUv:le&&p(g.aoMap.channel),lightMapUv:he&&p(g.lightMap.channel),bumpMapUv:Re&&p(g.bumpMap.channel),normalMapUv:oe&&p(g.normalMap.channel),displacementMapUv:pn&&p(g.displacementMap.channel),emissiveMapUv:Pe&&p(g.emissiveMap.channel),metalnessMapUv:Cn&&p(g.metalnessMap.channel),roughnessMapUv:Nn&&p(g.roughnessMap.channel),anisotropyMapUv:Yt&&p(g.anisotropyMap.channel),clearcoatMapUv:E&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:ft&&p(g.specularColorMap.channel),specularIntensityMapUv:Et&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:ht&&p(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(oe||Un),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(At||ht),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&ie.getTransfer(g.map.colorSpace)===pe,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&ie.getTransfer(g.emissiveMap.colorSpace)===pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ze,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(S,g),f(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function f(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let S=d[g.type],C;if(S){let R=bi[S];C=Uf.clone(R.uniforms)}else C=g.uniforms;return C}function A(g,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new iy(i,S,g,s),l.push(C),u.set(S,C)),C}function T(g){if(--g.usedTimes===0){let S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function _(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:_}}function ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,x,v,m,f){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=x,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=f),t++,y}function c(d,p,x,v,m,f,y){y.reversedDepth===!0&&(m=-m);let A=a(d,p,x,v,m,f);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function l(d,p,x,v,m,f){let y=a(d,p,x,v,m,f);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,p){e.length>1&&e.sort(d||ly),n.length>1&&n.sort(p||np),s.length>1&&s.sort(p||np)}function h(){for(let d=t,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new se};break;case"SpotLight":e={position:new k,direction:new k,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dy=0;function fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new uy,e=hy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new fe,o=new fe;function a(l){let u=0,h=0,d=0,p=0,x=0,v=0,m=0,f=0,y=0,A=0,T=0,w=0,_=0,g=0,S=0,C=0;l.sort(fy);for(let D=0,F=l.length;D<F;D++){let P=l[D],O=P.color,W=P.intensity,Z=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*W,h+=O.g*W,d+=O.b*W;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,I=e.get(P);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=I,n.sunShadowMap[x]=H;let tt=z.getViewportCount();for(let J=0;J<tt;J++)n.sunShadowMatrix[v+J]=z.getMatrix(J),n.sunShadowCascade[v+J]=z._cascadeData[J];v+=tt,x++}n.sun[p]=K,p++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,I=e.get(P);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(W),K.distance=Z,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[y]=K;let z=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,z.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=z.matrix,P.castShadow){let I=e.get(P);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,n.spotShadow[y]=I,n.spotShadowMap[y]=H,g++}y++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(O).multiplyScalar(W),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=K,A++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let z=P.shadow,I=e.get(P);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,n.pointShadow[f]=I,n.pointShadowMap[f]=H,n.pointShadowMatrix[f]=P.shadow.matrix,_++}n.point[f]=K,f++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(W),K.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[T]=K,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==x||R.numDirectionalShadows!==w||R.numPointShadows!==_||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=f,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=y,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=x,R.numDirectionalShadows=w,R.numPointShadows=_,R.numSpotShadows=g,R.numSpotMaps=S,n.version=dy++)}function c(l,u){let h=0,d=0,p=0,x=0,v=0,m=0,f=u.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){let T=l[y];if(T.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),h++}else if(T.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(T.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),x++}else if(T.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),o.identity(),r.copy(T.matrixWorld),r.premultiply(f),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),p++}else if(T.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:n}}function sp(i){let t=new py(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function my(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sp(i),t.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,vy=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_y=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],rp=new fe,Yo=new k,hh=new k;function yy(i,t,e){let n=new Ys,s=new Wt,r=new Wt,o=new ue,a=new ll,c=new cl,l={},u=e.maxTextureSize,h={[xs]:xn,[xn]:xs,[Ze]:Ze},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ge;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let f=this.type;this.render=function(_,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===nf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Js),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=f!==this.type;P&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=_.length;O<W;O++){let Z=_[O],H=Z.shadow;if(H===void 0){Vt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Gr){if(Z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new $e(s.x,s.y,{format:bs,type:vn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Vn(s.x,s.y,an),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ce,H.map.depthTexture.magFilter=ce}else Z.isPointLight?(H.map=new Ko(s.x),H.map.depthTexture=new Io(s.x,Fn)):(H.map=new $e(s.x,s.y),H.map.depthTexture=new Vn(s.x,s.y,Fn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=fi,this.type===Uo?(H.map.depthTexture.compareFunction=z?eh:qo,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ce,H.map.depthTexture.magFilter=ce);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let I=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,S);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let J=0;J<I;J++){let at=H.getCamera(J);if(Z.isPointLight){let B=H.camera,nt=H.matrix,ot=Z.distance||B.far;ot!==B.far&&(B.far=ot,B.updateProjectionMatrix()),Yo.setFromMatrixPosition(Z.matrixWorld),B.position.copy(Yo),hh.copy(B.position),hh.add(vy[J]),B.up.copy(_y[J]),B.lookAt(hh),B.updateMatrixWorld(),nt.makeTranslation(-Yo.x,-Yo.y,-Yo.z),rp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H._frustum.setFromProjectionMatrix(rp,B.coordinateSystem,B.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,J),i.clear();else{J===0&&(i.setRenderTarget(H.map),i.clear());let B=H.getViewport(J);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o)}n=H.getFrustum(J),T(g,S,at,Z,tt,this.type)}H.isPointLightShadow!==!0&&this.type===Gr&&y(H,S),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,D)};function y(_,g){let S=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new $e(s.x,s.y,{format:bs,type:vn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(g,null,S,p,v,null)}function A(_,g,S,C){let R=null,D=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,P=g.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let W=O[P];W===void 0&&(W=R.clone(),O[P]=W,g.addEventListener("dispose",w)),R=W}if(R.visible=g.visible,R.wireframe=g.wireframe,C===Gr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:h[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function T(_,g,S,C,R,D){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Gr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let O=t.update(_),W=_.material;if(Array.isArray(W)){let Z=O.groups;for(let H=0,K=Z.length;H<K;H++){let z=Z[H],I=W[z.materialIndex];if(I&&I.visible){let tt=A(_,I,C,D);_.onBeforeShadow(i,_,g,S,O,tt,z),i.renderBufferDirect(S,null,O,tt,_,z),_.onAfterShadow(i,_,g,S,O,tt,z)}}}else if(W.visible){let Z=A(_,W,C,D);_.onBeforeShadow(i,_,g,S,O,Z,null),i.renderBufferDirect(S,null,O,Z,_,null),_.onAfterShadow(i,_,g,S,O,Z,null)}}let P=_.children;for(let O=0,W=P.length;O<W;O++)T(P[O],g,S,C,R,D)}function w(_){_.target.removeEventListener("dispose",w);for(let S in l){let C=l[S],R=_.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Sy(i,t){function e(){let L=!1,$=new ue,st=null,ht=new ue(0,0,0,0);return{setMask:function(_t){st!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),st=_t)},setLocked:function(_t){L=_t},setClear:function(_t,yt,zt,rt,$t){$t===!0&&(_t*=rt,yt*=rt,zt*=rt),$.set(_t,yt,zt,rt),ht.equals($)===!1&&(i.clearColor(_t,yt,zt,rt),ht.copy($))},reset:function(){L=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,st=null,ht=null,_t=null;return{setReversed:function(yt){if($!==yt){let zt=t.get("EXT_clip_control");yt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),$=yt;let rt=_t;_t=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(yt){yt?Y(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(yt){st!==yt&&!L&&(i.depthMask(yt),st=yt)},setFunc:function(yt){if($&&(yt=Ff[yt]),ht!==yt){switch(yt){case Ya:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Fr:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){L=yt},setClear:function(yt){_t!==yt&&(_t=yt,$&&(yt=1-yt),i.clearDepth(yt))},reset:function(){L=!1,st=null,ht=null,_t=null,$=!1}}}function s(){let L=!1,$=null,st=null,ht=null,_t=null,yt=null,zt=null,rt=null,$t=null;return{setTest:function(Pt){L||(Pt?Y(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!L&&(i.stencilMask(Pt),$=Pt)},setFunc:function(Pt,St,jt){(st!==Pt||ht!==St||_t!==jt)&&(i.stencilFunc(Pt,St,jt),st=Pt,ht=St,_t=jt)},setOp:function(Pt,St,jt){(yt!==Pt||zt!==St||rt!==jt)&&(i.stencilOp(Pt,St,jt),yt=Pt,zt=St,rt=jt)},setLocked:function(Pt){L=Pt},setClear:function(Pt){$t!==Pt&&(i.clearStencil(Pt),$t=Pt)},reset:function(){L=!1,$=null,st=null,ht=null,_t=null,yt=null,zt=null,rt=null,$t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,x=[],v=null,m=!1,f=null,y=null,A=null,T=null,w=null,_=null,g=null,S=new se(0,0,0),C=0,R=!1,D=null,F=null,P=null,O=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=K>=2);let I=null,tt={},J=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),B=new ue().fromArray(J),nt=new ue().fromArray(at);function ot(L,$,st,ht){let _t=new Uint8Array(4),yt=i.createTexture();i.bindTexture(L,yt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<st;zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D($+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return yt}let vt={};vt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Dr),oe(!1),pn(Fu),Y(i.CULL_FACE),he(Js);function Y(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ct(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Tt(L,$){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[L]===$?!1:(i.bindFramebuffer(L,$),d[L]=$,!0)}function At(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function qt(L,$){let st=x,ht=!1;if(L){st=p.get($),st===void 0&&(st=[],p.set($,st));let _t=L.textures;if(st.length!==_t.length||st[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,zt=_t.length;yt<zt;yt++)st[yt]=i.COLOR_ATTACHMENT0+yt;st.length=_t.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function Kt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Ut={[$s]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};Ut[of]=i.MIN,Ut[af]=i.MAX;let le={[_s]:i.ZERO,[ki]:i.ONE,[lf]:i.SRC_COLOR,[Vi]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[uf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[ys]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(L,$,st,ht,_t,yt,zt,rt,$t,Pt){if(L===Js){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(Y(i.BLEND),m=!0),L!==vs){if(L!==f||Pt!==R){if((y!==$s||w!==$s)&&(i.blendEquation(i.FUNC_ADD),y=$s,w=$s),Pt)switch(L){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nu:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}A=null,T=null,_=null,g=null,S.set(0,0,0),C=0,f=L,R=Pt}return}_t=_t||$,yt=yt||st,zt=zt||ht,($!==y||_t!==w)&&(i.blendEquationSeparate(Ut[$],Ut[_t]),y=$,w=_t),(st!==A||ht!==T||yt!==_||zt!==g)&&(i.blendFuncSeparate(le[st],le[ht],le[yt],le[zt]),A=st,T=ht,_=yt,g=zt),(rt.equals(S)===!1||$t!==C)&&(i.blendColor(rt.r,rt.g,rt.b,$t),S.copy(rt),C=$t),f=L,R=!1}function Re(L,$){L.side===Ze?ct(i.CULL_FACE):Y(i.CULL_FACE);let st=L.side===xn;$&&(st=!st),oe(st),L.blending===Hr&&L.transparent===!1?he(Js):he(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;a.setTest(ht),ht&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Cn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function pn(L){L!==tf?(Y(i.CULL_FACE),L!==F&&(L===Fu?i.cullFace(i.BACK):L===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),F=L}function Pe(L){L!==P&&(H&&i.lineWidth(L),P=L)}function Cn(L,$,st){L?(Y(i.POLYGON_OFFSET_FILL),(O!==$||W!==st)&&(O=$,W=st,o.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):ct(i.POLYGON_OFFSET_FILL)}function Nn(L){L?Y(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Un(L){L===void 0&&(L=i.TEXTURE0+Z-1),I!==L&&(i.activeTexture(L),I=L)}function U(L,$,st){st===void 0&&(I===null?st=i.TEXTURE0+Z-1:st=I);let ht=tt[st];ht===void 0&&(ht={type:void 0,texture:void 0},tt[st]=ht),(ht.type!==L||ht.texture!==$)&&(I!==st&&(i.activeTexture(st),I=st),i.bindTexture(L,$||vt[L]),ht.type=L,ht.texture=$)}function On(){let L=tt[I];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function pt(){try{i.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Be(){try{i.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function et(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function dt(L,$){h[L]!==$&&(i.pixelStorei(L,$),h[L]=$)}function mt(L){B.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function j(L){nt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),nt.copy(L))}function Q(L,$){let st=l.get($);st===void 0&&(st=new WeakMap,l.set($,st));let ht=st.get(L);ht===void 0&&(ht=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ht,ht),st.set(L,ht))}function ft(L,$,st){let _t=l.get($).get(L);c[_t]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,st),c[_t]=st)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,tt={},d={},c={},p=new WeakMap,x=[],v=null,m=!1,f=null,y=null,A=null,T=null,w=null,_=null,g=null,S=new se(0,0,0),C=0,R=!1,D=null,F=null,P=null,O=null,W=null,B.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ct,bindFramebuffer:Tt,getBoundFramebuffer:At,drawBuffers:qt,useProgram:Kt,setBlending:he,setMaterial:Re,setFlipSided:oe,setCullFace:pn,setLineWidth:Pe,setPolygonOffset:Cn,setScissorTest:Nn,activeTexture:Un,bindTexture:U,unbindTexture:On,compressedTexImage2D:Te,compressedTexImage3D:Ae,texImage2D:V,texImage3D:it,pixelStorei:dt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ft,texStorage2D:E,texStorage3D:M,texSubImage2D:pt,texSubImage3D:Be,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Yt,scissor:mt,viewport:j,reset:Et}}function My(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,u=new WeakMap,h=new Set,d,p=new WeakMap,x=new Set,v=new FinalizationRegistry(E=>x.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,M){return m?new OffscreenCanvas(E,M):To("canvas")}function y(E,M,V){let it=1,et=Yt(E);if((et.width>V||et.height>V)&&(it=V/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let dt=Math.floor(it*et.width),mt=Math.floor(it*et.height);d===void 0&&(d=f(dt,mt));let j=M?f(dt,mt):d;return j.width=dt,j.height=mt,j.getContext("2d").drawImage(E,0,0,dt,mt),Vt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+mt+")."),j}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function A(E){return E.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,M,V,it,et,dt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),V===i.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),M===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),V===i.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),V===i.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let Q=dt?bo:ie.getTransfer(et);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),V===i.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(E,M){let V;return E?M===null||M===Fn||M===js?V=i.DEPTH24_STENCIL8:M===an?V=i.DEPTH32F_STENCIL8:M===Ms&&(V=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fn||M===js?V=i.DEPTH_COMPONENT24:M===an?V=i.DEPTH_COMPONENT32F:M===Ms&&(V=i.DEPTH_COMPONENT16),V}function S(E,M){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==ce&&E.minFilter!==Le?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function C(E){let M=new WeakRef(E);n.get(E).__ref=M,x.add(M),v.register(E,M,M)}function R(E){let M=n.get(E).__ref;M!==void 0&&(x.delete(M),v.unregister(M))}function D(E){P(E.target)}function F(E){O(E.target)}function P(E){E.removeEventListener("dispose",D),R(E),Z(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),K(E)}function W(){for(let E of x){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):P(M))}x.clear(),h.clear()}function Z(E){let M=n.get(E);if(M.__webglInit===void 0)return;let V=E.source,it=p.get(V);if(it){let et=it[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(E),Object.keys(it).length===0&&p.delete(V)}n.remove(E)}function H(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let V=E.source,it=p.get(V);delete it[M.__cacheKey],o.memory.textures--}function K(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&P(V),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let dt=0;dt<M.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=E.textures;for(let et=0,dt=it.length;et<dt;et++){let mt=n.get(it[et]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(it[et])}n.remove(E)}let z=0;function I(){z=0}function tt(){return z}function J(E){z=E}function at(){let E=z;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,E}function B(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function nt(E,M){let V=n.get(E);if(E.isVideoTexture&&Be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let it=E.image;if(it===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(V,E,M);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function ot(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){he(V,E,M);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function vt(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){he(V,E,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function Y(E,M){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Re(V,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let ct={[hs]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Tt={[ce]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[Yu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Sf]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},At={[Tf]:i.NEVER,[nh]:i.ALWAYS,[Af]:i.LESS,[qo]:i.LEQUAL,[Ef]:i.EQUAL,[eh]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function qt(E,M){let V=M.magFilter,it=M.minFilter;if(M.type===an&&M.format!==fi&&M.format!==Si&&t.has("OES_texture_float_linear")===!1&&((V!==ce||it!==ce&&it!==Sl)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ce,it=it!==ce&&it!==Le&&M.mipmaps.length>0?Sl:ce),i.texParameteri(E,i.TEXTURE_WRAP_S,ct[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ct[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ct[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Tt[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Tt[it]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ce||M.minFilter!==Yu&&M.minFilter!==Gn||M.type===an&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Kt(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",D),C(M));let it=M.source,et=p.get(it);et===void 0&&(et={},p.set(it,et));let dt=B(M);if(dt!==E.__cacheKey){et[dt]===void 0&&(et[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[dt].usedTimes++;let mt=et[E.__cacheKey];mt!==void 0&&(et[E.__cacheKey].usedTimes--,mt.usedTimes===0&&H(M)),E.__cacheKey=dt,E.__webglTexture=et[dt].texture}return V}function Ut(E,M,V){return Math.floor(Math.floor(E/V)/M)}function le(E,M,V,it){let dt=E.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,it,M.data);else{dt.sort((Et,L)=>Et.start-L.start);let mt=0;for(let Et=1;Et<dt.length;Et++){let L=dt[mt],$=dt[Et],st=L.start+L.count,ht=Ut($.start,M.width,4),_t=Ut(L.start,M.width,4);$.start<=st+1&&ht===_t&&Ut($.start+$.count-1,M.width,4)===ht?L.count=Math.max(L.count,$.start+$.count-L.start):(++mt,dt[mt]=$)}dt.length=mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Et=0,L=dt.length;Et<L;Et++){let $=dt[Et],st=Math.floor($.start/4),ht=Math.ceil($.count/4),_t=st%M.width,yt=Math.floor(st/M.width),zt=ht,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,_t,yt,zt,rt,V,it,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function he(E,M,V){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let et=Kt(E,M),dt=M.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+V);let mt=n.get(dt);if(dt.version!==mt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=ie.getPrimaries(ie.workingColorSpace),$t=M.colorSpace===Hi?null:ie.getPrimaries(M.colorSpace),Pt=M.colorSpace===Hi||rt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=y(M.image,!1,s.maxTextureSize);Q=Bt(M,Q);let ft=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),L=_(M.internalFormat,ft,Et,M.normalized,M.colorSpace,M.isVideoTexture);qt(it,M);let $,st=M.mipmaps,ht=M.isVideoTexture!==!0,_t=mt.__version===void 0||et===!0,yt=dt.dataReady,zt=S(M,Q);if(M.isDepthTexture)L=g(M.format===Si,M.type),_t&&(ht?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ft,Et,null));else if(M.isDataTexture)if(st.length>0){ht&&_t&&e.texStorage2D(i.TEXTURE_2D,zt,L,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)$=st[rt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ft,Et,$.data):e.texImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,ft,Et,$.data);M.generateMipmaps=!1}else ht?(_t&&e.texStorage2D(i.TEXTURE_2D,zt,L,Q.width,Q.height),yt&&le(M,Q,ft,Et)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ft,Et,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,st[0].width,st[0].height,Q.depth);for(let rt=0,$t=st.length;rt<$t;rt++)if($=st[rt],M.format!==bn)if(ft!==null)if(ht){if(yt)if(M.layerUpdates.size>0){let Pt=ch($.width,$.height,M.format,M.type);for(let St of M.layerUpdates){let jt=$.data.subarray(St*Pt/$.data.BYTES_PER_ELEMENT,(St+1)*Pt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,$.width,$.height,1,ft,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Q.depth,ft,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,L,$.width,$.height,Q.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Q.depth,ft,Et,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,L,$.width,$.height,Q.depth,0,ft,Et,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&_t&&e.texStorage2D(i.TEXTURE_2D,zt,L,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)$=st[rt],M.format!==bn?ft!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ft,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ft,Et,$.data):e.texImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,ft,Et,$.data)}else if(M.isDataArrayTexture)if(ht){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,Q.width,Q.height,Q.depth),yt)if(M.layerUpdates.size>0){let rt=ch(Q.width,Q.height,M.format,M.type);for(let $t of M.layerUpdates){let Pt=Q.data.subarray($t*rt/Q.data.BYTES_PER_ELEMENT,($t+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,ft,Et,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Et,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ft,Et,Q.data);else if(M.isData3DTexture)ht?(_t&&e.texStorage3D(i.TEXTURE_3D,zt,L,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Et,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ft,Et,Q.data);else if(M.isFramebufferTexture){if(_t)if(ht)e.texStorage2D(i.TEXTURE_2D,zt,L,Q.width,Q.height);else{let rt=Q.width,$t=Q.height;for(let Pt=0;Pt<zt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,L,rt,$t,0,ft,Et,null),rt>>=1,$t>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),h.add(M),rt.onpaint=jt=>{let De=jt.changedElements;for(let jn of h)De.includes(jn.image)&&(jn.needsUpdate=!0)},rt.requestPaint();return}let $t;try{$t=rt.getElementImageDefaultSize(Q)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;rt.requestPaint();return}let Pt=Math.ceil($t.width),St=Math.ceil($t.height);if(Pt===0||St===0)return;(_t||E.__width!==Pt||E.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Pt,E.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Pt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&_t){let rt=Yt(st[0]);e.texStorage2D(i.TEXTURE_2D,zt,L,rt.width,rt.height)}for(let rt=0,$t=st.length;rt<$t;rt++)$=st[rt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ft,Et,$):e.texImage2D(i.TEXTURE_2D,rt,L,ft,Et,$);M.generateMipmaps=!1}else if(ht){if(_t){let rt=Yt(Q);e.texStorage2D(i.TEXTURE_2D,zt,L,rt.width,rt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Et,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,ft,Et,Q);A(M)&&M.mipmapsAutoUpdate===!0&&T(it),mt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Re(E,M,V){if(M.image.length!==6)return;let it=Kt(E,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let dt=n.get(et);if(et.version!==dt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);let mt=ie.getPrimaries(ie.workingColorSpace),j=M.colorSpace===Hi?null:ie.getPrimaries(M.colorSpace),Q=M.colorSpace===Hi||mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,Et=M.image[0]&&M.image[0].isDataTexture,L=[];for(let St=0;St<6;St++)!ft&&!Et?L[St]=y(M.image[St],!0,s.maxCubemapSize):L[St]=Et?M.image[St].image:M.image[St],L[St]=Bt(M,L[St]);let $=L[0],st=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),_t=_(M.internalFormat,st,ht,M.normalized,M.colorSpace),yt=M.isVideoTexture!==!0,zt=dt.__version===void 0||it===!0,rt=et.dataReady,$t=S(M,$);qt(i.TEXTURE_CUBE_MAP,M);let Pt;if(M.isDepthTexture){if(_t=g(M.format===Si,M.type),zt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,$.width,$.height,0,st,ht,null)}else if(ft){yt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,_t,$.width,$.height);for(let St=0;St<6;St++){Pt=L[St].mipmaps;for(let jt=0;jt<Pt.length;jt++){let De=Pt[jt];M.format!==bn?st!==null?yt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,De.width,De.height,st,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,_t,De.width,De.height,0,De.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,De.width,De.height,st,ht,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,_t,De.width,De.height,0,st,ht,De.data)}}}else{if(Pt=M.mipmaps,yt&&zt){Pt.length>0&&$t++;let St=Yt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,_t,St.width,St.height)}for(let St=0;St<6;St++)if(Et){yt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,st,ht,L[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,L[St].width,L[St].height,0,st,ht,L[St].data);for(let jt=0;jt<Pt.length;jt++){let jn=Pt[jt].image[St].image;yt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,jn.width,jn.height,st,ht,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,_t,jn.width,jn.height,0,st,ht,jn.data)}}else{yt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,ht,L[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,st,ht,L[St]);for(let jt=0;jt<Pt.length;jt++){let De=Pt[jt];yt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,st,ht,De.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,_t,st,ht,De.image[St])}}}A(M)&&M.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),dt.__version=et.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function oe(E,M,V,it,et,dt){let mt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=_(V.internalFormat,mt,j,V.normalized,V.colorSpace),ft=n.get(M),Et=n.get(V);if(Et.__renderTarget=M,!ft.__hasExternalTextures){let L=Math.max(1,M.width>>dt),$=Math.max(1,M.height>>dt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,Q,L,$,M.depth,0,mt,j,null):e.texImage2D(et,dt,Q,L,$,0,mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,Et.__webglTexture,0,Ae(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,et,Et.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let it=M.depthTexture,et=it&&it.isDepthTexture?it.type:null,dt=g(M.stencilBuffer,et),mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),dt,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,E)}else{let it=M.textures;for(let et=0;et<it.length;et++){let dt=it[et],mt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=_(dt.internalFormat,mt,j,dt.normalized,dt.colorSpace);pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),Q,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(E,M,V){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let dt=it?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||dt.width!==M.width||dt.height!==M.height)&&(dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0),it?Y(M.depthTexture,0):nt(M.depthTexture,0);let mt=et.__webglTexture,j=Ae(M),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ft=M.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fi)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,mt,0);else if(M.depthTexture.format===Si)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(E){let M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=it}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Pe(M.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],E,0):Pe(M.__webglFramebuffer,E,0);else if(V){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),pn(M.__webglDepthbuffer[it],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pn(M.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(E,M,V){let it=n.get(E);M!==void 0&&oe(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Cn(E)}function Un(E){let M=E.texture,V=n.get(E),it=n.get(M);E.addEventListener("dispose",F),C(E);let et=E.textures,dt=E.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,o.memory.textures++),dt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(mt)for(let j=0,Q=et.length;j<Q;j++){let ft=n.get(et[j]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&pt(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ft=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),L=_(Q.internalFormat,ft,Et,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),$=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),qt(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)oe(V.__webglFramebuffer[j][Q],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else oe(V.__webglFramebuffer[j],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(M)?T(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,Q=et.length;j<Q;j++){let ft=et[j],Et=n.get(ft),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Et.__webglTexture),qt(L,ft),oe(V.__webglFramebuffer,E,ft,i.COLOR_ATTACHMENT0+j,L,0),A(ft)&&T(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),qt(j,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)oe(V.__webglFramebuffer[Q],E,M,i.COLOR_ATTACHMENT0,j,Q);else oe(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,j,0);A(M)?T(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Cn(E)}function U(E){let M=E.textures;for(let V=0,it=M.length;V<it;V++){let et=M[V];if(A(et)&&et.mipmapsAutoUpdate===!0){let dt=w(E),mt=n.get(et).__webglTexture;e.bindTexture(dt,mt),T(dt),e.unbindTexture()}}}let On=[];function Te(E){if(E.samples>0){if(pt(E)===!1){let M=E.textures,V=E.width,it=E.height,et=i.COLOR_BUFFER_BIT,dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(E),j=M.length>1;if(j)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Et=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,V,it,0,0,V,it,et,i.NEAREST),c===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&On.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Et=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function pt(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(E){let M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function Bt(E,M){let V=E.colorSpace,it=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Hs&&V!==Hi&&(ie.getTransfer(V)===pe?(it!==bn||et!==ke)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",V)),M}function Yt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=I,this.getTextureUnits=tt,this.setTextureUnits=J,this.setTexture2D=nt,this.setTexture2DArray=ot,this.setTexture3D=vt,this.setTextureCube=Y,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=pt,this.dispose=W}function by(i,t){function e(n,s=Hi){let r,o=ie.getTransfer(s);if(n===ke)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===bn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Qs)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===zo||n===ko||n===Vo||n===Go)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Ll||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Dl||n===Fl||n===Nl||n===Ul||n===Ho||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Dl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Kl||n===Jl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Wo||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new _h,f={},y=e.getContextAttributes(),A=null,T=null,w=[],_=[],g=new Wt,S=null,C=null,R=new gn;R.viewport=new ue;let D=new gn;D.viewport=new ue;let F=[R,D],P=new yl,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let nt=w[B];return nt===void 0&&(nt=new Or,w[B]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(B){let nt=w[B];return nt===void 0&&(nt=new Or,w[B]=nt),nt.getGripSpace()},this.getHand=function(B){let nt=w[B];return nt===void 0&&(nt=new Or,w[B]=nt),nt.getHandSpace()};function Z(B){let nt=_.indexOf(B.inputSource);if(nt===-1)return;let ot=w[nt];ot!==void 0&&(ot.update(B.inputSource,B.frame,l||o),ot.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let B=0;B<w.length;B++){let nt=_[B];nt!==null&&(_[B]=null,w[B].disconnect(nt))}O=null,W=null,m.reset();for(let B in f)delete f[B];if(t.setRenderTarget(A),p=null,d=null,h=null,s=null,T=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,vt=null,Y=null;y.depth&&(Y=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?Si:fi,vt=y.stencil?js:Fn);let ct={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new $e(d.textureWidth,d.textureHeight,{format:bn,type:ke,depthTexture:new Vn(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new $e(p.framebufferWidth,p.framebufferHeight,{format:bn,type:ke,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(B){for(let nt=0;nt<B.removed.length;nt++){let ot=B.removed[nt],vt=_.indexOf(ot);vt>=0&&(_[vt]=null,w[vt].disconnect(ot))}for(let nt=0;nt<B.added.length;nt++){let ot=B.added[nt],vt=_.indexOf(ot);if(vt===-1){for(let ct=0;ct<w.length;ct++)if(ct>=_.length){_.push(ot),vt=ct;break}else if(_[ct]===null){_[ct]=ot,vt=ct;break}if(vt===-1)break}let Y=w[vt];Y&&Y.connect(ot)}}function z(B,nt){nt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(nt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let nt=B.near,ot=B.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),P.near=D.near=R.near=nt,P.far=D.far=R.far=ot,(O!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,W=P.far),P.layers.mask=B.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let vt=B.parent,Y=P.cameras;z(P,vt);for(let ct=0;ct<Y.length;ct++)z(Y[ct],vt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),I(B,P,vt)};function I(B,nt,ot){ot===null?B.matrix.copy(nt.matrixWorld):(B.matrix.copy(ot.matrixWorld),B.matrix.invert(),B.matrix.multiply(nt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(nt.projectionMatrix),B.projectionMatrixInverse.copy(nt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=tl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(B){return f[B]};let tt=null;function J(B,nt){if(u=nt.getViewerPose(l||o),x=nt,u!==null){let ot=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let vt=!1;ot.length!==P.cameras.length&&(P.cameras.length=0,vt=!0);for(let At=0;At<ot.length;At++){let qt=ot[At],Kt=null;if(p!==null)Kt=p.getViewport(qt);else{let le=h.getViewSubImage(d,qt);Kt=le.viewport,At===0&&(t.setRenderTargetTextures(T,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(T))}let Ut=F[At];Ut===void 0&&(Ut=new gn,Ut.layers.enable(At),Ut.viewport=new ue,F[At]=Ut),Ut.matrix.fromArray(qt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(qt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),At===0&&(P.matrix.copy(Ut.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),vt===!0&&P.cameras.push(Ut)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let At=h.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&m.init(At,s.renderState)}if(Y&&Y.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let At=0;At<ot.length;At++){let qt=ot[At].camera;if(qt){let Kt=f[qt];Kt||(Kt=new Po,f[qt]=Kt);let Ut=h.getCameraImage(qt);Kt.sourceTexture=Ut}}}}for(let ot=0;ot<w.length;ot++){let vt=_[ot],Y=w[ot];vt!==null&&Y!==void 0&&Y.update(vt,nt,l||o)}tt&&tt(B,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),x=null}let at=new op;at.setAnimationLoop(J),this.setAnimationLoop=function(B){tt=B},this.dispose=function(){}}},Ay=new fe,gp=new Gt;gp.set(-1,0,0,0,1,0,0,0,1);function Ey(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,A,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,T)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,A):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===xn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===xn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),A=y.envMap,T=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=A*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===xn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={};function o(y,A){let T=A.program;n.uniformBlockBinding(y,T,s[y.id])}function a(y,A){let T=s[y.id];T===void 0&&(x(y),T=c(y),s[y.id]=T,y.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let A=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(y){let A=s[y.id],T=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,g=T.length;_<g;_++){let S=T[_];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],_,C,w);else u(S,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,A,T,w){if(d(y,A,T,w)===!0){let _=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let R=g[C],D=v(R,!0);h(R,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function h(y,A,T){typeof y=="number"||typeof y=="boolean"?A[T]=y:y.isMatrix3?(A[T]=y.elements[0],A[T+1]=y.elements[1],A[T+2]=y.elements[2],A[T+3]=0,A[T+4]=y.elements[3],A[T+5]=y.elements[4],A[T+6]=y.elements[5],A[T+7]=0,A[T+8]=y.elements[6],A[T+9]=y.elements[7],A[T+10]=y.elements[8],A[T+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-T),T):y.toArray(A,T)}function d(y,A,T,w){let _=y.value,g=A+"_"+T;if(Array.isArray(_)){w[g]===void 0&&(w[g]=[]);let S=w[g],C=!1;for(let R=0;R<_.length;R++)p(_[R],S,R)===!0&&(C=!0);return C}return p(_,w,g)}function p(y,A,T){if(A[T]===void 0)return typeof y=="number"||typeof y=="boolean"?A[T]=y:ArrayBuffer.isView(y)?A[T]=y.slice():A[T]=y.clone(),!0;{let w=A[T];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function x(y){let A=y.uniforms,T=0,w=16;for(let g=0,S=A.length;g<S;g++){let C=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,D=C.length;R<D;R++){let F=C[R],P=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[g])||Array.isArray(F.value),W=T;for(let H=0,K=P.length;H<K;H++){let z=P[H],I=v(z,O),tt=T%w,J=tt%I.boundary,at=tt+J;T+=J,at!==0&&w-at<I.storage&&(T+=w-at),H===0&&(W=T),T+=I.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((T-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let _=T%w;return _>0&&(T+=w-_),y.__size=T,y.__cache={},this}function v(y,A){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var Cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Ly(){return Mi===null&&(Mi=new Br(Cy,16,16,bs,vn),Mi.name="DFG_LUT",Mi.minFilter=Le,Mi.magFilter=Le,Mi.wrapS=Mn,Mi.wrapT=Mn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var uc=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ke}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=p,m=new Set([El,Al,Tl]),f=new Set([ke,Fn,Ms,js,bl,wl]),y=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,g=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,P=null,O=null,W=null;this._outputColorSpace=Pn;let Z=0,H=0,K=null,z=-1,I=null,tt=new ue,J=new ue,at=null,B=new se(0),nt=0,ot=e.width,vt=e.height,Y=1,ct=null,Tt=null,At=new ue(0,0,ot,vt),qt=new ue(0,0,ot,vt),Kt=!1,Ut=new Ys,le=new rl,he=!1,Re=!1,oe=new fe,pn=new k,Pe=new ue,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Un(){return K===null?Y:1}let U=n;function On(b,N){return e.getContext(b,N)}let Te,Ae,pt,Be,Bt,Yt,E,M,V,it,et,dt,mt,j,Q,ft,Et,L,$,st,ht,_t,yt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let N="webgl2";if(U=On(N,b),U===null)throw On(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(b){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt("WebGLRenderer: "+b.message),b}function zt(){Te=new Vv(U),Te.init(),ht=new by(U,Te),Ae=new Lv(U,Te,t,ht),pt=new Sy(U,Te),Ae.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),O=U.createFramebuffer(),W=U.createFramebuffer(),Be=new Wv(U),Bt=new ay,Yt=new My(U,Te,pt,Bt,Ae,ht,Be),E=new kv(R),M=new H0(U),_t=new Rv(U,M),V=new Gv(U,M,Be,_t),it=new Xv(U,V,M,_t,Be),L=new qv(U,Ae,Yt),Q=new Iv(Bt),et=new oy(R,E,Te,Ae,_t,Q),dt=new Ey(R,Bt),mt=new cy,j=new my(Te),Et=new Ev(R,E,pt,it,x,c),ft=new yy(R,it,Ae),yt=new Ry(U,Be,Ae,pt),$=new Cv(U,Te,Be),st=new Hv(U,Te,Be),Be.programs=et.programs,R.capabilities=Ae,R.extensions=Te,R.properties=Bt,R.renderLists=mt,R.shadowMap=ft,R.state=pt,R.info=Be}v!==ke&&(C=new Zv(v,e.width,e.height,a,s,r));let rt=new yh(R,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b===void 0||b===Y||(Y=b,this.setSize(ot,vt,!1))},this.getSize=function(b){return b.set(ot,vt)},this.setSize=function(b,N,X=!0){if(rt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=b,vt=N,e.width=Math.floor(b*Y),e.height=Math.floor(N*Y),X===!0&&(e.style.width=b+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(ot*Y,vt*Y).floor()},this.setDrawingBufferSize=function(b,N,X){ot=b,vt=N,Y=X,e.width=Math.floor(b*X),e.height=Math.floor(N*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===ke){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(tt)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,N,X,G){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,N,X,G),pt.viewport(tt.copy(At).multiplyScalar(Un()).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,N,X,G){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,N,X,G),pt.scissor(J.copy(qt).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){pt.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let G=0;if(b){let q=!1;if(K!==null){let gt=K.texture.format;q=m.has(gt)}if(q){let gt=K.texture.type,Rt=f.has(gt),xt=Et.getClearColor(),bt=Et.getClearAlpha(),Dt=xt.r,Ht=xt.g,ne=xt.b;Rt?(y[0]=Dt,y[1]=Ht,y[2]=ne,y[3]=bt,U.clearBufferuiv(U.COLOR,0,y)):(A[0]=Dt,A[1]=Ht,A[2]=ne,A[3]=bt,U.clearBufferiv(U.COLOR,0,A))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Et.dispose(),mt.dispose(),j.dispose(),Yt.dispose(),Bt.dispose(),E.dispose(),it.dispose(),V.dispose(),_t.dispose(),yt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",vd),rt.removeEventListener("sessionend",_d),Fs.stop()};function $t(b){b.preventDefault(),ih("WebGLRenderer: Context Lost."),D=!0}function Pt(){ih("WebGLRenderer: Context Restored."),D=!1;let b=Be.autoReset,N=ft.enabled,X=ft.autoUpdate,G=ft.needsUpdate,q=ft.type;zt(),Be.autoReset=b,ft.enabled=N,ft.autoUpdate=X,ft.needsUpdate=G,ft.type=q}function St(b){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function jt(b){let N=b.target;N.removeEventListener("dispose",jt),De(N)}function De(b){jn(b),Bt.remove(b)}function jn(b){let N=Bt.get(b).programs;N!==void 0&&(N.forEach(function(X){et.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,G,q,gt){N===null&&(N=Cn);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=Zm(b,N,X,G,q);pt.setMaterial(G,Rt);let bt=X.index,Dt=1;if(G.wireframe===!0){if(bt=V.getWireframeAttribute(X),bt===void 0)return;Dt=2}let Ht=X.drawRange,ne=X.attributes.position,It=Ht.start*Dt,te=(Ht.start+Ht.count)*Dt;gt!==null&&(It=Math.max(It,gt.start*Dt),te=Math.min(te,(gt.start+gt.count)*Dt)),bt!==null?(It=Math.max(It,0),te=Math.min(te,bt.count)):ne!=null&&(It=Math.max(It,0),te=Math.min(te,ne.count));let Ce=te-It;if(Ce<0||Ce===1/0)return;_t.setup(q,G,xt,X,bt);let _e,ve=$;if(bt!==null&&(_e=M.get(bt),ve=st,ve.setIndex(_e)),q.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*Un()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(q.isLine){let en=G.linewidth;en===void 0&&(en=1),pt.setLineWidth(en*Un()),q.isLineSegments?ve.setMode(U.LINES):q.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else q.isPoints?ve.setMode(U.POINTS):q.isSprite&&ve.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let en=q._multiDrawStarts,Ct=q._multiDrawCounts,mn=q._multiDrawCount,de=bt?M.get(bt).bytesPerElement:1,Ns=Bt.get(G).currentProgram.getUniforms();for(let nn=0;nn<mn;nn++)Ns.setValue(U,"_gl_DrawID",nn),ve.render(en[nn]/de,Ct[nn])}else if(q.isInstancedMesh)ve.renderInstances(It,Ce,q.count);else if(X.isInstancedBufferGeometry){let en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,en);ve.renderInstances(It,Ce,Ct)}else ve.render(It,Ce)};function xd(b,N,X,G){F!==null&&b.isNodeMaterial&&F.setObject(G,b),he===!0&&Q.setState(b,X,!1),b.transparent===!0&&b.side===Ze&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,xo(b,N,G),b.side=xs,b.needsUpdate=!0,xo(b,N,G),b.side=Ze):xo(b,N,G)}this.compile=function(b,N,X=null){X===null&&(X=b),F!==null&&F.renderStart(b,N,X),_=j.get(X),_.init(N),S.push(_),X.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),b!==X&&b.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Re=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Re),he===!0&&Q.setGlobalState(this.clippingPlanes,N),F!==null&&ft.render(_.state.shadowsArray,X,N);let G=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let xt=gt[Rt];xd(xt,X,N,q),G.add(xt)}else xd(gt,X,N,q),G.add(gt)}),_=S.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(b,N,X=null){let G=this.compile(b,N,X);return new Promise(q=>{function gt(){if(G.forEach(function(Rt){let bt=Bt.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&G.delete(Rt)}),G.size===0){q(b);return}setTimeout(gt,10)}Te.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let tu=null;function Xm(b){tu&&tu(b)}function vd(){Fs.stop()}function _d(){Fs.start()}let Fs=new op;Fs.setAnimationLoop(Xm),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(b){tu=b,rt.setAnimationLoop(b),b===null?Fs.stop():Fs.start()},rt.addEventListener("sessionstart",vd),rt.addEventListener("sessionend",_d),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(b,N);let X=rt.enabled===!0&&rt.isPresenting===!0,G=C!==null&&(K===null||X)&&C.begin(R,K);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,K),_=j.get(b,S.length),_.init(N),_.state.textureUnits=Yt.getTextureUnits(),S.push(_),oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?le.setFromArrayCamera(N):Ut.setFromProjectionMatrix(oe,zn,N.reversedDepth),Re=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Re),w=mt.get(b,g.length),w.init(),g.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&eu(Rt,N,-1/0,R.sortObjects)}eu(b,N,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(_.state.lightsArray),R.sortObjects===!0&&w.sort(ct,Tt),Nn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Nn&&Et.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&Q.beginShadows();let q=_.state.shadowsArray;if(ft.render(q,b,N),he===!0&&Q.endShadows(),(G&&C.hasRenderPass())===!1){let Rt=w.opaque,xt=w.transmissive;if(_.setupLights(),N.isArrayCamera){let bt=N.cameras;if(xt.length>0)for(let Dt=0,Ht=bt.length;Dt<Ht;Dt++){let ne=bt[Dt];Sd(Rt,xt,b,ne)}Nn&&Et.render(b);for(let Dt=0,Ht=bt.length;Dt<Ht;Dt++){let ne=bt[Dt];yd(w,b,ne,ne.viewport)}}else xt.length>0&&Sd(Rt,xt,b,N),Nn&&Et.render(b),yd(w,b,N)}K!==null&&H===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),G&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),_t.resetDefaultState(),z=-1,I=null,S.pop(),S.length>0?(_=S[S.length-1],Yt.setTextureUnits(_.state.textureUnits),he===!0&&Q.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,F!==null&&F.renderEnd()};function eu(b,N,X,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){let Rt=N.isArrayCamera?le:Ut;if(!b.frustumCulled||b.intersectsFrustum(Rt)){G&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let xt=it.update(b),bt=b.material;bt.visible&&w.push(b,xt,bt,X,Pe.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=N.isArrayCamera?le:Ut;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let xt=it.update(b),bt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Pe.copy(xt.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(bt)){let Dt=xt.groups;for(let Ht=0,ne=Dt.length;Ht<ne;Ht++){let It=Dt[Ht],te=bt[It.materialIndex];te&&te.visible&&w.push(b,xt,te,X,Pe.z,It,N)}}else bt.visible&&w.push(b,xt,bt,X,Pe.z,null,N)}}}let gt=b.children;for(let Rt=0,xt=gt.length;Rt<xt;Rt++)eu(gt[Rt],N,X,G)}function yd(b,N,X,G){let{opaque:q,transmissive:gt,transparent:Rt}=b;_.setupLightsView(X),he===!0&&Q.setGlobalState(R.clippingPlanes,X),G&&pt.viewport(tt.copy(G)),q.length>0&&va(q,N,X),gt.length>0&&va(gt,N,X),Rt.length>0&&va(Rt,N,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Sd(b,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[G.id]===void 0){let It=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[G.id]=new $e(1,1,{generateMipmaps:!0,type:It?vn:ke,minFilter:Gn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let gt=_.state.transmissionRenderTarget[G.id],Rt=G.viewport||tt;gt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(B),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),Nn&&Et.render(X);let Ht=R.toneMapping;R.toneMapping=yi;let ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),he===!0&&Q.setGlobalState(R.clippingPlanes,G),va(b,X,G),Yt.updateMultisampleRenderTarget(gt),Yt.updateRenderTargetMipmap(gt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let te=0,Ce=N.length;te<Ce;te++){let _e=N[te],{object:ve,geometry:en,material:Ct,group:mn}=_e;if(Ct.side===Ze&&ve.layers.test(G.layers)){let de=Ct.side;Ct.side=xn,Ct.needsUpdate=!0,Md(ve,X,G,en,Ct,mn),Ct.side=de,Ct.needsUpdate=!0,It=!0}}It===!0&&(Yt.updateMultisampleRenderTarget(gt),Yt.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,bt,Dt),R.setClearColor(B,nt),ne!==void 0&&(G.viewport=ne),R.toneMapping=Ht}function va(b,N,X){let G=N.isScene===!0?N.overrideMaterial:null;for(let q=0,gt=b.length;q<gt;q++){let Rt=b[q],{object:xt,geometry:bt,group:Dt}=Rt,Ht=Rt.material;Ht.allowOverride===!0&&G!==null&&(Ht=G),xt.layers.test(X.layers)&&Md(xt,N,X,bt,Ht,Dt)}}function Md(b,N,X,G,q,gt){F!==null&&q.isNodeMaterial&&F.setObject(b,q),b.onBeforeRender(R,N,X,G,q,gt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(R,N,X,G,b,gt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=xn,q.needsUpdate=!0,R.renderBufferDirect(X,N,G,q,b,gt),q.side=xs,q.needsUpdate=!0,R.renderBufferDirect(X,N,G,q,b,gt),q.side=Ze):R.renderBufferDirect(X,N,G,q,b,gt),b.onAfterRender(R,N,X,G,q,gt)}function bd(b){let N=0;for(let X of b)X.texture!==null&&N++;return N}function xo(b,N,X){N.isScene!==!0&&(N=Cn);let G=Bt.get(b),q=_.state.lights,gt=_.state.shadowsArray,Rt=q.state.version,xt=et.getParameters(b,q.state,gt,N,X,_.state.lightProbeGridArray),bt=et.getProgramCacheKey(xt),Dt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=E.get(b.envMap||G.environment,Ht),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Dt===void 0&&(b.addEventListener("dispose",jt),Dt=new Map,G.programs=Dt,G.programVariants=new Map);let ne=Dt.get(bt);if(ne!==void 0){if(G.currentProgram===ne&&G.lightsStateVersion===Rt)return Td(b,xt),ne}else xt.uniforms=et.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,X,xt),b.onBeforeCompile(xt,R),ne=et.acquireProgram(xt,bt),Dt.set(bt,ne),G.uniforms=xt.uniforms;let It=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=Q.uniform),Td(b,xt),G.needsLights=Jm(b),G.lightsStateVersion=Rt,G.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.sunLights.value=q.state.sun,It.sunLightShadows.value=q.state.sunShadow,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.sunShadowMatrix.value=q.state.sunShadowMatrix,It.sunShadowCascade.value=q.state.sunShadowCascade,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=bd(_.state.lightProbeGridArray),G.currentProgram=ne,G.uniformsList=null,ne}function Ym(b,N,X,G,q){let gt=Bt.get(b),Rt=gt.currentProgram.id+","+G+","+q,xt=gt.programVariants.get(Rt);return xt===void 0?(xt=xo(b,N,X),gt.programVariants.set(Rt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=G,gt.toneMapping=q),xt}function wd(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Wr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Td(b,N){let X=Bt.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Zm(b,N,X,G,q){N.isScene!==!0&&(N=Cn),Yt.resetTextureUnits();let gt=N.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,xt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Dt=E.get(G.envMap||Rt,bt),Ht=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ne=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Ce=!!X.morphAttributes.color,_e=yi;G.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_e=R.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=ve!==void 0?ve.length:0,Ct=Bt.get(G),mn=_.state.lights;if(he===!0&&(Re===!0||b!==I)){let ye=b===I&&G.id===z;Q.setState(G,b,ye)}let de=!1,Ns=!1;G.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==mn.state.version||q.isBatchedMesh&&Ct.batching===!1||!q.isBatchedMesh&&Ct.batching===!0||q.isBatchedMesh&&Ct.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ct.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ct.instancing===!1||!q.isInstancedMesh&&Ct.instancing===!0||q.isSkinnedMesh&&Ct.skinning===!1||!q.isSkinnedMesh&&Ct.skinning===!0||q.isInstancedMesh&&Ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ct.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ct.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ct.instancingMorph===!1&&q.morphTexture!==null||Ct.envMap!==Dt||G.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==ne||Ct.morphTargets!==It||Ct.morphNormals!==te||Ct.morphColors!==Ce||Ct.morphTargetsCount!==en||Ct.numLightProbeGrids!==bd(_.state.lightProbeGridArray)?de=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==_e)&&(Ns=!0):(de=!0,Ct.__version=G.version);let nn=Ct.currentProgram;(de===!0||Ns===!0)&&(nn=Ns===!0?Ym(G,N,q,xt,_e):xo(G,N,q),F&&G.isNodeMaterial&&F.onUpdateProgram(G,nn,Ct));let _a=!1,os=!1,Us=!1,ae=nn.getUniforms(),Ye=Ct.uniforms;if(pt.useProgram(nn.program)&&(_a=!0,os=!0,Us=!0),G.id!==z&&(z=G.id,os=!0),_a||I!==b){pt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ae.setValue(U,"projectionMatrix",b.projectionMatrix),ae.setValue(U,"viewMatrix",b.matrixWorldInverse);let ze=ae.map.cameraPosition;ze!==void 0&&ze.setValue(U,pn.setFromMatrixPosition(b.matrixWorld)),Ae.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ae.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),I!==b&&(I=b,os=!0,Us=!0)}if(Ct.needsLights&&(mn.state.sunShadowMap.length>0&&ae.setValue(U,"sunShadowMap",mn.state.sunShadowMap,Yt),mn.state.directionalShadowMap.length>0&&ae.setValue(U,"directionalShadowMap",mn.state.directionalShadowMap,Yt),mn.state.spotShadowMap.length>0&&ae.setValue(U,"spotShadowMap",mn.state.spotShadowMap,Yt),mn.state.pointShadowMap.length>0&&ae.setValue(U,"pointShadowMap",mn.state.pointShadowMap,Yt)),q.isSkinnedMesh){ae.setOptional(U,q,"bindMatrix"),ae.setOptional(U,q,"bindMatrixInverse");let ye=q.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ae.setValue(U,"boneTexture",ye.boneTexture,Yt))}q.isBatchedMesh&&(ae.setOptional(U,q,"batchingTexture"),ae.setValue(U,"batchingTexture",q._matricesTexture,Yt),ae.setOptional(U,q,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",q._indirectTexture,Yt),ae.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",q._colorsTexture,Yt));let Qn=X.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&L.update(q,X,nn),(os||Ct.receiveShadow!==q.receiveShadow)&&(Ct.receiveShadow=q.receiveShadow,ae.setValue(U,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Ly()),os){if(ae.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Km(Ye,Us),gt&&G.fog===!0&&dt.refreshFogUniforms(Ye,gt),dt.refreshMaterialUniforms(Ye,G,Y,vt,_.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ye=T,ze=0;for(let ci of _.state.lightProbeGridArray)ci.texture!==null&&(ye.textures[ze]=ci.texture,ye.min[ze]=ci.boundingBox.min,ye.max[ze]=ci.boundingBox.max,ye.resolution[ze]=ci.resolution,ye.intensity[ze]=ci.intensity,ze++);for(let ci in ye)ye[ci].length=ze;Ye.probesSH.value=ye.textures,Ye.probesMin.value=ye.min,Ye.probesMax.value=ye.max,Ye.probesResolution.value=ye.resolution,Ye.probesIntensity.value=ye.intensity}Wr.upload(U,wd(Ct),Ye,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wr.upload(U,wd(Ct),Ye,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ae.setValue(U,"center",q.center),ae.setValue(U,"modelViewMatrix",q.modelViewMatrix),ae.setValue(U,"normalMatrix",q.normalMatrix),ae.setValue(U,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let ye=G.uniformsGroups;for(let ze=0,ci=ye.length;ze<ci;ze++){let Ed=ye[ze];yt.update(Ed,nn),yt.bind(Ed,nn)}}return nn}function Km(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Jm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,N,X){let G=Bt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=N,Bt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let X=Bt.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){K=b,Z=N,H=X;let G=null,q=!1,gt=!1;if(b){let xt=Bt.get(b);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(b.viewport),J.copy(b.scissor),at=b.scissorTest,pt.viewport(tt),pt.scissor(J),pt.setScissorTest(at),z=-1;return}else if(xt.__webglFramebuffer===void 0)Yt.setupRenderTarget(b);else if(xt.__hasExternalTextures)Yt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ht=b.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&Bt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(gt=!0);let Dt=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?G=Dt[N][X]:G=Dt[N],q=!0):b.samples>0&&Yt.useMultisampledRTT(b)===!1?G=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?G=Dt[X]:G=Dt,tt.copy(b.viewport),J.copy(b.scissor),at=b.scissorTest}else tt.copy(At).multiplyScalar(Y).round(),J.copy(qt).multiplyScalar(Y).round(),at=Kt;if(X!==0&&(G=P),pt.bindFramebuffer(U.FRAMEBUFFER,G)&&pt.drawBuffers(b,G),pt.viewport(tt),pt.scissor(J),pt.setScissorTest(at),q){let xt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,X)}else if(gt){let xt=N;for(let bt=0;bt<b.textures.length;bt++){let Dt=Bt.get(b.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,X,xt)}}else if(b!==null&&X!==0){let xt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,X)}z=-1};function Ad(b){let N=Bt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Ae.textureFormatReadable(b.format),N.__typeReadable=Ae.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,G,q,gt,Rt,xt=0){if(!(b&&b.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,bt);try{let Ht=b.textures[xt],ne=Ht.format,It=Ht.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let te=Ad(Ht);if(te.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&X>=0&&X<=b.height-q&&U.readPixels(N,X,G,q,ht.convert(ne),ht.convert(It),gt)}finally{pt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,G,q,gt,Rt,xt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(N>=0&&N<=b.width-G&&X>=0&&X<=b.height-q){let Dt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,bt);let Ht=b.textures[xt],ne=Ht.format,It=Ht.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let te=Ad(Ht);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,gt.byteLength,U.STREAM_READ),U.readPixels(N,X,G,q,ht.convert(ne),ht.convert(It),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Df(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ce),U.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){let G=Math.pow(2,-X),q=Math.floor(b.image.width*G),gt=Math.floor(b.image.height*G),Rt=N!==null?N.x:0,xt=N!==null?N.y:0;Yt.setTexture2D(b,0),pt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Rt,xt,q,gt),pt.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,G=null,q=0,gt=0){let Rt,xt,bt,Dt,Ht,ne,It,te,Ce,_e=b.isCompressedTexture?b.mipmaps[gt]:b.image;if(X!==null)Rt=X.max.x-X.min.x,xt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Ht=X.min.y,ne=X.isBox3?X.min.z:0;else{let ae=Math.pow(2,-q);Rt=Math.floor(b.width*ae),xt=Math.floor(b.height*ae),b.isDataArrayTexture?bt=_e.depth:b.isData3DTexture?bt=Math.floor(_e.depth*ae):bt=1,Dt=0,Ht=0,ne=0}G!==null?(It=G.x,te=G.y,Ce=G.z):(It=0,te=0,Ce=0);let ve=ht.convert(N.format),en=ht.convert(N.type),Ct;N.isData3DTexture?(Yt.setTexture3D(N,0),Ct=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Yt.setTexture2DArray(N,0),Ct=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(N,0),Ct=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let mn=pt.getParameter(U.UNPACK_ROW_LENGTH),de=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ns=pt.getParameter(U.UNPACK_SKIP_PIXELS),nn=pt.getParameter(U.UNPACK_SKIP_ROWS),_a=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let os=b.isDataArrayTexture||b.isData3DTexture,Us=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ae=Bt.get(b),Ye=Bt.get(N),Qn=Bt.get(ae.__renderTarget),ye=Bt.get(Ye.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ze=0;ze<bt;ze++)os&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,q,ne+ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,gt,Ce+ze)),U.blitFramebuffer(Dt,Ht,Dt+Rt,Ht+xt,It,te,It+Rt,te+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Bt.has(b)){let ae=Bt.get(b),Ye=Bt.get(N);pt.bindFramebuffer(U.READ_FRAMEBUFFER,O),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Qn=0;Qn<bt;Qn++)os?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.__webglTexture,q,ne+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ae.__webglTexture,q),Us?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,gt,Ce+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,gt),q!==0?U.blitFramebuffer(Dt,Ht,Dt+Rt,Ht+xt,It,te,It+Rt,te+xt,U.COLOR_BUFFER_BIT,U.NEAREST):Us?U.copyTexSubImage3D(Ct,gt,It,te,Ce+Qn,Dt,Ht,Rt,xt):U.copyTexSubImage2D(Ct,gt,It,te,Dt,Ht,Rt,xt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Us?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ct,gt,It,te,Ce,Rt,xt,bt,ve,en,_e.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,gt,It,te,Ce,_e.width,_e.height,bt,ve,_e.data):U.texSubImage3D(Ct,gt,It,te,Ce,Rt,xt,bt,ve,en,_e):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,gt,It,te,Rt,xt,ve,en,_e.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,gt,It,te,_e.width,_e.height,ve,_e.data):U.texSubImage2D(U.TEXTURE_2D,gt,It,te,Rt,xt,ve,en,_e);pt.pixelStorei(U.UNPACK_ROW_LENGTH,mn),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ns),pt.pixelStorei(U.UNPACK_SKIP_ROWS,nn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Yt.setTextureCube(b,0):b.isData3DTexture?Yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Yt.setTexture2DArray(b,0):Yt.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){Z=0,H=0,K=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ie=`precision highp float;precision highp sampler3D;precision highp int;
#define sm smoothstep
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
/** noise that fits together after n */ float vt(vec2 p,float n){vec2 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(mod(i,n)),h21(mod(i+vec2(1,0),n)),f.x),mix(h21(mod(i+vec2(0,1),n)),h21(mod(i+vec2(1,1),n)),f.x),f.y);}
float ft(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vt(p,n);p=p*2.+7.;n*=2.;a*=.5;}return s/.97;}
`,Jo="out vec4 o;uniform float uN;void main(){vec2 u=gl_FragCoord.xy/uN;",xp=Ie+"float H(vec2 u){float a=ft(u*24.,24.),b=ft(u*90.+3.,90.);return a*.55+b*.45;}"+Jo+`float e=1./uN,h=H(u);vec2 g=vec2(H(u+vec2(e,0))-h,H(u+vec2(0,e))-h)/e*.013;float z=ft(u*5.+2.,5.)*.50+ft(u*17.+5.,17.)*.28+(1.-abs(2.*ft(u*34.+8.,34.)-1.))*.22;
 float b=0.;for(int k=0;k<2;k++){float n=k==0?26.:58.;vec2 p=u*n,i=floor(p);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g_=i+vec2(x,y),c=h22(mod(g_,n)+float(k)*17.),q=p-g_-c;float r=h21(mod(g_,n)+31.),R=r>.45?0.:.05+.22*r*r*4.;if(R>0.)b=max(b,sm(R,R*.55,length(q))*(.5+.5*sm(R*.3,R,length(q))));}}
 o=vec4(clamp(g*.5+.5,0.,1.),z,b);}`,vp=Ie+"float H(vec2 u){return vt(u*12.,12.)+.45*vt(u*23.+7.,23.);}"+Jo+"float e=.0016;o=vec4(vec2(H(u+vec2(e,0))-H(u-vec2(e,0)),H(u+vec2(0,e))-H(u-vec2(0,e)))/(2.*e)/12.*.6,0.,1.);}",_p=Ie+"float cell(vec2 p,float n){vec2 i=floor(p),f=p-i;float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=h22(mod(i+g,n)),d=g+c-f;float r=dot(d,d);if(r<a){b=a;a=r;}else if(r<b)b=r;}return sqrt(b)-sqrt(a);}"+Jo+`vec2 w=vec2(ft(u*5.+1.,5.),ft(u*5.+8.,5.))-.5;float s=ft(u*4.+w*vec2(1.6,.9),4.)*.62+ft(u*17.+w,17.)*.30+ft(u*60.,60.)*.08;
 float c1=cell(u*3.+w*.55,3.),c2=cell(u*9.+w*1.2+4.,9.),m=ft(u*4.+3.,4.);float c=sm(.030,.0,c1)*(.35+.65*sm(.35,.6,ft(u*31.,31.)))+.5*sm(.030,.0,c2)*sm(.45,.62,m);c+=.10*sm(.22,.0,c1)*ft(u*50.+2.,50.);
 float b=0.;for(int k=0;k<2;k++){float n=k==0?13.:29.;vec2 p=u*n,i=floor(p);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=i+vec2(x,y),q=p-g-h22(mod(g,n)+float(k)*9.);float r=h21(mod(g,n)+7.);if(r<.42){float R=.06+.55*r*r*3.;float l=length(q);b=max(b,sm(R,R*.86,l)*(.45+.55*sm(R*.2,R,l)));}}}
 o=vec4(s,clamp(c,0.,1.),b*sm(.42,.60,ft(u*3.+9.,3.)),ft(u*120.,120.));}`,yp=Ie+Jo+"float s=0.;vec2 p=u*6.2831853-250.,i=p;float c=1.;for(int n=0;n<5;n++){float t=3.7*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c/=5.;c=1.17-pow(c,1.4);s=pow(abs(c),8.);o=vec4(s*.25,0,0,1);}",Sp=Ie+Jo+`vec2 p=(u-.5)*2.3;p.y+=.15;float a=atan(p.x,p.y),l=length(p);const vec3 K[7]=vec3[7](vec3(0,1,.26),vec3(.25,.74,.13),vec3(.88,.94,.25),vec3(.64,.66,.12),vec3(1.13,.70,.13),vec3(1.78,.60,.24),vec3(2.02,.44,.12));float b=abs(a),R=b>2.5?.16:.30,v=9.;for(int i=0;i<7;i++){float q=1.-abs(b-K[i].x)/K[i].z;if(q>0.)R=max(R,.28+(K[i].y-.28)*pow(q,.85));if(i==0||i==2||i==5)v=min(v,abs(b-K[i].x)*l);}
 float st=max(abs(p.x+.05*sin(p.y*4.))-.022,max(p.y,-p.y-.78));float A=max(sm(.012,-.012,l-R),sm(.012,-.012,st));v=min(v,.6*abs(fract(l*7.-b*1.2)-.5)*.35+.05);o=vec4(l,sm(.030,.008,v),ft(u*9.,9.),A);}`,Mp=Ie+`out vec4 o;uniform float uN;void main(){vec2 c=gl_FragCoord.xy/uN;ivec2 ic=ivec2(c*vec2(4,4));int k=ic.x+ic.y*4;vec2 q=fract(c*4.);float u=q.x*1.04,v=(q.y*2.-1.)*1.04;float bw=k==0?.22:k==1?.80:k==2?.55:k==3?.55:.30,n=k==0?17.:k==1?12.:k==2?1.:k==3?10.:k==4?9.:13.;float f=v/mix(bw,1.,pow(max(u,0.),.75));
 float e=k==0?.80+.17*f*f-.03*sin(f*9.):k==1?.93-.42*sm(-1.,1.,-f)-.06*f*f:k==2?.95-.5*f*f:k==3?.95-.45*sm(-1.,1.,-f):k==4?.95-.40*sm(-1.,1.,-f):.96-.55*sm(-1.,1.,-f)*sm(-1.,1.,-f);e-=.12*pow(abs(f),7.);float rn=(f*.5+.5)*n,id=floor(rn),x=fract(rn)-.5;float br=sm(.40,.62,u)*.24;float ray=max(sm(.13,.03,abs(abs(x)-br)),.0)*(.75+.25*sin(u*95.+id*2.));if(k==2)ray=.15*vt(q*30.,30.);
 e-=.035*(1.-sm(.0,.32,abs(abs(x)-br)))*0.+.035*sm(.16,.5,abs(x))*sm(.4,.8,u);/* he has been about: a few tears */float tear=step(.80,h11(id+float(k)*13.))*sm(.05,.0,abs(x-.45)-.02*0.)*sm(e-.26*h11(id*3.+1.),e,u);float A=sm(-.004,.018,e-u)*sm(1.0,.965,abs(f))*(1.-tear*.95)*sm(-.01,.01,u);
 float sp=0.;if(k<2){vec2 g=vec2(u*6.5,f*(k==0?5.:4.)),i=floor(g);g.y+=.5*mod(i.x,2.);i=floor(g);float a=length(fract(g)-.5-(h22(i+3.)-.5)*.35),h=h21(i+9.);if(h<.66&&u<e-.05&&u>.12)sp=sm(.27,.15,a);}
 float w=sm(.80,.93,f)*(k==1||k==0?.35:1.);o=vec4(ray,sp,w,A);}`,Hn=`uniform sampler2D tPano,tFrost,tLake,tThr,tLeaf,tState,tFir,tFins,tCau,tRip;uniform vec3 uFinC[8],uFinA[8],uFinB[8];uniform vec4 uFinK[8];uniform vec3 uGaze[2];uniform sampler3D tTrout,tMitt,tLight;
uniform vec3 uSun,uSunC,uLo,uHi,uLo0,uHi0,uSl,uL0,uL1,uL2,uLT;uniform vec2 uTurn;uniform float uR,uW,uBase,uT,uWet,uPud,uPix;uniform vec4 uFir;uniform vec4 uLeaf[9];uniform vec4 uLean[9];
vec3 toW(vec3 v){return vec3(v.x*uTurn.x+v.z*uTurn.y,v.y,-v.x*uTurn.y+v.z*uTurn.x);}vec3 toL(vec3 v){return vec3(v.x*uTurn.x-v.z*uTurn.y,v.y,v.x*uTurn.y+v.z*uTurn.x);}
vec3 posW(vec3 p){return toW(p)+vec3(0,uBase,0);}vec3 posL(vec3 p){return toL(p-vec3(0,uBase,0));}
vec3 pano(vec3 d,float l){vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,.5-asin(clamp(d.y,-1.,1.))/3.14159265);u.y=min(u.y/.5,.998);vec3 c=textureLod(tPano,u,l).rgb;c=c*c*3.7;/* morning mist lies on the ice */float h=max(d.y,0.);return mix(c,mix(vec3(.62,.70,.86),vec3(1.05,.86,.66),pow(max(dot(normalize(vec3(d.x,0,d.z)),normalize(vec3(uSun.x,0,uSun.z))),0.),4.)),.72*exp(-h*95.)+.14*exp(-h*22.));}
vec3 sunIn(vec3 d){float m=max(dot(d,uSun),0.);return uSunC*(9.*sm(.99955,.99985,m)+.35*pow(m,900.));}
vec3 amb(vec3 n){float u=n.y*.5+.5;return mix(vec3(.20,.24,.30),vec3(.30,.46,.82),u)*.92+vec3(.40,.28,.17)*.55*max(dot(normalize(vec3(uSun.x,.1,uSun.z)),n),0.);}
/** the little spruce that marks the ice road: a flat picture of it, always turned to whoever asks */
vec4 fir(vec3 p,vec3 d,float l){vec2 h=normalize(d.xz);float t=dot(uFir.xy-p.xz,h)/max(length(d.xz),1e-4);if(t<=0.)return vec4(0);vec3 q=p+d*t;vec2 u=vec2(dot(q.xz-uFir.xy,vec2(-h.y,h.x))/uFir.w+.5,q.y/uFir.z);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);vec4 c=textureLod(tFir,u,l+log2(1.+t*.4));return c;}
float sunAt(vec3 p){return 1.-fir(p,uSun,1.).a;}
// ---- the block: a box whose corners go
const vec3 SIG=vec3(.98,.27,.135);
float sdB(vec3 p){vec3 b_=abs(p-.5*(uHi+uLo))-.5*(uHi-uLo);float hi_=max(b_.x,max(b_.y,b_.z)),R=uR,d=hi_;/* the corners are chipped and eaten unevenly. In the middle of a side there is no corner: nothing to reckon */if(b_.x+b_.y+b_.z-hi_-min(b_.x,min(b_.y,b_.z))>-(uR*1.25+.016)){R=uR+min(uR*.8,.014)*(.62*sin(p.x*23.+2.*sin(p.z*17.))*sin(p.y*19.+p.z*21.+1.5*sin(p.x*11.))+.38*sin(p.x*61.+p.y*47.)*sin(p.z*53.))*sm(.17,.06,uR)+uR*.22*sin(p.x*4.3+1.)*sin(p.z*5.1+p.y*3.);vec3 q=b_+R;d=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-R;}if(uW<1e-5)return d;return d+uW*(sin(p.x*9.1+1.7*sin(p.z*6.3+1.))*sin(p.y*8.3+1.3*sin(p.x*5.1))+.6*sin(p.z*13.7+p.y*11.+2.*sin(p.x*4.)));}
vec3 nB(vec3 p){const vec2 e=vec2(.0035,-.0035);return normalize(e.xyy*sdB(p+e.xyy)+e.yyx*sdB(p+e.yyx)+e.yxy*sdB(p+e.yxy)+e.xxx*sdB(p+e.xxx));}
/** the six sides laid out side by side: where the sun has been */
vec2 side(vec3 p,int f){vec3 q=clamp((p-uLo0)/(uHi0-uLo0),0.,1.);vec2 u=f<2?q.zy:f<4?q.xz:q.xy;return (vec2(f%3,f/3)+u*.97+.015)/vec2(3,2);}
float state(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;float s=0.;if(w.x>.02)s+=w.x*textureLod(tState,side(p,n.x>0.?0:1),0.).r;if(w.y>.02)s+=w.y*textureLod(tState,side(p,n.y>0.?2:3),0.).r;if(w.z>.02)s+=w.z*textureLod(tState,side(p,n.z>0.?4:5),0.).r;return s;}
vec2 flat_(vec3 p,vec3 n){vec3 a=abs(n);return a.x>a.y&&a.x>a.z?p.zy:a.y>a.z?p.xz:p.xy;}
/** the ripples old melting leaves, and the water that runs over them now */
vec3 rip(vec3 p,vec3 n,float am){vec2 u=flat_(p,n)/1.5;float a=uT*.011;vec2 w=textureLod(tRip,u,0.).xy*.72+textureLod(tRip,u*.93+vec2(a,-a*1.6),0.).xy*(.45+.5*uWet);vec3 q=abs(n),U=q.x>q.y&&q.x>q.z?vec3(0,0,1):vec3(1,0,0),V=q.y>q.x&&q.y>q.z?vec3(0,0,1):vec3(0,1,0);return normalize(n-am*(U*w.x+V*w.y));}
/** water that runs down a side: xy how it leans, z where */
vec3 runs(vec2 u,float t){vec3 r=vec3(0);for(int k=0;k<2;k++){float w=k==0?.052:.031;float f=u.x/w+float(k)*3.7,i=floor(f),h=h11(i+float(k)*57.),g=h11(i*3.3+2.);if(g>uWet*.85)continue;float x=f-i-.5+.24*sin(u.y*19.+h*40.)+.10*sin(u.y*47.+h*17.);float L=.42+.5*h,y=fract((u.y+t*(.045+.12*h))/L+h*7.)*L;float R=.0065+.006*h,dx=x*w,dy=y-.03;float a=sm(R,R*.35,length(vec2(dx,dy*.62)));float tr=sm(R*.62,.0,abs(dx))*step(0.,dy)*sm(L*.95,.0,dy)*.75;float m=max(a,tr);r.xy+=vec2(dx/R*1.15,a*dy/R*.6)*m;r.z=max(r.z,m);}return r;}
/** 0 frost, 1 glass. It does not fade: it is eaten away from the thin places */
float glass(vec3 p,vec3 n,float l){float s=state(p,n),z=textureLod(tFrost,flat_(p,n)*.9+.3*n.xy,l).b;return sm(-.05,.07,s*1.25-z);}
`,bp=Ie+Hn+"uniform float uDt;uniform sampler2D tOld;out vec4 o;void main(){vec2 c=gl_FragCoord.xy/vec2(256.);ivec2 i=ivec2(c);int f=i.x+i.y*3;vec2 u=clamp((fract(c)-.015)/.97,0.,1.);vec3 n=vec3(0),p;float s=f%2==0?1.:-1.;vec3 q;if(f<2){n.x=s;q=vec3(s*.5+.5,u.y,u.x);}else if(f<4){n.y=s;q=vec3(u.x,s*.5+.5,u.y);}else{n.z=s;q=vec3(u.x,u.y,s*.5+.5);}p=clamp(mix(uLo0,uHi0,q),uLo,uHi);vec3 e=min(p-uLo,uHi-p)+abs(n)*9.;float ed=min(e.x,min(e.y,e.z));float old=texelFetch(tOld,ivec2(gl_FragCoord.xy),0).r;float k=max(dot(n,uSl),0.)*sunAt(posW(p))*(f==2?.55:1.)+.05+.12*sm(.05,.0,ed);if(f==3)k=.02;/* where water runs it wipes the frost away */if(f!=2&&f!=3&&uWet>.2){vec3 tx=normalize(cross(n,vec3(.02,1.,.03)));k+=9.*uWet*runs(vec2(dot(p,tx),p.y),uT).z;}o=vec4(min(old+k*uDt,1.4));}";var Sh=`

const vec4 BUB[13]=vec4[13](vec4(-0.45794,0.35009,0.03916,-0.08328),vec4(0.37153,0.28286,0.03260,-0.22011),vec4(-0.06435,0.20479,0.03636,-0.26418),vec4(-0.23153,-0.09478,0.03264,-0.27259),vec4(-0.30696,-0.46996,0.03574,-0.29889),vec4(-0.45761,0.03210,0.04403,0.12691),vec4(-0.84215,-0.09392,0.04000,-0.08469),vec4(0.11128,-0.03351,0.03817,0.06264),vec4(0.54296,-0.16974,0.03722,0.00481),vec4(0.09108,0.29691,0.03587,-0.29832),vec4(-0.66974,-0.45049,0.03518,0.15551),vec4(-0.32289,-0.45342,0.03716,-0.14075),vec4(-0.78142,0.08313,0.03771,-0.20517));const vec3 CRN[5]=vec3[5](vec3(0.418746,0.299104,0.857432),vec3(-0.618764,0.359282,0.698604),vec3(0.860172,-0.220044,0.460092),vec3(0.239988,0.799960,-0.549973),vec3(-0.802896,-0.421520,-0.421520));const vec4 CRC[5]=vec4[5](vec4(0.700,0.030,-0.180,0.250),vec4(-0.620,0.020,-0.220,0.340),vec4(0.380,0.100,-0.300,0.270),vec4(0.050,0.160,-0.100,0.270),vec4(-0.520,0.060,-0.320,0.270));
const vec3 TB0=vec3(-1.95,-.68,-.42),TB1=vec3(4.20,1.36,1.28);float bend_(float x){return (x<0.?.125:.050)*x*x;}
float volT(vec3 p){vec3 q=(p-TROUT_AT)/TROUT_S;vec3 v=(q-TB0)/TB1,e=(abs(v-.5)-.49)*TB1;float b=max(e.x,max(e.y,e.z));if(b>0.)return (b+.03)*TROUT_S;return (textureLod(tTrout,v,0.).r*255.-128.)*.0016*TROUT_S;}
vec3 mitL(vec3 p){vec3 q=(p-MITT_AT)/MITT_S;q=vec3(q.x*.80-q.y*.60,q.x*.60+q.y*.80,q.z);return vec3(q.x,q.y*.92-q.z*.39,q.y*.39+q.z*.92);}
float volM(vec3 p){vec3 v=(mitL(p)-vec3(-.6,-.95,-.35))/vec3(1.45,1.95,.70),e=abs(v-.5)-.49;float b=max(e.x*1.45,max(e.y*1.95,e.z*.70));if(b>0.)return (b+.02)*MITT_S;return (textureLod(tMitt,v,0.).r*255.-128.)*.004*MITT_S;}
vec3 nT(vec3 p){vec3 v=((p-TROUT_AT)/TROUT_S-TB0)/TB1;return normalize(textureLod(tTrout,v,0.).gba*255.-128.);}
vec3 nM(vec3 p){const vec2 e=vec2(.0050,-.0050);return normalize(e.xyy*volM(p+e.xyy)+e.yyx*volM(p+e.yyx)+e.yxy*volM(p+e.yxy)+e.xxx*volM(p+e.xxx));}
/** sunlight at a place inside: it came in through one of three sides and was bent there. How much each way still brings is kept in a small volume of light */
vec3 lit(vec3 p,vec3 n,bool haze){vec4 v=textureLod(tLight,(p-uLo0)/(uHi0-uLo0),0.);vec3 s=vec3(0);if(haze){vec3 M0=max((uLo-p)/uL0,(uHi-p)/uL0),M1=max((uLo-p)/uL1,(uHi-p)/uL1),M2=max((uLo-p)/uL2,(uHi-p)/uL2);s=v.x*exp(-SIG*M0.x)+v.y*exp(-SIG*M1.y)+v.z*exp(-SIG*M2.z);s+=v.w*vec3(.72,.95,1.);return uSunC*s;}
 for(int i=0;i<3;i++){vec3 L=i==0?uL0:i==1?uL1:uL2;float k=i==0?v.x:i==1?v.y:v.z;if(k<.004)continue;vec3 M=max((uLo-p)/L,(uHi-p)/L);float t=max(i==0?M.x:i==1?M.y:M.z,0.);vec3 q=p+L*t;vec2 u=i==0?q.zy:i==1?q.xz:q.xy;float c=textureLod(tThr,u*.80+.02*sin(uT*vec2(.5,.7)),3.6).r*4.;s+=exp(-SIG*t)*k*(.80+.75*c)*max(dot(n,L)*.85+.15,0.);}
 return uSunC*(s+v.w*vec3(.72,.95,1.)*.9);}
vec3 dim(vec3 p,vec3 n){vec3 d=min(p-uLo,uHi-p);float e=max(min(d.x,min(d.y,d.z)),0.);return amb(n)*exp(-SIG*e*1.6)*.80;}
float gFoot;
/** an old brown trout: dark wet back, gold side, cream belly, spots with pale rings, and scales one only sees from near */
vec3 fish(vec3 q,vec3 n,vec3 d){vec3 p=(q-TROUT_AT)/TROUT_S;p.z-=bend_(p.x);float side=sign(p.z),head=sm(.82,1.02,p.x+.10*p.y);float hh=mix(.50,.14,sm(.6,-1.8,p.x))*mix(1.,.55,sm(1.,2.1,p.x)),y=p.y/hh;
 vec3 k=mix(vec3(.95,.86,.64),vec3(.98,.62,.17),sm(-.95,-.40,y));k=mix(k,vec3(.70,.48,.075),sm(-.30,.25,y));k=mix(k,vec3(.130,.180,.036),sm(.15,.62,y));k=mix(k,vec3(.028,.042,.018),sm(.60,.98,y));k=mix(k,vec3(.88,.42,.26),.34*exp(-pow((y+.02)*4.2,2.))*(1.-head));
 float mo=textureLod(tFrost,p.xy*.21+side*.3,1.).b;k*=.82+.36*mo;
 /* spots: big and small, none on the belly */for(int c=0;c<2;c++){float F=c==0?4.4:7.3;vec2 g=p.xy*F+side*vec2(3.7,1.9)+float(c)*11.;g.x+=.5*mod(floor(g.y),2.);vec2 i=floor(g);float h=h21(i+5.),R=(c==0?.125:.10)+.075*h21(i+9.);vec2 j=(h22(i+3.)-.5)*.30,e=fract(g)-.5-j;float a=length(e*vec2(1.,1.+.35*(h-.5)))+.010*sin(atan(e.y,e.x)*3.+h*30.);float cy=(i.y+.5+j.y-side*1.9-float(c)*11.)/F/hh;if(cy<-.42||h>(c==0?.62:.44)||p.x>1.52)continue;bool red=abs(cy+.02)<.34&&h<(c==0?.34:.16);float hal=sm(R+.12,R+.04,a);k=mix(k,red?vec3(.66,.78,.86):vec3(.80,.68,.38),hal*(red?.8:.42)*(1.-.7*sm(.4,.9,y)));k=mix(k,red?vec3(.88,.055,.022):vec3(.018,.014,.010),sm(R+.03,R-.035,a));}
 /* cheek and gill cover: brass, with green where it turns */if(head>0.){vec3 h=mix(vec3(.86,.70,.36),vec3(.60,.46,.12),sm(-.6,.1,y));h=mix(h,vec3(.055,.075,.028),sm(.15,.62,y));h=mix(h,vec3(.16,.42,.26),.38*sm(.30,.05,length(p.xy-vec2(1.18,-.06))));h*=.80+.4*mo;k=mix(k,mix(k,h,.72),head);}
 /* the mouth, and what one sees in it */{float my=-.045-.22*(2.10-p.x),m=sm(.058,.030,abs(p.y-my))*sm(1.40,1.52,p.x);float deep=sm(.75,.30,abs(p.z)/max(.30*sm(2.3,1.2,p.x),.03));k=mix(k,mix(vec3(.62,.22,.18),vec3(.10,.018,.016),deep),m*sm(.2,.5,abs(n.y)+deep));k=mix(k,vec3(.30,.20,.08),.5*sm(.03,.0,abs(p.y-my-.05))*sm(1.4,1.5,p.x));}
 float near=sm(.030,.009,gFoot/TROUT_S);vec3 nn=n;near*=sm(1.06,.80,p.x);if(near>0.){vec2 g=vec2(p.x*30.,p.y*34.);g.x+=.5*mod(floor(g.y),2.);vec2 e=fract(g)-vec2(.0,.5);float a=length(e*vec2(1.,.95));float ri=sm(.70,.62,a);k*=1.+near*(.22*ri-.16*sm(.52,.70,a));nn=normalize(n+near*.07*vec3(e.x-.4,e.y,0.)*vec3(1,1,.3));}
 float gc=length((p.xy-vec2(1.22,-.045))*vec2(1.,.905));k*=1.-.60*sm(.030,.0,abs(gc-.408))*step(p.x,1.24)*sm(.5,.2,y);k*=1.-.4*sm(.012,.0,abs(p.y-.035))*step(p.x,.85);
 float ao=mix(.30,1.,sm(-1.,.55,n.y));vec3 L=lit(q+n*.045,nn,false),up=dim(q,vec3(0,1,0)),c=k*(L*1.15+dim(q,nn)*ao*1.10);
 /* wet: the sky lies along his back, the gold answers the sun */float f=pow(1.-abs(dot(nn,d)),3.);vec3 rf=reflect(d,nn);c+=(L*.12+up*.42)*(.04+.60*f)*sm(-.3,.6,rf.y);c+=uSunC*.32*pow(max(dot(rf,uSl),0.),22.)*dot(lit(q,uSl,true),vec3(.08));c+=k*up*sm(.45,.95,nn.y)*.35;return c*1.12;}
/** his eye. It is on whoever walks round the block */
vec3 eye_(vec3 q,vec3 n,vec3 d,float s){vec3 g=uGaze[s>0.?0:1];float c=dot(n,g),t=acos(clamp(c,-1.,1.));vec3 x=normalize(cross(vec3(0,1,0),g)),y=cross(g,x);float a=atan(dot(n,y),dot(n,x)*s),fw=dot(n,x)*s;const float I=.98;float pu=.47+.10*sm(.6,1.,cos(a-3.14159));float fi=.6*vt(vec2(a*3.5+20.,t*3.),64.)+.4*vt(vec2(a*9.+60.,t*5.),64.);
 vec3 k=mix(vec3(1.,.74,.20),vec3(.80,.42,.06),sm(pu,I,t));k*=.55+.85*fi;k=mix(k,vec3(1.25,1.02,.50),sm(pu+.13,pu+.03,t));k=mix(k,k*vec3(.35,.28,.16),sm(.35,1.,abs(sin(a)))*.45*sm(pu+.1,I,t));k=mix(k,vec3(.10,.065,.03),sm(I-.16,I,t));k=mix(k,vec3(.60,.55,.44),sm(I,I+.10,t));k*=1.-.55*sm(I+.05,1.55,t);k=mix(k,vec3(.003,.004,.006),sm(pu+.035,pu-.025,t));
 vec3 L=lit(q,n,false)+dim(q,n)*1.25;vec3 r=k*L*(1.-.42*sm(.25,.95,n.y));/* light gathers low in it */r+=k*L*.5*sm(.1,-.7,dot(n,y)/max(sin(t),.05))*sm(I,.6,t);
 vec3 h=normalize(vec3(.30,.62,.72*s)),h2=normalize(vec3(-.28,-.30,.90*s));r+=vec3(2.3,2.5,2.7)*sm(.965,.978,dot(n,h))+vec3(.35,.5,.6)*sm(.985,.995,dot(n,h2));r+=dim(q,vec3(0,1,0))*.5*pow(1.-abs(dot(n,d)),3.);return r;}
vec3 wool(vec3 q,vec3 n,vec3 d){vec3 p=mitL(q);vec3 k=p.y<-.38?vec3(.90,.84,.70):vec3(.84,.035,.030);float rows=abs(sin(p.y*30.+1.2*abs(fract(p.x*7.)-.5)));k*=.55+.55*rows;if(p.y<-.38)k*=.8+.3*abs(sin(p.x*26.));k+=.05;return k*(lit(q,n,false)*1.15+dim(q,n)*1.2)+k*.10*pow(1.-abs(dot(n,d)),2.)*uSunC*.4;}
/** the frost of a side, from without or from within */
vec3 rime(vec3 p,vec3 n,bool in_,float l){vec2 u=flat_(p,n);vec4 k=textureLod(tFrost,u*2.1,l);vec3 a=abs(n);float saw=a.y>.6?0.:sin(u.x*95.+u.y*13.+4.*k.z+1.5*sin(u.x*7.))*.5+.5;vec3 t=normalize(cross(n,vec3(.02,1.,.03))),b=cross(n,t);vec2 g=(k.xy-.5)*(in_?.35:1.15)+(textureLod(tFrost,u*.43+.2,max(l-2.3,0.)).xy-.5)*(in_?.5:1.3);g.x+=(a.y>.6?0.:.16*cos(u.x*95.+u.y*13.+4.*k.z+1.5*sin(u.x*7.)))*exp(-l*.5);vec3 m=normalize(n+t*g.x+b*g.y);vec3 w=posW(p);float v=sunAt(w),nl=dot(m,uSl);vec3 c=mix(vec3(.60,.76,.88),vec3(.90,.94,.97),sm(.15,.75,k.z*.7+.35*saw));if(in_)return c*(uSunC*v*max(nl,0.)*.40*vec3(.78,.95,1.)+amb(toW(n))*.26);
 vec3 r=c*(uSunC*v*(max(nl,0.)*.50+.05)+amb(toW(m))*(.58+.26*saw+.10*k.z));return r;}
float wall(vec3 p,vec3 d){vec3 M=max((uLo-.012-p)/d,(uHi+.012-p)/d);float t=min(M.x,min(M.y,M.z));for(int i=0;i<9;i++){float e=sdB(p+d*t);if(e<.0008)break;t-=e;if(t<.002)return .002;}return t;}
struct Skin{vec3 p,n,m,e;float t,g,lo,fall;vec4 k;};
/** where a look meets the block, and how the skin leans there */
bool skin(vec3 ro,vec3 rd,float px,out Skin s){vec3 a=(uLo-.02-ro)/rd,b=(uHi+.02-ro)/rd,m=min(a,b),M=max(a,b);float t0=max(max(m.x,m.y),max(m.z,0.)),t1=min(M.x,min(M.y,M.z));if(t1<=t0)return false;float t=t0,d=1.;for(int i=0;i<40;i++){d=sdB(ro+rd*t);if(d<.0005||t>t1)break;t+=d*.92;}if(d>.004)return false;vec3 p=ro+rd*t,n=nB(p);float lo=log2(max(t*px*512.*2.1,1.));vec3 an=abs(n);vec2 u=flat_(p,n);vec4 k=textureLod(tFrost,u*.55,max(lo-2.,0.));vec3 tx=normalize(cross(n,vec3(.02,1.,.03))),ty=cross(n,tx),mm=rip(p,n,.075);vec2 w=(k.xy-.5)*.012;vec3 rv=vec3(0);if(uWet>.01&&an.y<.6){rv=runs(vec2(dot(p,tx),p.y),uT);w+=rv.xy*.34;}mm=normalize(mm+tx*w.x+ty*w.y);if(dot(mm,rd)>-.02)mm=n;s=Skin(p,n,mm,min(p-uLo,uHi-p),t,glass(p,n,max(lo-1.2,0.)),lo,rv.z,k);return true;}
float veil(Skin s){return (1.-s.g)*mix(.60+.30*s.k.z,.95,sm(.6,.9,s.n.y))*(1.-.75*s.fall);}
`,Mh=i=>`bool seg(vec3 p,vec3 d,inout vec3 T,inout vec3 C,inout float all,float px,float jit,out vec3 q){const int b=${i};float hit=0.,t;t=wall(p,d);
  {vec3 o_=(p-TROUT_AT)/TROUT_S,D=d/TROUT_S,a=(TB0+.02-o_)/D,c=(TB0+TB1-.02-o_)/D,m=min(a,c),M=max(a,c);float s=max(max(m.x,m.y),max(m.z,.001)),e=min(min(M.x,min(M.y,M.z)),t);if(s<e)for(int i=0;i<(b<1?34:16);i++){float k=volT(p+d*s);if(k<.0008){t=s;hit=1.;break;}s+=max(k*.94,.0012);if(s>e)break;}
   for(int i=0;i<2;i++){float g=i==0?1.:-1.;vec3 E=o_-vec3(1.640,.085,bend_(1.64)+.205*g);float A=dot(D,D),Bq=dot(E,D),h=Bq*Bq-A*(dot(E,E)-.0182);if(h>0.){float k=(-Bq-sqrt(h))/A;if(k>0.&&k<t+.002&&(-Bq/A>0.)&&k<e+.05){vec3 q=E+D*k;if(q.z*g>-.02){t=k;hit=4.+g*.5;}}}}}
  {vec3 o_=p-MITT_AT;float k=dot(o_,d),h=k*k-dot(o_,o_)+MITT_S*MITT_S*1.25;if(h>0.){float r=sqrt(h),s=max(-k-r,.001),e=min(-k+r,t);for(int i=0;i<(b<1?18:8);i++){if(s>e)break;float m=volM(p+d*s);if(m<.0008){t=s;hit=2.;break;}s+=max(m*.92,.0014);}}}
  vec4 lay=vec4(0);/* fins, thin as skin */bool fb;{vec3 o_=(p-TROUT_AT)/TROUT_S,D=d/TROUT_S,a=(vec3(-3.0,-1.2,-1.05)-o_)/D,c=(vec3(1.6,1.2,1.5)-o_)/D,m=min(a,c),M=max(a,c);fb=max(max(m.x,m.y),max(m.z,0.))<min(min(M.x,M.y),min(M.z,t));}if(fb)for(int i=0;i<8;i++){vec3 c=uFinC[i]-p,a=uFinA[i],e=uFinB[i];float al=length(a),bl=length(e);float R=al+bl*.6;vec3 mc=c+a*.5;float md=dot(mc,d);if(dot(mc,mc)-md*md>R*R*.75||md<-R)continue;vec3 A=a/al,E=e/bl,n=cross(A,E);float k=dot(d,n);k=abs(k)<.10?(k<0.?-.10:.10):k;float s=dot(c,n)/k;vec2 u;float sl=0.;for(int j=0;j<3;j++){vec3 q=d*s-c;u=vec2(dot(q,A)/al,dot(q,E)/bl);vec2 w=clamp(u,vec2(-.1,-1.1),vec2(1.1));float h=al*(uFinK[i].x*w.x*w.x+uFinK[i].y*w.x*w.y+.045*w.x*sin(w.y*6.+w.x*3.+float(i)));s=(dot(c,n)+h)/k;}
   if(s<.002||s>t||u.x<0.||u.x>1.||abs(u.y)>1.)continue;int ki=int(uFinK[i].z);vec2 tu=(vec2(float(ki%4),float(ki/4))+clamp(vec2(u.x/1.04,u.y/2.08+.5),.004,.996))/4.;float l=log2(max((all+s+1.)*px*256./al,1.));vec4 T4=textureLod(tFins,tu,min(l,3.5));if(T4.a<.02)continue;vec3 q=p+d*s,m=normalize(n-A*(2.*uFinK[i].x*u.x+.05*cos(u.y*6.+u.x*3.))-E*uFinK[i].y*u.x*al/bl);if(dot(m,d)>0.)m=-m;
   vec3 c0=ki==0?vec3(.86,.46,.15):ki==1?vec3(.62,.44,.15):ki==2?vec3(.80,.30,.07):vec3(.95,.45,.12);c0=mix(c0*vec3(.55,.55,.5),c0,sm(.0,.35,u.x));vec3 c1=mix(c0,c0*vec3(.60,.46,.30),T4.r*.75);c1=mix(c1,vec3(.05,.035,.02),T4.g*.85);if(ki>2){c1=mix(c1,vec3(.04,.03,.025),sm(.15,.6,T4.b)*sm(1.,.6,T4.b)*.9);c1=mix(c1,vec3(.95,.93,.86),sm(.6,.95,T4.b));}
   float A4=T4.a*clamp(mix(.80,.46,sm(.1,.95,u.x))+.42*T4.r+.4*T4.g+.5*T4.b,0.,.97);vec3 front=lit(q,m,false),back_=lit(q,-m,false);vec3 cc=(c1*(front*.75+dim(q,m)*1.0)+c1*c1*1.5*back_*(1.-.6*T4.r)+pow(1.-abs(dot(m,d)),3.)*dim(q,vec3(0,1,0))*.25)*exp(-SIG*s);lay.rgb+=(1.-lay.a)*A4*cc;lay.a+=(1.-lay.a)*A4;}
  /* leaves, thin as paper */int lf=-1;vec2 lu;if(max(p.y,p.y+d.y*t)>-.03)for(int i=0;i<9;i++){vec3 n=uLean[i].xyz,lc=uLeaf[i].xyz-p;float lm=dot(lc,d);if(dot(lc,lc)-lm*lm>uLeaf[i].w*uLeaf[i].w*1.5)continue;float k=dot(d,n);if(abs(k)<.02)continue;float s=dot(uLeaf[i].xyz-p,n)/k;if(s<.002||s>t)continue;vec3 q=p+d*s-uLeaf[i].xyz;float R=uLeaf[i].w;if(dot(q,q)>R*R*1.5)continue;vec3 x=normalize(cross(n,vec3(.3,.1,1.))),y=cross(n,x);float c=cos(uLean[i].w),z=sin(uLean[i].w);vec2 u=vec2(dot(q,x),dot(q,y))/R;u=vec2(u.x*c-u.y*z,u.x*z+u.y*c)/2.3+.5;if(textureLod(tLeaf,u,log2(max((all+s+1.)*px*512./R,1.))).a>.5){t=s;lf=i;lu=u;hit=3.;}}
  /* bubbles, one above the other, flat as coins */float bt=t;vec3 bn=vec3(0);if(b<1)for(int i=0;i<13;i++){float f=float(i);vec2 c=BUB[i].xy,q=p.xz-c;float a=dot(d.xz,d.xz),s=-dot(q,d.xz)/max(a,1e-5);if(s<0.||s>t+.05)continue;vec2 k=q+d.xz*s;if(dot(k,k)>.0011)continue;float y=p.y+d.y*s,H=BUB[i].z,top=BUB[i].w;if(y>top+.08)continue;for(int j=-1;j<2;j++){float id=floor(y/H)+float(j),r=h21(vec2(id,f));float yc=(id+.5+.3*(r-.5))*H;if(yc>top)continue;float R=.005+.021*r*r;vec3 o_=p-vec3(c.x+(h21(vec2(f,id))-.5)*.009,yc,c.y),sc=vec3(1,2.6,1)/R;vec3 O=o_*sc,D=d*sc;float A=dot(D,D),Bq=dot(O,D),h=Bq*Bq-A*(dot(O,O)-1.);if(h<0.)continue;float tt=(-Bq-sqrt(h))/A;if(tt>.001&&tt<bt){bt=tt;bn=normalize((O+D*tt)*sc);}}}
  /* breath of the lake: fine beads in layers, one for each cold night, and the cut of a skate */if(b<1)for(int i=0;i<5;i++){float y=i==0?.232:-.27+.115*float(i)+.02*h11(float(i));float s=(y-p.y)/(abs(d.y)<1e-4?1e-4:d.y);if(s<.002||s>t)continue;vec3 q=p+d*s;float l=log2(max((all+s+1.)*px*1024.*.8,1.));float a;if(i==0){float z=q.z-.16*sin(q.x*2.3+.6)-.05,e=min(abs(z),abs(z-.012-.05*sm(-.2,.9,q.x)));a=sm(.0065,.0015,e)*(.55+.45*textureLod(tFrost,q.xz*3.,l).b)*sm(-.80,-.55,q.x)+.20*sm(.03,.0,e)*sm(-.80,-.55,q.x);}else a=textureLod(tFrost,q.xz*.85+float(i)*.37,l).a*sm(.42,.62,textureLod(tFrost,q.xz*.31+float(i)*.21,2.).b)*.62*sm(.03,.30,abs(d.y));vec3 k=(lit(q,vec3(0,1,0),true)*.55+dim(q,vec3(0,1,0))*.8)*exp(-SIG*s);lay.rgb+=(1.-lay.a)*a*k;lay.a+=(1.-lay.a)*a;}
  /* cracks. Four as fine as a hair: one sees them only when they flash. One is an old blow, and opened like a feather */if(b<1)for(int i=0;i<5;i++){vec3 n=CRN[i],c0=CRC[i].xyz,cq=c0-p;float S=CRC[i].w,cm=dot(cq,d);if(dot(cq,cq)-cm*cm>S*S*2.)continue;float k=dot(d,n);if(abs(k)<.03)continue;float s=dot(c0-p,n)/k;if(s<.002||s>t)continue;vec3 q=p+d*s-c0;vec3 x=normalize(cross(n,vec3(0,1,.1))),y=cross(n,x);vec2 u=vec2(dot(q,x),dot(q,y));float rr=length(u*vec2(1.,1.35))/S;if(rr>1.4)continue;float an=atan(u.y,u.x),w=textureLod(tFrost,u*.55+float(i)*.31,1.5).b,w2=textureLod(tFrost,u*1.7+float(i)*.11,.5).b;float edge=rr+.55*(w-.5)+.16*sin(an*3.+float(i));if(edge>1.)continue;
   vec3 m=normalize(n+x*.16*(w-.5)+y*.16*(w2-.5));vec3 R=reflect(d,m);float fl=pow(max(dot(R,uSl),0.),160.)*sm(.45,.62,w2);float gr=pow(1.-abs(dot(m,d)),5.);float A;vec3 c;vec3 qq=q+c0;if(i==0){float ha=pow(abs(sin(an*7.+w*26.+w2*9.+rr*5.)),14.)*sm(.35,.95,rr)*sm(.40,.62,w2),ar=pow(.5+.5*sin(rr*13.+w*15.+u.x*9.),9.)*sm(.35,.6,w);A=clamp(.02+.16*ha+.22*ar+.30*sm(.955,1.,edge)*sm(.35,.6,w2)+.5*gr,0.,.7);c=(lit(qq,m,true)*.42+dim(qq,vec3(0,1,0))*1.1);}else{float ln=pow(.5+.5*sin(rr*17.+w*19.+u.y*11.),22.);A=clamp(.006+.55*gr+.42*sm(.975,1.,edge)*sm(.35,.65,w2)+.42*ln*(.08+fl),0.,.55);c=lit(qq,m,true)*.35+dim(qq,vec3(0,1,0))*.9+pano(toW(R*vec3(1,sign(R.y),1)),3.)*.25;}c+=uSunC*fl*.9*vec3(1.,.97,.90)+vec3(.9,.35,.5)*fl*.5*sin(vec3(0,2.1,4.2)+rr*30.);c*=exp(-SIG*s);lay.rgb+=(1.-lay.a)*A*c;lay.a+=(1.-lay.a)*A;}
  q=p+d*t;vec3 Ab=exp(-SIG*t);
  /* light hangs in it a little */vec3 hz=vec3(0);const int Z=b<1?2:1;for(int i=0;i<Z;i++){float s=t*(float(i)+(b<1?.28+.44*jit:.45))/float(Z);vec3 r=p+d*s;hz+=(lit(r,vec3(0),true)*.62+dim(r,vec3(0,1,0))*.8)*exp(-SIG*s);}C+=T*hz*t/float(Z)*vec3(.050,.085,.100);
  /* the top is old snow, soaked and frozen: white */{float ys=uHi0.y-.034+.026*(textureLod(tFrost,q.xz*.5,2.).b-.5)*2.;float a=(ys-p.y)/(abs(d.y)<1e-4?1e-4:d.y),s0=d.y>0.?max(a,0.):0.,s1=d.y>0.?t:min(max(a,0.),t);if(p.y<ys&&d.y<=0.)s1=0.;float w=max(s1-s0,0.);if(w>0.){float al=(1.-exp(-w*22.))*.9;vec3 c=vec3(.88,.94,.98)*(uSunC*max(uSl.y,0.)*sunAt(posW(p+d*s0))*.62+amb(vec3(0,1,0))*.72);lay.rgb=lay.rgb+(1.-lay.a)*al*c*exp(-SIG*s0);lay.a+=(1.-lay.a)*al;}}
  if(bt<t){float k=1.-abs(dot(bn,d)),e=sm(.22,.62,k);vec3 r=reflect(d,bn);vec3 bc=(lit(p+d*bt,-d,true)*.55+dim(p+d*bt,bn)*1.1+pano(toW(r),4.)*.35)*exp(-SIG*bt);float a=e*.80+.10;lay.rgb+=(1.-lay.a)*a*bc;lay.a+=(1.-lay.a)*a;}
  C+=T*lay.rgb;T*=1.-lay.a;T*=Ab;all+=t;
  if(hit>3.2){float g=hit>4.?1.:-1.;vec3 E=TROUT_AT+TROUT_S*vec3(1.640,.085,bend_(1.64)+.205*g);C+=T*eye_(q,normalize(q-E),d,g);return true;}if(hit>2.5){vec4 k=textureLod(tLeaf,lu,1.);vec3 n=uLean[lf].xyz;if(dot(n,d)>0.)n=-n;float z=h11(float(lf)*7.7);vec3 c=z<.28?vec3(.80,.05,.022):z<.55?vec3(.92,.24,.025):z<.8?vec3(.95,.50,.05):vec3(.55,.045,.035);c*=.70+.55*k.b;c=mix(c,vec3(.98,.70,.30),.55*k.g);C+=T*(c*(lit(q,n,false)+dim(q,n)*1.15)+c*c*lit(q,-n,false)*.9);return true;}
  if(hit>1.5){C+=T*wool(q,nM(q),d);return true;}gFoot=(all+1.)*px;if(hit>.5){C+=T*fish(q,nT(q),d);return true;}return false;
}
`,wp=`uniform vec2 uOff;uniform vec3 uEye;uniform mat3 uCam;uniform vec2 uRes,uJit;uniform float uFov,uFrame;out vec4 o;
bool side_(vec3 q,inout vec3 d,inout vec3 T,inout vec3 C,out vec3 p,bool far){p=q;vec3 n=nB(q);float g=glass(q,n,2.);if(n.y<-.7)g=.94;vec3 m=rip(q,n,.075);if(dot(m,d)<.01)m=n;C+=T*(1.-g)*rime(q,n,true,2.);T*=g;float F=1.;
 if(n.y<-.7){/* it lies on wet ice: hardly a mirror, one looks down into the dark */vec3 k=vec3(.004,.016,.026)+uSunC*(vec3(.10,.16,.19)*textureLod(tLake,posW(q).xz/6.+.05*toW(d).xz,1.).g+vec3(.030,.055,.062))*textureLod(tCau,posW(q).xz/5.4+.5,1.).rgb;F=.05+.75*pow(1.-abs(dot(m,d)),4.);C+=T*(1.-F)*k;T*=F;}
 else{vec3 r=refract(d,-m,1.31);if(dot(r,r)>.01){float c=dot(r,m);F=.018+.98*pow(1.-c,5.);vec3 w=toW(r),h=posW(q),k=far?(w.y>0.?pano(w,1.):pond(h+w*(h.y/-w.y),w)):out_(h,w);C+=T*(1.-F)*min(k,vec3(14.));}T*=F;}
 d=reflect(d,m);p=q-n*.0025;return max(T.x,max(T.y,T.z))<.03;}
void main(){vec2 s=(gl_FragCoord.xy*2.-.5+uOff+uJit-.5*uRes)/uRes.y*2.*uFov;vec3 rd=normalize(uCam*vec3(s,-1.)),ro=posL(uEye),d=toL(rd);float px=4.*uFov/uRes.y,jit=fract(52.9829189*fract(dot(gl_FragCoord.xy+uFrame*5.588,vec2(.06711056,.00583715))));Skin k;o=vec4(0);if(!skin(ro,d,px,k)||veil(k)>.93)return;d=refract(d,k.m,1./1.31);vec3 p=k.p-k.n*.002,q=p+d*wall(p,d),T=vec3(1),c=vec3(0);float all=length(q-p);if(!side_(q,d,T,c,p,false)&&!seg(p,d,T,c,all,px,jit,q)&&!side_(q,d,T,c,p,true))c+=T*(dim(p,-d)*.5+lit(p,vec3(0),true)*.12);o=vec4(min(max(c,0.),vec3(40.)),1.);}`;var Tp=Mh(0)+`uniform sampler2D tRest,tFull;uniform vec2 uOff,uHalf;uniform float uFull;vec4 block(vec3 ro,vec3 rd,vec2 uv,float px,float jit,out float dist){dist=1e5;Skin s;if(!skin(ro,rd,px,s))return vec4(0);dist=s.t;vec3 p=s.p,n=s.n,mm=s.m;float g=s.g,lo=s.lo,snow=sm(.6,.9,n.y),cover=veil(s),c=max(-dot(mm,rd),0.),F=.018+.982*pow(1.-c,5.);vec3 in_=vec3(0);
 if(cover<=.93){vec3 T=vec3(1),q;float all=0.;if(!seg(p-n*.002,refract(rd,mm,1./1.31),T,in_,all,px,jit,q)){vec4 r=uFull>.5?texelFetch(tFull,ivec2(gl_FragCoord.xy),0):textureLod(tRest,((gl_FragCoord.xy-.5-uOff)*.5+.5)/uHalf,0.);in_+=T*(r.a>.02?r.rgb/r.a:dim(q,-rd));}}
 vec3 wr=toW(reflect(rd,mm)),h=posW(p),re=wr.y>0.?pano(wr,0.)+sunIn(wr)*sunAt(h):pond(h+wr*(h.y/-wr.y),wr),cl=mix(in_,min(re,vec3(30.)),F);
 vec3 f=rime(p,n,false,lo);/* frost lets a little through, and glows where the sun is behind it */vec3 gl=lit(p-n*.01,vec3(0),true)*vec3(.20,.42,.50);f=mix(f+gl*.55,f+gl*.25,snow);vec2 u=flat_(p,n);float sp=h21(floor(u*1100.)+floor(rd.xy*40.));f+=uSunC*step(.9972,sp)*max(dot(n,uSl),0.)*sunAt(h)*sm(4.,1.5,s.t)*1.6;vec3 col=mix(cl,f,cover),an=abs(n);
 /* a corner is where light collects */float ed=sm(.95,.70,max(an.x,max(an.y,an.z)));col+=ed*(lit(p-n*.012,vec3(0),true)*vec3(.16,.24,.26)+dim(p,vec3(0,1,0))*.14);return vec4(col,1.);}
`,fc=i=>`const vec3 TROUT_AT=vec3(${i.trout.at.map(t=>t.toFixed(4))});const float TROUT_S=${i.trout.s.toFixed(4)};const vec3 MITT_AT=vec3(${i.mitt.at.map(t=>t.toFixed(4))});const float MITT_S=${i.mitt.s.toFixed(4)};
`;var Ap=Ie+`uniform sampler2D tA,tB;uniform vec2 uRes;uniform float uSoft;out vec4 o;vec3 tone(vec3 c){c*=.90;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.16),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 at(vec2 p){return tone(texture(tA,p/uRes).rgb);}float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 p=gl_FragCoord.xy;vec3 m=at(p);vec3 c=m;if(uSoft>.5){float a=lu(at(p+vec2(-1,-1))),b=lu(at(p+vec2(1,-1))),d=lu(at(p+vec2(-1,1))),e=lu(at(p+vec2(1,1))),k=lu(m),lo=min(k,min(min(a,b),min(d,e))),hi=max(k,max(max(a,b),max(d,e)));if(hi-lo>.05){vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float r=max((a+b+d+e)*.03125,.0078),q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.);vec3 A=.5*(at(p+g*(1./3.-.5))+at(p+g*(2./3.-.5))),B=A*.5+.25*(at(p-g*.5)+at(p+g*.5));float l=lu(B);c=l<lo||l>hi?A:B;}}
 vec3 gl=texture(tB,p/uRes).rgb;c=1.-(1.-c)*(1.-clamp(gl*.55,0.,1.));vec2 v=p/uRes-.5;c*=1.-.28*dot(v,v);c+=(h21(p)-.5)/255.;o=vec4(c,1.);}`,Ep=Ie+"uniform sampler2D tA;uniform vec2 uStep,uRes;uniform float uCut;out vec4 o;void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 s=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);vec3 c=textureLod(tA,u+uStep*float(i),0.).rgb;if(uCut>0.)c=min(max(c-uCut,0.)*.35,vec3(1.5));s+=c*k;w+=k;}o=vec4(s/w,1.);}",Rp=i=>Ie+fc(i)+Hn+`uniform float uZ;out vec4 o;void main(){vec3 u=vec3(gl_FragCoord.xy/vec2(72.,32.),uZ),p=clamp(mix(uLo0,uHi0,u),uLo+.004,uHi-.004);vec3 s=vec3(0);float w=0.;for(int i=0;i<3;i++){vec3 L=i==0?uL0:i==1?uL1:uL2;float T=i==0?uLT.x:i==1?uLT.y:uLT.z;vec3 M=max((uLo-p)/L,(uHi-p)/L);float t=i==0?M.x:i==1?M.y:M.z,t1=min(M.x,min(M.y,M.z));vec3 q=p+L*t,fn=i==0?vec3(sign(uSl.x),0,0):i==1?vec3(0,1,0):vec3(0,0,sign(uSl.z));float in_=sm(.045,.0,t-t1);vec3 qc=clamp(q,uLo,uHi);float g=glass(qc,fn,3.);if(i==1)g*=.30;float v=sunAt(posW(qc));/* what stands in the way: the trout */float d=0.;for(int k=0;k<10;k++){vec3 z=((p+L*t*(float(k)+.7)*.1-TROUT_AT)/TROUT_S-vec3(-1.95,-.68,-.42))/vec3(4.20,1.36,1.28);if(k>0&&all(greaterThan(z,vec3(0)))&&all(lessThan(z,vec3(1))))d=max(d,sm(.62,.40,textureLod(tTrout,z,0.).r));}float k=T*v*g*in_*(1.-.6*d);if(i==0)s.x=k;else if(i==1)s.y=k;else s.z=k;
 /* frost sends it everywhere: seen from here the side is a lamp */float nl=max(dot(fn,uSl),0.);for(int a=0;a<9;a++){vec2 e=(vec2(a%3,a/3)-1.)*.33+.5;vec3 r=mix(uLo,uHi,vec3(e.x,e.y,e.x));if(i==0)r=vec3(fn.x>0.?uHi.x:uLo.x,mix(uLo.y,uHi.y,e.y),mix(uLo.z,uHi.z,e.x));else if(i==1)r=vec3(mix(uLo.x,uHi.x,e.x),uHi.y,mix(uLo.z,uHi.z,e.y));else r=vec3(mix(uLo.x,uHi.x,e.x),mix(uLo.y,uHi.y,e.y),fn.z>0.?uHi.z:uLo.z);vec3 c=p-r;float f=(1.-glass(r,fn,4.))*sunAt(posW(r))*nl;w+=f*max(dot(-fn,normalize(c)),0.)*.045/(dot(c,c)+.10)*exp(-length(c)*.45);}}o=vec4(s,w);}`;var Yr=(i,t,e)=>{if(!i.includes(t))throw new Error("shade: not found: "+t.slice(0,60));return i.replace(t,()=>e)},Lp=i=>i.replace("u.y=min(u.y/.5,.998);","u.y=min(u.y/.5,.998);l=max(l,smoothstep(.835,.785,u.y)*4.6);if(u.x>.3775&&u.x<.4160&&u.y>.910)u.x-=.0385;"),wi=i=>(i=Lp(i),i=i.replace(/vec3 toW\(vec3 v\)\{[^}]*\}vec3 toL\(vec3 v\)\{[^}]*\}/,"uniform mat3 uM;uniform vec3 uP;vec3 toW(vec3 v){return uM*v;}vec3 toL(vec3 v){return v*uM;}").replace(/vec3 posW\(vec3 p\)\{[^}]*\}vec3 posL\(vec3 p\)\{[^}]*\}/,"vec3 posW(vec3 p){return uM*p+uP;}vec3 posL(vec3 p){return (p-uP)*uM;}"),i=i.replace(/vec4 fir\(vec3 p,vec3 d,float l\)\{[\s\S]*?return c;\}/,"vec4 fir(vec3 p,vec3 d,float l){return vec4(0);}"),Yr(i,"float sunAt(vec3 p){return 1.-fir(p,uSun,1.).a;}","uniform highp sampler2DShadow tSh;uniform mat4 uShM;uniform vec3 uShN;/** two maps side by side: a fine one round the block, a coarse one far off */vec3 shq(vec2 s){vec2 q=(s-uShN.xy)*uShN.z+.5,g=abs(q-.5);return max(g.x,g.y)<.485?vec3(q.x*.5,q.y,1.):vec3(s.x*.5+.5,s.y,0.);}float sunAt(vec3 p){vec4 c=uShM*vec4(p,1.);vec3 s=c.xyz*.5+.5;vec2 e=abs(s.xy-.5);if(max(e.x,e.y)>.49||s.z>1.)return 1.;vec3 u=shq(s.xy);vec2 w=u.z>.5?vec2(.00086,.00172):vec2(.0008,.0016);float k=0.;for(int i=0;i<4;i++)k+=textureLod(tSh,vec3(u.xy+(vec2(i&1,i>>1)-.5)*w,s.z-(u.z>.5?.0010:.0016)),0.);return mix(k*.25,1.,smoothstep(.40,.49,max(e.x,e.y)));}")),Ip="vec3 mist(vec3 d){float a=pow(max(dot(normalize(vec3(d.x,0,d.z)+1e-5),normalize(vec3(uSun.x,0,uSun.z))),0.),3.);return mix(vec3(.58,.66,.83),vec3(.98,.84,.72),a*.85);}",bh=Ip+"vec3 air(vec3 c,vec3 p){vec3 d=p-uEye;float t=length(d);d/=t;vec3 m=mix(pano(vec3(d.x,max(d.y,.0)*.4+.012,d.z),3.),mist(d),sm(5.,16.,uEye.y));return mix(m,c,exp(-t*.0030));}",Iy="in vec3 position;uniform mat4 projectionMatrix,viewMatrix;",wh={v:Iy+"in vec3 normal;in vec4 kind;out vec3 vP,vN;out vec4 vK;uniform mat4 modelMatrix;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;vK=kind;gl_Position=projectionMatrix*viewMatrix*p;}",f:()=>wi(Ie+Hn)+"uniform vec3 uEye;uniform sampler2D tTrk;uniform float uLen,uFoot0;uniform vec4 uFoot[12];in vec3 vP,vN;in vec4 vK;out vec4 o;"+bh+`
float shadeB(vec3 w,out float thick){thick=0.;vec3 p=posL(w),L=uSl;if(dot(p,p)>9.)return 1.;vec3 a=(uLo-.03-p)/L,b=(uHi+.03-p)/L,m=min(a,b),M=max(a,b);float t=max(max(m.x,m.y),max(m.z,0.)),e=min(M.x,min(M.y,M.z));if(e<=t)return 1.;thick=e-t;float k=1.;for(int i=0;i<9;i++){float d=sdB(p+L*t);k=min(k,d/(.012+.05*t));if(d<.001||t>e)break;t+=max(d,.006);}return sm(0.,1.,k);}
/** the lamp in the door of the ice house: inside everywhere, outside only what one sees through the door */uniform vec3 uHo,uHr,uHt;vec3 lamp(vec3 w,vec3 n,float soft){vec3 d=w-uHo,q=vec3(dot(d,uHr),d.y,dot(d,uHt)),L=vec3(0,4.0,1.8)-q;float r2=dot(L,L),v=1.;if(r2>1600.)return vec3(0);if(q.z<-.02){float k=1.8/(1.8-q.z);v=sm(3.5,3.0,abs(q.x*k))*sm(5.0,4.6,4.+(q.y-4.)*k);/* the two at the posts shine outwards */for(int i=0;i<2;i++){vec3 a=vec3(float(i)*6.84-3.42,3.55,-.62)-q;float s=dot(a,a);v+=(.10+.9*max(dot(vec3(dot(n,uHr),n.y,dot(n,uHt)),a)/sqrt(s),0.))*(r2+14.)/(s+5.)*.10;}}else if(abs(q.x)>5.56||q.y>10.4)v=0.;return vec3(1.,.47,.15)*v*(mix(max(dot(vec3(dot(n,uHr),n.y,dot(n,uHt)),L)/sqrt(r2),0.),.75,soft)*.88+.12)*96./(r2+15.);}
void main(){int k=int(mod(vK.x,20.)+.5);bool own=vK.x<19.&&(k==5||k==6||k==11||k==2&&vK.w>.5);vec3 ab=vec3(.8);float soft=.0;vec3 n=normalize(vN),V=normalize(uEye-vP);if(k<3&&dot(n,V)<0.&&k==0)n=-n;float far=length(uEye-vP),th,dv=shadeB(vP,th),v=sunAt(vP+n*.06);vec3 c;float l=log2(max(far*.0011*1024./3.,1.));
 if(k==0){float s=vK.y,u=vK.z,au=abs(u);vec3 dx=dFdx(vP),dy=dFdy(vP);float sx=dFdx(s),sy=dFdy(s),ux=dFdx(u),uy=dFdy(u),dt=ux*sy-uy*sx;dt=dt<0.?-1.:1.;vec3 eu=normalize((dx*sy-dy*sx)*dt+vec3(1e-7)),es=normalize((dy*ux-dx*uy)*dt+vec3(1e-7));float near_=exp(-far*.035);
  vec4 n1=textureLod(tLake,vec2(s*.047,u*.21),l*.8),n2=textureLod(tLake,vec2(s*.31,u*.62)+.3,l),n3=textureLod(tLake,vec2(s*.11,u*1.7)+.7,l);
  /* how far the snow lies up the side */float up=2.42+.95*(n1.r-.5)*2.+.35*(n2.r-.5),sn=sm(-.02,.26,up-au+.16*(n3.a-.5));
  vec3 al=vec3(.835,.87,.925),m=n;float wet=0.,shine=0.;
  if(sn<.995){float b=(u+20.)/.285,id=floor(b),e=abs(fract(b)-.5)*2.,h=h11(id*7.3),j=s/4.3+h*5.,jd=floor(j);h=h21(vec2(id,jd));vec4 gr=textureLod(tFrost,vec2(s*.16+h*7.,u*2.1),l*.6);float grain=gr.b*.6+.4*textureLod(tFrost,vec2(s*.55+h*3.,u*7.),l*.6).b,gap=max(sm(.90,.985,e),sm(.018,.004,min(fract(j),1.-fract(j))*4.3));vec3 c0=mix(vec3(.205,.148,.102),vec3(.385,.310,.232),h*.55+grain*.55)*(.72+.45*grain)*(1.-.72*gap*near_);/* above it snow only lies in the joints, and here and there a sheet has stayed */float sheet=sm(.555,.62,textureLod(tLake,vec2(s*.071,u*.10)+.55,l).r*.8+n2.a*.2),joint=sm(.70,.93,e)*sm(.34,.56,n2.r);sn=max(sn,max(sheet,max(joint*.92,.14*n2.a)));al=mix(c0,al,sn);wet=.18*(1.-sn);}
  /* trodden, and old tracks in it */float c1=.55*sin(s*.043)+.2,c2=-.45*sin(s*.031+2.),o1=sm(.99,.88,abs(u-c1)),o2=sm(.99,.88,abs(u-c2)),r1=(abs(u-c1)-1.02)/.09,r2=(abs(u-c2)-1.02)/.09;float ti=(n3.r-.5)*1.05*near_+(n1.a-.5)*.55;ti+=(r1*exp(-r1*r1)*sign(u-c1)+r2*exp(-r2*r2)*sign(u-c2))*.42*near_;al=mix(al,al*vec3(.90,.95,.985),max(o1,o2)*sn);
  vec4 tr=textureLod(tTrk,vec2(s/uLen,.5),0.);float x=u-tr.r,ax=abs(x),on_=tr.g*sm(1.0,.93,ax),e_=(ax-1.05)/.085;ti+=tr.g*e_*exp(-e_*e_)*sign(x)*1.25;float fine=textureLod(tFrost,vec2(s*.21,u*9.),l).b;al=mix(al,vec3(.44,.65,.79)*(.78+.40*fine),on_*.80);shine=max(on_,.25*max(o1,o2)*sn);
  /* what the tongs have scratched */float y=u-tr.b,wd=.014+.05*tr.a,sc=step(.02,tr.a)*sm(wd,wd*.4,abs(y))*sm(0.,.25,tr.a),z=(abs(y)-wd*1.25)/(wd*.5);al=mix(al,vec3(.42,.60,.76),sc*.75);ti+=min(tr.a,1.)*z*exp(-z*z)*sign(y)*.9*step(.02,tr.a);
  /* where boots have pushed */if(s<uFoot0+6.)for(int i=0;i<12;i++){vec4 f=uFoot[i];if(f.w<=0.)continue;vec2 q=vec2(u-f.y,s-f.x);if(abs(q.x)>.22||abs(q.y)>.8)continue;float L=.185+f.z;q.y+=f.z;float so=length(vec2(q.x/.078,(q.y-.05)/(L*.80))),he=length(vec2(q.x/.066,(q.y+L*.86)/.074));float k_=min(so,he),in_=sm(1.08,.86,k_),lug=sm(.3,.6,abs(fract(q.y*26.)-.5)*2.);al*=mix(vec3(1),vec3(.50,.60,.76),in_*f.w*(1.-.45*lug));m-=eu*(q.x/.062)*in_*.0;ti+=sm(.75,1.,k_)*sm(1.35,1.,k_)*sign(q.x)*.7*f.w;m+=es*sm(.75,1.,k_)*sm(1.35,1.,k_)*sign(q.y)*.45*f.w;}
  m=normalize(m-eu*ti*sm(0.,.3,sn)+es*((n3.a-.5)*.16+(n2.a-.5)*.30)*sn*(1.-.8*on_)*near_*1.5);
  float nl=max(dot(m,uSun),0.);vec3 gl=vec3(0);if(dv<.99){float q=textureLod(tThr,vP.xz*.9+vP.y*.4,1.).r*4.;gl=uSunC*v*(1.-dv)*exp(-SIG*th*1.3)*(.16+1.25*q)*.62;}vec3 sun=uSunC*v*dv;
  c=al*(sun*(nl*.56+.030)+gl*.70+amb(m)*.54);vec3 R=reflect(-V,normalize(mix(n,m,.45)+eu*(fine-.5)*.10*on_));float f=.03+.72*pow(1.-max(dot(n,V),0.),4.),w_=max(shine,wet);R.y=max(R.y,.01);c+=(pano(R,2.5)*(.35+.65*v)+uSunC*v*dv*(pow(max(dot(R,uSun),0.),70.)*1.5+.22*pow(max(dot(R,uSun),0.),12.)))*f*w_;
  c+=uSunC*v*dv*sn*(1.-on_)*step(.9978,h21(floor(vec2(s,u)*330.)))*sm(9.,2.,far)*1.2;ab=al;}
 else if(k==1){float gr=textureLod(tFrost,vec2(vK.y*.4,vK.z*3.),l*.7).b;c=mix(vec3(.225,.165,.115),vec3(.405,.335,.260),gr)*(.75+.4*vK.w);ab=c;c=c*(uSunC*v*max(dot(n,uSun),0.)*.92+amb(n)*.62);}
 else if(k==2){vec4 q=textureLod(tLake,vK.w>.5?vK.yz:vP.xz*.35,vK.w>.5?1.:l);vec3 m=normalize(n+vec3(q.a-.5,0,q.r-.5)*(vK.w>.5?1.1:.35));c=vec3(.85,.88,.93)*(vK.w>.5?.80+.34*q.r+.0*step(.985,h21(floor(vK.yz*900.))):1.)*(uSunC*v*(max(dot(m,uSun),0.)*.54+.045)+amb(m)*.55);}
 else if(k==5){float ph=vK.z*1.5+vK.y*76.,a=abs(sin(ph)),fb=textureLod(tFrost,vec2(vK.y*3.+vK.z*.3,vK.z*.8),l).b;vec3 T_=normalize(cross(n,vec3(.01,.02,1.))+1e-5);vec3 m=normalize(n+vec3(0,.55*cos(ph)*sign(sin(ph)),0));c=mix(vec3(.60,.40,.175),vec3(.93,.76,.45),fb)*(.30+.78*sqrt(a));c=mix(c,vec3(.62,.05,.04)*(.6+.5*a),vK.w);c=c*(uSunC*v*(max(dot(m,uSun),0.)*.72+.06)+amb(m)*.62)+c*uSunC*v*pow(max(dot(-V,uSun),0.),3.)*pow(1.-abs(dot(n,V)),2.)*.6;}
 else if(k==6){float g=textureLod(tFrost,vec2(vK.y*2.3,vK.z*.31),l).b,ru=sm(.52,.70,g+.12*sin(vK.y*40.));vec3 R=reflect(-V,normalize(n+vec3(g-.5,0.,.5-g)*.25));R.y=max(R.y,.02);vec3 F_=mix(vec3(.150,.152,.160),vec3(.120,.078,.056),ru);c=F_*(pano(R,3.5)*.8+uSunC*v*(pow(max(dot(R,uSun),0.),mix(60.,9.,ru))*mix(2.4,.4,ru)))+mix(vec3(.050,.050,.054),vec3(.135,.070,.042),ru)*(uSunC*v*max(dot(n,uSun),0.)+amb(n)*.8);c=mix(c,vec3(.75,.80,.88)*(uSunC*v*max(dot(n,uSun),0.)*.6+amb(n)*.5),vK.w);}
 else if(k==7){/* boards that were painted red, long ago; where the rain runs the paint has gone */float g=textureLod(tFrost,vec2(vK.y*.16,vK.z*2.6),l*.7).b,g2=textureLod(tLake,vec2(vK.y*.09+vK.w*3.,vK.z*.7+vK.w),l*.7).r,w=sm(.50,.72,g*.55+g2*.55+.10*vK.w);ab=mix(vec3(.40,.060,.034)*(.62+.62*g)*(.78+.40*vK.w),vec3(.235,.175,.135)*(.7+.6*g),w*.85);c=ab*(uSunC*v*max(dot(n,uSun),0.)*.95+amb(n)*.70);}
 else if(k==8){/* ice in stacks: white where the saw went, blue below, and the lamp goes right through */vec2 q=vK.yz;float g=textureLod(tLake,q*.8+vK.w*5.,1.).r,h=textureLod(tFrost,q*.45+vK.w*3.,1.).b;ab=mix(vec3(.075,.30,.46),vec3(.42,.68,.80),sm(.44,.66,g*.6+h*.4)*.75)*(.62+.55*vK.w);soft=.75;float f=.04+.5*pow(1.-abs(dot(n,V)),4.);c=ab*(uSunC*v*(max(dot(n,uSun),0.)*.6+.10)+amb(n)*.62)+pano(reflect(-V,n)*vec3(1,sign(reflect(-V,n).y),1),3.)*f*.5;}
 else if(k==9){float g=textureLod(tFrost,vP.xz*.9,l).b;ab=vec3(.60,.38,.17)*(.65+.6*g);c=ab*(uSunC*v*max(dot(n,uSun),0.)+amb(n)*.5);}
 else if(k==10){ab=vec3(0);c=vK.w<.21&&vK.w>.19?vec3(1.75,.84,.27)*(.75+.4*textureLod(tFrost,vP.xy*.7,2.).b):vec3(4.2,2.3,.85);}
 else if(k==11){float g=textureLod(tFrost,vec2(vK.y*3.1,vK.z*.33),1.).b;/* worn bright in the middle, dark at the ends */float m=sm(.0,.022,vK.y)*sm(.105,.080,vK.y);ab=mix(vec3(.20,.085,.032),vec3(.62,.36,.15),m*.75+.25*g)*(.70+.5*g);vec3 R=reflect(-V,n);c=ab*(uSunC*v*(max(dot(n,uSun),0.)*.85+.06)+amb(n)*.80)+uSunC*v*pow(max(dot(R,uSun),0.),30.)*.16*m;}
 else if(k==3){vec4 q=textureLod(tLake,vP.xz*.045,l),q2=textureLod(tLake,vP.xz*.23+.3,l);vec3 m=normalize(n+vec3(q.r-.5,0,q.b*.2+q.a-.5)*.45+vec3(q2.a-.5,0,q2.r-.5)*.38);float road=vK.y;float rut=road*sm(.16,.05,abs(abs(vK.z)-.85)-.02);c=vec3(.89,.915,.965);c=mix(c,vec3(.42,.34,.28),rut*.75);c*=.93+.10*q2.r;float vv=v;c=c*(uSunC*vv*(max(dot(m,uSun),0.)*.55+.03)+amb(m)*.53);c+=uSunC*v*step(.998,h21(floor(vP.xz*60.)))*sm(24.,5.,far)*.8;}
 else{vec4 q=textureLod(tLake,vP.xz*.016,l),q2=textureLod(tLake,vP.xz*.09+.4,l);float fl=sm(.53,.56,q.r*.72+q2.r*.34);vec3 m=normalize(vec3((q2.a-.5)*.05,1.,(q2.r-.5)*.05));vec3 R=reflect(-V,m);R.y=abs(R.y);float f=.03+.97*pow(1.-max(dot(m,V),0.),5.);c=mix(vec3(.008,.028,.040),pano(R,1.5)+uSunC*pow(max(dot(R,uSun),0.),160.)*3.,f);vec3 fc=vec3(.90,.93,.97)*(uSunC*v*(max(uSun.y,0.)*.62)+amb(vec3(0,1,0))*.56);c=mix(c,mix(vec3(.12,.34,.40),fc,sm(.545,.58,q.r*.72+q2.r*.34)),fl);}
 if(!own)c+=ab*lamp(vP,n,soft);/* the house stands out of the mist, so that one sees from afar where one is going */vec3 am=air(c,vP);if(k>=7&&k<=10)am=mix(am,c,.42);o=vec4(min(max(am,0.),vec3(30.)),own?2.:1.);}`},Th={v:"in vec3 position;in vec4 at,how;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 uFrom;uniform float uFlat;out vec2 vU;flat out vec3 vQ;out vec3 vP;out float vH;void main(){vec3 d=uFlat>.5?uFrom:uFrom-at.xyz;float r=length(d.xz);vec2 h=d.xz/max(r,.01);float W=at.w*.72;vec3 p=at.xyz+vec3(h.y,0,-h.x)*position.x*W+vec3(0,position.y*at.w,0);float a=atan(h.x,h.y)/6.2831853*8.+8.;vQ=vec3(mod(floor(a),8.),fract(a),how.x);vU=vec2(position.x+.5,position.y);vH=how.y;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(uFlat<.5&&r>430.)gl_Position=vec4(3,3,3,1);}",f:i=>wi(Ie+Hn)+"uniform sampler2D tTree;uniform vec3 uEye;in vec2 vU;flat in vec3 vQ;in vec3 vP;in float vH;out vec4 o;"+bh+`vec4 pic(float i){vec2 u=(vec2(mod(i,8.),vQ.z)+vec2(clamp(vU.x,.006,.994),clamp(vU.y,.004,.996)))/vec2(8.,4.);return texture(tTree,u);}void main(){vec4 c=mix(pic(vQ.x),pic(vQ.x+1.),smoothstep(.2,.8,vQ.y));if(c.a<.42)discard;${i?"o=vec4(1);":"vec3 k=c.rgb/c.a;k=k*k*4.;k*=vH*mix(.62,1.,sunAt(vP+uSun*2.));o=vec4(air(k,vP),1.);"}}`},Ah={v:"in vec3 position,normal;in vec4 at,how;uniform mat4 projectionMatrix,viewMatrix;out vec3 vP,vN;out float vY;void main(){vec3 p=at.xyz+vec3(position.x*how.x,position.y*at.w,position.z*how.x)*how.y;vP=p;vN=normal;vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",f:()=>wi(Ie+Hn)+"uniform vec3 uEye;in vec3 vP,vN;in float vY;out vec4 o;"+bh+"void main(){vec3 V=normalize(uEye-vP),n=normalize(vN+vec3(0,.25*sin(vP.y*90.),0));float f=.05+.95*pow(1.-max(dot(n,V),0.),3.);vec3 R=reflect(-V,n),B=refract(-V,n,.76);B.y=abs(B.y)*.7+.05;R.y=abs(R.y);float v=sunAt(vP);vec3 c=mix(pano(B,2.)*vec3(.55,.86,.95),pano(R,1.)*1.1,f)+uSunC*v*(pow(max(dot(R,uSun),0.),60.)*2.5+.16*pow(max(dot(-V,uSun),0.),3.)*vec3(.6,.95,1.));o=vec4(air(c,vP),1.);}"},Eh={v:`precision highp float;precision highp int;in vec3 position;in vec4 at,how;in float kind;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 uVel,uEye,uP;uniform mat3 uM;uniform float uPix,uT;uniform highp sampler2DShadow tSh;uniform mat4 uShM;uniform vec3 uShN;/** two maps side by side: a fine one round the block, a coarse one far off */vec3 shq(vec2 s){vec2 q=(s-uShN.xy)*uShN.z+.5,g=abs(q-.5);return max(g.x,g.y)<.485?vec3(q.x*.5,q.y,1.):vec3(s.x*.5+.5,s.y,0.);}out vec2 vU;flat out vec4 vK;flat out vec2 vD;out float vZ;out vec3 vL;flat out vec3 vE;
float sun1(vec3 p){vec4 s=uShM*vec4(p,1.);vec3 h=s.xyz*.5+.5;return max(abs(h.x-.5),abs(h.y-.5))>.49?1.:textureLod(tSh,vec3(shq(h.xy).xy,h.z-.0012),0.);}
void main(){vec4 c=viewMatrix*vec4(at.xyz,1.);vZ=-c.z;vec3 w=mat3(viewMatrix)*(how.xyz-uVel);vec2 d=w.xy;float sp=length(d);d=sp>.01?d/sp:vec2(1,0);bool pw=kind>.5&&kind<1.5;float a=pw?at.w:max(at.w*(.25+.75*smoothstep(.3,2.2,vZ)),vZ*uPix*.62),st=kind<.5?1.+min(sp*.0062/max(a,.003),6.):pw?1.5+min(sp*.11,1.5)*how.w:1.;vec2 q=d*position.x*st+vec2(-d.y,d.x)*position.y;c.xy+=q*a*2.;vU=position.xy*2.;vD=pw?vec2(st,0):d;float r=fract(kind)*2.2,v;if(pw){v=0.;vec3 X=normalize(cross(vec3(0,1,0),vec3(.62,.3,-.7)));for(int i=0;i<4;i++)v+=.25*sun1(at.xyz+(X*(float(i&1)-.5)+vec3(0,float(i>>1)-.5,0))*at.w*1.1);}else v=sun1(at.xyz);float gl=1.;if(kind>1.5){gl=pow(abs(sin(uT*(7.+13.*r)+r*50.)),14.)*v;v=6.;}
vK=vec4(kind,how.w*(kind<.5?1./sqrt(st):pw?mix(.55,1.,smoothstep(.06,.26,at.w)):gl),v,r);vE=(uEye-uP)*uM;vL=(c.xyz*mat3(viewMatrix)+uEye-uP)*uM;gl_Position=pw&&vZ<.3?vec4(3,3,3,1):projectionMatrix*c;}`,f:Ie+`uniform vec3 uSunC,uSunV,uLo,uHi;uniform sampler2D tDepth,tLake;uniform vec2 uRes,uNF;in vec2 vU;flat in vec4 vK;flat in vec2 vD;in float vZ;in vec3 vL;flat in vec3 vE;out vec4 o;void main(){float r=length(vU);if(r>1.)discard;vec3 am=vec3(.36,.46,.66);if(vK.x<.5||vK.x>1.5){float z=sqrt(1.-r*r);vec3 n=vec3(vD*vU.x+vec2(-vD.y,vD.x)*vU.y,z);float l=max(dot(n,uSunV),0.),b=pow(1.-z,2.)*.5+.16;o=vec4(vec3(.90,.93,.97)*(uSunC*vK.z*(l*.42+b*.6)+am*(1.02+.22*n.y)),sm(1.,.6,r)*vK.y);}
 else{vec2 of=vec2(vK.w*5.3,vK.w*9.1),q=vec2(vU.x*vD.x,vU.y);float n=textureLod(tLake,q*vec2(.075,.17)+of,0.).r*.45+textureLod(tLake,q*vec2(.17,.52)+of.yx,0.).r*.55-.5,g=h21(floor(gl_FragCoord.xy)+floor(vK.w*99.))-.5,a=sm(.0,.95,(1.-r*r)*1.10-(1.-vK.y)*.62-.20+n*3.1+g*.22)*sm(1.,.5,r)*vK.y*.62;
  float zs=textureLod(tDepth,gl_FragCoord.xy/uRes,0.).r;zs=uNF.x*uNF.y/(uNF.y-zs*(uNF.y-uNF.x));a*=sm(.0,.30,zs-vZ)*sm(.8,3.2,vZ);
  vec3 d=vL-vE,t0=(uLo-vE)/d,t1=(uHi-vE)/d,lo=min(t0,t1),hi=max(t0,t1);float tn=max(max(lo.x,lo.y),lo.z),tf=min(min(hi.x,hi.y),hi.z);if(tn<tf&&tn>0.)a*=sm(0.,.26,(tn-1.)*length(d));/* never a curtain before the block: one sees through to the trout */vec3 hf=(uHi-uLo)*vec3(.62,.75,.62),oc=(vE-.5*(uLo+uHi))/hf,e=d/hf;float ts=-dot(oc,e)/dot(e,e);if(ts>1.)a*=mix(.025,1.,sm(.72,1.75,length(oc+e*ts)));if(a<.004)discard;
  float lit=clamp(.66+.34*dot(vU,normalize(uSunV.xy+1e-4))+n*1.5,.10,1.25),thru=1.+2.6*pow(max(-uSunV.z,0.),2.)*exp(-a*6.);o=vec4(vec3(.93,.95,.98)*(uSunC*(.12+.88*vK.z)*lit*.40*thru+am*(.92+.20*lit)),a);}}`},Rh={v:"in vec3 position;in vec4 at,how;in float kind;uniform mat4 projectionMatrix,viewMatrix;out vec2 vU;flat out float vA;void main(){vec4 c=viewMatrix*vec4(at.xyz,1.);c.xy+=position.xy*at.w*2.;vU=position.xy*2.;vA=how.w;gl_Position=kind>.5&&kind<1.5?projectionMatrix*c:vec4(3,3,3,1);}",f:"precision highp float;in vec2 vU;flat in float vA;out vec4 o;void main(){float r=dot(vU,vU);if((1.-r)*vA*.27<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;o=vec4(1);}"},Pp=`uniform sampler2D tBack,tDepth;uniform mat4 uPV,uPV0,uIPV;
vec3 out_(vec3 p,vec3 d){vec3 w=p+d*3.4;vec4 c=uPV*vec4(w,1.);vec2 u=c.xy/max(c.w,.01)*.5+.5;vec2 e=abs(u-.5);float k=c.w>.3?sm(.5,.42,max(e.x,e.y)):0.;vec3 a=d.y>-.05?pano(vec3(d.x,max(d.y,.01),d.z),1.5):vec3(.62,.71,.84)*(uSunC*.16+.34);if(k>0.)a=mix(a,textureLod(tBack,u,1.6).rgb,k);return a+(d.y>0.?sunIn(d)*sunAt(p):vec3(0));}
vec3 pond(vec3 p,vec3 d){return out_(p-d*.001,d);}
vec3 timb(vec3 q,vec3 d){vec3 w=posW(q);float g=textureLod(tLake,w.xz*.31,2.).r;return mix(vec3(.46,.62,.74),vec3(.74,.84,.90),g)*(uSunC*.15+amb(vec3(0,1,0))*.46);}
`,Dp=i=>{if(/lake\(/.test(i))throw new Error("shade: the lake is still in it");return i},Fp=(i,t,e)=>{if(!t.test(i))throw new Error("shade: not found "+t);return i.replace(t,()=>e)},Py=i=>"float gFish=0.;"+Yr(Yr(Yr(i,"if(hit>3.2){","if(hit>3.2||hit>.5&&hit<1.5)gFish=dot(T,vec3(.2,.6,.2));if(hit>3.2){"),"vec3 col=mix(cl,f,cover)","gFish*=(1.-F)*(1.-cover);vec3 col=mix(cl,f,cover)"),"in_=vec3(0);","in_=vec3(0);gFish=0.;"),Np=()=>wi(Ie+Hn)+"out vec4 o;void main(){int a=int(gl_FragCoord.x),i=int(gl_FragCoord.y);vec3 fn=i==0?vec3(sign(uSl.x),0,0):i==1?vec3(0,1,0):vec3(0,0,sign(uSl.z));vec2 e=(vec2(a%3,a/3)-1.)*.33+.5;vec3 r;if(i==0)r=vec3(fn.x>0.?uHi.x:uLo.x,mix(uLo.y,uHi.y,e.y),mix(uLo.z,uHi.z,e.x));else if(i==1)r=vec3(mix(uLo.x,uHi.x,e.x),uHi.y,mix(uLo.z,uHi.z,e.y));else r=vec3(mix(uLo.x,uHi.x,e.x),mix(uLo.y,uHi.y,e.y),fn.z>0.?uHi.z:uLo.z);o=vec4((1.-glass(r,fn,4.))*sunAt(posW(r)));}",Up=i=>Yr(Yr(i,"(1.-glass(r,fn,4.))*sunAt(posW(r))*nl","texelFetch(tLamp,ivec2(a,i),0).r*nl"),"uniform float uZ;","uniform float uZ;uniform highp sampler2D tLamp;"),Op=i=>Dp(wi(Ie+fc(i)+Hn+Pp+Sh+Mh(1)+Fp(wp,/vec3 k=vec3\(\.004,\.016,\.026\)[\s\S]*?;F=\.05\+/,"vec3 k=timb(q,d);F=.05+"))),Bp=i=>Dp(wi(Ie+fc(i)+Hn+Pp+Sh+Py(Fp(Tp,/pond\(h\+wr\*\(h\.y\/-wr\.y\),wr\)/,"pond(h,wr)")))+`uniform vec3 uEye;uniform mat3 uCam;uniform vec2 uRes;uniform float uFov,uFrame,uShut;out vec4 o;void main(){vec2 uv=gl_FragCoord.xy/uRes,s=(gl_FragCoord.xy-.5*uRes)/uRes.y*2.*uFov;vec3 rd=normalize(uCam*vec3(s,-1.)),ro=uEye;float px=2.*uFov/uRes.y,jit=fract(52.9829189*fract(dot(gl_FragCoord.xy+uFrame*5.588,vec2(.06711056,.00583715))));float z=textureLod(tDepth,uv,0.).r;vec4 w=uIPV*vec4(uv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 p0=uPV0*vec4(w.xyz,1.);vec2 ve=p0.w>.1?(uv-(p0.xy/p0.w*.5+.5))*uShut:vec2(0);float m=length(ve);if(m>.055)ve*=.055/m;
 float D=length(w.xyz-ro),t;float own=step(1.5,textureLod(tBack,uv,0.).a);vec4 b=block(posL(ro),toL(rd),uv,px,jit,t);vec3 c;if(b.a>.5&&t<D+(own>.5?-.003:.05)){c=b.rgb;vec4 k=uPV*vec4(ro+rd*t,1.);z=k.z/k.w*.5+.5;}else if(own>.5)c=textureLod(tBack,uv,0.).rgb;else{c=vec3(0);float w_=0.;for(int i=0;i<7;i++){vec4 q=textureLod(tBack,uv-ve*((float(i)+jit)/7.-.5),0.);float k=q.a>1.5?.02:1.;c+=q.rgb*k;w_+=k;}c/=w_;}gl_FragDepth=z;o=vec4(min(max(c,0.),vec3(40.)),b.a>.5&&t<D+(own>.5?-.003:.05)?gFish:0.);}`),zp="precision highp float;uniform sampler2D tA;uniform vec2 uRes;out vec4 o;void main(){o=textureLod(tA,gl_FragCoord.xy/uRes,0.);}",kp="precision highp float;uniform sampler2D tA;out vec4 o;void main(){o=vec4(textureLod(tA,gl_FragCoord.xy/vec2(240.,135.),0.).a);}",Vp=Ie+Lp(Hn)+Ip+"uniform mat3 uCam;uniform vec2 uRes;uniform float uFov;uniform vec3 uEye;out vec4 o;void main(){vec2 s=(gl_FragCoord.xy-.5*uRes)/uRes.y*2.*uFov;vec3 d=normalize(uCam*vec3(s,-1.)),c=pano(vec3(d.x,max(d.y,.004),d.z),0.);float hi=sm(5.,16.,uEye.y);c=mix(c,mist(d),hi*sm(.175,.040,d.y));o=vec4(c+sunIn(d),1.);}",Ch={v:"in vec3 position;in vec2 how;uniform mat4 projectionMatrix,viewMatrix;out vec2 vH;void main(){vH=how;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:"precision highp float;in vec2 vH;out vec4 o;void main(){float a=1.-abs(vH.x);o=vec4(.10,.17,.36,vH.y*a*a*(3.-2.*a));}"},Lh={v:"in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 uAt;out vec2 vU;out float vF;void main(){vec4 c=viewMatrix*vec4(uAt,1.);float d=-c.z;vU=position.xy;vF=d;c.xy+=position.xy*max(4.6,d*.022);gl_Position=projectionMatrix*c;}",f:"precision highp float;in vec2 vU;in float vF;out vec4 o;void main(){float r=length(vU);if(r>1.)discard;float k=pow(1.-r,2.4)*mix(.16,1.15,smoothstep(25.,260.,vF))+pow(max(1.-r*3.2,0.),2.)*2.2*smoothstep(60.,320.,vF);o=vec4(vec3(1.,.50,.17)*k,1.);}"};var Fy={air:12,wind:2,damp:9,sun:650,rad:4,under:6},$o=class{constructor(){this.lo=[-.95,-.37,-.55],this.hi=[.95,.37,.55],this.lo0=[...this.lo],this.hi0=[...this.hi],this.t=0,this.rate=0,this.gone=0,this.first=this.kg}get size(){return[0,1,2].map(t=>this.hi[t]-this.lo[t])}get kg(){let[t,e,n]=this.size;return t*e*n*917*.95}get deep(){let t=0;for(let e=0;e<3;e++)t+=this.hi0[e]-this.hi[e]+this.lo[e]-this.lo0[e];return t/6}get round(){return Math.min(.02+1.9*this.deep,.46*Math.min(...this.size))}get wave(){return Math.min(.1*this.deep,.011)}step(t,e,n=Fy){let s=6+4*n.wind,r=s*n.air+1.5*s*(n.damp-6.1)+4.9*n.rad,o=this.kg;for(let a=0;a<3;a++)for(let c of[1,-1]){let u=(a===1&&c<0?s*n.under*.8:r+n.sun*.55*Math.max(0,c*e[a]))/(917*334e3)*t;c>0?this.hi[a]-=u:this.lo[a]+=u}for(let a=0;a<3;a++)if(this.hi[a]-this.lo[a]<.06){let c=(this.hi[a]+this.lo[a])/2;this.hi[a]=c+.03,this.lo[a]=c-.03}this.t+=t,this.rate=(o-this.kg)/t,this.gone=this.first-this.kg}};var Ti=(i,t,e)=>new k(i,t,e),er=9.81,nr=(i,t,e)=>Math.max(t,Math.min(e,i)),Wi=(i,t,e)=>(e=nr((e-i)/(t-i),0,1),e*e*(3-2*e)),Ny=[[0,64.3,16],[0,64.2,2],[0,64,-12],[0,60.2,-32],[-6,51.2,-62],[-34,47.4,-98],[-57,44,-140],[-46,41,-186],[-6,37,-214],[34,33.2,-246],[52,29.4,-290],[42,26.6,-330],[33,25.6,-350],[26,25.5,-364],[17,21.6,-384],[6,17.4,-408],[-16,14,-440],[-50,11,-468],[-66,8.2,-508],[-42,5.6,-550],[2,3.4,-572],[40,2,-602],[50,1.5,-642],[50,1.4,-672],[50,1.4,-706]],un=.5,mc=1.35,Zr=1.75,Yi=3.45,gc=new zi(Ny.map(i=>Ti(...i)),!1,"centripetal");gc.arcLengthDivisions=4e3;var Uy=gc.getLength(),_n=Math.floor(Uy/un),He=[];for(let i=0;i<=_n;i++){let t=i/_n;He.push({p:gc.getPointAt(t),t:gc.getTangentAt(t)})}var Oy=[[128,1.25,4.6],[246,1.45,4.7],[330,1.4,4.7],[596,1.45,4.7],[676,1.35,4.6]];for(let i=0;i<=_n;i++){let t=i*un;for(let[e,n,s]of Oy)He[i].p.y+=n*Math.exp(-(((t-e)/s)**2))}for(let i=0;i<=_n;i++)He[i].t=He[Math.min(i+1,_n)].p.clone().sub(He[Math.max(i-1,0)].p).normalize();for(let i=0;i<=_n;i++){let t=Math.max(i-4,0),e=Math.min(i+4,_n);He[i].k=He[e].t.clone().sub(He[t].t).multiplyScalar(1/((e-t)*un))}{let i=He.map(t=>{let e=t.t.clone().cross(Ti(0,1,0)).normalize();return nr(t.k.dot(e)*13*13/er*.42,-.42,.42)});for(let t=0;t<=_n;t++){let e=0,n=0;for(let c=-16;c<=16;c++){let l=1-Math.abs(c)/17;e+=i[nr(t+c,0,_n)]*l,n+=l}let s=e/n,r=He[t],o=r.t.clone().cross(Ti(0,1,0)).normalize(),a=o.clone().cross(r.t).normalize();r.r=o.clone().multiplyScalar(Math.cos(s)).addScaledVector(a,-Math.sin(s)),r.u=a.multiplyScalar(Math.cos(s)).addScaledVector(o,Math.sin(s))}}var xc=i=>{let t=0,e=1e9;return He.forEach((n,s)=>{let r=Math.abs(n.p.z-i);r<e&&(e=r,t=s)}),t*un},Qe=[xc(-364),xc(-383)],Xi=xc(-676),nw=xc(-7);function Ee(i,t={}){let e=nr(i/un,0,_n-1e-4),n=e|0,s=e-n,r=He[n],o=He[n+1];for(let a of["p","t","r","u","k"])(t[a]||=Ti()).copy(r[a]).lerp(o[a],s);return t}function Ai(i){let t=Math.max(Math.abs(i)-mc,0),e=t/Zr,n=Math.sign(i);return{x:t?n*(mc+Zr*Math.sin(e)):i,y:Zr*(1-Math.cos(e)),a:e*n}}function Zi(i,t,e){let n=Ee(t,e.f||={}),s=i.x-n.p.x,r=i.y-n.p.y,o=i.z-n.p.z,a=s*n.t.x+r*n.t.y+o*n.t.z;e.s=nr(t+a,0,(_n-1)*un);let c=s*n.r.x+r*n.r.y+o*n.r.z,l=s*n.u.x+r*n.u.y+o*n.u.z,u=Math.abs(c)-mc;e.x=c,e.y=l,e.over=l<1.16&&!(e.s>Qe[0]&&e.s<Qe[1]);let h=0;if(u<=0)e.d=l;else{let x=l-Zr,v=Math.hypot(u,x)||1e-6;e.d=Zr-v,h=Math.atan2(u,-x)*Math.sign(c)}let d=Math.cos(h),p=Math.sin(h);return e.u=u<=0?c:Math.sign(c)*(mc+Math.abs(h)*Zr),(e.n||=Ti()).copy(n.u).multiplyScalar(d).addScaledVector(n.r,-p),e}var Kr=He.findIndex((i,t)=>t*un>12&&-i.t.y>.055)*un,qi=Kr-4.7,By=.74,Gp=(()=>{let i=Ee(qi-3.45),t=i.p.y+1.68,e=Kr,n=-9;for(let s=qi+1;s<qi+24;s+=.25){let r=Ee(s).p,o=(r.y-t)/Math.hypot(r.x-i.p.x,r.z-i.p.z);o>n&&(n=o,e=s)}return e})(),vc=class{constructor(){this.reset()}reset(){Object.assign(this,{s:qi,v:0,u:0,w:0,turn:.1,spin:0,h:0,vh:0,on:!1,done:0,brake:0,steer:0,top:0,fall:6,gap:!1,last:0,beat:0,push:0,nod:0,heaves:0,slip:0,press:1,ro:0,rv:0,pi:0,pv:0,away:0,air:0}),this.f=Ee(this.s),this.pos=Ti(),this.X=Ti(),this.Y=Ti(),this.Z=Ti(),this.say=[],this.place()}rock(t){for(let[e,n,s,r]of[["ro","rv",5.4,.5],["pi","pv",8.5,.42]]){let o=this[e];if(!o&&!this[n])continue;this[n]-=Math.sign(o||this[n])*s*t;let a=o+this[n]*t;if(o&&o*a<=0){let c=Math.abs(this[n]);c>.22?(this.say.push(["clunk",c]),this[n]*=r):(this[n]=0,a=0)}this[e]=nr(a,-.3,.3)}}step(t,e,n){let s=Ee(this.s,this.f),r=Ai(this.u),o=Math.cos(r.a),a=Math.sin(r.a),c=s.r.clone().multiplyScalar(o).addScaledVector(s.u,a);if(this.steer+=(e-this.steer)*(1-Math.exp(-t*7)),this.rock(t),!this.on){let l=nr((this.s-qi)/(Kr-qi),0,1);if(n&&!this.slip){this.beat||(this.heaves++,this.say.push(["heave",this.heaves])),this.beat+=t/By;let d=this.beat;this.push=d<.72?Math.sin(Math.PI*d/.72)**.8:0,this.heaves%4===3&&d>.34&&d<.72&&(this.slip=.46,this.push=0,this.beat=0,this.say.push(["slip",this.heaves])),d>=1&&(this.beat=0)}else this.push*=Math.exp(-t*14),this.slip?this.slip=Math.max(this.slip-t,0):this.beat=0;let u=this.push*(6.6+1.6*l);this.v<.01&&u<2.9-1.1*l?this.v=0:this.v=Math.max(this.v+(u-(2.5-1.2*l)-s.t.y*er*1.15-this.v*.7)*t,0),this.spin+=(this.push*(this.heaves%2?.1:-.1)-this.spin*3-(this.turn-.02)*1.2)*t,this.turn+=this.spin*t,this.s+=this.v*t,this.s>Kr&&(this.on=!0,this.away=1,this.say.push(["away",this.v])),this.place();return}if(this.away*=Math.exp(-t*.75),this.brake+=((n?1:0)-this.brake)*(1-Math.exp(-t*8)),this.done)this.done+=t,this.spin*=Math.exp(-t*1.6),this.turn+=this.spin*t;else{let l=this.v,u=Wi(Xi-40,Xi-4,this.s),h=this.h>.02,d=-s.t.y*er*1.22-(h?.05:.26)-.0036*l*l-(h?0:this.brake*4*(1-u)*Wi(3.5,9,l)*Math.min(this.press,1.6)+u*(1.2+l*.55));this.s>75&&l<9&&!u&&!n&&(d+=(9-l)*.55),this.s>Qe[0]-26&&this.s<Qe[1]&&l<13.5&&(d+=5),this.v=Math.max(l+d*t,u>.5?0:Math.min(1,l+t)),this.top=Math.max(this.top,this.v);let p=-er*c.y-l*l*s.k.dot(c)+this.steer*(h?2:9.5)*Wi(0,4,l);this.w+=p*t,this.w*=Math.exp(-t*(h?.1:1.15+this.brake)),this.u+=this.w*t;let x=Yi-.62;if(Math.abs(this.u)>x){let y=Math.sign(this.u);this.w*y>1.6&&(this.say.push(["hit",this.w*y,y]),this.spin-=y*this.w*y*.22,this.rv+=y*Math.min(this.w*y*.34,1.5)),this.u=y*x,this.w*=-.3}let v=this.s>Qe[0]&&this.s<Qe[1];if(v&&!this.gap){{let y=(Qe[1]-Qe[0]+1.5)/l;this.vh=6/y,this.fall=12/(y*y)}this.h=.03,this.air=0,this.spin+=this.steer?-this.steer*1.2:.7,this.say.push(["leap",l])}this.press=(er*s.u.y+l*l*s.k.dot(s.u))/er;let m=v||this.gap?this.fall:this.press*er;this.gap=v,v||this.h>0||m<0?(this.h<=0&&!v&&(this.air=0,this.say.push(["light",l])),this.air+=t,this.vh-=m*t,this.h+=this.vh*t,this.h<=0&&(v?(this.h=.02,this.vh=Math.max(this.vh,0)):(this.vh<-.5&&(this.say.push(["land",-this.vh,this.air]),this.rv+=(this.u>0?-1:1)*Math.min(-this.vh*.22,1.1),this.pv+=Math.min(-this.vh*.2,1)),this.h=0,this.vh=0))):(this.h=0,this.vh=0);let f=Math.round(this.turn/Math.PI)*Math.PI;this.spin+=(-this.steer*2*(1-this.brake*.6)-(this.turn-f)*2.3*(1-u))*t,this.spin*=Math.exp(-t*(h?.1:1.5)),u>0&&!this.last&&(this.last=1,this.spin+=5.2),this.turn+=this.spin*t,this.s+=this.v*t,u>.5&&this.v<.12&&(this.done=.001,this.v=0,this.say.push(["stop",0]))}this.place()}place(){let t=this.f,e=Ai(this.u),n=Math.cos(e.a),s=Math.sin(e.a),r=Ti().copy(t.r).multiplyScalar(n).addScaledVector(t.u,s);this.Y.copy(t.u).multiplyScalar(n).addScaledVector(t.r,-s).normalize(),this.pos.copy(t.p).addScaledVector(t.t,this.nod).addScaledVector(t.r,e.x).addScaledVector(t.u,e.y+this.h);let o=Math.cos(this.turn),a=Math.sin(this.turn);this.X.copy(r).multiplyScalar(o).addScaledVector(t.t,a).normalize(),(this.ro||this.pi)&&(this.pos.addScaledVector(this.Y,Math.abs(Math.sin(this.ro))*.88+Math.abs(Math.sin(this.pi))*.52),this.X.applyAxisAngle(t.t,this.ro).applyAxisAngle(r,this.pi),this.Y.applyAxisAngle(t.t,this.ro).applyAxisAngle(r,this.pi)),this.Z.copy(this.X).cross(this.Y)}},pc=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},As=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(pc(e,n)*(1-o)+pc(e+1,n)*o)*(1-a)+(pc(e,n+1)*(1-o)+pc(e+1,n+1)*o)*a},Es=-668,zy=He.filter((i,t)=>t%6===0);function ir(i,t){let e=0,n=0,s=1e9;for(let l of zy){let u=(l.p.x-i)**2+(l.p.z-t)**2;s=Math.min(s,u);let h=1/(u*u+60);e+=h,n+=h*l.p.y}n/=e;let r=Math.sqrt(s),o=n-2.3-1.4*As(i*.03,t*.03)+Wi(5,60,r)*(As(i*.021+4,t*.021)-.3)*15+Wi(3,22,r)*1.5*(As(i*.11,t*.11)-.35)+Wi(40,190,r)*26*As(i*.008+9,t*.008),a=Ee((Qe[0]+Qe[1])/2),c=Math.abs((i-a.p.x)*a.t.x+(t-a.p.z)*a.t.z);return o+=(a.p.y-5.2-o)*Wi(11,4.2,c),o+=(-1.6-o)*Wi(Es+9,Es-5,t+5*As(i*.05,3)),{h:o,d:r,road:Wi(3.4,2.4,c)}}var _c=(i=0,t=0,e=0)=>new k(i,t,e),{min:Ei,max:jo,abs:aw,exp:Ih,hypot:sr,sin:ky,cos:lw,sign:cw}=Math;var Ot=23,Fh=.1,Ri=(Ot-2)*Fh,Ph=.44,Dh=2,Ki=.021,yc=class{constructor(){this.p=new Float64Array(Ot*3),this.q=new Float64Array(Ot*3),this.s=new Float64Array(Ot),this.d=new Float64Array(Ot),this.o={},this.a=_c(),this.t=_c(),this.say=[],this.roll=0,this.taut=0,this.tap=0,this.side=0,this.rnd=1,this.held=null,this.far=_c(),this.lg=1}R(){return this.rnd=Math.imul(this.rnd^this.rnd>>>15,2246822519)+2654435769|0,((this.rnd^this.rnd>>>13)>>>0)/4294967296}staple(t,e,n=this.a){return n.copy(t.pos).addScaledVector(t.Y,e.hi[1]-e.lo[1]+.055).addScaledVector(t.Z,e.hi[2]-.17)}grip(t,e,n){let s=this.staple(t,e).clone(),r=n.clone().sub(s),o=r.length();this.held=n.clone(),this.far.copy(n).addScaledVector(r,Ph/o),this.lg=o/Ri*.9995;for(let a=0;a<Ot;a++){let c=a>Ot-2?this.far:s.clone().addScaledVector(r,a/(Ot-2));c.toArray(this.p,a*3),this.s[a]=Zi(c,t.s-.3-o*a/Ot,this.o).s,this.d[a]=9}this.q.set(this.p);for(let a=0;a<90;a++)this.step(1/120,t,e,0);this.say.length=0}pin(){this.held.toArray(this.p,(Ot-2)*3),this.far.toArray(this.p,(Ot-1)*3)}drop(){this.held=null}lay(t,e){this.held=null,this.lg=1;let n=this.staple(t,e),s=t.s-.62;for(let r=0;r<Ot;r++){let o=r*Fh,a=o-.95,c,l,u;if(a<0)n.toArray(this.p,r*3),this.p[r*3+2]+=Ei(o,.5)*1,this.p[r*3+1]+=-jo(o-.4,0)*.9;else{let h=Ee(s-.25-a*.62),d=.42*ky(a*2.9)+.12;h.p.clone().addScaledVector(h.r,d).addScaledVector(h.u,.03).toArray(this.p,r*3)}this.s[r]=s-jo(a,0)*.62}this.q.set(this.p);for(let r=0;r<260;r++)this.step(1/120,t,e,0);this.say.length=0}step(t,e,n,s){let{p:r,q:o,s:a,d:c,o:l}=this,u=t/Dh,h=_c().copy(e.pos).addScaledVector(e.Y,-n.lo[1]+.012),d=e.X,p=e.Y,x=e.Z,v=n.lo[0]-Ki,m=n.hi[0]+Ki,f=n.lo[1]-Ki,y=n.hi[1]+Ki,A=n.lo[2]-Ki,T=n.hi[2]+Ki,w=e.v,_=e.f.t,g=this.held;g||(this.lg+=(1-this.lg)*(1-Ih(-t*7)));let S=Fh*this.lg;for(let F=0;F<Dh;F++){let P=this.staple(e,n),O=(Dh-1-F)*u*w,W=P.x-_.x*O,Z=P.y-_.y*O,H=P.z-_.z*O;for(let z=1;z<Ot;z++){let I=z*3,tt=z>=Ot-2,J=(r[I]-o[I])/u,at=(r[I+1]-o[I+1])/u,B=(r[I+2]-o[I+2])/u,nt=sr(J,at,B),ot=nt*(tt?.006:.03);if(J-=J*Ei(ot*u,.5),at-=at*Ei(ot*u,.5)+9.81*u,tt&&s>.05&&c[z]<.3&&(at-=70*s*u),tt&&s>.05){let Y=1-Ih(-u*45*s),ct=w*.97;J+=(_.x*ct-J)*Y,at+=(_.y*ct-at)*Y,B+=(_.z*ct-B)*Y}if(B-=B*Ei(ot*u,.5),c[z]<.004&&c[z]>-9){Zi({x:r[I],y:r[I+1],z:r[I+2]},a[z],l);let Y=l.n,ct=J*Y.x+at*Y.y+B*Y.z,Tt=J-Y.x*ct,At=at-Y.y*ct,qt=B-Y.z*ct,Kt=sr(Tt,At,qt),Ut=tt?4.2+24*s:3.2,le=Kt>1e-5?Ei(Ut*u/Kt,1):0,he=Kt>1.5&&!(tt&&s>.3)&&this.R()<u*(tt?14:9)?Ei(Kt,16)*(tt?.16:.07)*this.R():0;if(J-=Tt*le,at-=At*le,B-=qt*le,J+=Y.x*he,at+=Y.y*he,B+=Y.z*he,Kt>3){let Re=(this.R()-.5)*Kt*u*5.5,oe=l.f.r;J+=oe.x*Re,at+=oe.y*Re,B+=oe.z*Re}}o[I]=r[I],o[I+1]=r[I+1],o[I+2]=r[I+2];let vt=nt>60?60/nt:1;r[I]+=J*u*vt,r[I+1]+=at*u*vt,r[I+2]+=B*u*vt}o[0]=r[0],o[1]=r[1],o[2]=r[2],r[0]=W,r[1]=Z,r[2]=H;for(let z=0;z<14;z++){for(let I=1;I<Ot;I++){let tt=I*3,J=tt-3,at=I===Ot-1?Ph:S,B=r[tt]-r[J],nt=r[tt+1]-r[J+1],ot=r[tt+2]-r[J+2],vt=sr(B,nt,ot)||1e-6;if(vt<=at&&I<Ot-1)continue;let Y=I===1?0:I===Ot-1?.35:1,ct=I>=Ot-2?.16+0*s:1,Tt=(vt-at)/vt/(Y+ct);B*=Tt,nt*=Tt,ot*=Tt,r[J]+=B*Y,r[J+1]+=nt*Y,r[J+2]+=ot*Y,r[tt]-=B*ct,r[tt+1]-=nt*ct,r[tt+2]-=ot*ct}for(let I=2;I<Ot-1;I++){let tt=I*3,J=tt-6,at=r[tt]-r[J],B=r[tt+1]-r[J+1],nt=r[tt+2]-r[J+2],ot=sr(at,B,nt)||1e-6,vt=S*1.62;if(ot>vt)continue;let Y=I===2?0:.5,ct=(ot-vt)/ot*.35/(Y+.5);at*=ct,B*=ct,nt*=ct,r[J]+=at*Y,r[J+1]+=B*Y,r[J+2]+=nt*Y,r[tt]-=at*.5,r[tt+1]-=B*.5,r[tt+2]-=nt*.5}g&&this.pin()}let K=0;for(let z=1;z<Ot;z++){let I=z*3;{let at=Ei(z,Ot-2)*S+(z===Ot-1?Ph:0),B=r[I]-W,nt=r[I+1]-Z,ot=r[I+2]-H,vt=sr(B,nt,ot);if(vt>at){let Y=at/vt;r[I]=W+B*Y,r[I+1]=Z+nt*Y,r[I+2]=H+ot*Y}}{let at=r[I]-h.x+_.x*O,B=r[I+1]-h.y+_.y*O,nt=r[I+2]-h.z+_.z*O,ot=at*d.x+B*d.y+nt*d.z,vt=at*p.x+B*p.y+nt*p.z,Y=at*x.x+B*x.y+nt*x.z;if(ot>v&&ot<m&&vt>f&&vt<y&&Y>A&&Y<T){let ct=[ot-v,m-ot,y-vt,Y-A,T-Y],Tt=ct.indexOf(Ei(...ct)),At=ct[Tt],qt=Tt<2?d:Tt===2?p:x,Kt=Tt===0||Tt===3?-At:At;if(r[I]+=qt.x*Kt,r[I+1]+=qt.y*Kt,r[I+2]+=qt.z*Kt,z>=Ot-2&&!(this.knock>0)){let le=(r[I]-o[I])/u-_.x*w,he=(r[I+1]-o[I+1])/u-_.y*w,Re=(r[I+2]-o[I+2])/u-_.z*w,oe=sr(le,he,Re);oe>1.2&&(this.knock=.16,this.say.push(["knock",Ei(oe,12)]))}let Ut=.25;o[I]+=(r[I]-_.x*w*u-o[I])*Ut,o[I+1]+=(r[I+1]-_.y*w*u-o[I+1])*Ut,o[I+2]+=(r[I+2]-_.z*w*u-o[I+2])*Ut}}Zi({x:r[I],y:r[I+1],z:r[I+2]},a[z],l),a[z]=l.s;let tt=z===Ot-1?-.05*s:z===Ot-2?.05:Ki;if(!l.over){c[z]=l.d>0?l.d:9;continue}let J=jo(l.d-tt,-.055);if(J<0){let at=(r[I]-o[I])*l.n.x+(r[I+1]-o[I+1])*l.n.y+(r[I+2]-o[I+2])*l.n.z;r[I]-=l.n.x*J,r[I+1]-=l.n.y*J,r[I+2]-=l.n.z*J,z>=Ot-2&&(K=jo(K,-at/u));let B=jo(-at,0)*(z>=Ot-2?.3*(1-s):.12);o[I]-=l.n.x*(J+B)*1,o[I+1]-=l.n.y*(J+B),o[I+2]-=l.n.z*(J+B),c[z]=0}else c[z]=J}if(g){this.pin();for(let z=(Ot-2)*3;z<Ot*3;z++)o[z]=r[z]}this.tap-=u,this.knock=(this.knock||0)-u,K>1.4&&this.tap<0&&s<.3&&(this.tap=.11,this.say.push(["tap",K]))}let C=(Ot-2)*3,R=sr(r[C]-r[0],r[C+1]-r[1],r[C+2]-r[2])/Ri/this.lg,D=this.taut;if(this.taut+=(R-this.taut)*(1-Ih(-t*40)),D<.955&&this.taut>=.955&&this.quiet<0&&(this.quiet=.5,this.say.push(["snap",w])),this.quiet=(this.quiet??0)-t,this.t.set(r[3]-r[0],r[4]-r[1],r[5]-r[2]).normalize(),Number.isFinite(r[C])||(this.lay(e,n),this.broke=(this.broke||0)+1),e.on&&!e.done){let F=this.taut>.9?.5+7.5*s:.15,P=n.hi[2]-.17,O=this.t.dot(d);e.spin+=O*P*F*t*Ei(w/6,1)*1.15}}tip(t){return t.fromArray(this.p,(Ot-1)*3)}ring(t){return t.fromArray(this.p,(Ot-2)*3)}};var hn=(i=0,t=0,e=0)=>new k(i,t,e),{min:Ci,max:jr,abs:Jr,sin:$r,cos:Sc,PI:Nh,hypot:mw,exp:Uh}=Math;function Qr(i,t,e=7,n=0){let s=[],r=[],o=[],a=[],c=null,l=0;i.forEach((h,d)=>{let p=i[Ci(d+1,i.length-1)].clone().sub(i[jr(d-1,0)]).normalize();c=c?c.addScaledVector(p,-c.dot(p)).normalize():hn(.31,.22,.93).cross(p).normalize();let x=p.clone().cross(c);d&&(l+=h.distanceTo(i[d-1]));for(let v=0;v<=e;v++){let m=v/e*2*Nh,f=c.clone().multiplyScalar(Sc(m)).addScaledVector(x,$r(m));s.push(h.x+f.x*t[d],h.y+f.y*t[d],h.z+f.z*t[d]),r.push(f.x,f.y,f.z),o.push(6,l,m,n*jr(f.y,0))}if(d)for(let v=0;v<e;v++){let m=(d-1)*(e+1)+v,f=m+e+1;a.push(m,m+1,f,f,m+1,f+1)}});let u=new ge;return u.setAttribute("position",new Zt(s,3)),u.setAttribute("normal",new Zt(r,3)),u.setAttribute("kind",new Zt(o,4)),u.setIndex(a),u}var Hp=(i,t)=>new zi(i.map(e=>hn(...e)),!1,"centripetal").getPoints(t),Vy=.135,Mc=i=>{let t=Hp([[i*.01,-.128,0],[-i*.034,-.112,.002],[-i*.05,-.08,.003],[-i*.036,-.045,.004],[0,0,.008*i],[i*.062,.072,.004],[i*.098,.15,0],[i*.088,.226,0],[i*.046,.282,0],[i*.006,.306,0]],34),e=t.length;return Qr(t,t.map((n,s)=>{let r=s/(e-1);return r>.82?.0125*(1-(r-.82)/.18)+.0012:.0105+.004*Uh(-(((r-.36)/.05)**2))}),8)},bc=class{constructor(t,e,n){let r=this.n=(Ot-2)*5+1,o=this.S=9,a=x=>{let v=new me(x,t);return v.frustumCulled=!1,v.matrixAutoUpdate=!1,e.add(v),v};this.F=5;let c=new ge,l=[],u=[];for(let x=0;x<r;x++){let v=x/(r-1)*Ri;for(let m=0;m<=o;m++)l.push(5,v,m/o*2*Nh,Jr(v-Ri+.13)<.035||Jr(v-.15)<.03?1:0);if(x)for(let m=0;m<o;m++){let f=(x-1)*(o+1)+m,y=f+o+1;u.push(f,f+1,y,y,f+1,y+1)}}this.p=new Ne(new Float32Array(r*(o+1)*3),3),this.m=new Ne(new Float32Array(r*(o+1)*3),3),this.p.usage=this.m.usage=ws,c.setAttribute("position",this.p),c.setAttribute("normal",this.m),c.setAttribute("kind",new Zt(l,4)),c.setIndex(u),this.rope=a(c),this.a=a(Mc(1)),this.b=a(Mc(-1)),this.st=a(Qr(Hp([[-.062,-.1,0],[-.062,0,0],[-.056,.04,0],[-.03,.056,0],[.03,.056,0],[.056,.04,0],[.062,0,0],[.062,-.1,0]],26),Array(27).fill(.0125),8)),this.pt=Array.from({length:r},()=>hn());let h=this.R=46,d=new ge,p=[];this.rp=new Ne(new Float32Array(h*9),3),this.rh=new Ne(new Float32Array(h*6),2);for(let x=1;x<h;x++)for(let v=0;v<2;v++){let m=(x-1)*3+v,f=m+3;p.push(m,m+1,f,f,m+1,f+1)}d.setAttribute("position",this.rp),d.setAttribute("how",this.rh),d.setIndex(p),this.rib=new me(d,n),this.rib.frustumCulled=!1,this.rib.renderOrder=5,e.add(this.rib),this.o={},this.open=.1,this.up=hn(0,1,0)}show(t,e,n,s,r){let{n:o,S:a,F:c,pt:l,p:u,m:h}=this,d=t.p,p=l,x=I=>[d[I*3],d[I*3+1],d[I*3+2]],v=this.w||=Array.from({length:Ot},()=>hn());for(let I=0;I<Ot;I++)v[I].set(...x(I));for(let I=0;I<o;I++){let tt=I/c,J=Ci(tt|0,Ot-3),at=tt-J,B=v[jr(J-1,0)],nt=v[J],ot=v[J+1],vt=v[Ci(J+2,Ot-2)],Y=at*at,ct=Y*at;for(let Tt of["x","y","z"])p[I][Tt]=.5*(2*nt[Tt]+(ot[Tt]-B[Tt])*at+(2*B[Tt]-5*nt[Tt]+4*ot[Tt]-vt[Tt])*Y+(3*nt[Tt]-B[Tt]-3*ot[Tt]+vt[Tt])*ct)}let m=hn(),f=(this.x0||=hn(1,0,0)).clone(),y=hn(),A=hn();for(let I=0;I<o;I++){m.subVectors(p[Ci(I+1,o-1)],p[jr(I-1,0)]).normalize(),f.addScaledVector(m,-f.dot(m)),f.lengthSq()<1e-6&&f.set(.3,.5,.8).cross(m),f.normalize(),I||this.x0.copy(f),y.crossVectors(m,f);let tt=I/(o-1)*Ri,J=Ki*(1+1.05*Uh(-(((tt-.055)/.034)**2))+1*Uh(-(((tt-Ri+.045)/.032)**2))+.2*(Jr(tt-Ri+.13)<.035||Jr(tt-.15)<.03?1:0));for(let at=0;at<=a;at++){let B=at/a*2*Nh,nt=(I*(a+1)+at)*3;A.copy(f).multiplyScalar(Sc(B)).addScaledVector(y,$r(B)),u.array[nt]=p[I].x+A.x*J,u.array[nt+1]=p[I].y+A.y*J,u.array[nt+2]=p[I].z+A.z*J,h.array[nt]=A.x,h.array[nt+1]=A.y,h.array[nt+2]=A.z}}u.needsUpdate=h.needsUpdate=!0;let T=v[Ot-2],w=v[Ot-1],_=hn().subVectors(w,T).normalize(),g=Zi(w,t.s[Ot-1],this.o),S=e.on?e.brake:0;this.up.lerp(g.over?g.n:hn(0,1,0),Ci(r*12,1));let C=this.up.clone().addScaledVector(_,-this.up.dot(_)).normalize(),R=hn().crossVectors(_,C),D=S*1.15+.25*$r(t.s[Ot-1]*.9)*Ci(e.v/8,1),F=R.clone().multiplyScalar(Sc(D)).addScaledVector(C,$r(D)),P=hn().crossVectors(F,_);this.open+=(.1+.16*$r(t.s[Ot-1]*1.7)*Ci(e.v/9,1)-.2*S-this.open)*Ci(r*16,1);let O=T.clone().addScaledVector(_,Vy);for(let[I,tt]of[[this.a,1],[this.b,-1]]){let J=-tt*this.open,at=Sc(J),B=$r(J);I.matrix.makeBasis(F.clone().multiplyScalar(at).addScaledVector(_,B),_.clone().multiplyScalar(at).addScaledVector(F,-B),P).setPosition(O),I.matrixWorldNeedsUpdate=!0}let W=t.staple(e,n);this.st.matrix.makeBasis(e.X,e.Y,e.Z).setPosition(W.addScaledVector(e.Y,-.05)),this.st.matrixWorldNeedsUpdate=!0;let Z=this.R,H=hn(),K=hn(),z=t.s[1];for(let I=0;I<Z;I++){let tt=I/(Z-1)*(Ot-1),J=Ci(tt|0,Ot-2),at=H.lerpVectors(v[J],v[J+1],tt-J),B=Zi(at,t.s[J],this.o),nt=jr(B.d,0),ot=jr(s.dot(B.n),.2),vt=Ci(nt/ot,.9),Y=at.clone().addScaledVector(B.n,-B.d+.012).addScaledVector(s,-vt).addScaledVector(B.n,vt*s.dot(B.n));m.subVectors(v[J+1],v[J]).normalize(),K.crossVectors(m,B.n).normalize();let ct=(J===Ot-2?.1:.036)+.22*nt,Tt=hn().subVectors(at,e.pos),At=Jr(Tt.dot(e.X))<n.hi[0]+.03&&Jr(Tt.dot(e.Z))<n.hi[2]+.03,qt=B.over&&!At?.62/(1+7*nt):0;for(let Kt=0;Kt<3;Kt++){let Ut=Kt-1,le=I*3+Kt;this.rp.array[le*3]=Y.x+K.x*ct*Ut,this.rp.array[le*3+1]=Y.y+K.y*ct*Ut,this.rp.array[le*3+2]=Y.z+K.z*ct*Ut,this.rh.array[le*2]=Ut,this.rh.array[le*2+1]=qt*(I===Z-1?0:1)}}this.rp.needsUpdate=this.rh.needsUpdate=!0}};var Xp=new Float64Array(1),Wp=new Int32Array(Xp.buffer);function Yp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,c=Math.pow(10,Math.log10(1/t)),l=a*c,u=new Float64Array(r*s),h=0;for(let _ of n){let g=_.itemSize;for(let S=0;S<r;S++)for(let C=0;C<g;C++){let R=Math.trunc(_.getComponent(S,C)*c+l)+0;u[S*s+h+C]=R===R?R:.5}h+=g}let d=1;for(;d<r*2;)d<<=1;let p=d-1,x=new Uint32Array(d).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),f=new Uint32Array(o),y=0;for(let _=0;_<o;_++){let g=e?e.getX(_):_,S=v[g];if(S===4294967295){let C=g*s,R=-2128831035;for(let F=0;F<s;F++)Xp[0]=u[C+F],R^=Wp[0]^Wp[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let D=R&p;for(;;){let F=x[D];if(F===4294967295){m[y]=g,S=y++,x[D]=g;break}let P=F*s,O=!0;for(let W=0;W<s;W++)if(u[P+W]!==u[C+W]){O=!1;break}if(O){S=v[F];break}D=D+1&p}v[g]=S}f[_]=S}let A=m.subarray(0,y),T=new Map,w=i.clone();for(let _ in i.attributes)w.setAttribute(_,qp(i.attributes[_],A,T));for(let _ in i.morphAttributes)w.morphAttributes[_]=i.morphAttributes[_].map(g=>qp(g,A,T));return w.setIndex(y>65535?new vi(f.buffer,1):new qs(f,1)),w}function qp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[t[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Qo=7,wc=()=>(Qo=Math.imul(Qo^Qo>>>15,2246822519)+2654435769|0,((Qo^Qo>>>13)>>>0)/4294967296),Ue=(i,t)=>i+(t-i)*wc();function Tc(i,t=1){let e=[],n=[],s=[],r=(p,x,v)=>new k(p,x,v),o=r(0,1,0),a=(p,x,v,m,f)=>{for(let y of[p,x,v])e.push(y.x,y.y,y.z),n.push(m.x,m.y,m.z),s.push(...f)},c=(p,x,v,m,f)=>{let y=x.clone().sub(p).normalize(),A=r(.3,.2,1).cross(y).normalize(),T=y.clone().cross(A);for(let w=0;w<6;w++){let _=w/6*6.2832,g=(w+1)/6*6.2832,S=(R,D,F)=>D.clone().addScaledVector(A,Math.cos(R)*F).addScaledVector(T,Math.sin(R)*F),C=A.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_));a(S(_,p,v),S(g,p,v),S(_,x,m),C,f),a(S(g,p,v),S(g,x,m),S(_,x,m),C,f)}},l=(p,x,v,m,f=0)=>{let y=[],T=Math.cos(f),w=Math.sin(f),_=p.x*90+p.z*70;for(let g=-1;g<=3;g++)for(let S=0;S<8;S++){let C=S/8*6.2832,R=g/3*1.5708,D=1+.2*Math.sin(C*2+_)+.1*Math.sin(C*3+_*1.7),F=Math.cos(C)*Math.cos(R)*x*D,P=Math.sin(C)*Math.cos(R)*m*D;y.push(r(F*T+P*w,Math.sin(R)*v*(g<0?.7:1),-F*w+P*T))}for(let g=0;g<4;g++)for(let S=0;S<8;S++){let C=[y[g*8+S],y[g*8+(S+1)%8],y[g*8+8+S],y[g*8+8+(S+1)%8]];for(let R of[[0,2,1],[1,2,3]])for(let D of R){let F=C[D],P=r(F.x/(x*m),F.y/(v*v)*.8,F.z/(x*m)).normalize();e.push(p.x+F.x,p.y+F.y,p.z+F.z),n.push(P.x,P.y,P.z),s.push(.9,.93,.97)}}},u=[.085,.05,.035];c(r(0,-.05,0),r(0,i*.5,.01),.032,.02,u),c(r(0,i*.5,.01),r(0,i,0),.02,.004,u);let h=34;for(let p=0;p<h;p++){let x=(p+Ue(.1,.9))/h,v=i*(.055+.935*x),m=i*.3*Math.pow(1-x,.8)*(p%3?1:.8)+.035,f=7+(wc()*3|0),y=Ue(.62,.95)*t;for(let A=0;A<f;A++){let T=A*6.2832/f+p*1.3+Ue(-.25,.25),w=m*Ue(.72,1.14),_=r(Math.cos(T),0,Math.sin(T)),g=r(-_.z,0,_.x),S=D=>r(0,v,0).addScaledVector(_,w*D*(1-.1*D*D*y)).addScaledVector(o,w*(.2*D-.8*D*D*y+.2*D*D*D));c(S(0),S(.55),.007,.004,u),c(S(.55),S(1),.004,.002,u);let C=Math.max(3,w*30|0);for(let D=0;D<C;D++){let F=.1+.9*(D+.5)/C,P=S(F),O=w*.4*(1-F*.74)+.026,W=S(Math.min(F+.05,1.05)).sub(S(F)).normalize();for(let Z of[1,-1]){let H=g.clone().multiplyScalar(Z*.8).addScaledVector(W,.75).addScaledVector(o,-.3).normalize(),K=Math.max(4,O*74|0),z=[Ue(.022,.042),Ue(.075,.115),Ue(.032,.05)];for(let I=0;I<K;I++){let tt=P.clone().addScaledVector(H,O*(I+.3)/K);for(let J of[1,-1]){let at=r(Ue(-.4,.4),Ue(-.8,.5),Ue(-.4,.4)),B=H.clone().multiplyScalar(.8).addScaledVector(H.clone().cross(o).multiplyScalar(J),.8).add(at.multiplyScalar(.5)).normalize(),nt=B.clone().cross(o).normalize().multiplyScalar(.0052),ot=o.clone().multiplyScalar(.7).addScaledVector(B,.3).addScaledVector(_,.5).normalize(),vt=Ue(.7,1.35);a(tt.clone().add(nt),tt.clone().sub(nt),tt.clone().addScaledVector(B,Ue(.022,.036)),ot,z.map(Y=>Y*vt))}}wc()<.62*t&&O>.05&&l(P.clone().addScaledVector(H,O*Ue(.35,.7)).addScaledVector(o,.006),O*Ue(.28,.44),Ue(.012,.022),Ue(.018,.03),-Math.atan2(H.z,H.x))}}let R=Math.max(2,w/.055|0);for(let D=0;D<R;D++){let F=.16+.86*(D+Ue(.3,.7))/R;if(wc()>.9*t)continue;let P=(.052-.02*F)*Ue(.7,1.25)*Math.min(1,.45+w*1.2);l(S(F).addScaledVector(o,.008),P*1.25,P*Ue(.42,.62),P*Ue(.75,1.05),-T)}}}for(let[p,x,v,m]of[[0,0,.3,.11],[.17,.1,.2,.07],[-.16,.13,.18,.06],[-.05,-.2,.22,.075],[.3,-.06,.12,.035]])l(r(p,-.01,x),v,m,v*.85);let d=new ge;return d.setAttribute("position",new Zt(e,3)),d.setAttribute("normal",new Zt(n,3)),d.setAttribute("color",new Zt(s,3)),Yp(d,1e-5)}var to=(i=0,t=0,e=0)=>new k(i,t,e),We=to(0,1,0),Ac=Xi+10,Ke=5.6,Wn=13,rr=6.2,qn=10.6,oi=3.3,Ji=4.9,Zp=Ee(Ac),wn=Zp.t.clone().setY(0).normalize(),Rs=wn.clone().cross(We).normalize(),Li=Zp.p.clone(),Kp={o:Li,r:Rs,t:wn},Ec=(i,t,e)=>Li.clone().addScaledVector(Rs,i).addScaledVector(We,t).addScaledVector(wn,e);function Jp(i,t){let e=to(i-Li.x,0,t-Li.z),n=e.dot(Rs),s=e.dot(wn);if(Math.abs(n)<10.5&&s>-9&&s<19)return!0;for(let r of[21,690,715,740,765,790]){let o=Ee(r).p,a=Math.max(0,Math.min(1,((i-o.x)*(Li.x-o.x)+(t-o.z)*(Li.z-o.z))/((Li.x-o.x)**2+(Li.z-o.z)**2)));if(Math.hypot(o.x+(Li.x-o.x)*a-i,o.z+(Li.z-o.z)*a-t)<4.6)return!0}return!1}var Gy=i=>rr+(1-Math.abs(i)/Ke)*(qn-rr);function $p(i,t){let e=Ec,n=(l,u)=>l+(u-l)*t(),s=[],r=(l,u,h,d,p,x,v)=>i.beam(l,u,h,d,p,x,v);for(let l=-Ke+.14;l<Ke;l+=.285){let u=Math.abs(l)<oi,h=n(-.014,.014);r(e(l,u?Ji:-3.4,h),e(l,Gy(l),h),.272,.05,wn,7)}for(let l of[-1,1])for(let u=.14;u<Wn;u+=.285){let h=n(-.014,.014);r(e(l*Ke+h,-3.4,u),e(l*Ke+h,rr,u),.272,.05,Rs,7)}r(e(-Ke,3.4,Wn),e(Ke,3.4,Wn),.1,13.6,We,7);for(let l=.2;l<9.8;l+=.42){let u=Math.min(Ke,(qn-l)/(qn-rr)*Ke);if(r(e(-u,l,Wn-.12),e(u,l,Wn-.12),.05,.4,We,1),l<rr)for(let h of[-1,1])r(e(h*(Ke-.1),l,.06),e(h*(Ke-.1),l,Wn),.05,.4,We,1)}for(let l of[-1,1]){r(e(l*4.33,1,.1),e(l*4.33,1,Wn-.2),2.5,.12,We,9);for(let u=1.9;u<Wn-.8;u+=1.06)for(let h of[0,1]){let d=Math.min(2+(u*.34|0)+h+(t()<.4?1:0),7);for(let p=0;p<d;p++)r(e(l*(3.86+h*.98)+n(-.04,.04),1.36+p*.6,u-.49),e(l*(3.86+h*.98)+n(-.04,.04),1.36+p*.6,u+.49),.92,.56,We,8)}}for(let l=-2.5;l<2.6;l+=1)for(let u of[10.6,11.6]){let h=4+(t()*3|0)+(u>11?2:0);for(let d=0;d<h;d++)r(e(l-.47,.3+d*.6,u),e(l+.47,.3+d*.6,u),.9,.56,We,8)}for(let l of[-1,1])r(e(l*(oi+.1),-.4,-.1),e(l*(oi+.1),Ji+.16,-.1),.3,.26,wn,1);r(e(-oi-.5,Ji+.16,-.12),e(oi+.5,Ji+.16,-.12),.3,.34,We,1);for(let l of[-1,1]){let u=to(l*.8,0,-.6),h=to(-l*.6,0,-.8),d=(v,m,f)=>e(l*(oi+.3)+u.x*v+h.x*f,m,-.3+u.z*v+h.z*f),p=3.1,x=Rs.clone().multiplyScalar(h.x).addScaledVector(wn,h.z);for(let v=.14;v<p;v+=.285)r(d(v,.14,0),d(v,Ji-.06,0),.275,.06,x,7);for(let v of[.75,Ji-.7])r(d(.04,v,.07),d(p-.04,v,.07),.07,.26,We,1);r(d(.12,.88,.075),d(p-.12,Ji-.84,.075),.24,.07,x,1);for(let v=0;v<6;v++)i.lump(d((v+.5)/6*p,Ji-.06,0),.3,.11,.16)}let o=Ke+.85,a=rr-.85/Ke*(qn-rr);for(let l of[-1,1]){let u=e(l*o/2,(qn+a)/2,-.95),h=e(l*o/2,(qn+a)/2,Wn+.8),d=Math.hypot(o,qn-a),p=Rs.clone().multiplyScalar(l*(qn-a)/d).addScaledVector(We,o/d);r(u.clone().addScaledVector(p,.05),h.clone().addScaledVector(p,.05),d,.12,p,1),r(u.clone().addScaledVector(p,.3).addScaledVector(wn,.08),h.clone().addScaledVector(p,.3),d-.04,.4,p,2);for(let x=-.75;x<Wn+.8;x+=.62)i.lump(e(l*(o-.1),a+.16,x),.4*n(.8,1.25),.34*n(.8,1.2),.46);for(let x=0;x<13;x++){let v=(x+.5)/13;i.lump(e(l*o*v,qn+(a-qn)*v+.2,-.9),.36*n(.85,1.2),.36,.26)}r(e(0,qn+.02,-.99),e(l*o,a+.02,-.99),.07,.34,We,1);for(let x=-.7;x<8;x+=n(.22,.42))s.push({p:e(l*(o+.02),a-.04,x),l:n(.25,1.05),w:n(.028,.055)})}for(let l=-.8;l<Wn+.8;l+=.8)i.lump(e(0,qn+.22,l),.42,.28,.55);for(let l=-oi;l<oi;l+=n(.22,.5))s.push({p:e(l,Ji+0,-.24),l:n(.1,.42),w:n(.018,.034)});r(e(0,8.95,.3),e(0,8.95,-2.5),.26,.3,We,1),r(e(0,7.5,0),e(0,8.85,-1.7),.16,.2,Rs,1),i.lump(e(0,9.08,-1.3),.2,.13,1),r(e(0,8.85,-2.15),e(0,8.05,-2.15),.055,.055,wn,1),r(e(-.52,6.12,-2.15),e(.52,6.12,-2.15),.6,.74,We,8),i.lump(e(0,6.48,-2.15),.46,.07,.26);let c=(l,u,h)=>{r(e(l,u-.17,h),e(l,u+.17,h),.24,.24,wn,10),r(e(l,u+.18,h),e(l,u+.27,h),.36,.36,wn,1),r(e(l,u-.24,h),e(l,u-.18,h),.3,.3,wn,1),i.lump(e(l,u+.26,h),.2,.1,.2)};c(0,4.25,1.8),r(e(0,4.5,1.8),e(0,7,1.8),.03,.03,wn,1);for(let l of[-1,1]){c(l*(oi+.12),3.55,-.62),r(e(l*(oi+.12),3.95,0),e(l*(oi+.12),3.95,-.75),.08,.08,We,1);let u=l*4.62,h=5.55;r(e(u-.34,h,-.06),e(u+.34,h,-.06),.03,.86,We,10,.2);for(let[d,p]of[[[-.4,-.45],[.4,-.45]],[[-.4,.45],[.4,.45]],[[-.4,0],[.4,0]]])r(e(u+d[0],h+d[1],-.1),e(u+p[0],h+p[1],-.1),.07,.07,We,1);for(let d of[-.38,0,.38])r(e(u+d,h-.48,-.1),e(u+d,h+.48,-.1),.07,.07,wn,1);i.lump(e(u,h-.43,-.14),.42,.09,.12)}for(let l=-3.2;l<-.3;l+=.34)r(e(-Ke-.3,l,-.18),e(Ke+.3,l,-.18),.34,.32,We,1);for(let l of[-1,1])for(let u=-.6;u<Wn;u+=1.5){let h=e(l*(Ke+.7),0,u);i.lump(to(h.x,Math.max(ir(h.x,h.z).h,-.1)-.25,h.z),1.5*n(.8,1.3),n(.8,1.7),1.5)}for(let l=-Ke-.6;l<Ke+1;l+=1.4)if(Math.abs(l)>3.2){let u=e(l,0,-.9);i.lump(to(u.x,Math.max(ir(u.x,u.z).h,-.1)-.25,u.z),1.3,n(.8,1.5),1.1)}return s}function jp(){let i=Rs,t=We.clone().negate(),e=[];for(let n of[1,-1]){let s=Mc(n),r=-n*.02,o=Math.cos(r),a=Math.sin(r),c=new fe().makeBasis(i.clone().multiplyScalar(o).addScaledVector(t,a).multiplyScalar(5.2),t.clone().multiplyScalar(o).addScaledVector(i,-a).multiplyScalar(5.2),i.clone().cross(t).multiplyScalar(5.2)).setPosition(Ec(0,7.52,-2.15));s.applyMatrix4(c);let l=s.attributes.kind;for(let u=0;u<l.count;u++)l.setX(u,26);e.push(s)}return e}var qe=(i,t,e)=>new k(i,t,e),ta=5,Xn=()=>(ta=Math.imul(ta^ta>>>15,2246822519)+2654435769|0,((ta^ta>>>13)>>>0)/4294967296),dn=(i,t)=>i+(t-i)*Xn(),Oh=class{constructor(){this.p=[],this.n=[],this.k=[],this.i=[]}get c(){return this.p.length/3}v(t,e,n){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.k.push(...n),this.c-1}q(t,e,n,s){this.i.push(t,e,n,n,e,s)}beam(t,e,n,s,r,o=1,a=Xn()){let c=e.clone().sub(t),l=c.length();c.divideScalar(l);let u=c.clone().cross(r).normalize(),h=u.clone().cross(c).normalize(),d=(p,x,v)=>(p?e:t).clone().addScaledVector(u,x*n/2).addScaledVector(h,v*s/2);for(let[p,x]of[[h,[[-1,1],[1,1]]],[h.clone().negate(),[[1,-1],[-1,-1]]],[u,[[1,1],[1,-1]]],[u.clone().negate(),[[-1,-1],[-1,1]]]]){let v=x.map(([m,f],y)=>[0,1].map(A=>this.v(d(A,m,f),p,[o,A*l+a*9,y*.3+a*5,a])));this.q(v[0][0],v[0][1],v[1][0],v[1][1])}for(let p of[0,1]){let x=c.clone().multiplyScalar(p?1:-1),v=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([m,f])=>this.v(d(p,m,f),x,[o,m*.1,f*.1,a]));this.q(v[0],v[1],v[2],v[3])}}lump(t,e,n,s,r=2){let c=[],l=t.x*3+t.z;for(let u=0;u<=5;u++)for(let h=0;h<=12;h++){let d=h/12*6.2832,p=u/5*1.5708,x=1+.13*Math.sin(d*2+l)+.08*Math.sin(d*5+l*2),v=Math.cos(d)*Math.cos(p)*e*x,m=Math.sin(d)*Math.cos(p)*s*x,f=Math.sin(p)*n,y=qe(v/e/e,f/n/n,m/s/s).normalize();c.push(this.v(qe(t.x+v,t.y+f,t.z+m),y,[r,0,0,0]))}for(let u=0;u<5;u++)for(let h=0;h<12;h++)this.q(c[u*13+h],c[u*13+h+1],c[(u+1)*13+h],c[(u+1)*13+h+1])}geo(){let t=new ge;return t.setAttribute("position",new Zt(this.p,3)),t.setAttribute("normal",new Zt(this.n,3)),t.setAttribute("kind",new Zt(this.k,4)),t.setIndex(new vi(this.i,1)),t}};function Qp(i){let t=i.attributes.position.array,e=i.index.array,n=new Map;for(let s=0;s<e.length;s+=3){let r=e[s]*3,o=e[s+1]*3,a=e[s+2]*3,c=(t[r+2]+t[o+2]+t[a+2])/3,l=(t[r]+t[o]+t[a])/3,u=Math.abs(t[r]-t[o])+Math.abs(t[r]-t[a])>200,h=u?"all":Math.floor(c/40)+","+Math.floor((l+240)/96),d=n.get(h);d||n.set(h,d=[]),d.push(e[s],e[s+1],e[s+2])}return[...n].map(([s,r])=>{let o=new ge,a=new xi,c=qe();for(let l in i.attributes)o.setAttribute(l,i.attributes[l]);o.setIndex(new vi(r,1));for(let l of r)a.expandByPoint(c.set(t[l*3],t[l*3+1],t[l*3+2]));return o.boundingBox=a,o.boundingSphere=a.getBoundingSphere(new fs),o.all=s==="all",o})}var eo=(i,t,e=0)=>{let n=Ee(i),s=Ai(t),r=Math.cos(s.a),o=Math.sin(s.a),a=n.u.clone().multiplyScalar(r).addScaledVector(n.r,-o);return{p:n.p.clone().addScaledVector(n.r,s.x).addScaledVector(n.u,s.y).addScaledVector(a,e),n:a,f:n}};function tm(){let i=new Oh,t=24,e=m=>m>Qe[0]+.1&&m<Qe[1]-.1,n=Math.ceil((Xi+24)/un),s=null;for(let m=0;m<=n;m++){let f=m*un;if(e(f)){s=null;continue}let y=He[Math.min(m,_n)],A=[];for(let T=0;T<=t;T++){let w=-Yi+2*Yi*T/t,_=Ai(w),g=y.u.clone().multiplyScalar(Math.cos(_.a)).addScaledVector(y.r,-Math.sin(_.a)),S=y.p.clone().addScaledVector(y.r,_.x).addScaledVector(y.u,_.y);A.push(i.v(S,g,[0,f,w,0]))}if(s)for(let T=0;T<t;T++)i.q(s[T],s[T+1],A[T],A[T+1]);s=A}s=null;for(let m=0;m<=n;m+=2){let f=m*un;if(e(f)){s=null;continue}let y=He[Math.min(m,_n)],A=[];for(let T=0;T<=12;T++){let w=-Yi+2*Yi*T/12,_=Ai(w),g=y.u.clone().multiplyScalar(-Math.cos(_.a)).addScaledVector(y.r,Math.sin(_.a)),S=y.p.clone().addScaledVector(y.r,_.x).addScaledVector(y.u,_.y).addScaledVector(g,.13);A.push(i.v(S,g,[1,f,w,.1]))}if(s)for(let T=0;T<12;T++)i.q(s[T],s[T+1],A[T],A[T+1]);s=A}for(let m of[-1,1])for(let f=0;f<Xi+23;f+=3){let y=Math.min(f+3.02,Xi+24);if(e(f+1.5)||e(y-.2)||e(f+.2))continue;let A=eo(f,m*Yi),T=eo(y,m*Yi),w=S=>S.p.clone().addScaledVector(S.f.r,m*.06).addScaledVector(S.f.u,.02),_=w(A),g=w(T);if(i.beam(_,g,.24,.22,A.f.u),Xn()<.86&&f<Ac-2)for(let C=0;C<4;C++){let R=(C+.5)/4,D=_.clone().lerp(g,R).addScaledVector(A.f.u,.09),F=dn(.7,1.25);i.lump(D,.17*F+Math.abs(A.f.t.x)*.32,.1*F,.17*F+Math.abs(A.f.t.z)*.32)}}for(let m=3;m<Ac-1;m+=5){if(e(m)||e(m+1)||e(m-1))continue;let f=Ee(m),y=f.p.clone().addScaledVector(f.u,-.28);i.beam(y.clone().addScaledVector(f.r,-2.7),y.clone().addScaledVector(f.r,2.7),.24,.26,f.u);for(let A of[-1,1]){let T=y.clone().addScaledVector(f.r,A*2.35),w=T.x+f.r.x*A*.5,_=T.z+f.r.z*A*.5,g=Math.max(ir(w,_).h,-1)-.3;i.beam(T,qe(w,g,_),.22,.22,f.t);let S=eo(m,A*Yi).p;if(i.beam(y.clone().addScaledVector(f.r,A*2.62),S,.13,.13,f.t),T.y-g>2.6){let C=y.clone().addScaledVector(f.r,-A*2.45),R=Math.max(g+.5,T.y-5);i.beam(qe(C.x,C.y-.3,C.z),qe(w,R,_),.1,.14,f.t)}i.lump(qe(w,g+.26,_),.55,.22,.5)}}let r=-240,o=240,a=70,c=Es-26,l=200,u=246,h=i.c,d=new Float32Array((l+1)*(u+1));for(let m=0;m<=u;m++)for(let f=0;f<=l;f++){let y=r+(o-r)*f/l,A=a+(c-a)*m/u,T=ir(y,A);d[m*(l+1)+f]=T.h;let w=Ee((Qe[0]+Qe[1])/2),_=(y-w.p.x)*w.t.x+(A-w.p.z)*w.t.z;i.v(qe(y,T.h,A),qe(0,1,0),[3,T.road,_,0])}for(let m=0;m<=u;m++)for(let f=0;f<=l;f++){let y=(w,_)=>d[Math.min(Math.max(_,0),u)*(l+1)+Math.min(Math.max(w,0),l)],A=qe(-(y(f+1,m)-y(f-1,m))/(2*(o-r)/l),1,-(y(f,m+1)-y(f,m-1))/(2*(c-a)/u)).normalize(),T=(h+m*(l+1)+f)*3;i.n[T]=A.x,i.n[T+1]=A.y,i.n[T+2]=A.z,f<l&&m<u&&i.q(h+m*(l+1)+f,h+m*(l+1)+f+1,h+(m+1)*(l+1)+f,h+(m+1)*(l+1)+f+1)}{let m=[[-900,Es+30],[900,Es+30],[-900,-1700],[900,-1700]].map(([f,y])=>i.v(qe(f,0,y),qe(0,1,0),[4,0,0,0]));i.q(...m)}let p=[],x=[];for(let m=62;m<Xi-60;m+=14){if(m>Qe[0]-22&&m<Qe[1]+16)continue;let f=Ee(m),y=f.k.dot(f.r);if(Math.abs(y)<.008){Xn()<.75&&x.push({s:m,u:dn(-1.5,1.5)});continue}let A=-Math.sign(y),T=2.12,w=f.p.clone().addScaledVector(f.r,A*3.35),_=w.clone().addScaledVector(f.u,T);i.beam(w.clone().addScaledVector(f.u,-.2),_.clone().addScaledVector(f.u,.3),.18,.18,f.t);let g=f.p.clone().addScaledVector(f.r,A*1.75).addScaledVector(f.u,T);i.beam(_,g,.15,.17,f.u),i.beam(w.clone().addScaledVector(f.u,1.3),_.clone().addScaledVector(f.r,-A*.75),.09,.09,f.t);for(let C=0;C<5;C++)i.lump(_.clone().lerp(g,(C+.5)/5).addScaledVector(f.u,.07),.2,.09,.16);let S=[];for(let C=0;C<7;C++){let R=(C+dn(.3,.7))/7,D=_.clone().lerp(g,.1+.86*R).addScaledVector(f.u,-.06);S.push({p:D,l:dn(.55,1.05)*(1-.25*R),w:dn(.04,.062)})}p.push({s:m,g:A,row:S})}let v=$p(i,Xn);return p.push({s:1e9,g:1,row:v}),{geo:i.geo(),ice:p,heaps:x,house:Kp}}function em(){let i=[];for(let t=0;t<3e4&&i.length<2700;t++){let e,n;if(Xn()<.55){let c=He[Xn()*_n|0],l=(Xn()<.5?-1:1)*(5.6+Math.pow(Xn(),1.6)*30);e=c.p.x+c.t.z*l,n=c.p.z-c.t.x*l}else e=dn(-225,225),n=dn(60,Es+14);if(n<Es+13)continue;let s=ir(e,n);if(s.d<6.6||s.road>.02||Jp(e,n))continue;let r=As(e*.035+3,n*.035);if(s.d>14&&r<.3)continue;let o=As(e*.025+40,n*.025)>.56,a=9;for(let c of i.slice(-60))a=Math.min(a,Math.hypot(c.x-e,c.z-n));a<1.9||i.push({x:e,y:s.h-.15,z:n,h:o?dn(8,14):dn(5,13.5)*(s.d<9?.8:1),k:o?2+(Xn()*2|0):Xn()*2|0,v:dn(.84,1.1)})}return i}function Bh(){let i=[],t=[],e=[],n=(l,u,h,d,p,x,v)=>{for(let[m,f]of[[l,d],[u,p],[h,x]])i.push(m.x,m.y,m.z),t.push(f.x,f.y,f.z),e.push(...v)},s=(l,u,h,d)=>{let p=u.clone().sub(l).normalize(),x=qe(.3,.2,1).cross(p).normalize(),v=p.clone().cross(x),m=h>.012?8:4,f=dn(.8,1.15),y=[.2*f,.145*f,.125*f],A=T=>x.clone().multiplyScalar(Math.cos(T)).addScaledVector(v,Math.sin(T));for(let T=0;T<m;T++){let w=A(T/m*6.2832),_=A((T+1)/m*6.2832),g=l.clone().addScaledVector(w,h),S=l.clone().addScaledVector(_,h),C=u.clone().addScaledVector(w,d),R=u.clone().addScaledVector(_,d);n(g,S,C,w,_,w,y),n(S,R,C,_,_,w,y)}if(Math.abs(p.y)<.86&&h>.0022){let T=Math.max(h*.9,.0045),w=x.clone().setY(0).normalize(),_=[l,u].map((S,C)=>[-1,0,1].map(R=>S.clone().add(qe(0,(C?d:h)*.6+(R?0:T*1.5),0)).addScaledVector(w,R*T))),g=qe(0,1,0);for(let S=0;S<2;S++){let C=w.clone().multiplyScalar(S?.6:-.6).add(g).normalize();n(_[0][S],_[0][S+1],_[1][S],C,g,C,[.9,.93,.97]),n(_[0][S+1],_[1][S+1],_[1][S],g,g,C,[.9,.93,.97])}}},r=(l,u,h,d,p)=>{let x=l,v=u.clone(),m=p>3?4:3;for(let f=0;f<m;f++){v.add(qe(dn(-.16,.16),.05,dn(-.16,.16))).normalize();let y=x.clone().addScaledVector(v,h/m),A=d*(1-.42*(f+1)/m);if(s(x,y,d*(1-.42*f/m),A),p>0&&(f>0||p<5)){let T=p>3?2:1+(Xn()<.7?1:0);for(let w=0;w<T;w++){let _=dn(0,6.28),g=v.clone().multiplyScalar(.72).add(qe(Math.cos(_),dn(-.05,.35),Math.sin(_)).multiplyScalar(.85)).normalize();r(y,g,h*dn(.5,.7),A*.6,p-1)}}x=y}p>0&&r(x,v,h*.62,d*.55,p-1)};r(qe(0,-.03,0),qe(0,1,0),1,.04,5);let o=0;for(let l=1;l<i.length;l+=3)o=Math.max(o,i[l]);let a=2.3/o;for(let l=0;l<i.length;l++)i[l]*=a;for(let l=0;l<i.length;l+=3){let u=Math.hypot(i[l],i[l+2]);u>.8&&(i[l]*=.8/u,i[l+2]*=.8/u)}let c=new ge;return c.setAttribute("position",new Zt(i,3)),c.setAttribute("normal",new Zt(t,3)),c.setAttribute("color",new Zt(e,3)),c}var Rc=class{constructor(t){this.d={},this.data=Promise.resolve(t),this.b={}}ready(){if(this.k)return;let t=this.k=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.95;let n=this.out=t.createDynamicsCompressor();n.threshold.value=-7,n.knee.value=6,n.ratio.value=14,n.attack.value=.002,n.release.value=.14,e.connect(n),n.connect(t.destination),this.p=(async()=>{this.d=await this.data||{};for(let[s,r]of Object.entries(this.d))try{this.b[s]=await t.decodeAudioData(Uint8Array.from(atob(r.a),o=>o.charCodeAt(0)).buffer)}catch{}})()}async wake(){if(this.c){this.c.state!=="running"&&this.c.resume?.();return}this.ready(),this.c=this.k,this.c.resume?.(),await this.p,this.air=this.loop("bed_air",0,1),this.rush=this.loop("bed_hemlock",2600,1.3),this.under=this.loop("rails",240,.7),this.grind=this.loop("grind",5e3,.9),this.board=this.loop("board",5e3,.9)}loop(t,e,n){if(!this.b[t])return null;let s=this.c,r=s.createBufferSource(),o=s.createGain(),a=s.createBiquadFilter(),c=this.d[t];r.buffer=this.b[t],r.loop=!0;let l=c.at?.[0],u=c.loop?0:.05;return l&&(r.loopStart=l[0]+u,r.loopEnd=l[0]+l[1]-u),r.playbackRate.value=n,a.type="lowpass",a.frequency.value=e||18e3,o.gain.value=0,r.connect(a),a.connect(o),o.connect(this.g),r.start(0,l?l[0]+u:0),{s:r,g:o.gain,f:a.frequency,r:r.playbackRate}}play(t,e=1,n=1,s=0,r=-1){let o=this.c,a=this.b[t];if(!a)return null;let c=this.d[t].at||[[0,a.duration]],[l,u]=c[r<0?Math.random()*c.length|0:r%c.length],h=o.createBufferSource(),d=o.createGain(),p=o.createStereoPanner();return h.buffer=a,h.playbackRate.value=n,d.gain.value=e,p.pan.value=s,h.connect(d),d.connect(p),p.connect(this.g),h.start(0,l,u),d.gain}ride(t,e,n,s,r,o){if(!this.air)return;let a=this.c.currentTime,c=Hy(t,e,n,s,r,o),l=e?.016:.06;for(let u in c){let h=this[u];if(!h)continue;let[d,p,x]=c[u],v=u==="air"||u==="rush";h.g.setTargetAtTime(d,a,v?.16:l),p&&h.r.setTargetAtTime(p,a,.12),x&&h.f.setTargetAtTime(x,a,.09)}}};function Hy(i,t,e,n,s,r){let o=Math.min(i/16,1.1),a=t?0:Math.min(Math.max(s,.15),1.9),c=Math.min(Math.abs(e),1.4),l=Math.min(i/.9,1)*Math.exp(-Math.max(i-3,0)/5),u=n*Math.min(o*2,1);return{air:[.13+.1*o,0,0],rush:[t?.16*o:.62*o*o,.8+.7*o,t?1500:2600],under:[r?2.7*Math.pow(o,1.4)*a*(1+.3*c):.22*Math.min(i,1),.4+.7*o,150+230*o],grind:[a*(.46*l+.26*Math.min(o*2,1)+.95*u),.72+.06*Math.min(i,6)+.25*n,1500+700*i+2500*n],board:[a*1.15*Math.pow(o,1.35)*(.62+.85*c),.78+.42*o+.1*c,1500+4600*o+4200*o*c]}}var re=(i=0,t=0,e=0)=>new k(i,t,e),{min:no,max:Vh,sin:Oe,cos:$i,PI:ji,hypot:Wy,exp:rm}=Math,zh=(i,t,e)=>Vh(t,no(e,i)),kh=class{constructor(t,e){this.n=t,this.S=e;let n=this.g=new ge,s=[],r=[];for(let o=0;o<t;o++){for(let a=0;a<=e;a++)s.push(5,o/(t-1)*.62,a/e*2*ji,o>t-5&&o<t-2?1:0);if(o)for(let a=0;a<e;a++){let c=(o-1)*(e+1)+a,l=c+e+1;r.push(c,c+1,l,l,c+1,l+1)}}this.p=new Ne(new Float32Array(t*(e+1)*3),3),this.m=new Ne(new Float32Array(t*(e+1)*3),3),this.p.usage=this.m.usage=ws,n.setAttribute("position",this.p),n.setAttribute("normal",this.m),n.setAttribute("kind",new Zt(s,4)),n.setIndex(r)}set(t,e){let{n,S:s,p:r,m:o}=this,a=re(),c=re(),l=re(),u=re(.2,.3,.9);for(let h=0;h<n;h++){a.subVectors(t[no(h+1,n-1)],t[Vh(h-1,0)]).normalize(),u.addScaledVector(a,-u.dot(a)).normalize(),c.crossVectors(a,u);let d=h>n-5&&h<n-2?e*1.2:e;for(let p=0;p<=s;p++){let x=p/s*2*ji,v=(h*(s+1)+p)*3;l.copy(u).multiplyScalar($i(x)).addScaledVector(c,Oe(x)),r.array[v]=t[h].x+l.x*d,r.array[v+1]=t[h].y+l.y*d,r.array[v+2]=t[h].z+l.z*d,o.array[v]=l.x,o.array[v+1]=l.y,o.array[v+2]=l.z}}r.needsUpdate=o.needsUpdate=!0}};function nm(i){let n=[],s=[],r=[],o=[];for(let c=0;c<=14;c++)for(let l=0;l<=40;l++){let u=l/40*2*ji,h=c/14*ji/2,d=1+.07*Oe(u*2+i)+.045*Oe(u*5+i*3)+.03*Oe(h*7+u*3+i),p=$i(u)*$i(h)*d,x=Oe(u)*$i(h)*d,v=Oe(h)*(1+.06*Oe(u*3+i));n.push(p,v,x);let m=re(p,v+.85,x*.8).normalize();s.push(m.x,m.y,m.z),r.push(2,p*.22+i,(v+x)*.22,1)}for(let c=0;c<14;c++)for(let l=0;l<40;l++){let u=c*41+l,h=u+40+1;o.push(u,u+1,h,h,u+1,h+1)}let a=new ge;return a.setAttribute("position",new Zt(n,3)),a.setAttribute("normal",new Zt(s,3)),a.setAttribute("kind",new Zt(r,4)),a.setIndex(o),a}function qy(){let i=[];for(let n=0;n<=90;n++){let s=n/90*2*ji;i.push(re((Oe(s)+2*Oe(2*s))*.125,($i(s)-2*$i(2*s))*.125,-Oe(3*s)*.135))}let t=Qr(i,i.map(()=>.118),11),e=t.attributes.kind;for(let n=0;n<e.count;n++)e.setX(n,5),e.setY(n,e.getY(n)*.3),e.setW(n,0);return t}var om=(i,t)=>new zi(i.map(e=>re(...e)),!1,"centripetal").getPoints(t),am=i=>[[-i*.092,-.215,0],[-i*.064,-.135,.002],[-i*.032,-.062,.004*i],[0,0,.008*i],[i*.064,.072,.004],[i*.1,.15,0],[i*.09,.226,0],[i*.048,.282,0],[i*.006,.306,0]];function im(i){let t=om(am(i),56),e=t.length,n=Qr(t,t.map((o,a)=>{let c=a/(e-1);return c>.84?.0135*(1-(c-.84)/.16)+.0012:.0115+.0065*rm(-(((c-.41)/.045)**2))}),18),s=n.attributes.kind,r=n.attributes.normal;for(let o=0;o<s.count;o++){let a=s.getY(o),c=r.getX(o)*.75+r.getY(o)*.6+r.getZ(o)*.25,l=.5+.5*Oe(a*31+i*1.7)+.35*Oe(a*73+2);s.setW(o,a<.14?0:zh((c-.3)*4.5,0,1)*zh((l-.3)*5,0,1))}return n}function sm(i){let t=om(am(i).slice(0,3),40).slice(0,26),e=t[0].clone().addScaledVector(t[1].clone().sub(t[0]).normalize(),-.012);t.unshift(e);let n=t.length,s=Qr(t,t.map((o,a)=>{let c=a/(n-1);return .0045+.0165*Math.sqrt(Vh(1-(2*c-1)**10,0))+.0035*Oe(c*ji)}),14),r=s.attributes.kind;for(let o=0;o<r.count;o++)r.setX(o,11),r.setW(o,.5);return s}var Xy=()=>new je({glslVersion:ln,side:Ze,transparent:!1,depthWrite:!1,depthFunc:Fr,blending:vs,blendSrc:Vi,blendDst:ys,blendSrcAlpha:_s,blendDstAlpha:ki,vertexShader:"in vec3 position;uniform mat4 projectionMatrix,viewMatrix,modelMatrix;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(.07,.14,.32,.21);}"}),Cc=class{constructor(t,e){let n=(a,c=t,l=22)=>{let u=new me(a,c);return u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.visible=!1,u.renderOrder=l,e.add(u),this.all.push(u),u},s=Xy();this.all=[],this.bl=n(nm(1.3),t,20),this.br=n(nm(4.1),t,20);let r=qy(),o=[im(1),im(-1)];this.kn=n(r),this.tube=new kh(26,9),this.rope=n(this.tube.g),this.arm=o.map(a=>n(a)),this.grip=[sm(1),sm(-1)].map(a=>n(a)),this.ks=[0,1,2].map(()=>n(r,s,21)),this.rs=[0,1].map(()=>n(this.tube.g,s,21)),this.as=o.map(a=>[0,1,2].map(()=>n(a,s,21))),this.a=.3,this.v=0,this.x=this.y=null,this.on=!1}show(t,e,n,s,r,o,a){if(t!==this.on){this.on=t;for(let Y of this.all)Y.visible=t}if(!t)return;let c=innerWidth,l=innerHeight,u=e.h,h=1,d=2*Math.tan(s.fov*ji/360)*h/l,p=s.matrixWorld,x=(Y,ct,Tt=0)=>re((Y-c/2)*d*(1-Tt),(l/2-ct)*d*(1-Tt),-h*(1-Tt)),v=(Y,ct,Tt,At,qt)=>{Y.matrix.makeBasis(ct,Tt,At).setPosition(qt).premultiply(p),Y.matrixWorldNeedsUpdate=!0},m=e.up_?.55*u:0,f=u*d;v(this.bl,re(2.5*f,0,0),re(0,1.75*f+m*d,0),re(0,0,.8*f),x(1.35*u,l+.4*u)),v(this.br,re(3.3*f,0,0),re(0,2.75*f+m*d,0),re(0,0,.8*f),x(c-.75*u,l+.42*u));let y=[...e.F.values()].find(Y=>Y.k==="stick"),A=e.bx,T=e.by;if(y){let Y=y.x-A,ct=y.y-T,Tt=Wy(Y,ct),At=u*.95,qt=no(Tt,At)/(Tt||1);A+=Y*qt,T+=ct*qt}this.x===null&&(this.x=A,this.y=T);let w=1-rm(-a*(y?26:9));this.x+=(A-this.x)*w,this.y+=(T-this.y)*w;let _=1.16*f,g=.5+(this.x-1.75*u)/u*1.1,S=$i(g),C=Oe(g),R=.9*f,D=x(this.x,this.y,R+.3*f),F=re(S*_,C*_,0),P=re(-C*_,S*_,0);v(this.kn,F,P,re(0,0,_),D);let O=-.13*f,W=-.17*f;this.ks.forEach((Y,ct)=>v(Y,F.clone().multiplyScalar((.96+.07*ct)*1.04/(1-R-.3*f)),P.clone().multiplyScalar((.96+.07*ct)*1.04/(1-R-.3*f)),re(0,0,.02*f),x(this.x+O/d*(1+.35*ct),this.y-W/d*(1+.35*ct),-.04)));let Z=x(-.55*u,l+.1*u,R),H=D.clone().add(re(-.36*_,-.16*_,0)),K=[];for(let Y=0;Y<26;Y++){let ct=Y/25,Tt=Z.clone().lerp(H,ct);Tt.y-=Oe(ct*ji)*.2*f,Tt.x+=Oe(ct*ji*2)*.1*f,K.push(Tt)}this.tube.set(K,.135*f),v(this.rope,re(1,0,0),re(0,1,0),re(0,0,1),re()),this.rs.forEach((Y,ct)=>v(Y,re(1,0,0),re(0,1,0),re(0,0,.1),re(O*(.8+.4*ct),W*(.8+.4*ct),0).multiplyScalar(1.04/(1-R)).add(re(0,0,-1.04+.1*(1-R)))));let z=n?1:0;this.v+=(((z?-.02:.33)-this.a)*420-this.v*24)*no(a,.03),this.a=zh(this.a+this.v*no(a,.03),-.03,.5);let I=2.75*f/.52,tt=2.36+(z?.03*Oe(o*57)*no(r/9,1):0)+.015*Oe(o*1.3),J=re($i(tt),Oe(tt),0),at=re(J.y,-J.x,0),B=re(0,0,1),nt=c-1.78*u-(z?.06*u:0),ot=l-1.34*u-m*.8-(z?.06*u:0),vt=x(nt,ot,R).addScaledVector(J,-.045*I);for(let Y of[0,1]){let ct=Y?-1:1,Tt=-ct*this.a,At=$i(Tt),qt=Oe(Tt),Kt=at.clone().multiplyScalar(At).addScaledVector(J,qt).multiplyScalar(I),Ut=J.clone().multiplyScalar(At).addScaledVector(at,-qt).multiplyScalar(I),le=B.clone().multiplyScalar(I),he=vt.clone().add(re(0,0,ct*.006*I));v(this.arm[Y],Kt,Ut,le,he),v(this.grip[Y],Kt,Ut,le,he);let Re=1.04/(1-R);this.as[Y].forEach((oe,pn)=>{let Pe=vt.clone().multiplyScalar(Re);Pe.z=-1.04,v(oe,Kt.clone().multiplyScalar(Re*(1+.02*pn)),Ut.clone().multiplyScalar(Re),re(0,0,I*.05),Pe.add(re(O*(.75+.3*pn),W*(.75+.3*pn),0)))})}}};var{min:na,max:Lc,hypot:io,abs:Iw}=Math,Gh=(i,t,e)=>Lc(t,na(e,i)),ea=()=>performance.now(),Yy=()=>matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches||navigator.maxTouchPoints>0&&/iPhone|iPad|Android/.test(navigator.userAgent),Zy=`
:root{--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px);--st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px)}
html,body{touch-action:none;overscroll-behavior:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
#hands{position:fixed;inset:0;display:none;touch-action:none;user-select:none;-webkit-user-select:none}#hands.on{display:block}
#hands .hs{position:absolute;left:0;top:0;width:0;height:0;opacity:.42;transition:opacity .25s;pointer-events:none}#hands .hs.held{opacity:1;transition:none}
#hands .hr,#hands .hk{position:absolute;border-radius:50%;box-sizing:border-box}#hands .hr{left:calc(var(--h)*-1);top:calc(var(--h)*-1);width:calc(var(--h)*2);height:calc(var(--h)*2)}#hands .hk{left:calc(var(--h)*-.46);top:calc(var(--h)*-.46);width:calc(var(--h)*.92);height:calc(var(--h)*.92);will-change:transform}
#hands .hb{position:absolute;display:grid;place-items:center;box-sizing:border-box;border-radius:50%;padding:0;margin:0;pointer-events:none;transition:transform .09s,opacity .2s}#hands .hb.down{transform:scale(.9)}#hands .hb.no{opacity:.4}#hands .hb svg{width:62%;height:62%;overflow:visible;display:block}#hands .hb span{position:absolute;left:50%;top:100%;transform:translate(-50%,-.2em);font-size:calc(var(--h)*.25);line-height:1;white-space:nowrap}
#hands .hp{position:absolute;right:calc(var(--sr) + 10px);top:calc(var(--st) + 8px);width:46px;height:46px;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;padding:0;pointer-events:none}#hands .hp svg{width:46%;height:46%}#hands .hp.down{transform:scale(.9)}
@keyframes hcall{50%{box-shadow:0 0 0 calc(var(--h)*.16) var(--hcall,#ffd34d)}}#hands .hb.call{animation:hcall .7s infinite}`,Ky='<svg viewBox="0 0 20 20"><path d="M6 3v14M14 3v14" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" fill="none"/></svg>',Ic=class{constructor(t){this.o=t,this.x=this.y=this.m=0,this.full=!1,this.b={},this.hit={},this.F=new Map,this.live=!1,this.u=Yy();let e=document.createElement("style");e.textContent=Zy+(t.css||""),document.head.prepend(e);let n=this.e=document.createElement("div");n.id="hands",n.setAttribute("aria-hidden","true"),n.innerHTML=`<div class="hs"><div class="hr"></div><div class="hk"></div></div>${t.buttons.map(s=>`<div class="hb b-${s.id}">${s.icon}<span>${s.name}</span></div>`).join("")}<div class="hp">${Ky}</div>`,(t.parent||document.body).append(n),this.s=n.querySelector(".hs"),this.k=n.querySelector(".hk"),this.p=n.querySelector(".hp"),this.B=t.buttons.map(s=>({...s,e:n.querySelector(".b-"+s.id),show:!0}));for(let s of["touchstart","touchmove"])n.addEventListener(s,r=>{r.cancelable&&r.preventDefault()},{passive:!1});for(let s of["gesturestart","dblclick","contextmenu"])addEventListener(s,r=>{this.u&&r.cancelable&&r.preventDefault()},{passive:!1});n.addEventListener("pointerdown",s=>this.down(s)),n.addEventListener("pointermove",s=>this.move(s));for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,r=>this.up(r,s!=="pointerup"));addEventListener("pointerdown",s=>{s.pointerType==="touch"&&this.use(!0)},!0),addEventListener("pointermove",s=>{s.pointerType==="mouse"&&s.isTrusted&&(s.movementX||s.movementY)&&ea()-(this.at||-9e9)>1200&&this.use(!1)},!0),addEventListener("keydown",s=>{s.isTrusted&&!["VolumeUp","VolumeDown","AudioVolumeUp","AudioVolumeDown","Unidentified"].includes(s.key)&&this.use(!1)},!0);for(let s of["blur","pagehide","orientationchange"])addEventListener(s,()=>this.drop());document.addEventListener("visibilitychange",()=>{document.hidden&&this.drop()}),addEventListener("resize",()=>this.size()),this.size(),document.documentElement.classList.toggle("touch",this.u)}use(t){t&&(this.at=ea()),t!==this.u&&(this.u=t,document.documentElement.classList.toggle("touch",t),t||this.drop(),this.paint(),this.o.using?.(t))}on(t){t!==this.live&&(this.live=t,t||this.drop(),this.paint())}paint(){this.e.classList.toggle("on",this.u&&this.live)}size(){let t=innerWidth,e=innerHeight,n=na(t,e);this.h=Gh(n*.158,48,78);let s=getComputedStyle(document.documentElement),r=a=>{let c=document.createElement("i");c.style.cssText=`position:absolute;visibility:hidden;width:var(${a})`,document.body.append(c);let l=c.offsetWidth;return c.remove(),l};this.sl=r("--sl"),this.sr=r("--sr"),this.sb=r("--sb"),this.st=r("--st"),document.documentElement.style.setProperty("--h",this.h+"px"),this.up_=e>t;let o=this.up_?.55:0;this.lift=o;for(let a of this.B)a.R=a.r*this.h,a.X=t-this.sr-(a.at[0]+.12)*this.h,a.Y=e-Lc(this.sb,6)-(a.at[1]+o)*this.h,Object.assign(a.e.style,{left:a.X-a.R+"px",top:a.Y-a.R+"px",width:a.R*2+"px",height:a.R*2+"px"});this.rest()}rest(){this.bx=this.sl+this.h*1.75,this.by=innerHeight-Lc(this.sb,6)-this.h*(1.6+this.lift),this.s.style.transform=`translate(${this.bx}px,${this.by}px)`,this.k.style.transform="",this.s.classList.remove("held","full")}over(t,e,n=1.16){let s=null,r=1e9;for(let o of this.B)if(o.show){let a=io(t-o.X,e-o.Y)/o.R;a<n&&a<r&&(r=a,s=o)}return s}low(t,e){t.b=e,this.b[e.id]=1,this.hit[e.id]=1,e.e.classList.add("down");try{navigator.vibrate?.(7)}catch{}this.o.press?.(e.id)}lift_(t){let e=t.b;e&&(t.b=null,![...this.F.values()].some(n=>n.b===e)&&(this.b[e.id]=0,e.e.classList.remove("down"),this.o.release?.(e.id)))}down(t){if(t.pointerType==="mouse")return;t.preventDefault();try{this.e.setPointerCapture(t.pointerId)}catch{}let e=t.clientX,n=t.clientY,s=innerWidth,r=innerHeight,o={x:e,y:n,x0:e,y0:n,t:ea(),far:0,k:"look"},a=this.p.getBoundingClientRect();if(e>a.left-10&&n<a.bottom+10&&e<a.right+12){o.k="pause",this.p.classList.add("down"),this.F.set(t.pointerId,o);return}let c=this.over(e,n);if(c){o.k="button",this.F.set(t.pointerId,o),this.low(o,c);return}let l=[...this.F.values()];if(!l.some(u=>u.k==="stick")&&e<s*(this.up_?.56:.44)&&n>r*(this.up_?.48:.22))o.k="stick",this.bx=Gh(e,this.h*.7+this.sl*.4,s),this.by=na(n,r-this.h*.55),this.s.classList.add("held"),this.s.style.transform=`translate(${this.bx}px,${this.by}px)`,this.stick(e,n);else{let u=l.find(h=>h.k==="look");u?(o.k="look",o.two=u.two=!0,this.pin=io(u.x-e,u.y-n),clearTimeout(u.hold),this.stop(u)):this.o.aim&&(o.hold=setTimeout(()=>{o.far<9&&!o.two&&this.F.has(t.pointerId)&&(o.k="aim",this.o.aim(o.x,o.y,1))},230))}this.F.set(t.pointerId,o)}stick(t,e){let n=this.h*.95,s=t-this.bx,r=e-this.by,o=io(s,r);if(o>n*1.3){let u=(o-n*1.3)/o;this.bx+=s*u,this.by+=r*u,this.s.style.transform=`translate(${this.bx}px,${this.by}px)`,s=t-this.bx,r=e-this.by,o=n*1.3}let a=Gh((o-n*.12)/(n*.68),0,1);this.x=o?s/o*a:0,this.y=o?r/o*a:0,this.m=a;let c=this.full;this.full=o>n*(c?.84:.98),this.full!==c&&this.s.classList.toggle("full",this.full);let l=na(o,n)/(o||1);this.k.style.transform=`translate(${s*l}px,${r*l}px)`}move(t){let e=this.F.get(t.pointerId);if(!e)return;for(let a of t.getCoalescedEvents?.().slice(-1)||[t])t=a;let n=t.clientX,s=t.clientY,r=n-e.x,o=s-e.y;if(e.x=n,e.y=s,e.far=Lc(e.far,io(n-e.x0,s-e.y0)),e.k==="stick")this.stick(n,s);else if(e.k==="aim")this.o.aim(n,s,1);else if(e.k==="button"){let a=this.over(n,s,.7);a&&a!==e.b&&(!e.b||io(n-e.b.X,s-e.b.Y)>e.b.R)&&(this.lift_(e),this.low(e,a))}else if(e.k==="look"){if(e.two){let a=[...this.F.values()].filter(c=>c.k==="look");if(a.length>1){let c=io(a[0].x-a[1].x,a[0].y-a[1].y);this.pin>20&&this.o.zoom?.(this.pin/c),this.pin=c}return}if(e.far>9){let a=393/na(innerWidth,innerHeight,640);this.o.look?.(r*a,o*a)}}}stop(t){t.k==="aim"&&(this.o.aim(t.x,t.y,0),t.k="done")}up(t,e){let n=this.F.get(t.pointerId);if(!n)return;this.F.delete(t.pointerId),clearTimeout(n.hold),this.stop(n),n.k==="button"&&this.lift_(n);let s=!e&&ea()-n.t<260&&n.far<13&&!n.two;n.k==="pause"&&(this.p.classList.remove("down"),!e&&n.far<40&&this.o.pause?.()),n.k==="stick"?(this.x=this.y=this.m=0,this.full=!1,this.rest(),s&&ea()-n.t<200&&this.o.tap?.(n.x,n.y)):n.k==="look"&&s&&this.o.tap?.(n.x,n.y)}drop(){for(let[t,e]of[...this.F])this.up({pointerId:t},!0);this.x=this.y=this.m=0,this.full=!1,this.hit={};for(let t of this.B)this.b[t.id]=0,t.e.classList.remove("down");this.p.classList.remove("down"),this.rest()}took(t){let e=this.hit[t];return this.hit[t]=0,e}call(t,e){let n=this.B.find(s=>s.id===t);n&&n.c!==e&&(n.c=e,n.e.classList.toggle("call",e))}dim(t,e){let n=this.B.find(s=>s.id===t);n&&n.n!==e&&(n.n=e,n.e.classList.toggle("no",e))}};var od=document.getElementById("c"),ad=new URLSearchParams(location.search),Xt=new uc({canvas:od,antialias:!1,powerPreference:"high-performance"});Xt.debug.checkShaderErrors=ad.has("check");Xt.autoClear=!1;Xt.setPixelRatio(1);Xt.outputColorSpace=Hs;var we=Xt.getContext();we.getExtension("EXT_color_buffer_float");we.getExtension("EXT_color_buffer_half_float");var Nt=(i=0,t=0,e=0)=>new k(i,t,e),{min:xe,max:Rn,abs:Tn,exp:is,sin:An,cos:dr,PI:ha,random:ut}=Math,En=(i,t,e)=>Rn(t,xe(e,i)),ma=new me(new ge().setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3)),null);ma.frustumCulled=!1;var wm=new ri().add(ma),Tm=new Zs,Am="in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}",$n=(i,t={},e={})=>new je({glslVersion:ln,vertexShader:Am,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,...e}),ai=(i,t)=>{ma.material=i,Xt.setRenderTarget(t),Xt.render(wm,Tm)},Kn=(i,t,e={})=>new $e(i,t,{type:vn,depthBuffer:!1,minFilter:Le,magFilter:Le,...e}),so=(i,t,e={})=>{let n=Kn(t,t,{type:ke,generateMipmaps:!0,minFilter:Gn,wrapS:hs,wrapT:hs,...e});return ai($n(i,{uN:{value:t}}),n),n.texture},lm=async i=>new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(i),t=>t.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),cm=(i,t,e,n,s)=>{let r=new Ws(i,t,e,n);return r.format=s,r.minFilter=r.magFilter=Le,r.unpackAlignment=1,r.needsUpdate=!0,r},jh=window.ICE,go=new on(await createImageBitmap(new Blob([Uint8Array.from(atob(jh.lake),i=>i.charCodeAt(0))],{type:"image/jpeg"})));go.flipY=!1;go.wrapS=hs;go.generateMipmaps=!0;go.minFilter=Gn;go.needsUpdate=!0;var Jn=Nt(.62,.4,-.7).normalize(),Jy=Nt(4.3,3.15,2.05),Xe=new $o,pr={trout:{at:[.1,-.075,.02],s:.262},mitt:{at:[-.6,.11,-.2],s:.16}},um={wrapS:Mn,wrapT:Mn},lt=i=>({value:i}),Lt={tPano:lt(go),tFrost:lt(so(xp,1024)),tLake:lt(so(_p,1024)),tThr:lt(so(yp,512)),tRip:lt(so(vp,512,{type:vn})),tRest:lt(null),tLeaf:lt(so(Sp,256,um)),tFins:lt(so(Mp,1024,um)),tState:lt(null),tLight:lt(null),tCau:lt(null),tFir:lt(null),tSh:lt(null),uShM:lt(new fe),uShN:lt(Nt(.5,.5,2)),tTrout:lt(cm(await lm(jh.trout),240,80,72,bn)),tMitt:lt(cm(await lm(jh.mitt),64,84,32,Qs)),uSun:lt(Jn),uSunC:lt(Jy),uLo:lt(Nt()),uHi:lt(Nt()),uLo0:lt(Nt(...Xe.lo0)),uHi0:lt(Nt(...Xe.hi0)),uSl:lt(Nt()),uL0:lt(Nt()),uL1:lt(Nt()),uL2:lt(Nt()),uLT:lt(Nt()),uTurn:lt(new Wt(1,0)),uR:lt(.02),uW:lt(0),uBase:lt(.37),uT:lt(0),uWet:lt(.1),uPud:lt(0),uPix:lt(.001),uFir:lt(new ue),uM:lt(new Gt),uP:lt(Nt()),uEye:lt(Nt()),uFinC:lt([]),uFinA:lt([]),uFinB:lt([]),uFinK:lt([]),uGaze:lt([Nt(0,0,1),Nt(0,0,-1)]),uLeaf:lt([[-.18,.215,.33,.095],[.3,.165,.38,.085],[.62,.2,.1,.1],[.7,.06,.36,.07],[-.7,.15,.34,.08],[.05,.225,-.25,.1],[-.33,.17,-.4,.085],[.45,.19,-.36,.09],[.83,.13,-.2,.075]].map(i=>new ue(...i))),uLean:lt([[.25,.75,.6,.4],[-.35,.62,.7,2.1],[.4,.8,.45,3.9],[.55,.3,.78,5],[-.3,.55,.78,1.2],[.1,.95,.2,.9],[-.2,.8,-.5,2.6],[.3,.7,-.6,4.4],[.8,.5,-.2,5.7]].map(i=>{let t=Nt(i[0],i[1],i[2]).normalize();return new ue(t.x,t.y,t.z,i[3])}))};{let i=n=>(n<0?.125:.05)*n*n,t=pr.trout.s,e=Nt(...pr.trout.at);for(let[n,s,r,o,a,c,l,u]of[[[-1.8,0,0],[-1,0,.46],[0,1,0],.98,.66,.24,.05,0],[[.02,.44,0],[-.42,.9,.02],[.92,.39,-.02],.5,.4,.13,.1,1],[[-1.12,.185,0],[-.8,.6,.05],[.6,.8,0],.19,.095,.1,0,2],[[-1.05,-.19,0],[-.5,-.86,.1],[.86,-.5,-.1],.42,.22,.12,.1,3],[[-.12,-.43,.13],[-.62,-.66,.42],[.74,-.66,.1],.4,.16,-.1,.14,4],[[-.12,-.43,-.13],[-.62,-.66,-.42],[.74,-.66,-.1],.4,.16,.1,-.14,4],[[.9,-.33,.29],[-.7,-.42,.58],[.42,-.9,-.14],.58,.22,-.16,.12,5],[[.9,-.33,-.29],[-.7,-.42,-.58],[.42,-.9,.14],.58,.22,.16,-.12,5]]){let h=Nt(...s).normalize(),d=Nt(...r);d.addScaledVector(h,-d.dot(h)).normalize(),Lt.uFinC.value.push(Nt(n[0],n[1],n[2]+i(n[0])).multiplyScalar(t).add(e)),Lt.uFinA.value.push(h.multiplyScalar(o*t)),Lt.uFinB.value.push(d.multiplyScalar(a*t)),Lt.uFinK.value.push(new ue(c,l,u,0))}}Lt.tFir.value=Lt.tCau.value=Lt.tState.value=Lt.tSh.value=Lt.tLake.value;var Jc=matchMedia("(pointer:coarse)").matches,Is=Jc?2048:3072,ro=Is/8,oo=Is/4,ts=Kn(Is,Is,{type:ke,generateMipmaps:!0,minFilter:Gn,anisotropy:4}),Qh=Kn(ro*3,oo*3,{type:ke,depthBuffer:!0,minFilter:ce,magFilter:ce}),hm=$n("precision highp float;uniform sampler2D tA;uniform vec2 uAt;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy-uAt)*3;vec4 c=vec4(0);for(int i=0;i<9;i++)c+=texelFetch(tA,p+ivec2(i%3,i/3),0);o=c/9.;}",{tA:{value:Qh.texture},uAt:{value:new Wt}});{let i=new je({glslVersion:ln,side:Ze,uniforms:Lt,vertexShader:"in vec3 position,normal,color;uniform mat4 projectionMatrix,viewMatrix;out vec3 vN,vC,vL;void main(){vL=position;vN=normal;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:wi(Ie+Hn)+"uniform vec3 cameraPosition;in vec3 vN,vC,vL;out vec4 o;void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vL);float w=step(.6,vC.r);if(dot(n,V)<0.&&w<.5)n=-n;float r=length(vL.xz)/(.285*(2.3-vL.y)+.06),ao=mix(.42,1.,smoothstep(.1,.9,r)),s=dot(vec3(vL.x,0.,vL.z),uSun),sh=smoothstep(-.34,.10,s)*mix(.55,1.,smoothstep(.3,.9,r));vec3 c=vC*(uSunC*(.12+.80*max(dot(n,uSun),0.))*sh+amb(n)*ao*.85);c+=(1.-w)*vC*vec3(1.1,1.,.5)*uSunC*.25*smoothstep(.6,1.,r)*max(dot(-V,uSun),0.);o=vec4(sqrt(clamp(c*.25,0.,1.)),1.);}"}),t=new Ks(-.861,.861,2.392,0,.1,20),e=new ri,n=[Tc(2.3),Tc(2.3,.8),Bh(),Bh()];Xt.setRenderTarget(ts),Xt.setClearColor(0,0),Xt.clear(),ts.scissorTest=!0,n.forEach((s,r)=>{let o=new me(s,i);o.frustumCulled=!1,e.add(o);for(let a=0;a<8;a++){let c=a/8*2*ha;t.position.set(An(c)*8,0,dr(c)*8),t.lookAt(0,0,0),t.updateMatrixWorld(),Xt.setRenderTarget(Qh),Xt.setClearColor(0,0),Xt.clear(),Xt.render(e,t),ts.viewport.set(a*ro,r*oo,ro,oo),ts.scissor.set(a*ro,r*oo,ro,oo),hm.uniforms.uAt.value.set(a*ro,r*oo),ai(hm,ts)}e.remove(o),s.dispose()}),ts.viewport.set(0,0,Is,Is),ts.scissor.set(0,0,Is,Is),Qh.dispose(),ts.scissorTest=!1,Xt.setRenderTarget(null)}var Pi=tm(),gr=new je({glslVersion:ln,side:Ze,vertexShader:wh.v,fragmentShader:wh.f(),uniforms:{...Lt,uHo:lt(Pi.house.o),uHr:lt(Pi.house.r),uHt:lt(Pi.house.t),tTrk:lt(null),uLen:lt(1024*un*2),uFoot0:lt(Kr),uFoot:lt(Array.from({length:12},()=>new ue))}}),Em=Qp(Pi.geo),$y=Em.map(i=>{let t=new me(i,gr);return t.frustumCulled=!i.all,t.matrixAutoUpdate=!1,t}),rs=new ri().add(...$y),Ls=new Float32Array(1024*4),mo=new Br(Ls,1024,1,bn,an);we.getExtension("OES_texture_float_linear");mo.minFilter=mo.magFilter=Le;mo.needsUpdate=!0;gr.uniforms.tTrk.value=mo;var ld=(i,t)=>{let e=new kr;return e.setAttribute("position",new Zt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.instanceCount=i,e},Ds=em(),da=ld(Ds.length);da.setAttribute("at",new kn(Float32Array.from(Ds.flatMap(i=>[i.x,i.y,i.z,i.h*1.04])),4));da.setAttribute("how",new kn(Float32Array.from(Ds.flatMap(i=>[i.k,i.v,0,0])),4));var dm={...Lt,tTree:lt(ts.texture),uFrom:Lt.uEye,uFlat:lt(0)},Rm=i=>new je({glslVersion:ln,side:Ze,vertexShader:Th.v,fragmentShader:Th.f(i),uniforms:i?{...dm,uFrom:lt(Jn),uFlat:lt(1),tSh:lt(Lt.tLake.value)}:dm}),$c=ld(0),Gc=new kn(new Float32Array(Ds.length*4),4),Hc=new kn(new Float32Array(Ds.length*4),4),cd=new me($c,Rm(!1));Gc.usage=Hc.usage=ws;$c.setAttribute("at",Gc);$c.setAttribute("how",Hc);cd.frustumCulled=!1;rs.add(cd);var or={p:Nt(1e9),f:Nt(),i:Array.from({length:Ds.length},(i,t)=>t),r:new Float32Array(Ds.length)};function jy(i){let t=i.getWorldDirection(Nt()).setY(0).normalize(),e=i.position;if(e.distanceToSquared(or.p)<16&&t.dot(or.f)>.992)return;or.p.copy(e),or.f.copy(t);let n=or.r;for(let a=0;a<n.length;a++){let c=Ds[a],l=c.x-e.x,u=c.z-e.z,h=Math.hypot(l,u);n[a]=h>434||l*t.x+u*t.z<h*.3-8?1e9:h}or.i.sort((a,c)=>n[a]-n[c]);let s=0,r=da.attributes.at.array,o=da.attributes.how.array;for(let a of or.i){if(n[a]>1e8)break;for(let c=0;c<4;c++)Gc.array[s*4+c]=r[a*4+c],Hc.array[s*4+c]=o[a*4+c];s++}$c.instanceCount=s,Gc.needsUpdate=Hc.needsUpdate=!0}var jc=new Do(1,1,9,5,!0);{let i=jc.attributes.position;for(let t=0;t<i.count;t++){let e=i.getY(t)+.5,n=1+.16*An(e*21);i.setXYZ(t,i.getX(t)*n,-e,i.getZ(t)*n)}}var ga=Pi.ice.flatMap((i,t)=>i.row.map(e=>({...e,i:t}))),xr=new kr;xr.index=jc.index;xr.setAttribute("position",jc.attributes.position);xr.setAttribute("normal",jc.attributes.normal);var Qy=new kn(Float32Array.from(ga.flatMap(i=>[i.p.x,i.p.y,i.p.z,i.l])),4),fa=new kn(Float32Array.from(ga.flatMap(i=>[i.w,1,0,0])),4);xr.setAttribute("at",Qy);xr.setAttribute("how",fa);xr.instanceCount=ga.length;var Cm=new me(xr,new je({glslVersion:ln,side:Ze,vertexShader:Ah.v,fragmentShader:Ah.f(),uniforms:Lt}));Cm.frustumCulled=!1;rs.add(Cm);var t1=i=>{let t=new ge,e=i();for(let s in e.attributes)t.setAttribute(s,e.attributes[s]);t.setIndex(e.index);let n=new me(t,gr);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,rs.add(n),n},e1=(()=>{let i=[],t=[],e=[],n=[];for(let a=0;a<=8;a++)for(let c=0;c<=20;c++){let l=c/20*6.2832,u=a/8*1.5708,h=1+.12*An(l*3+1)+.07*An(l*7),d=Nt(dr(l)*dr(u)*h,An(u)*(1+.08*An(l*4)),An(l)*dr(u)*h);i.push(d.x*.85,d.y*.42,d.z*.95);let p=Nt(d.x/.85,d.y/.42,d.z/.95).normalize();t.push(p.x,p.y,p.z),e.push(2,0,0,0)}for(let a=0;a<8;a++)for(let c=0;c<20;c++){let l=a*21+c,u=l+20+1;n.push(l,l+1,u,u,l+1,u+1)}let o=new ge;return o.setAttribute("position",new Zt(i,3)),o.setAttribute("normal",new Zt(t,3)),o.setAttribute("kind",new Zt(e,4)),o.setIndex(n),o})(),ud=Pi.heaps.map(i=>{let t=t1(()=>e1),e=eo(i.s,i.u,-.06),n=Nt().crossVectors(e.n,e.f.t).normalize();return t.matrix.makeBasis(n,e.n,e.f.t.clone().addScaledVector(e.n,-e.f.t.dot(e.n)).normalize()).setPosition(e.p),t.matrixWorldNeedsUpdate=!0,{...i,m:t,on:1}});for(let i of jp()){let t=new me(i,gr);t.frustumCulled=!1,rs.add(t)}{let i=new ge;i.setAttribute("position",new Zt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),i.setIndex([0,1,2,2,1,3]);let t=new me(i,new je({glslVersion:ln,vertexShader:Lh.v,fragmentShader:Lh.f,uniforms:{uAt:lt(Ec(0,2.9,-1.2))},transparent:!0,depthWrite:!1,blending:vs,blendSrc:ki,blendDst:ki,blendSrcAlpha:_s,blendDstAlpha:ki}));t.frustumCulled=!1,t.renderOrder=9,rs.add(t)}var Ii=1024,oa=60,td=26,ns=new $e(Ii*2,Ii,{type:ke,format:Qs,minFilter:ce,magFilter:ce,depthBuffer:!0});ns.depthTexture=new Vn(Ii*2,Ii,Ms);ns.depthTexture.compareFunction=qo;ns.depthTexture.minFilter=ns.depthTexture.magFilter=Le;var Pc=[oa,td].map(i=>new Ks(-i/2,i/2,i/2,-i/2,1,220)),hd=new ri,n1=new je({glslVersion:ln,side:Ze,vertexShader:"in vec3 position;in vec4 kind;uniform mat4 projectionMatrix,viewMatrix;void main(){gl_Position=kind.x>2.5?vec4(3,3,3,1):projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1);}"});{let i=Em.map(e=>{let n=new me(e,n1);return n.frustumCulled=!e.all,n.matrixAutoUpdate=!1,n}),t=new me(da,Rm(!0));t.frustumCulled=!1,hd.add(...i,t)}var ed=Nt(0,1,0).cross(Jn).normalize(),Hh=Jn.clone().cross(ed),fm=(i,t)=>Math.round(i/t)*t;function Lm(i,t){let e=[i,t].map((s,r)=>{let o=(r?td:oa)/Ii;return[fm(s.dot(ed),o),fm(s.dot(Hh),o)]}),n=i.dot(Jn);Pc.forEach((s,r)=>{let o=ed.clone().multiplyScalar(e[r][0]).addScaledVector(Hh,e[r][1]).addScaledVector(Jn,n);s.position.copy(o).addScaledVector(Jn,110),s.up.copy(Hh),s.lookAt(o),s.updateMatrixWorld()}),Lt.uShM.value.multiplyMatrices(Pc[0].projectionMatrix,Pc[0].matrixWorldInverse),Lt.uShN.value.set((e[1][0]-e[0][0])/oa+.5,(e[1][1]-e[0][1])/oa+.5,oa/td),Lt.tSh.value=Lt.tLake.value,ns.viewport.set(0,0,Ii*2,Ii),Xt.setRenderTarget(ns),Xt.clear();for(let s of[1,0])ns.viewport.set(s?0:Ii,0,Ii,Ii),Xt.setRenderTarget(ns),Xt.render(hd,Pc[s]);Lt.tSh.value=ns.depthTexture}var lr=Kn(768,512),Uc=lr.clone(),Wh=$n(wi(bp),{...Lt,uDt:lt(0),tOld:lt(null)}),ss=new Eo(56,24,28,{type:vn,depthBuffer:!1});ss.texture.minFilter=ss.texture.magFilter=Le;ss.texture.wrapS=ss.texture.wrapT=ss.texture.wrapR=Mn;var i1=wi(Rp(pr)).replace("vec2(72.,32.)","vec2(56.,24.)"),Im=Kn(9,3,{type:an,format:Qs,minFilter:ce,magFilter:ce}),s1=$n(Np(),{...Lt}),Oc=$n(Up(i1),{...Lt,uZ:lt(0),tLamp:lt(Im.texture)}),r1=null,wt=new vc;function dd(){let i=wt.X,t=wt.Y,e=wt.Z;Lt.uM.value.set(i.x,t.x,e.x,i.y,t.y,e.y,i.z,t.z,e.z),Lt.uLo.value.set(...Xe.lo),Lt.uHi.value.set(...Xe.hi),Lt.uR.value=Xe.round,Lt.uW.value=Xe.wave,Lt.uP.value.copy(wt.pos).addScaledVector(t,-Xe.lo[1]+.012);let n=Lt.uSl.value.set(Jn.dot(i),Jn.dot(t),Jn.dot(e)),s=1/1.31,r=[];for(let o=0;o<3;o++){let a=Nt();a.setComponent(o,Math.sign(n.getComponent(o))||1);let c=n.dot(a),l=Math.sqrt(1-s*s*(1-c*c));[Lt.uL0,Lt.uL1,Lt.uL2][o].value.copy(n).multiplyScalar(s).addScaledVector(a,l-s*c).normalize(),r.push((1-.018-.982*Math.pow(1-c,5))*xe(c/l*1.25+.1,1))}Lt.uLT.value.set(...r)}function Pm(i){Wh.uniforms.uDt.value=i,Wh.uniforms.tOld.value=lr.texture,Lt.tState.value=lr.texture,ai(Wh,Uc),[lr,Uc]=[Uc,lr],Lt.tState.value=lr.texture}function Dm(i){let t=i?r1:Oc;i||ai(s1,Im),ma.material=t;for(let e=0;e<28;e++)t.uniforms.uZ.value=(e+.5)/28,Xt.setRenderTarget(ss,e),Xt.render(wm,Tm);Lt.tLight.value=ss.texture}var pm=[Nt(0,0,1),Nt(0,0,-1)],yn={x:0,y:0,vx:0,vy:0};function o1(i,t){let e=xe(i,.03);yn.vx+=(-yn.x*210-yn.vx*7)*e,yn.vy+=(-yn.y*210-yn.vy*7)*e,yn.x+=yn.vx*e,yn.y+=yn.vy*e;let n=t.clone().sub(Lt.uP.value),s=Nt(n.dot(wt.X),n.dot(wt.Y),n.dot(wt.Z)),r=wt.f.t,o=Nt(r.dot(wt.X),r.dot(wt.Y),r.dot(wt.Z)),a=En((wt.v-9)/5,0,.8);for(let c=0;c<2;c++){let l=c?-1:1,u=s.clone().sub(Nt(1.64,.085,.134+.205*l).multiplyScalar(pr.trout.s).add(Nt(...pr.trout.at))).normalize().lerp(o,a);u.x+=yn.x,u.y+=yn.y,u.x/=1.31,u.y/=1.31,u.z=l*Rn(u.z*l,.02),u.normalize();let h=Math.hypot(u.x,u.y),d=xe(h,.62)/(h||1);u.x*=d,u.y*=d,u.z=l*Math.sqrt(1-xe(h,.62)**2),pm[c].lerp(u,1-is(-i*22)).normalize(),Lt.uGaze.value[c].copy(pm[c])}}var pa=Jc?1900:4600,fd=10,Fm=new Float32Array(pa*fd),Nm=()=>{let i=ld(pa),t=[4,4,1].map(e=>{let n=new kn(new Float32Array(pa*e),e);return n.usage=ws,n});return i.setAttribute("position",new Zt([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),["at","how","kind"].forEach((e,n)=>i.setAttribute(e,t[n])),i.a=t,i.instanceCount=0,i},Qc=Nm(),xa=Nm();{let i=new me(xa,new je({glslVersion:ln,vertexShader:Rh.v,fragmentShader:Rh.f}));i.frustumCulled=!1,hd.add(i)}var ur=new me(Qc,new je({glslVersion:ln,vertexShader:Eh.v,fragmentShader:Eh.f,uniforms:{uSunC:Lt.uSunC,uVel:lt(Nt()),tSh:Lt.tSh,uShM:Lt.uShM,uShN:Lt.uShN,uEye:Lt.uEye,uP:Lt.uP,uM:Lt.uM,uLo:Lt.uLo,uHi:Lt.uHi,uPix:Lt.uPix,uT:Lt.uT,tLake:Lt.tLake,uSunV:lt(Nt()),tDepth:lt(null),uRes:lt(new Wt),uNF:lt(new Wt)},transparent:!0,depthWrite:!1,blending:vs,blendSrc:Vi,blendDst:ys,blendSrcAlpha:_s,blendDstAlpha:ys}));ur.frustumCulled=!1;var a1=new ri().add(ur),Um=new me(xa,ur.material),mm=new ri().add(Um);Um.frustumCulled=!1;var qh=0,pd=0,Om=Qc.a.map(i=>i.array),l1=xa.a.map(i=>i.array),mr=(i,t,e,n,s,r,o,a,c)=>{let l=qh*fd;qh=(qh+1)%pa;let u=Fm;u[l]=i,u[l+1]=t,u[l+2]=e,u[l+3]=n,u[l+4]=s,u[l+5]=r,u[l+6]=o,u[l+7]=0,u[l+8]=a,u[l+9]=c},c1=i=>Nt(ut()-.5,ut()-.5,ut()-.5).multiplyScalar(2*i);function ia(i,t,e,n,s=0,r=.03){Jc&&(e*=.6);for(let o=0;o<e;o++){let a=s?.55+.4*ut():.5+.6*ut(),c=s?.5:.2,l=()=>(ut()-.5)*2;mr(i.x+c*l(),i.y+c*l()*.6,i.z+c*l(),t.x*a+n*l(),t.y*a+n*l()+n*.6*ut(),t.z*a+n*l(),r*(.4+1.2*ut()*ut()),s?.5+.9*ut():.6+.9*ut(),s)}}function u1(i){let t=Fm,e=be.position,n=wt.pos.x+wt.Y.x*.47-e.x,s=wt.pos.y+wt.Y.y*.47-e.y,r=wt.pos.z+wt.Y.z*.47-e.z,o=Math.hypot(n,s,r)||1,a=n/o,c=s/o,l=r/o,u=1-is(-i*16),h=is(-i*.5),d=is(-i*2.6),p=wt.f.t,x=wt.v*.52*(1-d),v=p.x*x,m=p.y*x,f=p.z*x,y=0,A=0;for(let T=0;T<pa;T++){let w=T*fd;if(!t[w+8])continue;let _=t[w+7]+=i,g=t[w+8];if(_>g){t[w+8]=0;continue}let S=t[w+9];if(t[w+4]-=(S===1?1.5:S?2.6:9.8)*i,S){if(t[w+3]=t[w+3]*d+v,t[w+4]=t[w+4]*d+m,t[w+5]=t[w+5]*d+f,S===1){let W=t[w]-e.x,Z=t[w+1]-e.y,H=t[w+2]-e.z,K=W*a+Z*c+H*l;if(K>0&&K<o-.1){let z=W-a*K,I=Z-c*K,tt=H-l*K,J=Math.hypot(z,I,tt)||.01,at=K/o*1.12+.1+t[w+6]*1.6-J;if(at>0){let B=u*at*9/J;t[w+3]+=z*B,t[w+4]+=I*B*(I<0?.35:1),t[w+5]+=tt*B}}}}else t[w+3]*=h,t[w+4]*=h,t[w+5]*=h;t[w]+=t[w+3]*i,t[w+1]+=t[w+4]*i,t[w+2]+=t[w+5]*i;let C=_/g,R=S===1,D=(R?A:y)*4,[F,P,O]=R?l1:Om;F[D]=t[w],F[D+1]=t[w+1],F[D+2]=t[w+2],F[D+3]=S===1?t[w+6]*(1+2.9*(1-(1-C)*(1-C))):t[w+6]*(1-.4*C),P[D]=t[w+3],P[D+1]=t[w+4],P[D+2]=t[w+5],P[D+3]=S===1?(1-C)*xe(C*14,1):1-C*C*C,O[D>>2]=S+T*.61803%1*.45,R?A++:y++}pd=y+A;for(let[T,w]of[[Qc,y],[xa,A]]){T.instanceCount=w;for(let _ of T.a)_.clearUpdateRanges(),_.addUpdateRange(0,Rn(w,1)*_.itemSize),_.needsUpdate=!0}}var Me={k:0,g:1,up:0,t:0},Cs=Jc?.5:1;function gm(i,t,e,n,s,r,o,a,c,l){let u=.32+1.12*o,h=(d,p)=>{for(let x=0;x<d;x++){let v=ut(),m=ut(),f=ut(),y=p?2.6*u*(.3+1*m):4.4*Math.sqrt(u)*(.4+.65*m),A=s*(p?.4+2.4*f*(.5+.5*o):.6+3.4*f*(.5+.5*o)),T=r*(p?.55+.3*ut():.48+.34*ut());mr(i.x+t.x*v+n.x*.04,i.y+t.y*v+n.y*.04,i.z+t.z*v+n.z*.04,wt.f.t.x*T+e.x*A+n.x*y,wt.f.t.y*T+e.y*A+n.y*y,wt.f.t.z*T+e.z*A+n.z*y,p===1?.045+.085*ut():p?.0035+.003*ut():.0028+.0055*ut()+.012*Math.pow(ut(),7),p===1?.6+.7*ut():p?.8+1.1*ut():.5+.5*ut(),p)}};h(a,0),h(c,1),h(l,2)}function sa(i,t,e,n){let s=wt.Y,r=wt.f.t,o=wt.f.r,a=(c,l)=>{for(let u=0;u<c*Cs;u++){let h=n?(ut()-.5)*2.6+(n>0?0:ha):ut()*2*ha,d=dr(h),p=An(h),x=(l?1.6+2.6*ut():1.4+3.6*ut())*(.4+.6*e),v=(l?.6+3.2*ut():1.2+4*ut())*Math.sqrt(e),m=l?.62+.25*ut():.6+.3*ut(),f=.5+.4*ut();mr(i.x+(o.x*d+r.x*p)*f,i.y+(o.y*d+r.y*p)*f+.05,i.z+(o.z*d+r.z*p)*f,t.x*m+(o.x*d+r.x*p)*x+s.x*v,t.y*m+(o.y*d+r.y*p)*x+s.y*v,t.z*m+(o.z*d+r.z*p)*x+s.z*v,l===1?.06+.11*ut():l?.004+.003*ut():.003+.007*ut()+.015*Math.pow(ut(),6),l===1?.8+.9*ut():l?.9+1.2*ut():.5+.6*ut(),l)}};a(420*e,0),a(80*e,1),a(110*e,2)}var Dc=Nt(),Xh=Nt(),Yh=Nt();function h1(i,t){let e=t.f.t,n=Ai(t.u),s=dr(n.a),r=An(n.a),o=t.f.r,a=t.f.u,c=o.x*s+a.x*r,l=o.y*s+a.y*r,u=o.z*s+a.z*r,h=t.Y,d=t.v,p=En(t.press,.3,2),x=Xe.hi[0],v=Xe.hi[2];Dc.set(c,l,u);{let y=-d*d*t.f.k.dot(Dc)/9.8*.75+t.w*.2,A=t.h>.02||!t.on?0:En(Tn(y)-.1,0,1.1)*1.25*lo((d-3)/6);Me.k+=(A-Me.k)*(1-is(-i*(A>Me.k?12:3.2))),Tn(y)>.12&&(Me.g=Math.sign(y))}if(t.h>.02||d<.25)return;let m=[[x,v],[x,-v],[-x,v],[-x,-v]].map(([y,A])=>{let T=t.X.x*y+t.Z.x*A,w=t.X.y*y+t.Z.y*A,_=t.X.z*y+t.Z.z*A;return{x:T,y:w,z:_,f:T*e.x+w*e.y+_*e.z,e:T*c+w*l+_*u}});for(let y of[-1,1]){let A=m.reduce((S,C)=>C.f+y*C.e*.12>S.f+y*S.e*.12?C:S),T=m.reduce((S,C)=>y*C.e+C.f*.1>y*S.e+S.f*.1?C:S),w=y===Me.g?Me.k:0,_=t.on?t.brake*lo((d-2)/6):0,g=lo(d/9)*p;if(Yh.set(t.pos.x+A.x,t.pos.y+A.y,t.pos.z+A.z),Xh.set(T.x-A.x,T.y-A.y,T.z-A.z),gm(Yh,Xh,Dc,h,y,d,.05*p,i*g*210*Cs+ut()|0,i*g*18*Cs+ut()|0,0),w>.03||_>.1){let S=Rn(w,_*.45);gm(Yh,Xh,Dc,h,y,d,S,i*1900*S*Cs+ut()|0,i*230*S*Cs+ut()|0,i*260*S*Cs+ut()|0)}}let f=i*d*1.8*p*Cs*lo(d/6)+ut();for(;f>=1;f--){let y=(ut()*2-1)*.95;mr(t.pos.x+c*y-e.x*.55,t.pos.y+l*y+.05-e.y*.55,t.pos.z+u*y-e.z*.55,e.x*d*.4+(ut()-.5),e.y*d*.4+.9*ut(),e.z*d*.4+(ut()-.5),.05+.07*ut(),.5+.6*ut(),1)}if(t.brake>.1&&t.v>1){fn.tip(co);let y=xe(t.v,10),A=i*y*80*t.brake*Cs+ut();for(;A>=1;A--){let T=ut()<.5?-1:1,w=T*(.3+ut()*.22*y),_=1+.3*y*ut();mr(co.x,co.y+.03,co.z,e.x*t.v*.5*ut()+c*w+a.x*_,e.y*t.v*.5+l*w+a.y*_,e.z*t.v*.5*ut()+u*w+a.z*_,...ut()<.2?[.045+.07*ut(),.5+.5*ut(),1]:[.003+.01*ut()*ut(),.4+.5*ut(),0])}}}var lo=i=>(i=En(i,0,1),i*i*(3-2*i)),co=Nt(),fn=new yc,Bm=new bc(gr,rs,new je({glslVersion:ln,vertexShader:Ch.v,fragmentShader:Ch.f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),be=new gn(56,1,.12,1600),Ps={uCam:lt(new Gt),uRes:lt(new Wt),uFov:lt(1)},d1=$n(Vp,{...Lt,...Ps},{depthTest:!0,vertexShader:Am.replace("0.,1.);}","1.,1.);}")}),Wc=$n(Bp(pr),{...Lt,...Ps,tBack:lt(null),tDepth:lt(null),uPV:lt(new fe),uPV0:lt(new fe),uIPV:lt(new fe),uFrame:lt(0),uShut:lt(.55),uJit:lt(new Wt),uOff:lt(new Wt(.5,.5)),uHalf:lt(new Wt(1,1)),uFull:lt(0),tFull:lt(null)},{depthTest:!0,depthWrite:!0,depthFunc:Pr}),f1=$n(Op(pr),Wc.uniforms),Zh=$n(Ep,{tA:lt(null),uStep:lt(new Wt),uRes:lt(new Wt),uCut:lt(0)}),Kh=$n(Ap,{tA:lt(null),tB:lt(null),uRes:Ps.uRes,uSoft:lt(1)}),xm=$n(zp,{tA:lt(null),uRes:Ps.uRes},{transparent:!0,blending:vs,blendSrc:ki,blendDst:Vi,blendSrcAlpha:_s,blendDstAlpha:Vi});{let i=new me(ma.geometry,d1);i.frustumCulled=!1,i.renderOrder=7,rs.add(i)}var tn=0,Je=0,es,hr,uo,ho,qc,Xc,nd=+(ad.get("px")||(matchMedia("(pointer:coarse)").matches?5e5:117e4));function p1(){let i=innerWidth,t=innerHeight,e=xe(devicePixelRatio||1,Math.sqrt(nd/(i*t))),n=Math.round(i*e),s=Math.round(t*e);if(!(n===tn&&s===Je)){tn=n,Je=s,Xt.setSize(tn,Je,!1);for(let r of[es,hr,uo,ho,qc,Xc])r?.depthTexture?.dispose(),r?.dispose();hr=Kn(tn,Je,{depthBuffer:!0,generateMipmaps:!0,minFilter:Gn}),hr.depthTexture=new Vn(tn,Je,Fn),es=Kn(tn,Je,{depthBuffer:!0}),ho=Kn(tn+1>>1,Je+1>>1),uo=Kn(tn+1>>1,Je+1>>1),Wc.uniforms.uHalf.value.set(ho.width,ho.height),qc=Kn(tn>>2,Je>>2),Xc=Kn(tn>>2,Je>>2),Ps.uRes.value.set(tn,Je),be.aspect=tn/Je}}var Ft={p:Nt(),l:Nt(),fov:48,shake:0,orbit:0,first:!0,x:0,bx:0,h:0,cv:0,k:1,dip:0,dv:0,br:0};function m1(i){let t=wt,e=Ai(t.u),n=tn<Je,s=En(t.v/16,0,1.1),r=Ft.first,o=(f=>r?1:1-is(-i*f));Ft.cv=r?t.v:Ft.cv+(t.v-Ft.cv)*o(1.25);let a=En((t.v-Ft.cv)*.72,-.25,2.8),c=t.on?0:1;Ft.x+=(e.x*.55-Ft.x)*o(4.2),Ft.bx+=(e.x-Ft.bx)*o(10),Ft.h+=(t.h-Ft.h)*o(8),Ft.br+=(t.brake-Ft.br)*o(4),Ft.k+=(c-Ft.k)*o(1.4),Ft.dv+=(-(Ft.dip+(c?.075*t.push-.16*xe(t.slip,.3):0))*90-Ft.dv*11)*i,Ft.dip+=Ft.dv*i;let l=4.2+1.35*Ft.br+a+(n?1.5:0)-.75*Ft.k+Ft.dip*2.2,u=Ee(Rn(t.s-l,0)),h=1.9+.48*Ft.br+.1*a+(n?.55:0)-.22*Ft.k+.3*Ft.h+Ft.dip,d=u.p.clone().addScaledVector(u.r,Ft.x+.62*Ft.k).addScaledVector(u.u,h),p=t.f,x=p.p.clone().addScaledVector(p.r,Ft.bx*.85).addScaledVector(p.u,e.y*.7+.3+.55*Ft.h).addScaledVector(p.t,.9+1.3*Ft.k+.5*s);if(t.done){let f=xe(t.done/2.4,1),y=f*f*(3-2*f),A=n?8.6:5.8;Ft.orbit+=i*.1;let T=(n?-.3:-.42)-(n?.12:.22)*An(Ft.orbit*.9),w=t.pos.clone().addScaledVector(t.f.r,An(T)*A).addScaledVector(t.f.t,-dr(T)*A).add(Nt(0,1.85,0));d.lerp(w,y),x.lerp(t.pos.clone().addScaledVector(t.f.t,4.4).add(Nt(0,1.72,0)),y)}Ft.first=!1,Ft.shake*=is(-i*6);let v=s*s*.01*(t.h>.02?0:En(t.press,0,2));be.position.copy(d).add(c1(Ft.shake*.05)).add(Nt(An(fo*61)*v,An(fo*47+1)*v,An(fo*53+2)*v)),Ft.up||=Nt(0,1,0),Ft.up.lerp(Ee(t.s).u.clone().lerp(Nt(0,1,0),.5).normalize(),o(7)),be.up.copy(Ft.up).normalize(),be.lookAt(x);let m=(n?66:t.done?54:47)+(n?9:12)*lo(t.v/15)*(t.on&&!t.done?1:0);Ft.fov+=(m-Ft.fov)*o(2.6),be.fov=Ft.fov,be.updateProjectionMatrix(),be.updateMatrixWorld()}var Bc=0,g1=0,cr=null,fo=0,zc=we.getExtension("EXT_disjoint_timer_query_webgl2");window.gpu=[];var Fc=new fe,id=!1,po=null,vm=Kn(240,135,{type:ke,minFilter:ce,magFilter:ce}),_m=$n(kp,{tA:lt(null)});function ym(){_m.uniforms.tA.value=es.texture,ai(_m,vm);let i=new Uint8Array(32400*4);return Xt.readRenderTargetPixels(vm,0,0,240,135,i),i}var x1=new ri,ca=null,sd="",zm="",Yn="",v1=0;window.gpuM={};function ar(i){Lt.uEye.value.copy(be.position),Ps.uCam.value.setFromMatrix4(be.matrixWorld),Ps.uFov.value=Math.tan(be.fov*ha/360),Lt.uPix.value=2*Ps.uFov.value/Je,Lt.uT.value=fo;let t=null;Yn=sd,zc&&!cr&&(ca&&(Yn=zm=ca[v1++%ca.length]),t=we.createQuery(),we.beginQuery(zc.TIME_ELAPSED_EXT,t)),Yn!=="shade"&&Lm(wt.pos.clone().addScaledVector(wt.f.t,17),wt.pos.clone().addScaledVector(wt.f.t,5)),dd(),Yn!=="light"&&Dm(Yn==="old light"),jy(be),cd.renderOrder=Yn==="wood first"?-1:0,(Bc>.0021||Yn==="sun each time")&&(Pm(xe(Rn(Bc,1e-4),.25)),Bc=0),Bm.show(fn,wt,Xe,Jn,Rn(i,.008)),_1.show(fr.u,fr,Gm,be,wt.v,fo,Rn(i,.008)),Xt.setRenderTarget(hr),Xt.setClearColor(0,0),Xt.clear(!0,!0,!1),Yn!=="world"?Xt.render(rs,be):Xt.render(x1,be),Fc.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse);let e=Wc.uniforms;e.uPV0.value.copy(id?e.uPV.value:Fc),e.uPV.value.copy(Fc),e.uIPV.value.copy(Fc).invert(),id=!0,e.tBack.value=hr.texture,e.tDepth.value=hr.depthTexture,e.uFrame.value=g1++%64,e.uShut.value=i?.55*xe(1/60/i,1.5):0,Lt.tRest.value=null,Yn!=="rest"&&ai(f1,ho),Lt.tRest.value=ho.texture;let n=ur.material.uniforms,s=pd&&Yn!=="snow",r=Yn==="old powder";n.uVel.value.copy(wt.f.t).multiplyScalar(wt.v*.9),n.uSunV.value.copy(Jn).transformDirection(be.matrixWorldInverse),n.tDepth.value=hr.depthTexture,n.uNF.value.set(be.near,be.far),s&&!r&&(n.uRes.value.set(uo.width,uo.height),ur.material.uniformsNeedUpdate=!0,Xt.setRenderTarget(uo),Xt.setClearColor(0,1),Xt.clear(!0,!1,!1),Xt.setClearColor(0,0),Xt.render(mm,be)),Yn!=="set"&&ai(Wc,es);let o=po&&ym();s&&(n.uRes.value.set(tn,Je),r?(ur.material.uniformsNeedUpdate=!0,Xt.setRenderTarget(es),Xt.render(mm,be)):(xm.uniforms.tA.value=uo.texture,ai(xm,es)),ur.material.uniformsNeedUpdate=!0,Xt.setRenderTarget(es),Xt.render(a1,be)),po&&(po=[o,ym()]);let a=Zh.uniforms;a.uRes.value.set(tn>>2,Je>>2),a.tA.value=es.texture,a.uCut.value=1.7,a.uStep.value.set(1.5/(tn>>2),0),ai(Zh,qc),a.tA.value=qc.texture,a.uCut.value=0,a.uStep.value.set(0,1.5/(Je>>2)),ai(Zh,Xc),Kh.uniforms.tA.value=es.texture,Kh.uniforms.tB.value=Xc.texture,ai(Kh,null),t&&(we.endQuery(zc.TIME_ELAPSED_EXT),cr=t)}var km=/^(Meta|Control|Alt|Shift|CapsLock|Tab|Escape|F\d|Audio|Browser|Print|ContextMenu)/,Sn={},Jt=new Rc(window.SOUNDS_||window.SLIDE),_1=new Cc(gr,rs),li=!1,Yc=null,fr=new Ic({css:"#hands .hs,#hands .hb{visibility:hidden}#hands .hp{display:none}",buttons:[{id:"a",name:"",icon:"",at:[1.15,1.15],r:.78}],press:()=>{li=!0,Jt.wake()},tap:()=>{li=!0,Jt.wake()}});fr.on(!0);addEventListener("keydown",i=>{/Arrow|Space|Enter/.test(i.code)&&i.preventDefault(),!i.repeat&&!Sn[i.code]&&(Jt.wake(),(/Space|Enter|Arrow|Key[ADSW]/.test(i.code)||!wt.on&&!km.test(i.code))&&(li=!0)),Sn[i.code]=1});addEventListener("keyup",i=>{Sn[i.code]=0});addEventListener("blur",()=>{for(let i in Sn)Sn[i]=0});var Zc=!1;addEventListener("pointerdown",i=>{Jt.wake(),Zc=!0,fr.u||(li=!0)});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{Zc=!1});for(let i of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(i,()=>Jt.wake(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Jt.c&&(document.hidden?Jt.c.suspend():Jt.c.resume())});addEventListener("contextmenu",i=>i.preventDefault());var Sm=!1,Zn=null,Vm=!1,Gm=!1,Hm=0,ua=0,rd=0;addEventListener("pointermove",i=>{if(i.pointerType!=="mouse"||!(i.movementX||i.movementY))return;let t=i.clientX/innerWidth*2-1;rd=Math.sign(t)*En((Tn(t)-.1)/.5,0,1)});for(let i of["touchstart","touchmove","touchend","touchcancel"])addEventListener(i,t=>{Hm=t.touches.length,i==="touchstart"&&(li=!0),Vm=[...t.touches].some(e=>e.clientX>innerWidth*.5)},{capture:!0,passive:!0});function y1(){Zn=[...navigator.getGamepads?.()||[]].find(n=>n?.connected);let i=n=>Tn(n||0)<.14?0:n,t=(Sn.ArrowRight||Sn.KeyD?1:0)-(Sn.ArrowLeft||Sn.KeyA?1:0)+fr.x,e=Sn.Space||!fr.u&&Zc||Sn.Enter||Sn.ArrowDown||Sn.KeyS||fr.b.a||Vm;if(wt.on||(e||=Tn(t)>.5||Zc||Hm>0||ua>0||Object.keys(Sn).some(n=>Sn[n]&&!km.test(n))||Zn?.buttons.some(n=>n.pressed)||Zn?.axes.some(n=>Tn(n)>.5)),Zn){t+=i(Zn.axes[0])+(Zn.buttons[15]?.pressed?1:0)-(Zn.buttons[14]?.pressed?1:0);let n=!!(Zn.buttons[0]?.pressed||Zn.buttons[7]?.pressed);n&&!Sm&&(li=!0,Jt.wake()),Sm=n,e||=n||!wt.on&&(Tn(t)>.5||(Zn.axes[1]||0)<-.5)}if(Tn(t)>.1?rd=0:wt.on&&(t=rd),Yc){let n=Yc(wt);t=n.x,e=n.a}return Gm=!!e,[En(t,-1,1),!!e]}var Qi=(i,t)=>{try{Zn?.vibrationActuator?.playEffect("dual-rumble",{duration:t,strongMagnitude:xe(i,1),weakMagnitude:xe(i*.8,1)})}catch{}},Kc=0,kc=0,Wm=0,Jh=0,Vc=0;var ao=gr.uniforms.uFoot.value;function Mm(i,t){let e=ut()<.6?0:2,n=.004+.006*xe(i/6,1);ut()<.5?Xe.hi[e]-=n:Xe.lo[e]+=n}function md(){wt.reset(),Me.k=Me.up=0,Xe=new $o,Ft.orbit=0,Ft.first=!0,Ft.dip=Ft.dv=0,Ft.k=1,Kc=Vc=Wm=0,Ls.fill(0),mo.needsUpdate=!0;for(let i of ao)i.set(0,0,0,0);for(let i of ud)i.on=1,i.m.visible=!0;for(let i of Pi.ice)i.off=0;ga.forEach((i,t)=>fa.array[t*4+1]=1),fa.needsUpdate=!0;for(let i of[lr,Uc])Xt.setRenderTarget(i),Xt.setClearColor(new se(.76,0,0),1),Xt.clear();Xt.setClearColor(0,0),aa=kc=ua=0,fn.lay(wt,Xe),fn.grip(wt,Xe,S1()),dd(),Lm(wt.pos,wt.pos);for(let i=0;i<3;i++)Pm(.06);id=!1}function S1(){let i=innerWidth<innerHeight,t=Ee(qi),e=3.45+(i?1.5:0),n=Ee(qi-e),s=n.p.clone().addScaledVector(n.r,.62).addScaledVector(n.u,1.68+(i?.55:0)),r=t.p.clone().addScaledVector(t.u,.3).addScaledVector(t.t,2.2).sub(s).normalize(),o=r.clone().cross(Nt(0,1,0)).normalize(),a=o.clone().cross(r),c=Math.tan((i?33:23.5)*ha/180),l=r.addScaledVector(o,-.62*c*innerWidth/innerHeight).addScaledVector(a,-1.26*c),u=fn.staple(wt,Xe).clone(),h=Nt(),d=null,p=1e9;for(let x=.8;x<2.3;x+=.05){h.copy(s).addScaledVector(l,x);let v=Tn(h.distanceTo(u)-Ri);v<p&&(p=v,d=h.clone())}return d}var aa=0;function M1(i,t){let e=wt;if(e.on||t||e.v>.02||e.slip){aa=0,e.nod*=is(-i*9);return}let n=(aa+.9)%2;aa+=i;let s=(aa+.9)%2;if(s<.8){let r=lo(s/.58);e.pi=-.055*r,e.pv=0,e.nod=.06*r,n>s&&Jt.c&&Jt.play("creak",.22,.62+.1*ut())}else e.nod*=is(-i*10);if(s>.34&&s<1)for(let r=i*46+ut();r>=1;r--){let o=ut()<.62,a=Ee(o?Gp-.5+.7*ut():e.s+.56),c=o?(ut()*2-1)*1.7:e.u+(ut()*2-1)*1.05,l=Ai(c),u=.8+.8*ut(),h=.5+.9*ut(),d=ut()<.1;mr(a.p.x+a.r.x*l.x+a.u.x*(l.y+.03),a.p.y+a.r.y*l.x+a.u.y*(l.y+.03),a.p.z+a.r.z*l.x+a.u.z*(l.y+.03),a.t.x*u+a.r.x*(ut()-.5)*.6+a.u.x*h,a.t.y*u+h,a.t.z*u+a.r.z*(ut()-.5)*.6+a.u.z*h,d?.05+.05*ut():.007+.02*ut()*ut(),d?1.1:.6+.5*ut(),d?1:0)}}var b1={};function bm(i,t){let e=ao[Vc++%ao.length];if(t){let n=ao[(Vc-2+ao.length*9)%ao.length];Vc--,n.z=.3,n.x-=.16,n.w=1;return}e.set(wt.s-1.16-.1*ut(),wt.u+(i%2?.19:-.19),0,.9)}function la(i){let[t,e]=y1();wt.on||(Wm+=i),wt.done>1.6&&li?md():li&&!wt.on&&(ua=.6),ua=Rn(ua-i,0),li=!1,M1(i,e);let n=wt.s;for(kc+=i;kc>1/120;)kc-=1/120,wt.step(1/120,t,e),fn.step(1/120,wt,Xe,wt.on?wt.brake:0);let s=wt,r=s.f.t.clone().multiplyScalar(s.v),o=s.Y,a=Jt.c;for(let[c,l,u]of s.say){if(c==="heave"&&(fn.held&&fn.drop(),a&&(Jt.play("heave",.72,.84+.05*xe(l,5)+.05*ut(),0,l),Jt.play("step_snow",.55,.72)),bm(l,0),ia(s.pos.clone().addScaledVector(s.f.t,.6).addScaledVector(o,.02),s.f.t.clone().multiplyScalar(.7),7,.5,0,.012),Qi(.35,170)),c==="slip"&&(a&&(Jt.play("swish",.75,1.35),Jt.play("step_snow",.9,.9),Jt.play("creak",.25,.8)),bm(l,1),ia(Ee(s.s-1.35).p.clone().addScaledVector(s.f.r,l%2?.2:-.2),s.f.t.clone().multiplyScalar(-1.6),26,.9,0,.014),Qi(.15,60)),c==="away"&&(a&&(Jt.play("swish",.8,.7),Jt.play("crack",.35,.7)),Qi(.5,240)),c==="hit"){yn.vx+=u*xe(l*2.2,9);let h=s.pos.clone().addScaledVector(s.f.r,u*.8).addScaledVector(o,.4);ia(h,r,22+l*5|0,2.6,0,.03),sa(h,r,En(l/6,.3,1),-u),Mm(l,u),Ft.shake=xe(1.4,.3+l*.16),a&&(Jt.play("crack",xe(.22+l*.09,.85),1.1+ut()*.3,u*.4),Jt.play("thump",.55,1.1,u*.4)),Qi(.3+l*.1,130)}if(c==="light"&&(yn.vy-=5,sa(s.pos,r,.16),a&&Jt.play("swish",.4,.9)),c==="leap"&&(sa(s.pos,r,.5),a&&Jt.play("swish",.7,.8)),c==="land"){yn.vy+=13*xe(l/4.5,1);let h=xe(l/4.5,1);sa(s.pos,r,h*1.15),h>.8&&(Mm(4),ia(s.pos.clone().addScaledVector(o,.1),r,20,2.6,0,.034)),Ft.shake=Rn(Ft.shake,1.5*h),a&&(Jt.play("slam",1.1*h,.72),Jt.play("step_snow",1.1*h,.5),Jt.play("swish",.5*h,.55),h>.8&&Jt.play("crack",.55,.8)),Qi(h,240)}c==="clunk"&&a&&(Jt.play("thump",xe(.18+l*.35,.7),1.05+.3*ut()),Qi(xe(l*.4,.5),60)),c==="stop"&&(a&&Jt.play("chink",.5,.7),Jh=1.2)}s.say.length=0;for(let[c,l]of fn.say)a&&(c==="knock"&&Jt.play("chink",xe(.18+l*.05,.6),1.15+.35*ut()),!s.done&&(c==="tap"&&Jt.play(l>3?"iron":"chink",xe(.05+l*.045,.3),l>3?1.9+.4*ut():1.5+.5*ut(),En(fn.o.u||0,-2,2)*.3),c==="snap"&&l>1.5&&Jt.play("strap",xe(.12+l*.022,.45),.9+.3*ut())));if(fn.say.length=0,h1(i,s),!Me.up&&Me.k>.62?Me.up=.52:Me.up>0&&(Me.up-=i)<=0?(Me.up=-1,a&&Jt.play("swish",.26+.22*Me.k,.58+.1*ut(),Me.g*.35)):Me.up<0&&Me.k<.22&&(Me.up=0),Zn&&(Me.t-=i)<0&&s.on&&!s.done&&s.h<.02&&(Me.k>.3||s.brake>.4)&&(Me.t=.11,Qi(.08+.34*Me.k+.22*s.brake,130)),s.on&&!s.done||s.s!==n){let c=En(Math.round(s.s/(un*2)+.2),0,1023)*4;if(s.h<.02)for(let h=0;h<2;h++){let d=c-h*4;d>=0&&(Ls[d]=s.u,Ls[d+1]=1)}else Ls[c]=s.u,Ls[c+1]=0;let l=En(Math.round(fn.s[Ot-1]/(un*2)),0,1023)*4;fn.tip(co);let u=Zi(co,fn.s[Ot-1],b1);u.over&&(Ls[l+2]=u.u,Ls[l+3]=fn.d[Ot-1]<.03?Rn(.12,s.on?s.brake:0):0),mo.needsUpdate=!0,Bc+=s.on?i*.0165:0}if(s.on&&!s.done){for(let c of Pi.ice)if(!c.off&&Tn(c.s-s.s)<.8&&s.u*c.g>1.72){c.off=1,Kc++;let l=Pi.ice.indexOf(c);ga.forEach((h,d)=>{h.i===l&&(fa.array[d*4+1]=0,ia(h.p.clone().add(Nt(0,-h.l*.5,0)),r.clone().multiplyScalar(.8),9,2.2,0,.042))}),fa.needsUpdate=!0;let u=[0,2,4,7,9,12,14,16,19,21,24][xe(Kc-1,10)];for(let h=0;h<3;h++)setTimeout(()=>Jt.c&&Jt.play("chink",.55-h*.13,.8*Math.pow(2,(u+h*4)/12)*.9,c.g*.5),h*55);Qi(.25,80)}for(let c of ud)if(c.on&&Tn(c.s-s.s)<.9&&Tn(c.u-s.u)<1.55){c.on=0,c.m.visible=!1;let l=eo(c.s,c.u,.3).p;sa(l,r,1),s.v*=.955,Ft.shake=.7,a&&(Jt.play("step_snow",1,.6),Jt.play("swish",.6,.7)),Qi(.4,120)}Xe.step(i*130,Lt.uSl.value.toArray())}s.done&&(Jh-=i)<0&&(Jh=.9+ut()*1.8,Jt.c&&Jt.play("drip",.5,.9+ut()*.3)),Jt.c&&Jt.ride(s.v,s.h>.02,Me.k,s.on?s.brake:0,s.on?s.press:1,s.on),u1(i),fo+=i,Lt.uWet.value+=((s.on?.22:.1)-Lt.uWet.value)*xe(i,1),o1(i,be.position),m1(i)}var w1=null,$h=performance.now(),Nc=0,gd=!1;window.cpu=[];window.S={see:()=>{po=[],ar(1/60);let[i,t]=po;po=null;let e=0,n=0;for(let s=0;s<i.length;s+=4)i[s]>38&&(e++,t[s]>i[s]*.5&&n++);return[e?n/e:1,e]},live:la,draw:ar,again:md,same:()=>{let i=a=>{dd(),Dm(a);let c=[];for(let l=0;l<28;l++){we.bindFramebuffer(we.FRAMEBUFFER,w1||=we.createFramebuffer()),we.framebufferTextureLayer(we.FRAMEBUFFER,we.COLOR_ATTACHMENT0,Xt.properties.get(ss.texture).__webglTexture,0,l);let u=new Float32Array(1344*4);we.readPixels(0,0,56,24,we.RGBA,we.FLOAT,u),c.push(...u)}return Xt.resetState(),c},t=()=>{Xt.setClearColor(0,0);for(let a=0;a<28;a++)Xt.setRenderTarget(ss,a),Xt.clear(!0,!1,!1)},e=(a,c)=>a.reduce((l,u,h)=>Rn(l,Tn(u-c[h])),0);t();let n=i(!0);t();let s=i(!1);t();let r=Oc.uniforms.tLamp.value;Oc.uniforms.tLamp.value=Lt.tLake.value;let o=i(!1);return Oc.uniforms.tLamp.value=r,[e(n,s),n.reduce((a,c)=>Rn(a,Tn(c)),0),e(n,o)]},ride:wt,B:()=>Xe,E:Ft,U:Lt,gpu,cam:be,HP:ud,ice:Pi.ice,get rung(){return Kc},get px(){return[tn,Je]},bot:i=>{Yc=i},go:()=>{li=!0},hold:i=>{gd=i},rope:fn,gear:Bm,snd:Jt,get only(){return sd},set only(i){sd=i},set modes(i){ca=i,window.gpuM={}},get bits(){return pd},get kinds(){let i=[0,xa.instanceCount,0];for(let t=0;t<Qc.instanceCount;t++)i[Om[2][t]|0]++;return i},carve:Me,to:(i,t)=>{let e=0;for(t&&(Yc=t);wt.s<i&&e++<2e4&&!wt.done;)la(1/60);return ar(1/60),la(1/60),ar(1/60),[wt.s,wt.v,wt.u]},step:i=>{for(let t=0;t<i;t++)la(1/60),t===i-2&&ar(1/60);ar(1/60)}};od.addEventListener("webglcontextlost",i=>{i.preventDefault(),gd=!0;let t=0;try{t=+sessionStorage.lost||0,sessionStorage.lost=t+1}catch{}if(t>2)return;let e=()=>{document.hidden||setTimeout(()=>location.reload(),300)};document.addEventListener("visibilitychange",e),e()});setTimeout(()=>{try{sessionStorage.removeItem("lost")}catch{}},3e4);md();var ra=0;function qm(i){requestAnimationFrame(qm);let t=En((i-$h)/1e3,0,.05);if($h=Rn(i,$h),p1(),cr&&we.getQueryParameter(cr,we.QUERY_RESULT_AVAILABLE)){if(!we.getParameter(zc.GPU_DISJOINT_EXT)){let n=we.getQueryParameter(cr,we.QUERY_RESULT)/1e6;window.gpu.push(n),ca&&(window.gpuM[zm]||=[]).push(n),window.gpu.length>240&&window.gpu.shift()}we.deleteQuery(cr),cr=null}if(gd||document.hidden)return;Nc=Nc*.97+(t>.0215?.03:0),!ad.has("px")&&Nc>.72&&nd>32e4&&ra>90&&(nd*=.82,Nc=.2);let e=performance.now();if(ra<3)for(let n of[0,1])mr(wt.pos.x,wt.pos.y-3,wt.pos.z,0,0,0,.01,.06,n);la(t),ar(t),ra===2&&Jt.ready(),ra===3&&we.readPixels(0,0,1,1,we.RGBA,we.UNSIGNED_BYTE,new Uint8Array(4)),window.cpu.push(performance.now()-e),window.cpu.length>240&&window.cpu.shift(),++ra===4&&(window.done=!0,od.style.opacity=1,window.EARLY&&(li=!0,Jt.wake()),setTimeout(()=>document.getElementById("s")?.remove(),1500))}requestAnimationFrame(qm);

})();