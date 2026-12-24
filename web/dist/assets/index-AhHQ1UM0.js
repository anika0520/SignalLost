(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,F=2302,ct=2303,lt=2400,ut=2401,I=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,R=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=`300 es`,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,z(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new U,hn=new pn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new W,_n=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?R:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:R,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=bt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new U,nr=class r extends tn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=on(),this.name=``,this.source=new Tn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sr=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new U,ur=new cr,dr=new U(0,0,0),fr=new U(1,1,1),pr=new U,mr=new U,hr=new U,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new U,Sr=new pn,Cr=new cr,wr=new U,Tr=new U,Er=new U,ei=new pn,ti=new U(1,0,0),ni=new U(0,1,0),ri=new U(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new vr,r=new pn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new W}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new U(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=sn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=mi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return yn.workingToColorSpace(yi.copy(this),e),Math.round(V(yi.r*255,0,255))*65536+Math.round(V(yi.g*255,0,255))*256+Math.round(V(yi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=ft){yn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=cn(hi.h,gi.h,t),r=cn(hi.s,gi.s,t),i=cn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new vi;vi.NAMES=mi;var bi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new rr,aa=new rr,oa=new rr,sa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new U,new U,new U,new U,new U,new U,new U,new U],ua=new U,da=new ca,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new U,Ta=new H,Ea=0,eo=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ca,ao=new U,oo=new U,so=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new cr,uo=new ui,fo=new U,po=new ca,mo=new ca,ho=new U,go=new U,_o=new U,vo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=new U,bo=new U,xo=new W,So=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new U,Eo=new U,es=new U,ts=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*A,ae=k-te*A,oe=ee-N*M,se=j-te*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new vi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new cr,as=new ns,os=new so,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new H,hs=new H,gs=new H,_s=new rr,vs=new rr,ys=new U,bs=new U,xs=class extends ui{constructor(e=new vo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=Ss(e,t,n,r,cs,ls,us,ys);if(u){let t=new U;sa.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new H().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new H().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new U().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};sa.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var ws=class extends nr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ts=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new so,ec=new H(.5,.5),tc=new U,nc=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476+ec.distanceTo(e.center),Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new cr,ic=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nc),n[e].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ac=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new vi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new U,sc=new U,cc=new cr,lc=new ns,uc=new so,dc=new U,fc=new U,pc=class extends ui{constructor(e=new vo,t=new ac){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)oc.fromBufferAttribute(t,e-1),sc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=oc.distanceTo(sc);e.setAttribute(`lineDistance`,new ro(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),uc.radius+=i,e.ray.intersectsSphere(uc)===!1)return;cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=mc(this,e,lc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=mc(this,e,lc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=mc(this,e,lc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=mc(this,e,lc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(oc.fromBufferAttribute(s,i),sc.fromBufferAttribute(s,a),n.distanceSqToSegment(oc,sc,dc,fc)>r)return;dc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:fc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hc=new U,gc=new U,_c=class extends pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hc.distanceTo(gc);e.setAttribute(`lineDistance`,new ro(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vc=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new vi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yc=new cr,bc=new ns,xc=new so,Sc=new U,Cc=class extends ui{constructor(e=new vo,t=new vc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=i,e.ray.intersectsSphere(xc)===!1)return;yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sc.fromBufferAttribute(l,n),wc(Sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sc.fromBufferAttribute(l,a),wc(Sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wc(e,t,n,r,i,a,o){let s=bc.distanceSqToPoint(e);if(s<n){let n=new U;bc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tc=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends nr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends Ec{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nl=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rl=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},il=class e extends rl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new cr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ol=class extends al{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends ol{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function cl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new U,ul=new U,dl=new cl,fl=new cl,pl=new cl,ml=class extends al{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ul.subVectors(r[0],r[1]).add(r[0]),c=ul);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ll.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(dl.calc(s),fl.calc(s),pl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function _l(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var vl=class extends al{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_l(e,r.x,i.x,a.x,o.x),_l(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends al{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_l(e,r.x,i.x,a.x,o.x),_l(e,r.y,i.y,a.y,o.y),_l(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends al{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends al{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends al{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gl(e,r.x,i.x,a.x),gl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends al{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gl(e,r.x,i.x,a.x),gl(e,r.y,i.y,a.y),gl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:ml,CubicBezierCurve:vl,CubicBezierCurve3:yl,EllipseCurve:ol,LineCurve:bl,LineCurve3:xl,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:Cl,SplineCurve:class extends al{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(hl(o,s.x,c.x,l.x,u.x),hl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),Tl=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class e extends vo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ro(s,3)),this.setAttribute(`normal`,new ro(c,3)),this.setAttribute(`uv`,new ro(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eu=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tu=class e extends vo{constructor(e=new Cl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(iu(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(iu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ru(e){let t={};for(let n=0;n<e.length;n++){let r=nu(e[n]);for(let e in r)t[e]=r[e]}return t}function iu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function au(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var su={clone:nu,merge:ru},cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,uu=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nu(e.uniforms),this.uniformsGroups=au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new vi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},du=class extends uu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fu=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_u=class extends gu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bu=class extends gu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cu(n,t,g,y,r);i[p]=xu(x,o,_,b,m)}return i}};function xu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Su(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Su(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mu(t,this.TimeBufferType),this.values=mu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mu(e.times,Array),values:mu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hu(e.settings)&&(n.settings={inTangents:mu(e.settings.inTangents,Array),outTangents:mu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wu.prototype.ValueTypeName=``,wu.prototype.TimeBufferType=Float32Array,wu.prototype.ValueBufferType=Float32Array,wu.prototype.DefaultInterpolation=st;var ed=class extends wu{constructor(e,t,n){super(e,t,n)}};ed.prototype.ValueTypeName=`bool`,ed.prototype.ValueBufferType=Array,ed.prototype.DefaultInterpolation=ot,ed.prototype.InterpolantFactoryMethodLinear=void 0,ed.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`color`;var nd=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`number`;var rd=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},id=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rd(this.times,this.values,this.getValueSize(),e)}};id.prototype.ValueTypeName=`quaternion`,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends wu{constructor(e,t,n){super(e,t,n)}};ad.prototype.ValueTypeName=`string`,ad.prototype.ValueBufferType=Array,ad.prototype.DefaultInterpolation=ot,ad.prototype.InterpolantFactoryMethodLinear=void 0,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};od.prototype.ValueTypeName=`vector`;var sd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ld=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ud=class{constructor(e){this.manager=e===void 0?ld:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ud.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var dd=new WeakMap,fd=class extends ud{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=dd.get(a);e===void 0&&(e=[],dd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bt(`img`);function s(){l(),t&&t(this);let n=dd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}dd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sd.remove(`image:${e}`);let n=dd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}dd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pd=class extends ud{constructor(e){super(e)}load(e,t,n,r){let i=new nr,a=new fd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},md=new U,hd=new pn,gd=new U,_d=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vd=new U,yd=new H,bd=new H,xd=class extends _d{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vd.x,vd.y).multiplyScalar(-e/vd.z),vd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vd.x,vd.y).multiplyScalar(-e/vd.z)}getViewSize(e,t){return this.getViewBounds(e,yd,bd),t.subVectors(bd,yd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends _d{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},wd=-90,Td=1,Ed=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xd(wd,Td,e,t);r.layers=this.layers,this.add(r);let i=new xd(wd,Td,e,t);i.layers=this.layers,this.add(i);let a=new xd(wd,Td,e,t);a.layers=this.layers,this.add(a);let o=new xd(wd,Td,e,t);o.layers=this.layers,this.add(o);let s=new xd(wd,Td,e,t);s.layers=this.layers,this.add(s);let c=new xd(wd,Td,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ef=class extends xd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tf=RegExp(`[\\[\\]\\.:\\/]`,`g`),nf=`[^\\[\\]\\.:\\/]`,rf=`((?:WC+[\\/:])*)`.replace(`WC`,nf),af=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nf),of=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nf),sf=RegExp(`^`+rf+`([^\\[\\]:\\/]+)?`+af+of+`$`),cf=[`material`,`materials`,`bones`,`map`],lf=[`__proto__`,`constructor`,`prototype`],uf=class{constructor(e,t,n){let r=n||df.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},df=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tf,``)}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lf.includes(r)||lf.includes(n.objectIndex)||lf.includes(i)||lf.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};df.Composite=uf,df.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},df.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},df.prototype.GetterByBindingType=[df.prototype._getValue_direct,df.prototype._getValue_array,df.prototype._getValue_arrayElement,df.prototype._getValue_toArray],df.prototype.SetterByBindingTypeAndVersioning=[[df.prototype._setValue_direct,df.prototype._setValue_direct_setNeedsUpdate,df.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[df.prototype._setValue_array,df.prototype._setValue_array_setNeedsUpdate,df.prototype._setValue_array_setMatrixWorldNeedsUpdate],[df.prototype._setValue_arrayElement,df.prototype._setValue_arrayElement_setNeedsUpdate,df.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[df.prototype._setValue_fromArray,df.prototype._setValue_fromArray_setNeedsUpdate,df.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ff=new cr,pf=class{constructor(e,t,n=0,r=1/0){this.ray=new ns(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,n=[]){return hf(e,this,n,t),n.sort(mf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hf(e[r],this,n,t);return n.sort(mf),n}};function mf(e,t){return e.distance-t.distance}function hf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hf(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function gf(e,t,n,r){let i=_f(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _f(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bf=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nl(5,5,5),i=new uu({name:`CubemapFromEquirect`,uniforms:nu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ed(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ed(1,10,null),this._boxMesh=new xs(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sf(e,t,n){return new bf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function Cf(e,t,n){return new uu({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wf(e){return Cf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Tf(e){return Cf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ef=256,ep=256,tp=512,np=class{constructor(e){this._cubeMapGenerator=new xf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),Ef),s=Math.min(2*a,ep),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sf(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rp());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),ep),tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rp(){return Cf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var K={common:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},ip={basic:{uniforms:ru([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:ru([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new vi(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:ru([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new vi(0)},specular:{value:new vi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:ru([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new vi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:ru([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new vi(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:ru([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:ru([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:ru([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:ru([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:ru([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:ru([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:ru([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:ru([K.lights,K.fog,{color:{value:new vi(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};ip.physical={uniforms:ru([ip.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new vi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new vi(0)},specularColor:{value:new vi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var ap={r:0,b:0,g:0},op=new cr,sp=new W;sp.set(-1,0,0,0,1,0,0,0,1);function cp(e,t,n,r,i,a){let o=new vi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new np(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ap,ou(e)),n.buffers.color.setClear(ap.r,ap.g,ap.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new nl(1,1,1),new uu({name:`BackgroundCubeMaterial`,uniforms:nu(ip.backgroundCube.uniforms),vertexShader:ip.backgroundCube.vertexShader,fragmentShader:ip.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sp),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new Tl(2,2),new uu({name:`BackgroundMaterial`,uniforms:nu(ip.background.uniforms),vertexShader:ip.background.vertexShader,fragmentShader:ip.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function up(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pp=256,mp=3,hp=20,gp=256,_p=16,vp=3,yp=new U,bp=new vi,xp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bp));let h=new Ed(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pp,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sf(e,!1,!1),n=Math.log2(e)-mp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sp(),this._integrationMaterial=Cp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_p);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Sp(){return Cf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Cp(){return Cf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function wp(){return Cf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hp}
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
	`)}function Tp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new bf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new xp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ep(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function em(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function rm(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new or(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function im(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var am={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function om(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new Sd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ec(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=am[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sm=new nr,cm=new Ec(1,1),lm=new el(1),um=new or,dm=new sr,fm=new Tc,pm=[],mm=[],hm=new Float32Array(16),gm=new Float32Array(9),_m=new Float32Array(4);function vm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pm[i];if(a===void 0&&(a=new Float32Array(i),pm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ym(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xm(e,t){let n=mm[t];n===void 0&&(n=new Int32Array(t),mm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ym(n,t))return;e.uniform2fv(this.addr,t),bm(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ym(n,t))return;e.uniform3fv(this.addr,t),bm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ym(n,t))return;e.uniform4fv(this.addr,t),bm(n,t)}}function Em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ym(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bm(n,t)}else{if(ym(n,r))return;_m.set(r),e.uniformMatrix2fv(this.addr,!1,_m),bm(n,r)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ym(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bm(n,t)}else{if(ym(n,r))return;gm.set(r),e.uniformMatrix3fv(this.addr,!1,gm),bm(n,r)}}function th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ym(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bm(n,t)}else{if(ym(n,r))return;hm.set(r),e.uniformMatrix4fv(this.addr,!1,hm),bm(n,r)}}function nh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ym(n,t))return;e.uniform2iv(this.addr,t),bm(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ym(n,t))return;e.uniform3iv(this.addr,t),bm(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ym(n,t))return;e.uniform4iv(this.addr,t),bm(n,t)}}function oh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ym(n,t))return;e.uniform2uiv(this.addr,t),bm(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ym(n,t))return;e.uniform3uiv(this.addr,t),bm(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ym(n,t))return;e.uniform4uiv(this.addr,t),bm(n,t)}}function uh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?uh(cm):sm,n.setTexture2D(t||a,i)}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dm,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?uh(lm):fm,n.setTextureCube(t||a,i)}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||um,i)}function hh(e){switch(e){case 5126:return Sm;case 35664:return Cm;case 35665:return wm;case 35666:return Tm;case 35674:return Em;case 35675:return eh;case 35676:return th;case 5124:case 35670:return nh;case 35667:case 35671:return rh;case 35668:case 35672:return ih;case 35669:case 35673:return ah;case 5125:return oh;case 36294:return sh;case 36295:return ch;case 36296:return lh;case 35678:case 36198:case 36298:case 36306:case 35682:return dh;case 35679:case 36299:case 36307:return fh;case 35680:case 36300:case 36308:case 36293:return ph;case 36289:case 36303:case 36311:case 36292:return mh}}function gh(e,t){e.uniform1fv(this.addr,t)}function _h(e,t){let n=vm(t,this.size,2);e.uniform2fv(this.addr,n)}function vh(e,t){let n=vm(t,this.size,3);e.uniform3fv(this.addr,n)}function yh(e,t){let n=vm(t,this.size,4);e.uniform4fv(this.addr,n)}function bh(e,t){let n=vm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xh(e,t){let n=vm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sh(e,t){let n=vm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ch(e,t){e.uniform1iv(this.addr,t)}function wh(e,t){e.uniform2iv(this.addr,t)}function Th(e,t){e.uniform3iv(this.addr,t)}function Eh(e,t){e.uniform4iv(this.addr,t)}function eg(e,t){e.uniform1uiv(this.addr,t)}function tg(e,t){e.uniform2uiv(this.addr,t)}function ng(e,t){e.uniform3uiv(this.addr,t)}function rg(e,t){e.uniform4uiv(this.addr,t)}function ig(e,t,n){let r=this.cache,i=t.length,a=xm(n,i),o;ym(r,a)||(e.uniform1iv(this.addr,a),bm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?uh(cm):sm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ag(e,t,n){let r=this.cache,i=t.length,a=xm(n,i);ym(r,a)||(e.uniform1iv(this.addr,a),bm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dm,a[e])}function og(e,t,n){let r=this.cache,i=t.length,a=xm(n,i),o;ym(r,a)||(e.uniform1iv(this.addr,a),bm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?uh(lm):fm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sg(e,t,n){let r=this.cache,i=t.length,a=xm(n,i);ym(r,a)||(e.uniform1iv(this.addr,a),bm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||um,a[e])}function cg(e){switch(e){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return yh;case 35674:return bh;case 35675:return xh;case 35676:return Sh;case 5124:case 35670:return Ch;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return Eh;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return sg}}var lg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hh(t.type)}},ug=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},dg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fg=/(\w+)(\])?(\[|\.)?/g;function pg(e,t){e.seq.push(t),e.map[t.id]=t}function mg(e,t,n){let r=e.name,i=r.length;for(fg.lastIndex=0;;){let a=fg.exec(r),o=fg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pg(n,l===void 0?new lg(s,e,t):new ug(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new dg(s),pg(n,e)),n=e}}}var hg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _g=37297,vg=0;function yg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bg=new W;function xg(e){yn._getMatrix(bg,yn.workingColorSpace,e);let t=`mat3( ${bg.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Sg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yg(e.getShaderSource(t),r)}return i}var Cg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},wg=new U;function Tg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Eg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function e_(e){return e!==``}function t_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function i_(e){return e.replace(r_,a_)}function a_(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return i_(n)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s_(e){return e.replace(o_,c_)}function c_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var u_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d_={302:`ENVMAP_MODE_REFRACTION`},f_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(e_).join(`
`),p=Tg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e_).join(`
`)).length>0&&(g+=`
`)):(h=[l_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(e_).join(`
`),g=[l_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Cg[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=xg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(wg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wg.x.toFixed(4)}, ${wg.y.toFixed(4)}, ${wg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(e_).join(`
`)),o=i_(o),o=t_(o,n),o=n_(o,n),s=i_(s),s=t_(s,n),s=n_(s,n),o=s_(o),s=s_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gg(i,i.VERTEX_SHADER,v),x=gg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sg(i,b,`vertex`),n=Sg(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hg(i,m),w=Eg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_g)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var m_=0,h_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new g_(e),t.set(e,n)),n}},g_=class{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}};function __(e,t,n,r,i,a){let o=new yr,s=new h_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ip[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ip[t];n=su.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new p_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function v_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function y_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||y_),r.length>1&&r.sort(t||b_),i.length>1&&i.sort(t||b_)}}}function S_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new x_,e.set(t,[i])):n>=r.length?(i=new x_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function C_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new vi};break;case`SpotLight`:n={position:new U,direction:new U,color:new vi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new vi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new vi,groundColor:new vi};break;case`RectAreaLight`:n={color:new vi,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function w_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var T_=0;function E_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e1(e){let t=new C_,n=w_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(E_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=T_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t1(e){let t=new e1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t1(e),t.set(n,[a])):r>=i.length?(a=new t1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,a1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],o1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],s1=new cr,c1=new U,l1=new U;function u1(e,t,n){let i=new nc,a=new H,s=new H,c=new rr,l=new fu,u=new pu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new uu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:r1,fragmentShader:i1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xs(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ec(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new bf(a.x),p.map.depthTexture=new el(a.x,m)):(p.map=new ar(a.x,a.y),p.map.depthTexture=new Ec(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c1.setFromMatrixPosition(d.matrixWorld),e.position.copy(c1),l1.copy(e.position),l1.add(a1[t]),e.up.copy(o1[t]),e.lookAt(l1),e.updateMatrixWorld(),n.makeTranslation(-c1.x,-c1.y,-c1.z),s1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(s1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d1(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new rr().fromArray(te),re=new rr().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function O(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?R:yn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=yn.getPrimaries(yn.workingColorSpace),n=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=nt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=M(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&ye(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=gf(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=gf(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=rt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=rt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=yn.getPrimaries(yn.workingColorSpace),o=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=nt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(ge(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=rt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,et(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=et(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&tt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=et(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(tt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function p1(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,g1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new uu({vertexShader:m1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new Tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_1=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new g1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new xd;ee.viewport=new rr;let j=new xd;j.viewport=new rr;let M=[ee,j],N=new ef,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ec(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new vf;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new xd,o.layers.enable(n),o.viewport=new rr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},v1=new cr,y1=new W;y1.set(-1,0,0,0,1,0,0,0,1);function b1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ou(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function x1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C1=null;function w1(){return C1===null&&(C1=new ws(S1,16,16,k,g),C1.name=`DFG_LUT`,C1.minFilter=o,C1.magFilter=o,C1.wrapS=t,C1.wrapT=t,C1.generateMipmaps=!1,C1.needsUpdate=!0),C1}var T1=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new rr,pe=new rr,me=null,he=new vi(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new rr(0,0,_e,ve),Ce=new rr(0,0,_e,ve),we=!1,Te=new nc,Ee=new ic,et=!1,tt=!1,nt=new cr,rt=new U,it=new rr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,L,R,pt,mt,ht,gt,vt,yt,bt,St,wt,Tt,en,tn,nn,rn,an,on,V;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function sn(){lt=new Ep(F),lt.init(),an=new p1(F,lt),ut=new dp(F,lt,e,an),I=new d1(F,lt),ut.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new nm(F),L=new v_,R=new f1(F,lt,I,L,ut,an,dt),pt=new Tp(P),mt=new yf(F),on=new lp(F,mt),ht=new em(F,mt,dt,on),gt=new im(F,ht,mt,on,dt),tn=new rm(F,ut,R),wt=new fp(L),vt=new __(P,pt,lt,ut,on,wt),yt=new b1(P,L),bt=new S_,St=new n1(lt),en=new cp(P,pt,I,gt,x,s),Tt=new u1(P,gt,ut),V=new x1(F,dt,ut,I),nn=new up(F,lt,dt),rn=new tm(F,lt,dt),dt.programs=vt.programs,P.capabilities=ut,P.extensions=lt,P.properties=L,P.renderLists=bt,P.shadowMap=Tt,P.state=I,P.info=dt}S!==1009&&(te=new om(S,t.width,t.height,o,r,i));let cn=new _1(P,F);this.xr=cn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=C.has(t)}if(e){let e=le.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),te!==null&&te.dispose(),en.dispose(),bt.dispose(),St.dispose(),R.dispose(),L.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),V.dispose(),vt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),W.stop()};function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ne=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),ne=!1;let e=dt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),dt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=mt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function H(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),et===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),tt=this.localClippingEnabled,(et=wt.init(this.clippingPlanes,tt))===!0&&wt.setGlobalState(this.clippingPlanes,t),re!==null&&Tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),j=N.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){W.stop()}function hn(){W.start()}let W=new vf;W.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&W.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?W.stop():W.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=te!==null&&(le===null||n)&&te.begin(P,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,le),j=St.get(e,N.length),j.init(t),j.state.textureUnits=R.getTextureUnits(),N.push(j),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,_t,t.reversedDepth),tt=this.localClippingEnabled,et=wt.init(this.clippingPlanes,tt),k=bt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,P.sortObjects)}gn(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&wt.beginShadows();let i=j.state.shadowsArray;if(Tt.render(i,e,t),et===!0&&wt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);ot&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),ot&&en.render(e),_n(k,e,t)}le!==null&&ce===0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],R.setTextureUnits(j.state.textureUnits),et===!0&&wt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,re!==null&&re.renderEnd()};function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,it.z,s,t)}}else a.visible&&k.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),et===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(he),(ge=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ot&&en.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),et===!0&&wt.setGlobalState(P.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(he,ge),p!==void 0&&(r.viewport=p),P.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=at);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=vt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=at),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,R),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=w1()),w){if(E.setValue(F,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}hg.upload(F,Tn(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hg.upload(F,Tn(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];V.update(n,S),V.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},E1=`claude`in window;async function e0(e){let t=E1?null:await fetch(e).catch(()=>null);if(t?.ok)return t.arrayBuffer();let n=await fetch(e.replace(/\.bin$/,`.json`));if(!n.ok)throw Error(`${e}: ${n.status}`);let r=(await n.json()).map(e=>atob(e)),i=new Uint8Array(r.reduce((e,t)=>e+t.length,0)),a=0;for(let e of r)for(let t=0;t<e.length;t++)i[a++]=e.charCodeAt(t);return i.buffer}var t0={limestone:[.5,.46,.4],plaster:[.777,.764,.739],stonewall:[.51,.46,.385],rooftile:[.405,.211,.123],wood:[.657,.65,.642],asphalt:[.093,.093,.097],concrete:[.561,.55,.529],facadetile:[.61,.6,.57],metal:[.687,.676,.671],snow:[.828,.862,.91],rock:[.164,.15,.144],hqfloor:[.059,.064,.075],fabric:[.694,.694,.694],siding:[.68,.66,.64],alloy:[.72,.72,.73],none:[1,1,1]},q=(e,t,n={})=>({tex:e,avg:t0[e],scale:1/t,...n}),n0={paving:q(`limestone`,3,{kind:`ground`,wet:.85}),paving2:q(`limestone`,3,{wet:.4}),plaster:q(`plaster`,4,{weather:1}),stone:q(`stonewall`,3,{weather:.8}),trim:q(`limestone`,5,{bump:.35,weather:.7,tint:[1.15,1.12,1.05]}),roof:q(`rooftile`,2),shutter:q(`wood`,1.6,{rough:.8}),door:q(`wood`,1.6,{rough:.8}),iron:q(`metal`,2,{tint:[.05,.05,.055],rough:.9,metal:.6}),window:q(`none`,1,{kind:`glass`}),leaf:q(`fabric`,.8,{double:!0}),cloth:q(`fabric`,.8,{double:!0}),sea:q(`none`,1,{kind:`water`,unbaked:!0,noShadow:!0}),vista:q(`plaster`,6,{weather:.6}),hill:q(`fabric`,5,{rough:1}),shore:q(`rock`,7,{rough:1,tint:[1.5,1.5,1.5]}),asphalt:q(`asphalt`,3,{kind:`ground`,wet:1}),roadpaint:q(`asphalt`,3,{kind:`ground`,wet:.8,tint:[6.6,6.6,6.2]}),kerb:q(`concrete`,4,{wet:.7,weather:.5}),pave:q(`concrete`,2.4,{kind:`ground`,wet:.9,tint:[.62,.62,.64]}),render:q(`concrete`,4,{weather:1,wet:.35}),ftile:q(`facadetile`,2.4,{weather:1,wet:.4}),steel:q(`metal`,2,{rough:.8,bump:.4,metal:.75,weather:.4,wet:.3}),paint:q(`metal`,2,{rough:.7,bump:.4,metal:0,wet:.4}),tarp:q(`fabric`,.8,{double:!0,rough:.55,wet:.5}),carpaint:q(`none`,1,{rough:.22,metal:.1,wet:.8}),rubber:q(`fabric`,.8,{tint:[.035,.035,.04],rough:.9}),snow:q(`snow`,6,{kind:`snow`}),rock:q(`rock`,12,{kind:`snow`}),snowcap:q(`snow`,6,{kind:`snow`}),clad:q(`siding`,2,{rough:.95}),timber:q(`wood`,2.4,{tint:[.36,.3,.25]}),hull:q(`none`,1,{rough:.3}),hqfloor:q(`hqfloor`,3,{kind:`ground`,wet:0}),panel:q(`alloy`,2,{tint:[.1,.11,.125],rough:1.05,metal:.35,bump:.5}),dark:q(`alloy`,2,{tint:[.045,.048,.055],rough:1,metal:.3,bump:.4}),brushed:q(`metal`,1.5,{tint:[.42,.43,.45],rough:.75,metal:1,bump:.4}),desk:q(`wood`,2.6,{tint:[.16,.125,.1],rough:.8}),leather:q(`fabric`,2.4,{tint:[.05,.045,.045],rough:.55}),cork:q(`fabric`,1.1,{tint:[.52,.36,.22]}),paper:q(`fabric`,3,{tint:[1.1,1.05,.93],bump:.2,double:!0}),hqglass:q(`none`,1,{kind:`glass`,interior:!0}),city:q(`none`,1,{kind:`city`,unbaked:!0,noShadow:!0}),bulb:q(`none`,1,{kind:`glow`,emissive:1}),sign:q(`none`,1,{kind:`sign`,sheet:`signs`,text:!0}),neon:q(`none`,1,{kind:`sign`,sheet:`neon`,text:!0,emissive:1}),decal:q(`none`,1,{kind:`sign`,sheet:`signs`,text:!0,wet:1}),screen:q(`none`,1,{kind:`screen`,emissive:1}),plastic:q(`none`,1,{rough:.45})},r0=`precision highp float; precision highp int; precision highp sampler2D; precision highp samplerCube;
#define PI 3.14159265
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);} vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn3(p);p=p*2.03+17.1;a*=.5;}return s;}
float sq(float x){return x*x;}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`,i0=`uniform sampler2D tSky; uniform vec3 uSunD,uSunC; uniform float uT;
#if SKY==0
vec3 sky(vec3 d){float el=asin(clamp(d.y,-1.,1.))/PI*180.;vec2 uv=vec2(atan(d.x,-d.z)/(2.*PI),(max(el,-3.5)+4.)/94.);uv.x=fract(uv.x);vec3 c=textureLod(tSky,uv,0.).rgb;c=c*c*c*12.;c*=vec3(1.08,1.,.98);return c;}
#elif SKY==1
vec3 sky(vec3 d){float h=max(d.y,0.);float n=fbm3(vec3(d.xz/(h+.22)*1.3+uT*.012,uT*.01));vec3 c=mix(vec3(.105,.060,.052),vec3(.022,.026,.045),smoothstep(0.,.75,h));c*=.55+1.0*n;return c;}
#elif SKY==2
float aur(vec2 p,float t){float w=fbm2(p*vec2(.7,.7)+vec2(t*.03,0.));float s=p.x*1.1+w*2.6+sin(p.y*.55+t*.05)*.7;float b=pow(max(0.,1.-abs(fract(s*.42)-.5)*2.6),6.);float ray=.35+.65*vn(vec2(s*26.+t*.5,p.y*.8))*vn(vec2(s*61.-t*.8,2.));return b*ray;}
vec3 aurora(vec3 d,float t){if(d.y<.02)return vec3(0);vec3 c=vec3(0);float acc=0.;for(int i=0;i<34;i++){float k=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/34.;float H=1.+k*k*2.9;vec2 p=d.xz/d.y*H*.52;float fade=exp(-dot(p,p)*.012);float a=aur(p,t)*fade;acc=mix(acc,a,.5);vec3 q=mix(vec3(.10,1.,.42),vec3(1.,.09,.16),smoothstep(.10,.42,k));q=mix(q,vec3(.75,.12,.62),smoothstep(.72,1.,k)*.7);c+=q*acc*mix(.95,.50,k)*exp(-k*1.15)*(.35+.65*smoothstep(0.,.06,k));}return c*.105*smoothstep(.02,.30,d.y);}
vec3 stars(vec3 d){vec3 c=vec3(0);for(int i=0;i<2;i++){float s=i==0?150.:310.;vec3 p=d*s;vec3 g=floor(p);vec3 r=h33(g);float k=step(i==0?.985:.978,r.x);vec3 q=fract(p)-.5-(r-.5)*.5;float tw=.7+.3*sin(uT*(2.+r.y*5.)+r.z*40.);c+=k*smoothstep(.16,.0,length(q))*tw*mix(vec3(.7,.82,1.),vec3(1.,.86,.7),r.y)*(i==0?.9:.35);}return c;}
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.030,.042,.082),vec3(.0045,.0085,.024),smoothstep(0.,.5,h));c+=vec3(.045,.028,.035)*exp(-h*7.)*max(0.,dot(normalize(d.xz+1e-5),normalize(vec2(.1,1.))));vec3 a=aurora(d,uT);c+=stars(d)*(1.-clamp(lum(a)*3.,0.,.8))*smoothstep(.0,.2,h);c+=a;float m=dot(d,uSunD);c+=vec3(.75,.85,1.)*(smoothstep(.99972,.99984,m)*2.6+exp((m-1.)*900.)*.10+exp((m-1.)*60.)*.022);return c;}
#else
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.055,.075,.115),vec3(.010,.016,.030),smoothstep(0.,.35,h));c*=.6+.8*fbm3(vec3(d.xz/(h+.3)*1.2+uT*.01,1.));return c;}
#endif
`,a0=`#version 300 es
precision highp float; in vec3 position; in vec3 normal; in vec2 uv; in vec4 aCol; in vec4 aLight; in vec4 aDir;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform mat4 uRefM; out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vCol; out vec3 vL; out vec3 vD; out vec4 vR;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vUv=uv;vCol=aCol;vL=aLight.rgb*255.*exp2(aLight.a*255.-128.-8.);vD=(aDir.rgb*255.-128.)/127.;vR=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,o0=(e,t,n)=>`#version 300 es
#define SKY ${e}
#define K_${t.toUpperCase()}
${n}
${r0}
${i0}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vCol; in vec3 vL; in vec3 vD; in vec4 vR; layout(location=0) out vec4 o;
uniform sampler2D tA,tN,tSh,tRef,tSign; uniform samplerCube tEnv; uniform vec3 uTint,uCam,uProbe; uniform float uRough,uMetal,uBump,uWet,uWeather,uEmis,uEnvK,uRain,uClip,uRefOn,uAmb,uFlick; uniform mat4 uShM; uniform vec4 uLang; uniform vec3 uLightK;
float shadow(vec3 P,vec3 N){
#ifdef SUN
 vec4 s=uShM*vec4(P+N*.05,1.);vec3 c=s.xyz*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;float r=0.;float a=h21(gl_FragCoord.xy)*6.2832;float bl=0.,nb=0.;for(int i=0;i<6;i++){float t=a+float(i)*2.4,q=sqrt((float(i)+.5)/6.)*.0032;float d=textureLod(tSh,c.xy+vec2(cos(t),sin(t))*q,0.).r;if(d<c.z-.0006){bl+=c.z-d;nb++;}}if(nb<.5)return 1.;float w=clamp(bl/nb*.030,.00022,.0030);
 for(int i=0;i<14;i++){float t=a+float(i)*2.39996,q=sqrt((float(i)+.5)/14.)*w;r+=step(c.z-.0006,textureLod(tSh,c.xy+vec2(cos(t),sin(t))*q,0.).r);}return r/14.;
#else
 return 1.;
#endif
}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(PI*d*d);} float vis(float nl,float nv,float a){float k=(a+1.)*(a+1.)/8.;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
vec3 envF(vec3 f0,float r,float nv){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 q=r*c0+c1;float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*a+q.zw;return f0*ab.x+ab.y;}
vec2 ripple(vec2 p,float t){vec2 n=vec2(0);for(int L=0;L<3;L++){vec2 q=p*(L==0?2.3:L==1?3.7:5.1)+float(L)*7.3;vec2 c=floor(q);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j);vec2 r=h22(g);float ph=fract(t*(.9+.5*r.x)+r.y);vec2 d=q-(g+.2+.6*h22(g+floor(t*(.9+.5*r.x)+r.y)));float l=length(d);float w=ph*1.15;float e=(l-w)*17.;n+=d/(l+1e-3)*sin(e)*exp(-e*e*.12)*(1.-ph)*(1.-ph);}}return n;}
vec3 perturb(vec3 N,vec2 uv,vec2 nm){vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 d1=dFdx(uv),d2=dFdy(uv);vec3 a=cross(dp2,N),b=cross(N,dp1);vec3 T=a*d1.x+b*d2.x,B=a*d1.y+b*d2.y;float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));return normalize(N*sqrt(max(.05,1.-dot(nm,nm)))+(T*nm.x+B*nm.y)*m);}
vec4 planar(vec2 off,float rough){vec2 p=vR.xy/vR.w*.5+.5;vec4 c=vec4(0);float w=0.;float lod=rough*6.5;float j=h21(gl_FragCoord.xy+fract(uT)*61.)-.5;for(int i=-2;i<=2;i++){float f=(float(i)+j)*.5;float k=exp(-f*f*1.2);c+=textureLod(tRef,p+off+vec2(0.,f*rough*.11),lod)*k;w+=k;}return c/w;}
vec3 lens(vec3 c){return c;}
void main(){
 if(vP.y<uClip)discard;
 vec3 V=normalize(uCam-vP);vec3 N=normalize(vN);
#ifdef DOUBLE
 if(dot(N,V)<0.)N=-N;
#endif
 vec3 Ng=N;float nd=length(uCam-vP);
#if defined(K_GLOW)
 float fl=1.-uFlick*step(.965,h21(vec2(floor(uT*13.),floor(vP.x*3.+vP.z*7.))))*.5;o=vec4(vCol.rgb*fl,1.);return;vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_CITY)
 {vec2 g=vUv*vec2(.50,.36);vec2 c=floor(g),f=fract(g);float b=vCol.a*91.;float r=h21(c+b);float lit=step(.62,r)*step(.18,f.x)*step(f.x,.82)*step(.2,f.y)*step(f.y,.72);float fl=step(.90,h21(vec2(c.y,b)));vec3 k=mix(vec3(1.,.62,.30),vec3(.55,.80,1.),step(.62,h21(c*1.7+b)));vec3 e=k*lit*(.35+.9*h21(c*3.1+b))*(.55+fl*1.2);float hz=smoothstep(40.,330.,nd);e=mix(e,vec3(.05,.065,.10)*(1.2-.004*vP.y),hz*.75);o=vec4(e*vCol.rgb+vec3(.004,.006,.010),1.);return;}
 vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_SCREEN)
 {vec2 p=vUv;float ty=floor(vCol.r+.5),sd=vCol.g*57.;float t=uT;vec3 A=vec3(.16,.80,.95),B=vec3(1.,.62,.22),e=vec3(.006,.014,.020);vec2 px=vec2(p.x*1.6,p.y);
 if(ty<.5){float y=.5+(vn(vec2(p.x*9.+t*2.2,sd))-.5)*.5*(.4+.6*vn(vec2(p.x*2.2,sd+t*.6)))+.10*sin(p.x*60.+t*9.)*vn(vec2(p.x*4.-t,sd));e+=A*smoothstep(.020,.0,abs(p.y-y))*1.5+A*.25*smoothstep(.12,.0,abs(p.y-y));e+=A*.06*(step(.97,fract(p.x*12.))+step(.96,fract(p.y*8.)));}
 else if(ty<1.5){float r=floor(p.y*22.+floor(t*1.5+sd));float w=h11(r+sd)*.75+.1;float in_=step(.05+.06*floor(h11(r*3.1)*3.),p.x)*step(p.x,w);float ch=step(.32,h21(vec2(floor(p.x*70.),r)));e+=mix(A,vec3(.75,.85,.9),step(.8,h11(r*7.)))*in_*ch*step(.3,fract(p.y*22.+t*1.5-floor(t*1.5)))*.55;}
 else if(ty<2.5){vec2 q=(p-.5)*vec2(1.6,1.);float r=length(q),a=atan(q.y,q.x);float sw=fract((a+t*.8)/6.2832);e+=A*step(r,.46)*(pow(sw,7.)*.7+.10*step(.965,fract(r*9.))+.05*step(.985,fract(a/6.2832*8.)));for(int i=0;i<4;i++){vec2 z=(h22(vec2(float(i),sd))-.5)*.7;e+=B*smoothstep(.022,.0,length(q-z))*pow(fract((atan(z.y,z.x)+t*.8)/6.2832),3.)*2.;}}
 else if(ty<3.5){float n=fbm2(px*4.+sd);float c=abs(fract(n*11.)-.5);e+=mix(A,B,smoothstep(.55,.72,n))*smoothstep(.13,.02,c)*.55;vec2 z=vec2(.5+.3*sin(t*.2+sd),.5+.25*cos(t*.27));e+=B*(step(abs(p.x-z.x),.003)+step(abs(p.y-z.y),.004))*.6;}
 else if(ty<4.5){float b=floor(p.x*34.);float hh=.12+.75*vn(vec2(b*.6,t*2.+sd))*vn(vec2(b*.21,sd));e+=mix(A,vec3(.45,.35,1.),p.x)*step(p.y,hh)*step(.2,fract(p.x*34.))*(.5+.5*step(hh-.03,p.y));}
 else {float n=h21(floor(p*vec2(190.,110.))+floor(t*24.));e+=vec3(.55,.65,.7)*n*n*(.3+.7*vn(vec2(p.y*30.+t*4.,floor(t*12.))));}
 e*=.88+.12*sin(p.y*700.);e*=smoothstep(0.,.02,p.x)*smoothstep(1.,.98,p.x)*smoothstep(0.,.03,p.y)*smoothstep(1.,.97,p.y);o=vec4(e*vCol.b,1.);return;}
 vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_SIGN)
 // corrupted language: letters resolve only after the wave has passed
 vec2 uv=vUv;float ld=distance(vP,uLang.xyz);float ok=1.-smoothstep(uLang.w-1.5,uLang.w,ld+vn3(vP*3.)*1.2);vec4 t=texture(tSign,uv);
 if(ok<.99){float tm=floor(uT*5.+h21(floor(uv*40.))*3.);vec2 g=fract(uv*vec2(5.2,5.2)+h22(vec2(floor(uv.y*60.),tm)).x*vec2(.4,0.));
 #ifdef NEON
  vec4 low=textureLod(tSign,uv,5.);vec2 b=floor(uv*70.);vec2 jt=(h22(b+tm)-.5)*.10;vec4 q=texture(tSign,uv+jt*step(.35,h21(b+tm*.7)));vec4 bad=mix(q,low*1.6,.4);
 #else
  vec4 low=textureLod(tSign,uv,6.);float gl=texture(tSign,vec2(g.x*.5,g.y*.5)).r;vec4 bad=vec4(mix(low.rgb,vec3(lum(low.rgb)>.4?.06:.92),gl*.85),t.a);
 #endif
  t=mix(bad,t,ok);}
 #ifdef NEON
  float fk=1.;float id=floor(vUv.x*3.)+floor(vUv.y*2.)*3.;if(h11(id+3.)>.72)fk=.55+.45*step(.12,h21(vec2(floor(uT*17.),id)))*(.8+.2*sin(uT*90.));vec3 e=pow(t.rgb,vec3(3.1));o=vec4(e*vCol.rgb*fk*(1.5+2.6*lum(e))+vec3(.006,.006,.007)*(1.+vL*2.),1.);return;
 #endif
 if(t.a<.45)discard;vec3 alb=pow(t.rgb,vec3(2.2))*vCol.rgb;float rough=.42,metal=0.;
#elif defined(K_GLASS)
 vec3 alb=vec3(.012);float rough=.045,metal=0.;
#else
 vec2 uv=vUv;vec4 nt=texture(tN,uv);vec3 alb=texture(tA,uv).rgb*uTint*vCol.rgb;vec2 nm=(nt.xy*2.-1.)*uBump;float rough=clamp(nt.z*uRough,.05,1.),metal=uMetal;
 #ifdef NOTEX
 alb=uTint*vCol.rgb;nm=vec2(0);rough=uRough;
 #endif
 #if defined(K_GROUND)||defined(K_SNOW)
 {vec2 u2=uv*.37+vec2(.31,.77);vec4 n2=texture(tN,u2);float k=.5*smoothstep(.35,.65,vn(vP.xz*.33));alb=mix(alb,texture(tA,u2).rgb*uTint*vCol.rgb,k*.6);nm=mix(nm,(n2.xy*2.-1.)*uBump,k*.5);}
 #endif
 #ifdef K_SNOW
  float sl=1.;
  #ifdef MOUNTAIN
  float ns=fbm2(vP.xz*.045)*.5+fbm2(vP.xz*.35)*.25;sl=smoothstep(.60,.80,N.y+ns*.42-.16+.05*sin(vP.y*.5+ns*9.));float ups=smoothstep(105.,190.,vP.y+ns*110.-20.),b1=.5+.32*sin(vP.y*.27+ns*11.)+.24*sin(vP.y*.74+ns*7.+1.);float lg=smoothstep(.42,.86,b1)*ups*smoothstep(.12,.42,N.y+ns*.40);float gz=vP.z+vP.x*.55;float gu=vn(vec2(gz*.075+ns*1.6,vP.y*.010))*.62+vn(vec2(gz*.26+ns*2.,vP.y*.022))*.38;float tl=smoothstep(.40,.66,gu+ns*.16-.03)*(1.-ups)*smoothstep(.15,.40,N.y+ns*.3);sl=max(sl,max(lg*.9,tl*.8));sl=max(sl,1.-smoothstep(.0,1.,vCol.a+ns*.5-.25));alb*=.7+.6*vn(vec2(vP.y*.42+ns*8.,gz*.02));alb=mix(alb*.9,vec3(.80,.85,.93),sl);nm*=mix(1.2,.25,sl);rough=mix(.9,.6,sl);
  #endif
 #endif
 #ifdef WEATHER
 {float g=fbm2(vec2(vP.x+vP.z,vP.y)*.55+3.);float st=vn(vec2((vP.x+vP.z)*4.5,vP.y*.25))*vn(vec2((vP.x+vP.z)*11.,vP.y*.6));float base=smoothstep(1.3,.0,vP.y+g*.9);alb*=mix(1.,.62+.55*g,uWeather*.75);alb*=1.-uWeather*(.42*base+.40*st*st*2.2*(1.-abs(N.y)));alb=mix(alb,alb*vec3(.72,.80,.62),uWeather*base*.5);}
 #endif
#endif
 float bump=1.;float pud=0.;vec2 roff=vec2(0);
#if defined(K_GROUND)||defined(DECALWET)
 float pn=fbm2(vP.xz*.42+4.)*.65+fbm2(vP.xz*1.7)*.35;pud=smoothstep(.50,.57,pn+uWet*.075)*uWet;float film=uWet*(.55+.45*smoothstep(.2,.6,pn));
 #ifdef K_GROUND
 alb*=mix(1.,.50,film);alb*=mix(1.,.62,pud);nm*=mix(1.,.46,film)*mix(1.,.04,pud);rough=mix(rough,mix(rough*.42,.16,film),uWet);rough=mix(rough,.035,pud);
 #else
 vec2 nm=vec2(0);rough=mix(.35,.05,pud);alb*=.75;
 #endif
 if(uRain>0.){vec2 rp=ripple(vP.xz,uT*1.25)*uRain*smoothstep(26.,4.,nd);nm+=rp*mix(.05,.17,pud);roff=rp*.004;}
#endif
#ifndef K_SIGN
 #ifndef K_GLASS
 N=perturb(N,uv,nm);
 #endif
#endif
#if !defined(K_GROUND)&&!defined(DECALWET)
 {float up=clamp(Ng.y,0.,1.);float w=uWet*(.35+.65*up);alb*=1.-.42*w;rough=mix(rough,min(rough,.20+.10*vn3(vP*7.)),w);
 if(uRain>0.&&Ng.y<.5&&uWet>.2){float rv=smoothstep(.72,.8,vn(vec2((vP.x+vP.z)*16.,vP.y*2.+uT*1.7)));rough=mix(rough,.07,rv*uWet);}}
#endif
 float nv=max(dot(N,V),.02);vec3 R=reflect(-V,N);vec3 f0=mix(vec3(.04),alb,metal);
 // baked irradiance, re-aimed by the dominant light direction so normal maps stay alive in shade
 vec3 L0=vL*uLightK;float dl=clamp(length(vD),0.,1.);vec3 dn=vD/max(dl,1e-3);float gk=max(dot(Ng,dn),.12);float mk=clamp((max(dot(N,dn),0.)+.10)/(gk+.10),0.,2.2);vec3 E=L0*mix(1.,mk,dl*.92);
 vec3 dif=alb*(1.-metal)*E;vec3 sp=vec3(0);
 {vec3 H=normalize(dn+V);float nl=max(dot(N,dn),0.),nh=max(dot(N,H),0.),a=max(rough*rough,.012);vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(H,V),0.,1.),5.);sp+=F*min(ggx(nh,max(a,.05)),60.)*vis(nl,nv,rough)*nl*L0*dl*PI*.9;}
#ifdef SUN
 {float nl=dot(N,uSunD);float sh=(nl>0.&&dot(Ng,uSunD)>-.05)?shadow(vP,Ng):0.;vec3 H=normalize(uSunD+V);nl=max(nl,0.);float nh=max(dot(N,H),0.),a=max(rough*rough,.02);vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(H,V),0.,1.),5.);dif+=alb*(1.-metal)*uSunC*nl*sh/PI;sp+=F*min(ggx(nh,a),120.)*vis(nl,nv,rough)*nl*sh*uSunC;
 #ifdef TRANS
 dif+=alb*uSunC*max(-dot(Ng,uSunD),0.)*.30*shadow(vP,-Ng);
 #endif
 }
#endif
 // reflections: planar for the ground plane, captured cube elsewhere
 vec3 Fr=envF(f0,rough,nv);float so=clamp(lum(L0)*uAmb,.10,1.);
#if defined(K_GROUND)||defined(DECALWET)
 vec4 pr=planar(N.xz*vec2(.055,.075)*(1.-.35*rough)+roff,rough);vec3 er=textureLod(tEnv,R,rough*7.).rgb*uEnvK*so;vec3 refl=mix(er,pr.rgb,uRefOn*(1.-smoothstep(.55,.95,rough)));
#else
 vec3 rr=R;rr=normalize(rr+(vP-uProbe)*.028);vec3 refl=textureLod(tEnv,rr,rough*7.).rgb*uEnvK*so;
#endif
 vec3 col=dif+sp+refl*Fr;
#ifdef K_SNOW
 {vec3 g=floor(vP*vec3(150.,150.,150.));vec3 r=h33(g);vec3 mN=normalize(N+(r-.5)*1.5);float s=pow(max(dot(mN,normalize(V+dn)),0.),240.)*step(.86,r.x);col+=s*L0*9.*smoothstep(16.,1.5,nd)*sl;
 #ifdef SUN
 s=pow(max(dot(mN,normalize(V+uSunD)),0.),260.)*step(.8,r.y);col+=s*uSunC*4.*smoothstep(18.,1.5,nd)*sl;
 #endif
 }
#endif
#ifdef K_GLASS
 float lit=vCol.a;vec3 c0=vec3(0);if(lit>.02){vec3 vd=-V;vec3 T=normalize(cross(vec3(0,1,0),Ng));vec3 q=vec3(vUv,0.);vec3 dv=vec3(dot(vd,T),vd.y,dot(vd,-Ng));float D=1.6;vec3 rs=vec3(1.6,2.6,D);vec3 p0=vec3(q.x-.4,q.y+.6,0.);vec3 iv=1./dv;vec3 k=(max(sign(dv),0.)*rs-p0)*iv;float t=min(min(k.x,k.y),k.z);vec3 hp=p0+dv*t;float sd=h11(floor(vCol.a*977.+.37)+floor(vCol.r*31.+.5));float wl=t==k.z?1.:t==k.y?(dv.y>0.?1.15:.35):.72;vec3 wc=vCol.rgb*mix(vec3(1.),vec3(.75,.9,1.1),step(.8,sd));c0=wc*wl*(.55+.6*smoothstep(0.,2.4,hp.y));c0*=1.-.55*smoothstep(.45,.4,length(hp.xy-vec2(.5+.7*sd,.6))*step(k.z,min(k.x,k.y)+.001));float cur=smoothstep(.16,.13,min(vUv.x,.92-vUv.x)+.02*sin(vUv.y*5.))*step(.3,sd);c0=mix(c0,wc*(.30+.18*sin(vUv.x*150.)),cur*.8);c0*=lit*1.35;}
 col=refl*mix(.05,1.,pow(max(1.-nv,0.),4.)+.05)*1.6+sp*.6+c0;
#endif
 o=vec4(max(col,0.)+alb*uEmis
#ifdef K_SIGN
 +alb*max(0.,vCol.a-1.)
#endif
 ,1.);
}`,s0=`#version 300 es
precision highp float; in vec3 position; out vec2 v; void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,c0=`#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix; out vec3 d; void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,l0=e=>`#version 300 es
#define SKY ${e}
${r0}
${i0}
in vec3 d; layout(location=0) out vec4 o; uniform float uDisc; void main(){vec3 n=normalize(d);vec3 c=sky(n);
#if SKY==0
 float m=dot(n,uSunD);c+=uSunC*(smoothstep(.99990,.99997,m)*14.+exp((m-1.)*1800.)*.7+exp((m-1.)*90.)*.05)*uDisc;
#endif
 o=vec4(c,1.);}`,u0=e=>`#version 300 es
#define SKY ${e}
${r0}
${i0}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vCol; in vec3 vL; in vec3 vD; in vec4 vR; layout(location=0) out vec4 o; uniform vec3 uCam; uniform float uClip;
float wv(vec2 p){float t=uT;float s=0.;s+=vn(p*.16+t*vec2(.12,.05))*1.4;s+=vn(p*.43-t*vec2(.10,.17))*.62;s+=vn(p*1.1+t*vec2(.26,-.12))*.25;s+=vn(p*2.9-t*vec2(.4,.33))*.085;s+=vn(p*7.+t*vec2(.7,.5))*.026;return s;}
void main(){vec3 V=normalize(uCam-vP);float dd=length(uCam-vP);float e=.05+dd*.0016;vec2 p=vP.xz;float h=wv(p);float at=1./(1.+dd*.012);vec3 N=normalize(vec3((h-wv(p+vec2(e,0)))/e*.42*at,1.,(h-wv(p+vec2(0,e)))/e*.42*at));
 float nv=max(dot(N,V),0.);float F=.02+.98*pow(clamp(1.-nv,0.,1.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 c=sky(R)*F;vec3 deep=vec3(.006,.030,.040)*1.4;float sss=pow(max(dot(V,-uSunD),0.),3.);c+=(deep+vec3(.01,.05,.04)*h*.35)*(1.-F);
 vec3 H=normalize(V+uSunD);float nh=max(dot(N,H),0.);float a=.010+.018*smoothstep(0.,300.,dd);float D=nh*nh*(a*a-1.)+1.;c+=uSunC*min(a*a/(PI*D*D),900.)*F*.35*max(uSunD.y,.06);
 float foam=smoothstep(.0,1.,1.-abs(vP.x+23.1)*1.1)*smoothstep(.45,.75,vn(p*2.6+uT*.35));c=mix(c,vec3(.55,.42,.34),foam*.32);o=vec4(c,1.);}`,d0=`#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix; void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,f0=`#version 300 es
precision highp float; layout(location=0) out vec4 o; void main(){o=vec4(1.);}`,p0=`uniform sampler2D tD; uniform mat4 uIVP; uniform vec3 uCam; uniform vec2 uRes; vec3 wpos(vec2 u,float d){vec4 p=uIVP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`,m0=`#version 300 es
${r0}
in vec2 v; out vec4 o; ${p0}
void main(){float d=texture(tD,v).r;if(d>=1.){o=vec4(1.);return;}vec3 P=wpos(v,d);vec2 px=1./uRes;vec3 a=wpos(v+vec2(px.x,0.),texture(tD,v+vec2(px.x,0.)).r)-P,b=P-wpos(v-vec2(px.x,0.),texture(tD,v-vec2(px.x,0.)).r),c=wpos(v+vec2(0.,px.y),texture(tD,v+vec2(0.,px.y)).r)-P,e=P-wpos(v-vec2(0.,px.y),texture(tD,v-vec2(0.,px.y)).r);vec3 N=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(c,c)<dot(e,e)?c:e));
 float dist=length(P-uCam);if(dist>60.){o=vec4(1.);return;}float R=.55,r=min(R/dist*.9,.16);float A=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;for(int i=0;i<12;i++){float t=A+float(i)*2.39996,q=(float(i)+.5)/12.;vec2 u=v+vec2(cos(t)*uRes.y/uRes.x,sin(t))*r*q;vec3 D=wpos(u,texture(tD,u).r)-P;float l=length(D);s+=max(0.,dot(N,D)/(l+1e-3)-.12)*smoothstep(R*1.6,R*.2,l);}o=vec4(pow(clamp(1.-s/12.*2.3,0.,1.),1.4));}`,h0=`#version 300 es
${r0}
in vec2 v; out vec4 o; uniform sampler2D tC,tD; uniform vec2 uSunS; uniform float uK;
void main(){if(uK<=0.){o=vec4(0.);return;}vec3 c=vec3(0);vec2 dv=(uSunS-v)/36.;float w=1.;vec2 u=v+dv*h21(gl_FragCoord.xy);float n=0.;for(int i=0;i<36;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float d=texture(tD,u).r;c+=step(1.,d)*min(texture(tC,u).rgb,vec3(5.))*w;}w*=.965;n+=w;u+=dv;}float f=1.-smoothstep(.1,1.15,length((uSunS-v)*vec2(1.6,1.)));o=vec4(c/n*uK*f,1.);}`,g0=`#version 300 es
${r0}
in vec2 v; out vec4 o; ${p0}
uniform sampler2D tC,tAO,tR; uniform float uT,uGlitch,uSig,uAO,uFogD,uFogH,uFogS,uPing,uMotion; uniform vec3 uFogC,uSunD,uSunC,uPingP; uniform vec4 uB[5]; uniform vec4 uHot[5];
float band(int i,vec3 P,out float edge){float d=distance(P,uB[i].xyz)+(vn3(P*.9)*2.-1.)*1.6;float r=uB[i].w;edge=r>.01&&r<240.?exp(-sq((d-r)*(d<r?.55:2.2))):0.;return 1.-smoothstep(r-1.4,r+.05,d);}
vec3 cloud(vec3 P,vec3 V,float L,float dist,float dens){float s=.0215*exp2(floor(log2(max(dist,1.2)/1.9)));vec3 col=vec3(0);for(int k=0;k<2;k++){float q=k==0?s:s*2.;vec3 g=P/q+float(k)*7.;vec3 c=floor(g);vec3 r=h33(c+.5);vec3 e=g-(c+.5+(r-.5)*.45);e-=V*dot(e,V);float a=smoothstep(.36,.12,length(e))*step(r.x,dens*(k==0?1.:.6));col+=a*(k==0?1.:.55);}return col*L;}
void main(){vec2 u=v;float gl=uGlitch;
 if(gl>.001){float t=floor(uT*14.);float row=floor(v.y*mix(24.,90.,h11(t)));float k=step(1.-gl*.55,h21(vec2(row,t)));u.x+=k*(h21(vec2(row,t+3.))-.5)*.22*gl;vec2 b=floor(v*vec2(14.,9.));float kb=step(1.-gl*.22,h21(b+t*1.7));u+=kb*(h22(b+t)-.5)*.16*gl;u=clamp(u,0.001,.999);}
 float d=texture(tD,u).r;vec3 c=texture(tC,u).rgb;
 if(gl>.05){float a=.004*gl;c.r=texture(tC,u+vec2(a,0.)).r;c.b=texture(tC,u-vec2(a,0.)).b;}
 vec3 P=wpos(u,min(d,.9999999));vec3 D=P-uCam;float dist=length(D);vec3 V=D/dist;bool sk=d>=1.;if(sk){P=uCam+V*260.;dist=260.;}
 if(!sk){vec2 ap=1.6/uRes;float ao=0.;for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2)ao+=texture(tAO,u+vec2(i,j)*ap).r+texture(tAO,u+vec2(i,j)*ap*2.6).r;c*=mix(1.,ao*.125,uAO*.85);}
 // air
 {float hf=exp(-max(0.,(P.y+uCam.y)*.5)*uFogH);float f=sk?(1.-exp(-uFogD*70.*exp(-max(V.y,0.)*9.))):1.-exp(-dist*uFogD*hf);float m=pow(max(dot(V,uSunD),0.),7.);vec3 fc=uFogC*(.55+.45*vn3(P*.05+vec3(uT*.05,0.,0.)))+uSunC*m*uFogS*.055;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture(tR,u).rgb;
 if(uSig<1.){float e0,e1,e2,e3,e4;float f0=band(0,P,e0),f1=band(1,P,e1),f2=band(2,P,e2),f3=band(3,P,e3),f4=band(4,P,e4);
  float L=lum(c);
  // colour: silver until recovered
  {vec3 m=pow(vec3(L*1.15),vec3(.92))*vec3(.80,.90,1.04);c=mix(m,c,f1);}
  // distance: beyond ~26 m there is only carrier noise
  {float far=smoothstep(17.,30.,dist)*(1.-f3);float n=h21(floor(v*uRes/2.)+floor(uT*18.)*3.7);float bar=smoothstep(.55,1.,vn(vec2(v.y*46.+uT*3.,floor(uT*9.))));vec3 vd=vec3(.010,.016,.022)+vec3(.05,.07,.085)*n*n*(.25+.9*bar)*.45;c=mix(c,vd,far);}
  // form: a point cloud, with whole blocks missing
  if(f0<.999){float t=floor(uT*3.);vec3 blk=floor(P/2.3+.01);float hole=step(.80,h31(blk+floor(h31(blk)*7.+uT*.22)));float scan=.30+.70*pow(.5+.5*sin(P.y*7.-uT*2.2),6.);float hot=0.;for(int i=0;i<5;i++)if(uHot[i].w>.01){float q=distance(P,uHot[i].xyz);hot=max(hot,uHot[i].w*(smoothstep(2.6,.3,q)+.65*exp(-sq((q-fract(uT*.42+float(i)*.31)*3.6)*3.2))*smoothstep(3.6,1.,q)));}
   float pr=uPing<0.?0.:exp(-sq((distance(P,uPingP)-uPing*24.)*.42))*exp(-uPing*1.3)*2.6;float tr=uPing<0.?0.:exp(-max(0.,uPing*24.-distance(P,uPingP))*.16)*step(distance(P,uPingP),uPing*24.)*exp(-uPing*.7);
   float vis=clamp(L*1.6+.10,0.,1.1);vec3 pc=sk?vec3(0):cloud(P,V,1.,dist,.62+.25*tr+.3*hot)*(.18+vis)*(1.-hole*.92)*(.55+.75*scan)*exp(-dist*.050);pc*=mix(vec3(.62,.78,.92),vec3(.86,.93,1.),clamp(L*2.,0.,1.));pc+=pc*(pr*3.+tr*1.2)*vec3(.35,.95,1.)+(sk?0.:1.)*vec3(.02,.16,.20)*pr*(1.-hole);pc+=vec3(.12,.85,1.)*hot*cloud(P+.013,V,1.,dist,.9)*1.5;pc+=vec3(.03,.05,.06)*h21(v*uRes+uT)*.35;c=mix(pc,c,f0);}
  float blkN=step(.45,h31(floor(P*5.)+floor(uT*20.)));float ed=max(max(e0,e1),max(max(e2,e3),e4));c+=ed*(vec3(.10,.75,.95)*(.35+1.6*blkN)+vec3(.6,.9,1.)*pow(ed,14.)*1.2)*(sk?.25:1.);
 }
 o=vec4(max(c,0.),sk?1e4:dist);}`,_0=`#version 300 es
${r0}
in vec2 v; out vec4 o; uniform sampler2D tC,tB; uniform float uK,uT; void main(){float s=0.,w=0.;for(int j=0;j<10;j++)for(int i=0;i<14;i++){vec2 u=(vec2(i,j)+.5)/vec2(14.,10.);vec2 q=u-.5;float k=exp(-dot(q,q)*5.);s+=log2(clamp(lum(textureLod(tC,u,0.).rgb),.004,14.))*k;w+=k;}float t=exp2(s/w);float p=texture(tB,vec2(.5)).r;if(!(p>0.)||uK>=1.)p=t;o=vec4(mix(p,t,uK),0.,0.,1.);}`,v0=`#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D tC; uniform vec2 uPx; uniform float uFirst;
vec3 s(vec2 q){vec3 c=min(texture(tC,v+q*uPx).rgb,vec3(60.));if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=max(l-.85,0.)/(l+1e-4);c/=1.+l*.04;}return c;}
void main(){vec3 a=s(vec2(-2,-2)),b=s(vec2(0,-2)),c=s(vec2(2,-2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,2)),h=s(vec2(0,2)),i=s(vec2(2,2)),j=s(vec2(-1,-1)),k=s(vec2(1,-1)),l=s(vec2(-1,1)),m=s(vec2(1,1));o=vec4((j+k+l+m)*.125+e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625,1.);}`,y0=`#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; vec3 s(float x,float y){return texture(tC,v+vec2(x,y)*uPx).rgb;}
void main(){vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);o=vec4(texture(tB,v).rgb+c/16.*uW,1.);}`,b0=`#version 300 es
${r0}
in vec2 v; out vec4 o; uniform sampler2D tC,tB,tL; uniform vec2 uRes; uniform float uAuto,uKey,uT,uExp,uBloom,uSat,uCon,uVig,uGrain,uDof,uFoc,uFade,uLens,uCA,uFlash,uLetter; uniform vec3 uLift,uGain,uFadeC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
vec2 drops(vec2 p,float t){vec2 n=vec2(0);for(int L=0;L<2;L++){vec2 q=p*(L==0?7.:13.);vec2 g=floor(q);vec2 r=h22(g+float(L)*31.);float life=fract(t*.07*(.6+r.x)+r.y);vec2 c=g+.25+.5*r;vec2 d=(q-c)*vec2(1.,.85);float l=length(d);float rad=(.10+.16*r.x)*smoothstep(0.,.05,life)*(1.-smoothstep(.5,1.,life));n+=d*smoothstep(rad,rad*.4,l)*step(.52,h21(g+7.));}return n;}
void main(){vec2 u=v;vec2 q=v-.5;if(uLens>0.){vec2 n=drops(vec2(v.x*uRes.x/uRes.y,v.y),uT);u-=n*.55*uLens;}
 float ca=uCA*dot(q,q);vec4 c0=texture(tC,u);vec3 c=vec3(texture(tC,u+q*ca).r,c0.g,texture(tC,u-q*ca).b);
 if(uDof>.001){float A=h21(gl_FragCoord.xy)*6.28;vec3 s=c;float w=1.;float cc=clamp(abs(1./uFoc-1./max(c0.a,.1))*uDof*2.2,0.,1.);for(int i=0;i<40;i++){float r=sqrt((float(i)+.5)/40.),t=A*.0+float(i)*2.39996;vec2 of=vec2(cos(t)*uRes.y/uRes.x,sin(t))*r*.022*uDof;vec4 k=texture(tC,u+of*max(cc,.0));float k2=clamp(abs(1./uFoc-1./max(k.a,.1))*uDof*2.2,0.,1.);float ww=k.a<c0.a-.2?k2:1.;s+=min(k.rgb,vec3(12.))*ww;w+=ww;}c=s/w;}
 vec3 bl=texture(tB,u).rgb;c=c+bl*uBloom;float al=max(texture(tL,vec2(.5)).r,1e-3);c*=uExp*mix(1.,clamp(pow(uKey/al,.62),.30,2.4),uAuto);c=c*uGain+uLift*.5;c=aces(c*1.35);c=pow(c,vec3(1./2.2));float l=lum(c);c=mix(vec3(l),c,uSat);c=clamp((c-.5)*uCon+.5,0.,1.);
 float vg=1.-uVig*smoothstep(.25,.95,length(q*vec2(1.05,1.15))*1.25);c*=vg;float g=h21(gl_FragCoord.xy+fract(uT*7.)*311.)-.5;c+=g*uGrain*(1.-.6*l);c=mix(c,vec3(1.),uFlash);c=mix(c,uFadeC,uFade);
 if(uLetter>0.){float lb=step(uLetter*.115,v.y)*step(uLetter*.115,1.-v.y);c*=lb;}o=vec4(c,1.);}`,x0={cinematic:{scale:2,msaa:4,refl:.75,shadow:4096,ao:!0,rays:!0,aniso:16,dof:!0,parts:1},high:{scale:1.5,msaa:4,refl:.5,shadow:4096,ao:!0,rays:!0,aniso:8,dof:!0,parts:1},balanced:{scale:1.15,msaa:2,refl:.5,shadow:2048,ao:!0,rays:!0,aniso:4,dof:!0,parts:.7},performance:{scale:.85,msaa:0,refl:.33,shadow:2048,ao:!1,rays:!0,aniso:2,dof:!1,parts:.45},low:{scale:.62,msaa:0,refl:0,shadow:1024,ao:!1,rays:!1,aniso:1,dof:!1,parts:.25}},S0={dusk:0,city:1,arctic:2,hq:3},C0=`./assets/`,w0=new Map,T0=new pd;function E0(n,r=!1,i=!0,a=8){let o=n+r,s=w0.get(o);return s||(s=T0.loadAsync(C0+n).then(n=>(n.colorSpace=r?ft:``,n.wrapS=n.wrapT=i?e:t,n.anisotropy=a,n.minFilter=c,n.generateMipmaps=!0,n)),w0.set(o,s)),s}var ev=(e,t,n,r={})=>new du({glslVersion:null,vertexShader:e,fragmentShader:t,uniforms:n,...r}),tv=e=>(e.vertexShader=e.vertexShader.replace(`#version 300 es
`,``),e.fragmentShader=e.fragmentShader.replace(`#version 300 es
`,``),e.glslVersion=gt,e),nv=(e,t,n,r={})=>tv(ev(e,t,n,r)),rv=class{r;q=`high`;w=1;h=1;cam=new xd(62,1,.06,2500);scene=new bi;fx=new bi;world=null;u={};fsScene=new bi;fsCam=new _d;quad;rt;refl;ao;rays;sig;down=[];up=[];sh=null;env;mAO;mRays;mSig;mDown;mUp;mFin;mLum;lum=[];lumReset=!0;refCam=new xd;ground=[];post={glitch:0,sig:1,exposure:1,bloom:.16,sat:1,con:1,vig:.42,grain:.035,dof:0,focus:4,fade:0,fadeC:new vi(0,0,0),lens:0,ca:.006,flash:0,letter:0,ping:-1,raysK:1,auto:1};bands=Array.from({length:5},()=>new rr(0,0,0,0));hot=Array.from({length:5},()=>new rr(0,0,0,0));pingP=new U;time=0;scaleK=1;onOverlay=null;override=null;constructor(e){this.r=new T1({canvas:e,antialias:!1,powerPreference:`high-performance`,depth:!1,stencil:!1,alpha:!1});let t=!1;this.r.debug.onShaderError=(e,n,r,i)=>{console.error(`shader refused:`,e.getProgramInfoLog(n),e.getShaderInfoLog(r),e.getShaderInfoLog(i)),t||this.onRefused?.(),t=!0},this.r.autoClear=!1,this.r.toneMapping=0,this.r.outputColorSpace=L,this.r.info.autoReset=!1,this.r.setPixelRatio(1);let n=new vo;n.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new xs(n),this.quad.frustumCulled=!1,this.fsScene.add(this.quad);let i={depthTest:!1,depthWrite:!1},a=(e=0,t=0)=>({value:new H(e,t)}),o=(e=0)=>({value:e}),s=()=>({value:new U}),l=()=>({value:null}),u=()=>({value:new cr});this.mAO=nv(s0,m0,{tD:l(),uIVP:u(),uCam:s(),uRes:a()},i),this.mRays=nv(s0,h0,{tC:l(),tD:l(),uSunS:a(),uK:o()},i),this.mSig=nv(s0,g0,{tC:l(),tD:l(),tAO:l(),tR:l(),uIVP:u(),uCam:s(),uRes:a(),uT:o(),uGlitch:o(),uSig:o(1),uAO:o(1),uFogD:o(),uFogH:o(),uFogS:o(),uFogC:s(),uSunD:s(),uSunC:s(),uB:{value:this.bands},uHot:{value:this.hot},uPing:o(-1),uPingP:{value:this.pingP},uMotion:o(1)},i),this.mDown=nv(s0,v0,{tC:l(),uPx:a(),uFirst:o()},i),this.mUp=nv(s0,y0,{tC:l(),tB:l(),uPx:a(),uW:o(1)},i),this.mFin=nv(s0,b0,{tC:l(),tB:l(),tL:l(),uAuto:o(1),uKey:o(.3),uRes:a(),uT:o(),uExp:o(1),uBloom:o(),uSat:o(1),uCon:o(1),uVig:o(),uGrain:o(),uDof:o(),uFoc:o(4),uFade:o(),uFadeC:s(),uLens:o(),uCA:o(),uFlash:o(),uLetter:o(),uLift:s(),uGain:s()},i),this.mLum=nv(s0,_0,{tC:l(),tB:l(),uK:o(1),uT:o()},i);for(let e=0;e<2;e++)this.lum.push(new ar(1,1,{type:g,depthBuffer:!1,minFilter:r,magFilter:r}));this.env=new bf(256,{type:g,generateMipmaps:!0,minFilter:c});let d=()=>({value:new U});this.u={uT:o(),uCam:d(),uSunD:d(),uSunC:d(),uShM:u(),tSh:l(),tRef:l(),tSky:l(),tEnv:{value:this.env.texture},uRefM:u(),uClip:o(-999),uRefOn:o(1),uRain:o(),uEnvK:o(1),uProbe:d(),uLang:{value:this.bands[2]},uAmb:o(2.4),uFlick:o(0),uLightK:{value:new U(1,1,1)},uDisc:o(1)}}setQuality(e){this.q=e,this.resize(this.w,this.h,!0),this.world?.sun&&this.shadow()}onRefused=null;resize(e,t,n=!1){if(!n&&e===this.w&&t===this.h&&this.rt)return;this.w=e,this.h=t;let r=x0[this.q],i=Math.min(r.scale,(window.devicePixelRatio||1)*(this.q===`cinematic`?1.25:1))*this.scaleK,a=Math.max(2,Math.round(e*i)),s=Math.max(2,Math.round(t*i));this.r.setSize(a,s,!1);for(let e of[this.rt,this.refl,this.ao,this.rays,this.sig,...this.down,...this.up])e?.dispose();let u={type:g,depthBuffer:!1,minFilter:o,magFilter:o},d=new Ec(a,s,h);this.rt=new ar(a,s,{...u,depthBuffer:!0,samples:r.msaa,depthTexture:d});let f=r.refl||.1;this.refl=new ar(Math.max(2,Math.round(a*f)),Math.max(2,Math.round(s*f)),{...u,depthBuffer:!0,generateMipmaps:!0,minFilter:c});let p=e=>[Math.max(2,a>>e),Math.max(2,s>>e)];this.ao=new ar(...p(1),{...u,type:l}),this.rays=new ar(...p(2),u),this.sig=new ar(a,s,u),this.down=[],this.up=[];for(let e=1;e<=6;e++)this.down.push(new ar(...p(e),u)),e<6&&this.up.push(new ar(...p(e),u));this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}dispose(){this.scene.traverse(e=>{let t=e;(t.isMesh||e.isPoints)&&(t.geometry.dispose(),t.material.dispose?.())}),this.scene.clear(),this.fx.clear(),this.ground=[],this.world=null}resetExposure(){this.lumReset=!0}async load(e,n=()=>{}){this.dispose(),this.world=e;let r=x0[this.q],i=S0[e.sky];n(.1,`textures`);let a=[...e.b.m.keys()],s=new Set(a.map(e=>n0[e].tex).filter(e=>e!==`none`)),c={},l=0,[u,d,f,p]=await Promise.all([E0(`signs/signs.png`,!1,!1,r.aniso),e.b.m.has(`neon`)?E0(`signs/neon.jpg`,!1,!1,r.aniso):null,i===0?E0(`sky/dusk.jpg`,!1,!0,1):null,e0(`./assets/light/${e.id}.bin`).catch(()=>null),...[...s].map(async e=>{c[e]=await Promise.all([E0(`tex/${e}_a.jpg`,!0,!0,r.aniso),E0(`tex/${e}_n.jpg`,!1,!0,r.aniso)]),n(.1+.5*++l/s.size,`surfaces`)})]);f&&(f.wrapT=t,f.generateMipmaps=!1,f.minFilter=o,this.u.tSky.value=f),n(.65,`light`);let m=p?new Uint8Array(p,4):null,h=[...e.b.m.entries()].filter(([,e])=>e.bake&&e.x.length).reduce((e,[,t])=>e+t.p.length/3,0),g=m&&new DataView(p).getUint32(0,!0)===h;g||console.warn(`light bake mismatch`,e.id,h);let _=0,v=e.sun,y=v?v.az*Math.PI/180:0,b=v?v.el*Math.PI/180:.5;this.u.uSunD.value.set(Math.sin(y)*Math.cos(b),Math.sin(b),-Math.cos(y)*Math.cos(b)),v?this.u.uSunC.value.set(...v.c).multiplyScalar(v.i):this.u.uSunC.value.set(0,0,0),this.u.uRain.value=e.rain,this.u.uProbe.value.set(...e.probe);for(let[t,n]of e.b.m){if(!n.x.length)continue;let e=n0[t],r=n.p.length/3,a=new vo;a.setAttribute(`position`,new eo(new Float32Array(n.p),3));let o=new Int8Array(r*4);for(let e=0;e<r;e++)for(let t=0;t<3;t++)o[e*4+t]=Math.round(n.n[e*3+t]*127);a.setAttribute(`normal`,new eo(o,4,!0)),a.setAttribute(`uv`,new eo(new Float32Array(n.uv),2)),a.setAttribute(`aCol`,new eo(new Float32Array(n.c),4));let s=new Uint8Array(r*4),l=new Uint8Array(r*4),f;if(n.bake&&g)for(let e=0;e<r;e++)for(let t=0;t<4;t++)s[e*4+t]=m[(_+e)*8+t],l[e*4+t]=m[(_+e)*8+4+t];else for(let e=0;e<r;e++)s.set([110,110,120,127],e*4),l.set([128,200,128,255],e*4);if(n.bake&&(_+=r),a.setAttribute(`aLight`,new eo(s,4,!0)),a.setAttribute(`aDir`,new eo(l,4,!0)),a.setIndex(r>65535?new eo(new Uint32Array(n.x),1):new eo(new Uint16Array(n.x),1)),a.computeBoundingSphere(),e.kind===`water`)f=nv(a0,u0(i),this.u);else{let n=[v?`#define SUN`:``,e.double?`#define DOUBLE
#define TRANS`:``,e.weather?`#define WEATHER`:``,e.tex===`none`?`#define NOTEX`:``,e.sheet===`neon`?`#define NEON`:``,t===`decal`?`#define DECALWET`:``,t===`rock`?`#define MOUNTAIN`:``].join(`
`),r=c[e.tex];f=nv(a0,o0(i,e.kind??`std`,n),{...this.u,tA:{value:r?.[0]??null},tN:{value:r?.[1]??null},tSign:{value:e.sheet===`neon`?d:u},uTint:{value:new U(...e.tint??[1,1,1])},uRough:{value:e.rough??1},uMetal:{value:e.metal??0},uBump:{value:e.bump??1},uWet:{value:e.wet??0},uWeather:{value:e.weather??0},uEmis:{value:0}},{side:e.double?2:0})}let p=new xs(a,f);p.name=t,p.matrixAutoUpdate=!1,p.frustumCulled=!1,p.userData.noShadow=!!e.noShadow||e.kind===`glow`,(e.kind===`ground`||t===`decal`)&&this.ground.push(p),this.scene.add(p)}let x=new xs(new eu(1,48,32),nv(c0,l0(i),this.u,{side:1,depthWrite:!1,depthFunc:3}));x.name=`dome`,x.frustumCulled=!1,x.renderOrder=100,this.scene.add(x),n(.8,`shadows`),v&&this.shadow(),n(.9,`reflections`),this.capture(),this.grade(),n(1,`ready`)}grade(){let e=this.world;this.post.exposure=e.exposure,this.mFin.uniforms.uKey.value=e.key??.3,this.post.bloom=e.grade.bloom,this.post.sat=e.grade.sat,this.post.con=e.grade.con;let t=this.mSig.uniforms;t.uFogC.value.set(...e.fog.c),t.uFogD.value=e.fog.d,t.uFogH.value=e.fog.h,t.uFogS.value=e.fog.sun,t.uSunD.value.copy(this.u.uSunD.value),t.uSunC.value.copy(this.u.uSunC.value)}shadow(){let e=x0[this.q].shadow;this.sh?.dispose();let t=new Ec(e,e,h);t.minFilter=t.magFilter=r,this.sh=new ar(e,e,{depthTexture:t,depthBuffer:!0});let n=new Sd(-46,46,34,-34,1,420),i=new U(-4,4,-3);n.position.copy(i).addScaledVector(this.u.uSunD.value,200),n.lookAt(i),n.updateMatrixWorld(),n.updateProjectionMatrix();let a=nv(d0,f0,{},{side:2}),o=[];for(let e of this.scene.children)(e.name===`dome`||e.userData.noShadow)&&(e.visible&&o.push(e),e.visible=!1);this.scene.overrideMaterial=a,this.r.setRenderTarget(this.sh),this.r.clear(),this.r.render(this.scene,n),this.scene.overrideMaterial=null,o.forEach(e=>e.visible=!0),a.dispose(),this.u.uShM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.u.tSh.value=t}capture(){let e=this.world,t=new Ed(.1,1500,this.env);t.position.set(...e.probe),this.u.uCam.value.set(...e.probe);let n=this.u.tEnv.value;this.u.tEnv.value=null,this.u.uRefOn.value=0,this.u.uEnvK.value=0;let r=this.fx.visible;this.fx.visible=!1,this.r.autoClear=!0,t.update(this.r,this.scene),this.r.autoClear=!1,this.fx.visible=r,this.u.tEnv.value=n,this.u.uEnvK.value=1}shaderErrors(){return(this.r.info.programs??[]).filter(e=>e.diagnostics).length}render(e){this.time+=e;let t=this.r,n=this.u,r=x0[this.q],i=this.world,a=this.post;t.info.reset();let o=this.override?this.override.cam:this.cam,s=this.override?this.override.scene:this.scene;if(this.override&&(o.aspect=this.w/this.h,o.updateProjectionMatrix()),o.updateMatrixWorld(),n.uT.value=this.time,n.uCam.value.setFromMatrixPosition(o.matrixWorld),!this.override&&i&&i.reflect!==null&&r.refl>0){let e=this.refCam,r=i.reflect,a=o.matrixWorld.elements,s=new U(a[12],2*r-a[13],a[14]),c=new U(-a[8],a[9],-a[10]),l=new U(-a[4],a[5],-a[6]);e.position.copy(s),e.up.copy(l),e.lookAt(s.clone().add(c)),e.projectionMatrix.copy(o.projectionMatrix),e.projectionMatrixInverse.copy(o.projectionMatrixInverse),e.updateMatrixWorld(),n.uRefM.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.uClip.value=r+.012,n.tRef.value,n.tRef.value=null,this.ground.forEach(e=>e.visible=!1),t.setRenderTarget(this.refl),t.clear(),t.render(this.scene,e),this.fx.children.length&&t.render(this.fx,e),this.ground.forEach(e=>e.visible=!0),n.uClip.value=-999,n.tRef.value=this.refl.texture,n.uRefOn.value=1}else n.uRefOn.value=0;t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(s,o),!this.override&&this.fx.children.length&&t.render(this.fx,o);let c=new cr().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).invert(),l=this.rt.depthTexture,u=this.mSig.uniforms,d=!!this.override;if(r.ao&&!d){let e=this.mAO.uniforms;e.tD.value=l,e.uIVP.value.copy(c),e.uCam.value.copy(n.uCam.value),e.uRes.value.set(this.ao.width,this.ao.height),this.pass(this.mAO,this.ao)}u.uAO.value=r.ao&&!d?1:0;{let e=this.mRays.uniforms,t=new U().copy(n.uSunD.value).multiplyScalar(500).add(n.uCam.value).project(o),s=new U;o.getWorldDirection(s),e.uK.value=r.rays&&!d&&i?.sky===`dusk`&&s.dot(n.uSunD.value)>0?.15*a.raysK:0,e.uSunS.value.set(t.x*.5+.5,t.y*.5+.5),e.tC.value=this.rt.texture,e.tD.value=l,this.pass(this.mRays,this.rays)}u.tC.value=this.rt.texture,u.tD.value=l,u.tAO.value=this.ao.texture,u.tR.value=this.rays.texture,u.uIVP.value.copy(c),u.uCam.value.copy(n.uCam.value),u.uRes.value.set(this.sig.width,this.sig.height),u.uT.value=this.time,u.uGlitch.value=a.glitch,u.uSig.value=d?1:a.sig,u.uPing.value=a.ping,u.uFogD.value=d?0:i?.fog.d??0,this.pass(this.mSig,this.sig);let f=this.sig.texture;for(let e=0;e<6;e++){let t=this.mDown.uniforms;t.tC.value=f,t.uPx.value.set(1/f.image.width,1/f.image.height),t.uFirst.value=+!e,this.pass(this.mDown,this.down[e]),f=this.down[e].texture}let p=this.down[5];for(let e=4;e>=0;e--){let t=this.mUp.uniforms;t.tC.value=p.texture,t.tB.value=this.down[e].texture,t.uPx.value.set(1/p.width,1/p.height),t.uW.value=1,this.pass(this.mUp,this.up[e]),p=this.up[e]}{let t=this.mLum.uniforms;t.tC.value=this.sig.texture,t.tB.value=this.lum[1].texture,t.uK.value=this.lumReset||e<=0?1:1-Math.exp(-e*1.6),this.lumReset=!1,this.pass(this.mLum,this.lum[0]),this.lum.reverse()}let m=this.mFin.uniforms;d||!i?(m.uLift.value.set(0,.001,.004),m.uGain.value.set(1,1,1.02)):(m.uLift.value.set(...i.grade.lift),m.uGain.value.set(...i.grade.gain)),m.tL.value=this.lum[1].texture,m.uAuto.value=d?0:a.auto,m.tC.value=this.sig.texture,m.tB.value=this.up[0].texture,m.uRes.value.set(this.sig.width,this.sig.height),m.uT.value=this.time,m.uExp.value=a.exposure,m.uBloom.value=a.bloom,m.uSat.value=a.sat,m.uCon.value=a.con,m.uVig.value=a.vig,m.uGrain.value=a.grain,m.uDof.value=r.dof?a.dof:0,m.uFoc.value=a.focus,m.uFade.value=a.fade,m.uFadeC.value.set(a.fadeC.r,a.fadeC.g,a.fadeC.b),m.uLens.value=a.lens,m.uCA.value=a.ca,m.uFlash.value=a.flash,m.uLetter.value=a.letter,this.pass(this.mFin,null)}},iv=`#version 300 es
precision highp float; precision highp samplerCube; in vec3 position; in vec4 aI; uniform mat4 projectionMatrix,viewMatrix; uniform float uT,uClip; uniform vec3 uCam; uniform samplerCube tEnv; out vec2 q; out vec4 c;
float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
`,av=`#version 300 es
precision highp float; in vec2 q; in vec4 c; layout(location=0) out vec4 o; uniform float uT;
float h21(vec2 p){vec3 r=fract(vec3(p.xyx)*.1031);r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`,ov={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,side:2},sv={...ov,blendSrc:204,blendDst:205};function cv(e,t,n){let r=new Cd;if(r.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),!t){t=new Float32Array(e*4);for(let n=0;n<e*4;n++)t[n]=Math.random()}r.setAttribute(`aI`,new Ts(t,4)),r.instanceCount=e;let i=new xs(r,n);return i.frustumCulled=!1,i}function lv(e,t){let n=x0[e.q].parts,r=e.u;t.rain>0&&(e.fx.add(cv(Math.round(15e3*n*t.rain),null,nv(iv+`uniform vec4 uW;void main(){vec3 B=vec3(22.,13.,22.);float sp=9.+3.*aI.w;vec3 p=aI.xyz*B;p.y-=uT*sp;p.x+=uT*1.3;p=mod(p-uCam,B)-B*.5;p+=uCam;p.y+=1.5;vec3 V=normalize(uCam-p);vec3 dir=normalize(vec3(.13,-1.,.02));vec3 s=normalize(cross(dir,V));float L=.16+.20*aI.w,W=.0032+.0022*aI.x;float d=length(uCam-p);W*=1.+d*.09;vec3 wp=p+s*position.x*W+dir*position.y*L;q=position.xy;vec3 e=textureLod(tEnv,normalize(p-uCam+vec3(0.,.5,0.)),4.5).rgb;c=vec4(e*.55+.012,smoothstep(.5,2.,d)*smoothstep(11.,7.,d));if(p.y<uClip+.05)c.a=0.;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,av+`void main(){float a=(1.-abs(q.x))*smoothstep(1.,.2,abs(q.y));o=vec4(c.rgb*a*c.a*.60,1.);}`,r,ov))),e.fx.add(cv(Math.round(2600*n*t.rain),null,nv(iv+`void main(){float t=uT*3.2*(.7+.6*aI.w)+aI.z*9.;float k=floor(t),f=fract(t);vec2 r=vec2(h(aI.x*913.+k*7.1),h(aI.y*517.+k*3.7));vec3 B=vec3(18.,1.,18.);vec2 p=mod(r*18.-uCam.xz,18.)-9.+uCam.xz;float S=.018+.05*f;vec3 P=vec3(p.x,.01+f*(1.-f)*.16+position.y*S*.8+S*.5,p.y);vec3 V=normalize(uCam-P);vec3 s=normalize(cross(vec3(0,1,0),V));P+=s*position.x*S;q=position.xy;vec3 e=textureLod(tEnv,vec3(-V.x,.4,-V.z),4.).rgb;c=vec4(e*.8+.02,(1.-f));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,av+`void main(){float r=length(q);float a=smoothstep(1.,.75,r)*smoothstep(.45,.75,r)*step(-.2,q.y)+smoothstep(.35,.0,length(q-vec2(0.,.1)))*.5;o=vec4(c.rgb*a*c.a*.45,1.);}`,r,ov)))),t.snow>0&&e.fx.add(cv(Math.round(6500*n*t.snow),null,nv(iv+`void main(){vec3 B=vec3(26.,14.,26.);vec3 p=aI.xyz*B;p.y-=uT*(.45+.4*aI.w);p.x+=uT*.55+sin(uT*.7+aI.w*40.)*.5;p.z+=cos(uT*.5+aI.x*50.)*.5;p=mod(p-uCam,B)-B*.5+uCam;p.y+=3.;vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);float S=.007+.012*aI.w*aI.w;vec3 P=p+(s*position.x+u*position.y)*S;float d=length(uCam-p);q=position.xy;vec3 e=textureLod(tEnv,vec3(-V.x,.3,-V.z),4.).rgb;c=vec4(e*.9+vec3(.02,.03,.05),smoothstep(.4,1.4,d)*smoothstep(13.,8.,d));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,av+`void main(){float a=smoothstep(1.,.1,length(q));o=vec4(c.rgb*a*c.a*1.2,1.);}`,r,ov))),t.dust&&e.fx.add(cv(Math.round(900*n*t.dust),null,nv(iv+`uniform vec3 uSunC,uSunD;void main(){vec3 B=vec3(12.,5.,12.);vec3 p=aI.xyz*B+vec3(uT*.07+sin(uT*.3+aI.w*30.)*.3,sin(uT*.21+aI.x*40.)*.3,cos(uT*.17+aI.y*50.)*.3);p=mod(p-uCam,B)-B*.5+uCam;p.y=clamp(p.y+1.,.1,99.);vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);float S=.0022+.003*aI.w;gl_Position=projectionMatrix*viewMatrix*vec4(p+(s*position.x+u*position.y)*S,1.);q=position.xy;float m=pow(max(dot(-V,uSunD),0.),3.);float d=length(uCam-p);c=vec4(uSunC*(.012+.10*m)*(.5+.5*sin(uT*1.3+aI.z*60.)),smoothstep(.3,1.,d)*smoothstep(6.,4.,d));}`,av+`void main(){o=vec4(c.rgb*smoothstep(1.,.0,length(q))*c.a,1.);}`,r,ov)));let i=t.b.lamps.filter(e=>e.halo!==0);if(i.length){new Float32Array(i.length*8);let t=new Float32Array(i.length*4),n=new Float32Array(i.length*4);i.forEach((e,r)=>{t.set([...e.p,e.halo??.8],r*4);let i=.13*Math.min(1.5,.4+e.i*.06);n.set([e.c[0]*i,e.c[1]*i,e.c[2]*i,e.flicker??0],r*4)});let a=cv(i.length,t,nv(iv.replace(`in vec4 aI;`,`in vec4 aI;in vec4 aC;`)+`void main(){vec3 V=normalize(uCam-aI.xyz);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);vec3 P=aI.xyz+V*.22+(s*position.x+u*position.y)*aI.w;q=position.xy;float f=aC.a>0.?1.-aC.a*step(.9,h(floor(uT*15.)+aI.x*9.)):1.;c=vec4(aC.rgb*f,1.);if(aI.y<uClip)c*=0.;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,av+`void main(){float r=length(q);float a=exp(-r*r*7.)*.55+exp(-r*3.4)*.75;a*=smoothstep(1.,.55,r);o=vec4(c.rgb*a,1.);}`,r,ov));a.geometry.setAttribute(`aC`,new Ts(n,4)),e.fx.add(a)}if(t.steam?.length){let n=t.steam.length*9,i=new Float32Array(n*4);for(let e=0;e<n;e++)i.set([...t.steam[Math.floor(e/9)],e*.377],e*4);e.fx.add(cv(n,i,nv(iv+`void main(){float t=fract(uT*.11+aI.w);vec3 p=aI.xyz+vec3(sin(uT*.5+aI.w*9.)*.25*t+t*.5,t*2.8,cos(uT*.4+aI.w*7.)*.2*t);vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V));float S=.25+t*1.1;vec3 P=p+(s*position.x+vec3(0,1,0)*position.y)*S;q=position.xy+vec2(aI.w*5.,0.);vec3 e=textureLod(tEnv,vec3(-V.x,.5,-V.z),4.6).rgb;c=vec4(e*.75+.015,sin(t*3.1416)*.30*smoothstep(.4,2.,length(uCam-p)));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,av+`void main(){vec2 z=vec2(fract(q.x/5.*0.+0.),q.y);float r=length(vec2(q.x-floor((q.x+1.)/5.*1.)*0.,q.y));float n=vn(q*2.2+vec2(0.,-uT*.9))*.6+vn(q*5.-vec2(0.,uT*1.4))*.4;vec2 l=vec2(mod(q.x+1.,5.)-1.,q.y);float a=smoothstep(1.,.1,length(l))*smoothstep(.25,.75,n);o=vec4(c.rgb,a*c.a);}`,r,sv)))}if(t.birds){let n=t.birds,i=new Float32Array(n*4);for(let e=0;e<n*4;e++)i[e]=Math.random();e.fx.add(cv(n,i,nv(iv+`void main(){float a=uT*(.10+.08*aI.x)+aI.y*6.283;float R=18.+46.*aI.z;vec3 p=vec3(-30.+cos(a)*R,15.+14.*aI.w+sin(uT*.4+aI.x*20.)*2.,-46.+sin(a)*R*1.2);vec3 f=normalize(vec3(-sin(a),0.,cos(a)*1.2));vec3 s=normalize(cross(f,vec3(0,1,0)));float fl=sin(uT*(5.+3.*aI.w)+aI.y*30.)*smoothstep(-.2,.6,sin(uT*.5+aI.z*20.));float S=.52;vec3 P=p+s*position.x*S+f*position.y*S*.20*(1.-.5*abs(position.x))+vec3(0,1,0)*abs(position.x)*(.16+.42*fl)*S-f*abs(position.x)*.16*S;q=position.xy;c=vec4(.03,.025,.03,1.);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,av+`void main(){o=vec4(c.rgb,.92);}`,r,sv)))}return()=>{}}var uv={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,side:2},dv=(e,t,n=1)=>{let r=e*Math.PI/180,i=t*Math.PI/180;return new U(Math.cos(r)*Math.sin(i)*n,Math.sin(r)*n,Math.cos(r)*Math.cos(i)*n)};async function fv(e,t,n=1.28,r=2.36){let i=await E0(`earth/land.png`,!1,!0,1),a=new di;a.position.set(0,r,0);let o=26e3,s=new Float32Array(o*4);for(let e=0;e<o;e++){let t=e+.5,n=Math.acos(1-2*t/o),r=Math.PI*(1+Math.sqrt(5))*t;s.set([Math.sin(n)*Math.cos(r),Math.cos(n),Math.sin(n)*Math.sin(r),Math.random()],e*4)}let c=new Cd;c.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),c.setAttribute(`aI`,new Ts(s,4)),c.instanceCount=o;let l={...e.u,tLand:{value:i},uR:{value:n},uSpin:{value:0},uForm:{value:1}},u=new xs(c,nv(`#version 300 es
precision highp float; in vec3 position; in vec4 aI; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform sampler2D tLand; uniform float uR,uSpin,uT,uForm,uClip; uniform vec3 uCam; out vec2 q; out vec4 c;
void main(){vec3 n=aI.xyz;float la=asin(n.y),lo=atan(n.x,n.z);vec2 uv=vec2(lo/6.2831853+.5,la/3.14159265+.5);float L=textureLod(tLand,uv,0.).r;float s=sin(uSpin),k=cos(uSpin);vec3 r=vec3(k*n.x+s*n.z,n.y,-s*n.x+k*n.z);float j=aI.w;float dis=(1.-uForm);vec3 p=r*uR*(1.+dis*(j*2.+.4)+.006*sin(uT*2.+j*40.));vec3 w=(modelMatrix*vec4(p,1.)).xyz;vec3 V=normalize(uCam-w);vec3 a=normalize(cross(vec3(0,1,0),V)),b=cross(V,a);float f=dot(r,V);float scan=exp(-81.*(r.y-sin(uT*.6)*1.1)*(r.y-sin(uT*.6)*1.1));float S=(L>.5?.0085:.0036)*(1.+scan*.6)*smoothstep(0.,.2,uForm+.2);q=position.xy;vec3 col=L>.5?vec3(.16,.72,1.):vec3(.04,.22,.42);c=vec4(col*(L>.5?1.5:.55)*(.22+.78*smoothstep(-.35,.5,f))*(.75+scan*2.2)*(.8+.2*sin(uT*9.+j*50.)),1.);if(w.y<uClip)c*=0.;gl_Position=projectionMatrix*viewMatrix*vec4(w+(a*position.x+b*position.y)*S,1.);}`,`#version 300 es
precision highp float; in vec2 q; in vec4 c; layout(location=0) out vec4 o; void main(){o=vec4(c.rgb*smoothstep(1.,.35,length(q)),1.);}`,l,uv));u.frustumCulled=!1,a.add(u);let d=`#version 300 es
precision highp float; in vec3 position; in vec2 uv; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform vec3 uCam; out vec2 q; out vec3 n; out vec3 w; void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normalize(position);gl_Position=projectionMatrix*viewMatrix*p;}`,f=new xs(new eu(n*1.02,48,32),nv(d,`#version 300 es
precision highp float; in vec2 q; in vec3 n; in vec3 w; uniform vec3 uCam; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;vec3 V=normalize(uCam-w);float f=1.-abs(dot(normalize(n),V));float g=step(.985,fract(q.x*24.))+step(.985,fract(q.y*12.));o=vec4(vec3(.06,.42,.75)*(pow(max(f,0.),3.2)*.62+g*.055)*uForm,1.);}`,l,uv));a.add(f);let p=new xs(new rl(n*.86,1.05,1.5,48,1,!0).translate(0,-.72,0),nv(d,`#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;float a=pow(max(1.-q.y,0.),1.6);o=vec4(vec3(.05,.45,.8)*a*.20*(.85+.15*sin(q.x*300.+uT*3.))*uForm,1.);}`,l,uv));a.add(p);for(let[e,t,r]of[[n*1.22,.5,.3],[n*1.34,.28,-.18]]){let n=new xs(new El(e,e+.012,128,1),nv(d,`#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(vec3(.12,.7,1.)*${t.toFixed(2)}*uForm,1.);}`,l,uv));n.rotation.x=Math.PI/2+r,n.userData.s=r,a.add(n)}let m=[],h=new U(0,-1,0),g=new di;a.add(g);for(let e of t){let t=e?dv(e.lat,e.lon,n):new U().randomDirection().multiplyScalar(n),r=new xs(new eu(.022,12,8),nv(d,`#version 300 es
precision highp float; uniform float uT,uClip; in vec3 w; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(${e?`vec3(.3,1.,.75)*2.2`:`vec3(1.,.55,.14)*(3.2+1.6*sin(uT*4.))`},1.);}`,l,uv));r.position.copy(t),g.add(r);let i=new xs(new il(.05,.55,16,1,!0).translate(0,-.275,0),nv(d,`#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(${e?`vec3(.2,1.,.7)`:`vec3(1.,.5,.12)`}*pow(max(q.y,0.),1.5)*.55*(.7+.3*sin(uT*4.)),1.);}`,l,uv));i.position.copy(t),i.quaternion.setFromUnitVectors(h,t.clone().normalize()),g.add(i),e||m.push({m:r,c:i,t:Math.random()*2})}return e.fx.add(a),{g:a,u:l,tick(e){l.uSpin.value+=e*.1,g.rotation.y=l.uSpin.value;for(let t of m)(t.t-=e)<0&&(t.t=.9+Math.random()*2.2,t.m.position.randomDirection().multiplyScalar(n),t.m.position.y*=.75,t.m.position.setLength(n),t.c.position.copy(t.m.position),t.c.quaternion.setFromUnitVectors(h,t.m.position.clone().normalize()))}}}var pv=[{id:`form`,name:`Form`,what:`Walls, streets and objects become solid`},{id:`colour`,name:`Colour`,what:`Paint, light and weather return`},{id:`language`,name:`Language`,what:`Signs and plates become readable`},{id:`distance`,name:`Distance`,what:`The horizon comes back`},{id:`sound`,name:`Sound`,what:`You can hear what was happening`}],mv=[{id:`rovinj`,no:`00842`,title:`The Bells Were Still Ringing`,line:`The bells were still ringing when we left.`,difficulty:`First case`,place:`A stone square, open to water`,lang:`corrupted`,origin:{arch:`partially detected`,veg:`unknown`,lang:`corrupted`,climate:`possibly Mediterranean`},voice:{form:{id:`v_r_form`,text:`There was a square. And it was named for a bridge that wasn’t there.`},colour:{id:`v_r_colour`,text:`The shutters were green. I remember the light was going.`},language:{id:`v_r_language`,text:`Everything was written twice.`},distance:{id:`v_r_distance`,text:`From the quay, you could watch the sun go down into the water.`},sound:{id:`v_r_sound`,text:`The bells were still ringing when we left.`}},evidence:[{id:`plaque`,name:`Street plaque`,kind:`sign`,role:`ground`,key:3,obs:`Enamel plate on the wall: TRG NA MOSTU, and under it PIAZZA DEL PONTE. Both mean “square at the bridge”. There is no bridge here.`,matters:`A municipal sign shows which languages are official, not just which are spoken. The order tells you which one comes first.`,archive:`Croatian and Italian are both official in Istria, the peninsula at the head of the Adriatic. Elsewhere on this sea, signs use one or the other.`},{id:`menu`,name:`Chalkboard menu`,kind:`sign`,role:`ground`,key:2,obs:`DANAS / OGGI. Crni rižot, fuži with truffles, grilled fish, malvazija. Croatian first, Italian underneath, prices in euro.`,matters:`A menu is written for the people who eat there. Letters such as ž and š don’t exist in Italian.`,archive:`Fuži pasta and Malvazija istarska wine are Istrian staples. Croatia has used the euro since 1 January 2023.`},{id:`plate`,name:`Scooter plate`,kind:`object`,role:`ground`,key:3,obs:`White plate, blue EU band marked HR, then PU, a red-and-white chequered shield, 842-SL.`,matters:`Registration plates carry the country in the band, and often the district in the first letters.`,archive:`Croatian plates open with a two-letter city code, then the coat of arms. PU is Pula, and covers the towns of Istria: Poreč, Rovinj, Labin, Pazin, Umag and others.`},{id:`tower`,name:`Bell tower`,kind:`landscape`,role:`ground`,key:3,obs:`A square stone campanile on the hill: tall blind shaft, open belfry, pyramid spire, and a figure on top that seems to turn with the wind.`,matters:`That silhouette was copied all around one sea by one republic.`,archive:`St Mark’s campanile in Venice was the model for bell towers along both shores of the Adriatic. This one is about 60 m tall, and the copper saint on top is a working weathervane.`},{id:`sunset`,name:`Sun over the water`,kind:`landscape`,role:`ground`,key:3,obs:`The church clock reads just past eight. The sun is 8° above open sea, bearing 296°, and going down.`,matters:`If the sun sets into the sea, the coast faces west. That rules out every shore that faces east.`,archive:`In late June, at about 45° north, the sun bears 296° and stands 8° high roughly an hour before it sets. In the morning it would be on the other side.`},{id:`boat`,name:`Painted boat`,kind:`object`,role:`ground`,key:2,obs:`A small wooden boat with a flat bottom and a tan and yellow lugsail, named MARIJA.`,matters:`Flat bottoms suit shallow, rocky harbours. Working boats are local in a way that yachts are not.`,archive:`The type is called a batana. One Adriatic town made it its emblem, and its boat museum joined UNESCO’s Register of Good Safeguarding Practices in 2016.`},{id:`bells`,name:`Three bells`,kind:`audio`,role:`ground`,key:1,audio:`bells`,obs:`Three bells, swung rather than struck, slightly out of step. They come from the hill, not from the square.`,matters:`Swinging peals are common across Catholic southern and central Europe. It tells you about a culture, not a map reference.`,archive:`Free-swinging bells drift in and out of step with each other. This ring of three was cast in Innsbruck in 1994 and 1995.`}],deductions:[{id:`d1`,needs:[[`plaque`,`menu`]],w:1,title:`Two official languages`,text:`City hall and the kitchen agree: Croatian first, Italian second. Croatian and Italian share official signs in Istria.`,in:[`HR`]},{id:`d2`,needs:[[`tower`,`plaque`],[`tower`,`bells`]],w:1,title:`Venice was here`,text:`The tower is a copy of St Mark’s. That narrows the coast to places the Venetian Republic once ruled.`,in:[`IT`,`SI`,`HR`,`ME`,`AL`,`GR`,`CY`]},{id:`d3`,needs:[[`tower`,`sunset`],[`sunset`,`plaque`]],w:1,title:`The wrong shore for Italy`,text:`Italy’s Adriatic coast faces east; the sun rises from that sea. Here it sets into it. You are on the opposite shore.`,in:[`SI`,`HR`,`ME`,`AL`],out:[`IT`]},{id:`d4`,needs:[[`plate`,`plaque`],[`plate`,`menu`],[`plate`,`sunset`],[`plate`,`tower`]],w:1,title:`PU is Pula`,text:`The plate was issued in the Pula district: the Istrian peninsula, on the Croatian side.`,in:[`HR`]},{id:`d5`,needs:[[`boat`,`plaque`]],w:1,title:`An island that stopped being one`,text:`A bridge square with no water under it, and a boat that belongs to one town. One town on this coast was an island until its channel was filled in 1763.`,in:[`HR`]},{id:`t1`,needs:[[`tower`,`menu`],[`boat`,`menu`]],w:0,trap:!0,title:`It looks like Italy`,text:`Every surface says Italy. That is an impression, not evidence. Find something here that disagrees with it.`,in:[`IT`,`SI`,`HR`]}],hints:[{text:`You are somewhere on the Adriatic.`,cost:1},{text:`Look at which way the sea faces, and compare that with Italy’s side.`,cost:1,needs:`sunset`},{text:`The scooter was registered in Istria. The town used to be an island.`,cost:2,needs:`plate`}],orbital:[{id:`o_coast`,name:`Coastline`,obs:`West-facing shore. A blunt peninsula, 22 islets offshore, and a deep narrow inlet to the north.`},{id:`o_sun`,name:`Sun track`,obs:`Transmission time gives a sun bearing of 296° at 8° elevation. Midsummer, near 45° north.`},{id:`o_relief`,name:`Relief`,obs:`Low limestone plateau with red soil. No mountains anywhere near the coast.`},{id:`o_history`,name:`Shoreline change`,obs:`Old charts show a channel cutting this headland off from the mainland. Modern imagery does not.`}],carriers:{form:[.34,.22],colour:[.61,.48],language:[.47,.71],distance:[.78,.36],sound:[.25,.6]},report:{place:`Rovinj`,country:`Croatia`,why:`A Venetian tower, two official languages and a sun that sets into the sea leave one stretch of coast. The PU plate names the district, and the bridge square names the town.`,hard:`Nearly everyone answers Italy. The architecture, half the signs and the food all point there; only the direction of the sunset and the scooter’s plate refuse to.`,context:[`Venice ruled Rovinj from 1283 to 1797.`,`The town stood on an island until the channel was filled in 1763.`,`Both of its names, Rovinj and Rovigno, are official.`],key:[`plaque`,`plate`,`sunset`,`tower`]}},{id:`hongkong`,no:`00917`,title:`Every Sign Was Lit`,line:`Every sign was lit. And none of them were for us.`,difficulty:`Second case`,place:`A narrow street in heavy rain`,lang:`multiple scripts`,origin:{arch:`dense, vertical`,veg:`none`,lang:`multiple scripts`,climate:`humid, warm rain`},voice:{form:{id:`v_h_form`,text:`It rained the whole night. We stood under the signs and waited.`},colour:{id:`v_h_colour`,text:`The taxis were red. All of them.`},language:{id:`v_h_language`,text:`Every sign was lit. And none of them were for us.`},distance:{id:`v_h_distance`,text:`I looked right, like it told me to. I should have looked up.`},sound:{id:`v_h_sound`,text:`Count the ticking. When it runs, you run.`}},evidence:[{id:`temple`,name:`Street name plate`,kind:`sign`,role:`ground`,key:3,obs:`Black on white: Temple Street, and below it 廟街. The first character is 廟, the full traditional form, not 庙.`,matters:`Two official languages again. And the choice between traditional and simplified characters splits the Chinese-writing world.`,archive:`There is more than one Temple Street. Hong Kong has one in Yau Ma Tei; Singapore has one in its Chinatown.`},{id:`taxi`,name:`Red taxi`,kind:`object`,role:`ground`,key:2,obs:`Red body, silver roof, a lit TAXI 的士 box. The rear plate is yellow. It is stopped on the left side of the road.`,matters:`Taxi liveries are set by cities. And look at which side of the road it is waiting on.`,archive:`One Asian city licenses taxis in three colours, by district. Green serves its northern countryside, blue its largest island, and red the urban core.`},{id:`look`,name:`Painted warning`,kind:`sign`,role:`ground`,key:3,obs:`望右 LOOK RIGHT, painted at the kerb, with an arrow.`,matters:`A pedestrian only needs to look right first where traffic keeps left.`,archive:`Road signs that follow the British pattern with traditional Chinese added are a leftover of British rule.`},{id:`pawn`,name:`Pawnshop neon`,kind:`sign`,role:`ground`,key:2,obs:`Green tubing in the shape of an upside-down bat holding a coin, with 押 in red.`,matters:`The shape is a trade sign, readable without reading. It belongs to the Cantonese south.`,archive:`In Cantonese, “bat” sounds like “fortune”, and “upside down” sounds like “arrived”. Pawnshops have used the shape for generations.`},{id:`mahjong`,name:`Mahjong parlour`,kind:`sign`,role:`ground`,key:2,obs:`Two storeys of red neon: 麻雀. Literally, “sparrow”.`,matters:`Most of the Chinese-speaking world writes 麻將. 麻雀 is how Cantonese writes the game.`,archive:`The sparrow spelling is the older one. It survives in Cantonese, and in Japanese.`},{id:`tea`,name:`Herbal tea sign`,kind:`sign`,role:`ground`,key:1,obs:`涼茶: “cooling tea”, a bitter herbal drink sold by the bowl.`,matters:`A regional habit. It points to Guangdong, Hong Kong and Macau.`,archive:`Fewer hand-bent signs like these are left each year. Some estimates put this city’s surviving neon in the hundreds.`},{id:`ticks`,name:`Crossing signal`,kind:`audio`,role:`ground`,key:2,audio:`ticks`,obs:`A slow knock while the red figure shows, then a fast run of ticks. It comes from a yellow box on the pole.`,matters:`It tells people who can’t see the light when to walk. Cities choose their own sound.`,archive:`One city finished fitting electronic audible units across its territory in late 2004, and began renewing about 13,000 of them in 2025.`}],deductions:[{id:`d1`,needs:[[`look`,`taxi`],[`look`,`ticks`]],w:1,title:`Traffic keeps left`,text:`The taxi waits on the left and the kerb says look right. That removes most of the world, mainland China and Taiwan included.`,in:`GB.IE.MT.CY.HK.MO.SG.MY.BN.ID.TH.JP.IN.PK.BD.LK.NP.BT.AU.NZ.FJ.PG.ZA.NA.BW.ZW.ZM.MZ.MW.TZ.KE.UG.JM.TT.BB.GY.SR.BS.LS.SZ.MU.TL`.split(`.`),out:[`CN`,`TW`]},{id:`d2`,needs:[[`temple`,`pawn`],[`temple`,`mahjong`],[`temple`,`tea`]],w:1,title:`English and traditional characters`,text:`English sits beside traditional Chinese on an official plate. Macau pairs Chinese with Portuguese. Singapore writes simplified.`,in:[`HK`]},{id:`d3`,needs:[[`mahjong`,`tea`],[`mahjong`,`pawn`],[`pawn`,`tea`]],w:1,title:`The signs speak Cantonese`,text:`麻雀, 涼茶 and the bat with its coin are Cantonese words and habits. This is the Pearl River delta.`,in:[`HK`,`MO`,`CN`]},{id:`d4`,needs:[[`taxi`,`temple`],[`taxi`,`pawn`],[`taxi`,`mahjong`]],w:1,title:`Red means urban`,text:`Green taxis work the New Territories and blue ones Lantau. A red cab puts you in the urban area: Kowloon or the Island.`,in:[`HK`]},{id:`d5`,needs:[[`ticks`,`temple`],[`ticks`,`taxi`]],w:1,title:`A city that crosses by ear`,text:`Audible boxes at every signalised crossing, in a dense street called Temple. That puts you in Kowloon.`,in:[`HK`]},{id:`t1`,needs:[[`temple`,`look`]],w:0,trap:!0,title:`There are two Temple Streets`,text:`Singapore has one as well, also in a Chinatown, also with traffic on the left. The name alone doesn’t settle it. Look at how the characters are written.`,in:[`HK`,`SG`]}],hints:[{text:`Work out which side of the road the taxi is on.`,cost:1,needs:`taxi`},{text:`Compare 廟 on the plate with the simplified form, 庙.`,cost:1,needs:`temple`},{text:`Kowloon. The red cabs and the pawnshop sign both say so.`,cost:2}],orbital:[{id:`o_coast`,name:`Coastline`,obs:`A blunt peninsula facing a deep, narrow harbour with a steep island on the far side.`},{id:`o_density`,name:`Density`,obs:`Continuous high-rise blocks on a tight north–south grid. Green, empty hills start a few kilometres north.`},{id:`o_climate`,name:`Climate`,obs:`Just inside the tropics: the Tropic of Cancer passes about 125 km to the north. Warm rain, very humid.`},{id:`o_flow`,name:`Traffic flow`,obs:`Headlight trails run on the left-hand side of every road in view.`}],carriers:{form:[.55,.3],colour:[.29,.64],language:[.72,.52],distance:[.41,.27],sound:[.66,.75]},report:{place:`Temple Street, Yau Ma Tei`,country:`Hong Kong`,why:`Traffic on the left removes most of the Chinese-writing world. Traditional characters beside English remove Singapore and Macau. Red taxis put you in the urban area.`,hard:`Neon and Chinese characters suggest a dozen cities, and Singapore really does have its own Temple Street. The answer is in how one character is written.`,context:[`Temple Street has been a night market for decades and lies in Yau Ma Tei, Kowloon.`,`The Buildings Department has ordered thousands of old signboards removed since 2010, neon included.`,`In Cantonese an upside-down bat sounds like “fortune has arrived”.`],key:[`temple`,`look`,`taxi`,`pawn`]}},{id:`longyearbyen`,no:`01103`,title:`No Sun Since October`,line:`We have not seen the sun since October.`,difficulty:`Third case`,place:`Coloured houses in deep snow`,lang:`partly buried`,origin:{arch:`timber, raised`,veg:`none`,lang:`partly buried`,climate:`polar`},voice:{form:{id:`v_l_form`,text:`The houses don’t touch the ground here.`},colour:{id:`v_l_colour`,text:`It was noon. I know it was noon. I checked twice.`},language:{id:`v_l_language`,text:`The sign says it applies to everywhere.`},distance:{id:`v_l_distance`,text:`The sky was red. It should have been green.`},sound:{id:`v_l_sound`,text:`We have not seen the sun since October.`}},evidence:[{id:`message`,name:`The last line`,kind:`message`,role:`ground`,key:3,obs:`“We have not seen the sun since October.”`,matters:`It is a measurement. The date the sun disappears depends only on latitude.`,archive:`In Tromsø the sun leaves in the last days of November. At the North Cape it is about 20 November.`},{id:`bear`,name:`Warning sign`,kind:`sign`,role:`ground`,key:3,obs:`A red triangle, black inside, with a white bear. Below it: “Gjelder hele…”. Snow covers the rest.`,matters:`Norwegian for “applies to all of…”. Somewhere that needs one bear sign for everything.`,archive:`Norwegian warning signs use black symbols on white. One sign reverses that, and it is used in only one place.`},{id:`plate`,name:`Snowmobile plate`,kind:`object`,role:`ground`,key:3,obs:`ZN 1103, in yellow on black.`,matters:`Two letters give the district. Yellow on black is for vehicles outside the normal tax rules.`,archive:`Norwegian series for the far north: ZC to ZL Tromsø, ZT to ZW Alta, ZX Hammerfest, ZS Kirkenes, ZZ Lakselv, ZP and ZR Vadsø, ZN Svalbard.`},{id:`stilts`,name:`Houses on piles`,kind:`object`,role:`ground`,key:2,obs:`Every house stands on timber piles, with air moving underneath.`,matters:`If a warm house sat on frozen ground it would melt it, and sink.`,archive:`Building on piles keeps heated floors away from permafrost. As the ground thaws, the piles start to move.`},{id:`clock`,name:`Clock on the wall`,kind:`object`,role:`ground`,key:3,obs:`Eight minutes past twelve. Stars overhead, moon up.`,matters:`Twelve what? The shop lights are on and there are people’s boots at the door. This is noon.`,archive:`At 78° north it is completely dark around the clock from late November to late January.`},{id:`trestle`,name:`Timber trestles`,kind:`object`,role:`ground`,key:2,obs:`A-frames marching up the valley with cables strung between them. A plate reads TAUBANE, KULL TIL HAVNA.`,matters:`“Cableway: coal to the harbour.” A town with a reason to be somewhere this difficult.`,archive:`About 200 trestles like this survive around one Arctic town. Coal travelled on them until 1987.`},{id:`aurora`,name:`Red aurora`,kind:`landscape`,role:`ground`,key:2,obs:`Tall crimson curtains with a thin green hem, straight overhead.`,matters:`Night aurora is mostly green. The daytime kind is higher, softer and red.`,archive:`Around midday the auroral oval sits near 78° north on the day side. To see it you have to be under it, and in the dark.`},{id:`huskies`,name:`Dogs in the valley`,kind:`audio`,role:`ground`,key:1,audio:`huskies`,obs:`A chain of howls, one dog setting off the next, some way out of town.`,matters:`Working sled dogs, kept outdoors in numbers. It fits; it doesn’t prove.`,archive:`Dog yards are usually kept outside Arctic towns, because a yard of eighty huskies is never quiet.`}],deductions:[{id:`d1`,needs:[[`clock`,`message`]],w:1,title:`Too far north for Norway’s coast`,text:`It is dark at noon and has been since October. That needs a latitude above about 76°. The North Cape is only 71°.`,lat:[76.5,90],in:[`NO`,`RU`,`CA`,`GL`]},{id:`d2`,needs:[[`aurora`,`clock`]],w:1,title:`Red light at midday`,text:`This is dayside aurora. Very few inhabited places are both under it and dark at noon.`,lat:[74,83],in:[`NO`,`GL`,`RU`,`CA`]},{id:`d3`,needs:[[`bear`,`plate`],[`bear`,`trestle`]],w:1,title:`Norwegian, with bears`,text:`The language is Norwegian, and the bears are close enough to need a road sign. Mainland Norway has no white ones.`,in:[`NO`]},{id:`d4`,needs:[[`plate`,`stilts`],[`plate`,`message`],[`plate`,`clock`],[`plate`,`trestle`]],w:1,title:`ZN, yellow on black`,text:`The ZN series is issued for one archipelago, which has its own tax rules and so its own plates.`,in:[`NO`],lat:[74,81]},{id:`d5`,needs:[[`stilts`,`trestle`]],w:1,title:`A coal town on frozen ground`,text:`Permafrost under the houses and a coal cableway overhead. Few settlements have both.`,in:[`NO`,`RU`,`US`,`CA`,`GL`]},{id:`t1`,needs:[[`bear`,`stilts`],[`bear`,`huskies`]],w:0,trap:!0,title:`It could be Greenland`,text:`Coloured timber houses, snow and bears fit Greenland as well. The sign isn’t written in Danish or Greenlandic, though.`,in:[`GL`,`NO`,`CA`]}],hints:[{text:`Treat the October line as a measurement of latitude.`,cost:1},{text:`Look up which district issues ZN plates.`,cost:1,needs:`plate`},{text:`An archipelago halfway between Norway and the Pole.`,cost:2}],orbital:[{id:`o_coast`,name:`Coastline`,obs:`A town at the mouth of a glacial valley, on the south side of a wide fjord that opens west.`},{id:`o_sun`,name:`Sun track`,obs:`Zero direct sun over this position since 26 October. It returns in mid-February.`},{id:`o_relief`,name:`Relief`,obs:`Flat-topped mountains to about 450 m on both sides of the valley. More than half of the archipelago is under ice.`},{id:`o_oval`,name:`Auroral oval`,obs:`At 12:00 local time the dayside oval passes directly overhead.`}],carriers:{form:[.42,.55],colour:[.7,.33],language:[.27,.45],distance:[.58,.68],sound:[.81,.24]},report:{place:`Longyearbyen, Svalbard`,country:`Norway`,why:`The sun has been gone since October, which only happens above 76° north. The plate, the bear sign and the coal cableway narrow that to one valley.`,hard:`The signs are Norwegian, so most people pin the mainland. But the mainland’s northern tip still has sun in early November.`,context:[`The sun stays below the horizon here from 26 October to mid-February.`,`Daytime aurora is mostly red, and Svalbard is one of the few towns placed to see it.`,`The colours of the houses follow a plan designed in the early 1980s from tones found in the landscape.`],key:[`message`,`clock`,`plate`,`bear`]}}],hv=e=>mv.find(t=>t.id===e);function gv(e,t,n){return e.deductions.find(e=>e.needs.some(e=>e.includes(t)&&e.includes(n)))??null}var _v=[{id:`v_f1`,text:`Three places. Three bearings. Draw the lines.`},{id:`v_f2`,text:`They don’t cross where the signal was sent. They cross where it was heard.`},{id:`v_f3`,text:`This is your voice, Investigator. You recorded it. You just haven’t left yet.`}],vv=[[0,`The Observer`],[6e3,`Signal Tracker`],[14e3,`Cartographer`],[24e3,`The Analyst`],[36e3,`World Detective`],[52e3,`Master Investigator`]],yv=[{id:`first`,name:`Signal acquired`,what:`Lock your first carrier`,icon:`wave`},{id:`case`,name:`Case closed`,what:`Solve any case within 25 km`,icon:`pin`},{id:`nohint`,name:`Unassisted`,what:`Solve a case without buying a hint`,icon:`eye`},{id:`full`,name:`Full board`,what:`Find all five deductions in one case`,icon:`web`},{id:`trap`,name:`Second look`,what:`Meet a false lead and still solve the case`,icon:`turn`},{id:`ear`,name:`By ear`,what:`Lock a carrier with the match above 99%`,icon:`ear`},{id:`pair`,name:`Two sides`,what:`Finish a case with a partner`,icon:`pair`},{id:`daily`,name:`On frequency`,what:`Play the daily signal three days running`,icon:`day`},{id:`chain`,name:`The missing frequency`,what:`Close all three cases`,icon:`chain`},{id:`blackbox`,name:`Black box`,what:`Solve a case with every aid switched off`,icon:`box`}],bv=`signal-lost.v1`,xv=()=>({v:1,id:Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),name:`Investigator`,xp:0,results:{},best:{},ach:{},daily:{},seenIntro:!1,seenHowto:!1,finale:!1,cases:0,accSum:0,skill:{},settings:{quality:`auto`,master:.9,music:.62,sfx:.9,voice:1,sens:1,invert:!1,subtitles:!0,motion:matchMedia(`(prefers-reduced-motion: reduce)`).matches,safe:!1,fov:64}}),J=function(){try{let e=JSON.parse(localStorage.getItem(bv)??`null`);if(e?.v===1){let t=xv();return{...t,...e,settings:{...t.settings,...e.settings}}}}catch{}return xv()}(),Sv=0,Cv=()=>{clearTimeout(Sv),Sv=window.setTimeout(()=>{try{localStorage.setItem(bv,JSON.stringify(J))}catch{}},120)},wv=(e=J.xp)=>{let t=0;for(;t+1<vv.length&&e>=vv[t+1][0];)t++;let n=vv[t+1]?.[0]??vv[t][0];return{name:vv[t][1],level:1+Math.floor(e/1500),from:vv[t][0],next:n,k:n>vv[t][0]?(e-vv[t][0])/(n-vv[t][0]):1}},Tv=()=>{try{localStorage.removeItem(bv)}catch{}location.reload()},Ev=`./assets/audio/`,Y=new class{c;master;music;sfx;amb;voice;duck;room;roomG;muf;buf=new Map;loops={};world=[];cur=null;ready=!1;vq=null;analyser;onCaption=()=>{};rx=null;async init(){if(this.ready){await this.c.resume().catch(()=>{});return}let e=window.AudioContext??window.webkitAudioContext;this.c=new e({latencyHint:`interactive`});let t=this.c,n=(e=1)=>{let n=t.createGain();return n.gain.value=e,n};this.master=n(0);let r=t.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=3.2,r.attack.value=.006,r.release.value=.22,this.master.connect(r).connect(t.destination),this.analyser=t.createAnalyser(),this.analyser.fftSize=1024,r.connect(this.analyser),this.music=n(),this.duck=n(),this.sfx=n(),this.amb=n(),this.voice=n(),this.music.connect(this.duck).connect(this.master),this.voice.connect(this.master),this.muf=t.createBiquadFilter(),this.muf.type=`lowpass`,this.muf.frequency.value=2e4,this.amb.connect(this.muf).connect(this.master),this.sfx.connect(this.master),this.room=t.createConvolver(),this.roomG=n(.22),this.sfx.connect(this.room),this.amb.connect(this.room),this.room.connect(this.roomG).connect(this.muf),this.setRoom(`hard`),this.ready=!0,this.volumes(),this.master.gain.setTargetAtTime(J.settings.master,t.currentTime,.3),this.loops=await fetch(Ev+`loops.json`).then(e=>e.json()).catch(()=>({})),await t.resume().catch(()=>{})}volumes(){if(!this.ready)return;let e=J.settings,t=this.c.currentTime;this.master.gain.setTargetAtTime(e.master,t,.08),this.music.gain.setTargetAtTime(e.music*.55,t,.1),this.sfx.gain.setTargetAtTime(e.sfx,t,.1),this.voice.gain.setTargetAtTime(e.voice*1.15,t,.1),this.ambT=e.sfx*.85,this.amb.gain.setTargetAtTime(this.ambT,t,.1)}ambT=.8;load(e){let t=this.buf.get(e);return t||(t=fetch(Ev+e+`.mp3`).then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()}).then(e=>this.c.decodeAudioData(e)).catch(()=>null),this.buf.set(e,t)),t}setRoom(e){let[t,n,r]={hard:[1.3,.8,.2],street:[1.9,.6,.2],canyon:[2.6,.5,.24],snow:[.5,.3,.07]}[e],i=this.c,a=Math.floor(i.sampleRate*t),o=i.createBuffer(2,a,i.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e),r=0;for(let e=0;e<a;e++){let o=(1-e/a)**2.6*Math.exp(-e/a*3.2);r+=(Math.random()*2-1-r)*(n*(1-e/a*.7)),t[e]=r*o*(e<i.sampleRate*.008?0:1)}}this.room.buffer=o,this.roomG.gain.value=r}async play(e,t={}){if(!this.ready)return null;let n=await this.load(e);if(!n)return null;let r=this.c.createBufferSource();r.buffer=n,r.playbackRate.value=t.rate??1;let i=this.c.createGain();i.gain.value=t.g??1;let a=r.connect(i);if(t.pan){let e=this.c.createStereoPanner();e.pan.value=t.pan,a=a.connect(e)}return a.connect(t.bus??this.sfx),r.start(0,t.at??0,t.dur),{s:r,g:i}}ui(e,t=.5){this.play(e,{g:t})}step(e){if(!this.ready)return;let t=Math.floor(Math.random()*6);this.play(`step_`+e,{g:.34+Math.random()*.12,rate:.94+Math.random()*.12,at:t*.6,dur:.5,pan:(Math.random()-.5)*.3})}async loop(e,t,n,r=1.5){let i=await this.load(e);if(!i)return null;let a=this.c.createBufferSource();a.buffer=i,a.loop=!0;let o=this.loops[e]??i.duration;a.loopStart=.2,a.loopEnd=Math.min(i.duration,.2+o);let s=this.c.createGain();return s.gain.value=0,s.gain.setTargetAtTime(n,this.c.currentTime,r/3),a.connect(s).connect(t),a.start(0,.2+Math.random()*o*+!e.startsWith(`m_`)),{src:a,g:s,stop:(e=1.2)=>{s.gain.cancelScheduledValues(this.c.currentTime),s.gain.setTargetAtTime(0,this.c.currentTime,e/4),a.stop(this.c.currentTime+e*1.6)}}}async score(e,t={}){if(!this.ready||this.cur?.name===e)return;let n=this.cur;if(this.cur=null,n?.l?.stop(t.fade??2.5),!e)return;let r={name:e,l:null};if(this.cur=r,t.once){let n=await this.play(e,{bus:this.music,g:t.g??1.5});n&&(r.l={src:n.s,g:n.g,stop:(e=1)=>{n.g.gain.setTargetAtTime(0,this.c.currentTime,e/4),n.s.stop(this.c.currentTime+e*1.5)}})}else{let n=await this.loop(e,this.music,t.g??1,t.fade??4);n&&(r.l=n)}this.cur!==r&&r.l?.stop(.5)}musicLevel(e,t=1.5){this.ready&&this.duck.gain.setTargetAtTime(e,this.c.currentTime,t/3)}async enter(e,t=!0){if(this.leave(),this.ready){this.setRoom(e.step===`hard`?`hard`:e.step===`snow`?`snow`:e.sky===`city`?`canyon`:`street`);for(let n of e.sounds){let e=this.c.createPanner();e.panningModel=`HRTF`,e.distanceModel=`inverse`,e.refDistance=n.ref,e.maxDistance=600,e.rolloffFactor=1.25,e.positionX.value=n.p[0],e.positionY.value=n.p[1],e.positionZ.value=n.p[2];let r=this.c.createGain();r.gain.value=t&&n.band?0:1,e.connect(r).connect(this.amb);let i={id:n.id,band:n.band,g:r,stop:()=>{},dead:!1};if(n.loop)this.loop(n.id,e,n.gain).then(e=>{e&&(i.dead?e.stop(.2):i.stop=()=>{i.dead=!0,e.stop(1)})});else{let t=0,r=()=>{i.dead||(this.play(n.id,{bus:e,g:n.gain}),t=window.setTimeout(r,(n.every[0]+Math.random()*(n.every[1]-n.every[0]))*1e3))};t=window.setTimeout(r,1500+Math.random()*5e3),i.stop=()=>{i.dead=!0,clearTimeout(t)}}i.stop||=()=>{},this.world.push(i)}}}recover(e){for(let t of this.world)t.band===e&&t.g.gain.setTargetAtTime(1,this.c.currentTime,1.2)}leave(){this.world.forEach(e=>{e.dead=!0,e.stop()}),this.world=[]}broken(e){this.ready&&this.muf.frequency.setTargetAtTime(420+19600*e**2.2,this.c.currentTime,.8)}hush(e,t=1.5){this.ready&&this.amb.gain.setTargetAtTime(this.ambT*e,this.c.currentTime,t/3)}listener(e,t){if(!this.ready)return;let n=this.c.listener;n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z,n.upX.value=0,n.upY.value=1,n.upZ.value=0):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}async say(e,t,n=`Transmission`){let r=this.ready?await this.load(e):null,i=r?.duration??Math.max(2.2,t.length*.062);if(this.onCaption(t,n,i),r){try{this.vq?.stop()}catch{}let e=this.c.createBufferSource();e.buffer=r,e.connect(this.voice),e.start(),this.vq=e,this.musicLevel(.45,.5),e.onended=()=>{this.vq===e&&(this.vq=null,this.musicLevel(1,2))}}return i}hushVoice(){try{this.vq?.stop()}catch{}this.vq=null,this.onCaption(``,``,0),this.musicLevel(1)}receiver(e){if(!this.ready)return;let t=this.c;if(e&&!this.rx){let e=t.createOscillator(),n=t.createOscillator(),r=t.createGain(),i=t.createGain(),a=t.createBiquadFilter();e.type=`sine`,n.type=`triangle`,r.gain.value=0,i.gain.value=0,a.type=`bandpass`,a.Q.value=2.5,a.frequency.value=1600;let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;let c=t.createBufferSource();c.buffer=o,c.loop=!0,c.connect(a).connect(i).connect(this.sfx);let l=t.createGain();l.gain.value=.5,e.connect(l),n.connect(l),l.connect(r).connect(this.sfx),e.start(),n.start(),c.start(),this.rx={o1:e,o2:n,g:r,n:i,f:a},this.rx.ns=c}else if(!e&&this.rx){let e=this.rx;this.rx=null;let n=t.currentTime;e.g.gain.setTargetAtTime(0,n,.06),e.n.gain.setTargetAtTime(0,n,.06),setTimeout(()=>{e.o1.stop(),e.o2.stop(),e.ns.stop()},500)}}tune(e,t,n,r){let i=this.rx;if(!i)return;let a=this.c.currentTime;i.o1.frequency.setTargetAtTime(330+e*120,a,.03),i.o2.frequency.setTargetAtTime(330+t*120,a,.03),i.g.gain.setTargetAtTime(.05+.11*n,a,.08),i.n.gain.setTargetAtTime((1-r)*.2*(.35+.65*n),a,.06),i.f.frequency.setTargetAtTime(900+2600*t,a,.05)}},ey={stone:`stone`,wet:`wet`,snow:`snow`,hard:`hard`},ty=class{el;p=new U;v=new U;yaw=0;pitch=0;keys=new Set;on=!1;locked=!1;ty=0;tp=0;bob=0;dist=0;drag=null;move={x:0,y:0};h=1.68;w=null;onLock=()=>{};lean=0;canLock=!0;moved=0;constructor(e){this.el=e,addEventListener(`keydown`,e=>{this.on&&!e.target.closest?.(`input,textarea,select`)&&(this.keys.add(e.code),[`ArrowUp`,`ArrowDown`,`Space`].includes(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.el,this.onLock(this.locked)}),e.addEventListener(`pointerdown`,e=>{this.on&&(e.pointerType===`mouse`&&this.canLock&&!this.locked&&this.lock(),this.drag={x:e.clientX,y:e.clientY,id:e.pointerId})}),addEventListener(`pointerup`,()=>this.drag=null),addEventListener(`pointercancel`,()=>this.drag=null),addEventListener(`pointermove`,e=>{if(!this.on)return;let t=.0021*J.settings.sens;if(this.locked)this.look(e.movementX*t,e.movementY*t);else if(this.drag&&this.drag.id===e.pointerId){let n=e.pointerType===`mouse`?1.7:2.6;this.look((e.clientX-this.drag.x)*t*n,(e.clientY-this.drag.y)*t*n),this.drag.x=e.clientX,this.drag.y=e.clientY}})}look(e,t){Math.abs(e)>.6||Math.abs(t)>.6||(this.ty-=e,this.tp=Math.max(-1.35,Math.min(1.35,this.tp-t*(J.settings.invert?-1:1))))}lock(){try{(this.el.requestPointerLock?.())?.catch?.(()=>{this.canLock=!1})}catch{this.canLock=!1}}free(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.drag=null}place(e){this.w=e,this.p.set(e.spawn.p[0],this.floor(e.spawn.p[0],e.spawn.p[2]),e.spawn.p[2]),this.yaw=this.ty=e.spawn.yaw,this.pitch=this.tp=e.spawn.pitch??0,this.v.set(0,0,0)}aim(e,t){this.yaw=this.ty=e,this.pitch=this.tp=t}floor(e,t){let n=this.w;if(!n)return 0;if(n.floor)return n.floor(e,t);if(n.id===`hongkong`){let t=Math.abs(e);return t<3.6?0:t>3.75?.13:.13*(t-3.6)/.15}return 0}hit(e,t){let n=this.w,r=.3,i=n.bounds;if(e<i[0]+r||e>i[2]-r||t<i[1]+r||t>i[3]-r)return!0;if(n.circle){let r=Math.hypot(e,t);if(r<n.circle[0]||r>n.circle[1])return!0}for(let i of n.b.col)if(e>i.x0-r&&e<i.x1+r&&t>i.z0-r&&t<i.z1+r)return!0;return!1}update(e,t,n=!1){let r=this.keys,i=this.move.x,a=this.move.y;!n&&this.on?((r.has(`KeyW`)||r.has(`ArrowUp`))&&(a+=1),(r.has(`KeyS`)||r.has(`ArrowDown`))&&--a,r.has(`KeyD`)&&(i+=1),r.has(`KeyA`)&&--i,r.has(`ArrowLeft`)&&(this.ty+=e*1.7),r.has(`ArrowRight`)&&(this.ty-=e*1.7),r.has(`PageUp`)&&(this.tp=Math.min(1.35,this.tp+e)),r.has(`PageDown`)&&(this.tp=Math.max(-1.35,this.tp-e))):i=a=0;let o=1-Math.exp(-e*(J.settings.motion?60:26));this.yaw+=(this.ty-this.yaw)*o,this.pitch+=(this.tp-this.pitch)*o;let s=Math.hypot(i,a);s>1&&(i/=s,a/=s);let c=r.has(`ShiftLeft`)||r.has(`ShiftRight`),l=c?4.4:2.35,u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=(i*d-a*u)*l,p=(-i*u-a*d)*l,m=1-Math.exp(-e*9);if(this.v.x+=(f-this.v.x)*m,this.v.z+=(p-this.v.z)*m,this.w){let t=this.p.x+this.v.x*e,n=this.p.z+this.v.z*e;this.hit(t,this.p.z)?this.v.x*=.2:this.p.x=t,this.hit(this.p.x,n)?this.v.z*=.2:this.p.z=n;let r=this.floor(this.p.x,this.p.z);this.p.y+=(r-this.p.y)*(1-Math.exp(-e*12))}let h=Math.hypot(this.v.x,this.v.z);this.dist+=h*e,this.moved+=h*e;let g=c?1.05:.74;this.dist>g&&(this.dist-=g,h>.5&&Y.step(ey[this.w?.step??`hard`]));let _=+!J.settings.motion;this.bob+=(Math.min(1,h/2.4)-this.bob)*(1-Math.exp(-e*6));let v=this.dist/g*Math.PI;this.lean+=(-i*.006*_-this.lean)*(1-Math.exp(-e*5));let y=performance.now()/1e3;t.position.set(this.p.x+Math.cos(this.yaw)*Math.sin(v)*.012*this.bob*_,this.p.y+this.h-Math.abs(Math.sin(v))*.03*this.bob*_+Math.sin(y*1.1)*.0035*_,this.p.z-Math.sin(this.yaw)*Math.sin(v)*.012*this.bob*_),t.rotation.set(this.pitch+Math.sin(y*.7)*8e-4*_,this.yaw+Math.sin(y*.53)*8e-4*_,this.lean,`YXZ`)}},ny=(e,t,n=1)=>{let r=e*Math.PI/180,i=t*Math.PI/180;return new U(Math.cos(r)*Math.sin(i)*n,Math.sin(r)*n,Math.cos(r)*Math.cos(i)*n)},ry=e=>{let t=e.clone().normalize();return{lat:Math.asin(t.y)*180/Math.PI,lon:Math.atan2(t.x,t.z)*180/Math.PI}},iy=`#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; out vec3 n; out vec3 w; void main(){n=normalize(position);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,ay=`#version 300 es
${r0}
in vec3 n; in vec3 w; layout(location=0) out vec4 o; uniform sampler2D tDay,tNight,tTopo,tClouds,tIds,tLand,tSet; uniform vec3 uCam,uSun; uniform float uMap,uT,uCloud,uHover,uLat0,uLat1,uCity,uGlow;
vec2 suv(vec3 d){return vec2(atan(d.x,d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5);}
vec4 tx(sampler2D t,vec2 uv,vec3 d){vec2 a=dFdx(uv),b=dFdy(uv);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);return textureGrad(t,uv,a,b);}
void main(){vec3 N=normalize(n);vec2 uv=suv(N);vec3 V=normalize(uCam-w);vec3 day=pow(tx(tDay,uv,N).rgb,vec3(2.2));float ld=tx(tLand,uv,N).r;float e=.00055;float h=tx(tTopo,uv,N).r;float hx=tx(tTopo,uv+vec2(e,0.),N).r-h,hy=tx(tTopo,uv+vec2(0.,e),N).r-h;vec3 E=normalize(cross(vec3(0,1,0),N)+1e-5),U=cross(N,E);vec3 B=normalize(N-(E*hx+U*hy)*7.*mix(1.,1.5,uMap));
 float nl=dot(N,uSun),bl=max(dot(B,uSun),0.);float dayk=smoothstep(-.10,.16,nl);float wat=1.-smoothstep(.3,.7,ld);vec3 c;
 {vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),90.)*wat*.9;float cl=tx(tClouds,uv+vec2(uT*.00018,0.),N).r;float cs=tx(tClouds,uv+vec2(uT*.00018,0.)+uSun.xy*.0022,N).r;cl=smoothstep(.10,.85,cl)*uCloud;cs=smoothstep(.10,.85,cs)*uCloud;vec3 term=mix(vec3(1.,.42,.18),vec3(1.),smoothstep(.0,.30,nl));vec3 lit=day*1.25*bl*term*2.0*(1.-cs*.55)+sp*term*2.2;lit=mix(lit,vec3(.92)*max(nl*1.05+.04,0.)*term*1.7,cl);float nn=max(tx(tNight,uv,N).r-.13,0.)/.87*(1.-smoothstep(.90,.94,abs(N.y)));vec3 nt=vec3(1.,.70,.36)*pow(nn,1.35)*3.4*uCity*(1.-cl*.8)+day*vec3(.020,.034,.066)*max(uCity-1.,.25)+vec3(.0008,.0015,.004);c=mix(nt,lit,dayk);}
 if(uMap>0.){vec2 ts=vec2(textureSize(tIds,0)),tp=uv*ts-.5,tf=fract(tp),tb=floor(tp);tf=tf*tf*(3.-2.*tf);float inS=0.,outS=0.,hv=0.,tw=1e-4;for(int k=0;k<4;k++){vec2 q=vec2(k&1,k>>1);float i4=floor(textureLod(tIds,(tb+q+.5)/ts,0.).r*255.+.5);float wt=(k%2==0?1.-tf.x:tf.x)*(k<2?1.-tf.y:tf.y)*(i4>.5?1.:.0);float s4=texelFetch(tSet,ivec2(int(i4),0),0).r;tw+=wt;inS+=wt*step(.7,s4);outS+=wt*step(.2,s4)*step(s4,.4);hv+=wt*step(abs(i4-uHover),.5);}inS=smoothstep(.3,.7,inS/tw)*ld;outS=smoothstep(.3,.7,outS/tw)*ld;hv=smoothstep(.3,.7,hv/tw);float g=lum(day);float rel=clamp(dot(B,normalize(E*-.6+U*.6+N)),0.,1.);vec3 m=mix(vec3(.010,.021,.030)*(1.+.6*h),mix(day,vec3(g),.45)*(.30+1.05*rel)+vec3(.010,.013,.014),ld);m=mix(m,m*vec3(.70,.92,1.08),.6);
  m=mix(m,m*1.25+vec3(.008,.085,.105),inS);m=mix(m,m*vec3(.34,.26,.26),outS);m+=vec3(.030,.042,.045)*hv*ld;float la=uv.y*180.-90.;if(uLat1>uLat0){float b=smoothstep(uLat0-.4,uLat0+.4,la)*smoothstep(uLat1+.4,uLat1-.4,la);m+=vec3(.012,.055,.070)*b*(.6+.4*step(.5,fract((uv.x*360.+la)*.5)));m*=mix(.55,1.,b);}
  vec2 gd=vec2(uv.x*36.,uv.y*18.);vec2 fw=fwidth(gd);fw.x=min(fw.x,.5);vec2 gl=smoothstep(fw*1.2,fw*.2,abs(fract(gd+.5)-.5));m+=vec3(.012,.026,.032)*max(gl.x,gl.y)*.8;c=mix(c,m,uMap);}
 float f=pow(1.-max(dot(N,V),0.),3.);c+=mix(vec3(.10,.26,.62)*f*smoothstep(-.25,.35,nl)*1.3,vec3(.03,.12,.16)*f,uMap)*uGlow;o=vec4(c,1.);}`,oy=`#version 300 es
${r0}
in vec3 n; in vec3 w; layout(location=0) out vec4 o; uniform vec3 uCam,uSun; uniform float uMap,uGlow; void main(){vec3 V=normalize(w-uCam);float b=dot(uCam,V);float d=sqrt(max(dot(uCam,uCam)-b*b,0.));float x=(d-1.)/.035;if(x<-.35)discard;float a=exp(-max(x,0.)*2.7)*smoothstep(-.35,.05,x);vec3 p=normalize(uCam-V*b);float s=dot(p,uSun);float m=max(dot(V,uSun),0.);vec3 c=mix(vec3(.12,.34,1.),vec3(1.,.36,.12),smoothstep(.22,-.16,s))*smoothstep(-.32,.25,s)*1.25+vec3(1.,.55,.25)*pow(m,26.)*2.2*smoothstep(-.3,.1,s);c=mix(c,vec3(.05,.22,.28),uMap);o=vec4(c*a*uGlow,1.);}`,sy=class{scene=new bi;cam=new xd(38,1,.001,60);g=new di;u;geo;setTex;lines;ids;pins=new di;lat=25;lon=12;dist=3.1;tl=25;to=12;td=3.1;loaded;ex=new di;W=2048;lm;stars;constructor(){this.setTex=new ws(new Uint8Array(1024).fill(128),256,1,w),this.setTex.needsUpdate=!0;let e=()=>({value:null});this.u={tDay:e(),tNight:e(),tTopo:e(),tClouds:e(),tIds:e(),tLand:e(),tSet:{value:this.setTex},uCam:{value:new U},uSun:{value:new U(1,.2,.3).normalize()},uMap:{value:1},uT:{value:0},uCloud:{value:0},uHover:{value:-1},uLat0:{value:0},uLat1:{value:0},uCity:{value:1},uLine:{value:0},uGlow:{value:1}};let t=new xs(new eu(1,192,96),nv(iy,ay,this.u));this.g.add(t);let n=new xs(new eu(1.12,96,48),nv(iy,oy,this.u,{side:1,transparent:!0,depthWrite:!1,blending:2}));this.g.add(n),this.g.add(this.pins,this.ex),this.scene.add(this.g);let r=new Float32Array(7800),i=new Float32Array(2600);for(let e=0;e<2600;e++){let t=new U().randomDirection().multiplyScalar(40);r.set([t.x,t.y,t.z],e*3),i[e]=Math.random()**5}let a=new vo;a.setAttribute(`position`,new eo(r,3)),a.setAttribute(`s`,new eo(i,1)),this.stars=new Cc(a,nv(`#version 300 es
precision highp float; in vec3 position; in float s; uniform mat4 projectionMatrix,viewMatrix; out float k; void main(){k=.12+s*1.6;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=1.3+s*2.4;}`,`#version 300 es
precision highp float; in float k; layout(location=0) out vec4 o; void main(){float r=length(gl_PointCoord-.5);o=vec4(vec3(.85,.92,1.)*k*smoothstep(.5,.1,r),1.);}`,{},{transparent:!0,depthWrite:!1,blending:2})),this.scene.add(this.stars),this.loaded=this.load()}async load(){let[e,t,n,i,a,o,s,c]=await Promise.all([E0(`earth/day.jpg`,!1,!0,8),E0(`earth/night.jpg`,!1,!0,8),E0(`earth/topo.jpg`,!1,!0,4),E0(`earth/clouds.jpg`,!1,!0,4),E0(`earth/land.png`,!1,!0,4),new pd().loadAsync(`./assets/earth/ids.png`),fetch(`./assets/earth/geo.json`).then(e=>e.json()),e0(`./assets/earth/borders.bin`)]);o.minFilter=o.magFilter=r,o.generateMipmaps=!1,o.colorSpace=``,this.u.tDay.value=e,this.u.tNight.value=t,this.u.tTopo.value=n,this.u.tClouds.value=i,this.u.tLand.value=a,this.u.tIds.value=o,this.geo=s;let l=o.image,u=document.createElement(`canvas`);u.width=this.W,u.height=this.W/2;let d=u.getContext(`2d`,{willReadFrequently:!0});d.imageSmoothingEnabled=!1,d.drawImage(l,0,0,u.width,u.height);let f=d.getImageData(0,0,u.width,u.height).data;this.ids=new Uint8ClampedArray(u.width*u.height);for(let e=0;e<this.ids.length;e++)this.ids[e]=f[e*4];let p=new Int32Array(c,0,1)[0],m=new Int32Array(c,4,p),h=new Int16Array(c,4+p*4),g=0;for(let e of m)g+=e-1;let _=new Float32Array(g*6),v=0,y=0,b=(e,t)=>{let n=h[e*2]/32767*Math.PI,r=h[e*2+1]/32767*Math.PI/2,i=1.0006,a=Math.cos(r);_[t]=a*Math.sin(n)*i,_[t+1]=Math.sin(r)*i,_[t+2]=a*Math.cos(n)*i};for(let e of m){for(let t=0;t<e-1;t++)b(y+t,v),b(y+t+1,v+3),v+=6;y+=e}let x=new vo;x.setAttribute(`position`,new eo(_,3)),this.lm=nv(iy,`#version 300 es
precision highp float; in vec3 n; in vec3 w; uniform vec3 uCam; uniform float uMap,uLine; layout(location=0) out vec4 o; void main(){float f=smoothstep(.02,.3,dot(normalize(n),normalize(uCam-w)));o=vec4(vec3(.20,.42,.46)*f*max(uMap,uLine)*.9,1.);}`,this.u,{transparent:!0,depthWrite:!1,blending:2}),this.lines=new _c(x,this.lm),this.g.add(this.lines)}country(e,t){if(!this.ids)return null;let n=Math.min(this.W-1,Math.floor((t+180)/360*this.W)),r=Math.min(this.W/2-1,Math.floor((90-e)/180*this.W/2)),i=(e,t)=>this.ids[(t+this.W/2)%(this.W/2)*this.W+(e+this.W)%this.W],a=i(n,r);for(let e=1;!a&&e<4;e++)for(let t=-e;t<=e&&!a;t++)for(let o=-e;o<=e&&!a;o++)a=i(n+o,r+t);return a?{id:a,name:this.geo.countries[a-1][0],iso:this.geo.countries[a-1][1]}:null}near(e,t){let n=null,r=1e9,i=ny(e,t);for(let e of this.geo?.cities??[]){let t=i.distanceToSquared(ny(e[1],e[2]));t<r&&(r=t,n=e)}return n&&Math.sqrt(r)*6371<400?{name:n[0],km:Math.sqrt(r)*6371}:null}tint(e,t,n){let r=this.setTex.image.data;this.geo?.countries.forEach((n,i)=>{let a=t.has(n[1])||e&&!e.has(n[1])?70:e?230:128;r[(i+1)*4]=a}),r[0]=128,this.setTex.needsUpdate=!0,this.u.uLat0.value=n?.[0]??0,this.u.uLat1.value=n?.[1]??0}fly(e,t,n){this.tl=e;let r=t-this.to;r-=Math.round(r/360)*360,this.to+=r,n&&(this.td=n)}jump(e,t,n){this.lat=this.tl=e,this.lon=this.to=t,this.dist=this.td=n}orbit(e,t){let n=Math.max(.02,this.td-1)*.16;this.to-=e*n,this.tl=Math.max(-86,Math.min(86,this.tl+t*n))}zoom(e){this.td=Math.max(1.035,Math.min(4.4,1+(this.td-1)*e))}ray(e,t){let n=new pf;n.setFromCamera(new H(e,t),this.cam);let r=new U;return n.ray.intersectSphere(new so(new U,1),r)?ry(r):null}screen(e,t,n,r){let i=ny(e,t,1.001),a=this.cam.position.clone().sub(i).normalize().dot(i.clone().normalize()),o=i.project(this.cam);return{x:(o.x*.5+.5)*n,y:(-o.y*.5+.5)*r,front:a>.06}}pin(e,t,n,r=1){let i=new di,a=ny(e,t),o=`#version 300 es
precision highp float; in vec3 n; in vec3 w; layout(location=0) out vec4 o; void main(){o=vec4(${n.map(e=>e.toFixed(3)).join(`,`)},1.);}`,s=e=>{let t=new xs(e,nv(iy,o,{},{side:2}));return i.add(t),t};s(new eu(.17,16,12).translate(0,1,0)),s(new rl(.02,.02,1,6).translate(0,.5,0));let c=s(new El(.22,.28,32).rotateX(-Math.PI/2).translate(0,.015,0));return c.name=`ring`,i.position.copy(a),i.quaternion.setFromUnitVectors(new U(0,1,0),a.clone().normalize()),i.userData.s=r,this.pins.add(i),i}arc(e,t,n){let r=ny(e.lat,e.lon),i=ny(t.lat,t.lon),a=r.angleTo(i),o=[];for(let e=0;e<=128;e++){let t=e/128,n=Math.sin(a)||1e-6,s=r.clone().multiplyScalar(Math.sin((1-t)*a)/n).add(i.clone().multiplyScalar(Math.sin(t*a)/n));o.push(s.normalize().multiplyScalar(1.002+Math.sin(Math.PI*t)*a*.16))}let s=new tu(new ml(o),160,.0022,6),c={uK:{value:0}},l=new xs(s,nv(`#version 300 es
precision highp float; in vec3 position; in vec2 uv; uniform mat4 projectionMatrix,viewMatrix; out vec2 q; void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`#version 300 es
precision highp float; in vec2 q; uniform float uK; layout(location=0) out vec4 o; void main(){if(q.x>uK)discard;o=vec4(vec3(${n.join(`,`)})*(1.+4.*smoothstep(.04,.0,uK-q.x)),1.);}`,c,{}));return this.ex.add(l),c.uK}clear(){this.pins.clear(),this.ex.clear()}tick(e,t){let n=1-Math.exp(-e*6);this.lat+=(this.tl-this.lat)*n,this.lon+=(this.to-this.lon)*n,this.dist+=(this.td-this.dist)*n;let r=ny(this.lat,this.lon,this.dist);this.cam.position.copy(r),this.cam.up.set(0,1,0),this.cam.lookAt(0,0,0),this.sync(t)}sync(e){this.cam.updateMatrixWorld(),this.u.uCam.value.copy(this.cam.position),this.u.uT.value=e;let t=this.cam.position.length()-1;this.cam.near=Math.max(4e-4,t*.08);for(let n of this.pins.children){let r=t*.062*(n.userData.s??1);n.scale.setScalar(r);let i=n.getObjectByName(`ring`);if(i){let t=e*.7%1;i.scale.setScalar(1+t*2.4)}}}},cy=class{s;constructor(e){this.s=e>>>0||1}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}r(e,t){return e+(t-e)*this.next()}i(e,t){return Math.floor(this.r(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}},ly=class{p=[];n=[];uv=[];c=[];x=[];e=[];bake=!0},uy=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],dy=e=>Math.hypot(e[0],e[1],e[2]),fy=e=>{let t=dy(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},py=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],my=class{m=new Map;lamps=[];col=[];cy=1;sy=0;ox=0;oy=0;oz=0;mesh(e){let t=this.m.get(e);if(!t){if(!n0[e])throw Error(`no material `+e);t=new ly,t.bake=!n0[e].unbaked,this.m.set(e,t)}return t}at(e,t,n,r,i){let a=[this.cy,this.sy,this.ox,this.oy,this.oz],[o,s,c]=this.tp([e,t,n]),l=Math.cos(r),u=Math.sin(r),d=this.cy*l-this.sy*u,f=this.sy*l+this.cy*u;this.cy=d,this.sy=f,this.ox=o,this.oy=s,this.oz=c,i(),[this.cy,this.sy,this.ox,this.oy,this.oz]=a}tp(e){return[this.cy*e[0]+this.sy*e[2]+this.ox,e[1]+this.oy,-this.sy*e[0]+this.cy*e[2]+this.oz]}tn(e){return[this.cy*e[0]+this.sy*e[2],e[1],-this.sy*e[0]+this.cy*e[2]]}quad(e,t,n,r,i={}){let a=this.mesh(e),o=n0[e],s=dy(n),c=dy(r);if(s<1e-5||c<1e-5)return;let l=i.tess??.7,u=Math.max(1,Math.min(200,Math.ceil(s/l))),d=Math.max(1,Math.min(200,Math.ceil(c/l))),f=this.tn(fy(uy(n,r))),p=a.p.length/3,m=i.col??[1,1,1],h=i.a??1,g=o.scale*(i.uvs??1),_=this.tp(t),v=i.uvo?i.uvo[0]:(Math.abs(f[0])>.7?_[2]:_[0])*g,y=i.uvo?i.uvo[1]:(Math.abs(f[1])>.7?_[2]:_[1])*g;for(let e=0;e<=d;e++)for(let o=0;o<=u;o++){let l=o/u,p=e/d,_=this.tp([t[0]+n[0]*l+r[0]*p,t[1]+n[1]*l+r[1]*p,t[2]+n[2]*l+r[2]*p]);if(a.p.push(_[0],_[1],_[2]),a.n.push(f[0],f[1],f[2]),a.c.push(m[0],m[1],m[2],h),i.uv?a.uv.push(i.uv[0]+(i.uv[2]-i.uv[0])*l,i.uv[1]+(i.uv[3]-i.uv[1])*p):a.uv.push(v+l*s*g,y+p*c*g),i.emit){for(;a.e.length<a.p.length-3;)a.e.push(0);a.e.push(i.emit[0],i.emit[1],i.emit[2])}}for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=p+e*(u+1)+t;a.x.push(n,n+1,n+u+2,n,n+u+2,n+u+1)}}box(e,t,n,r,i,a,o,s={}){let c=s.faces??`xXyYzZ`,l=t-i/2,u=n-a/2,d=r-o/2,f=l+i,p=u+a,m=d+o,h={tess:.9,...s};c.includes(`Z`)&&this.quad(e,[l,u,m],[i,0,0],[0,a,0],h),c.includes(`z`)&&this.quad(e,[f,u,d],[-i,0,0],[0,a,0],h),c.includes(`X`)&&this.quad(e,[f,u,m],[0,0,-o],[0,a,0],h),c.includes(`x`)&&this.quad(e,[l,u,d],[0,0,o],[0,a,0],h),c.includes(`Y`)&&this.quad(e,[l,p,m],[i,0,0],[0,0,-o],h),c.includes(`y`)&&this.quad(e,[l,u,d],[i,0,0],[0,0,o],h)}lathe(e,t,n,r,i,a=12,o={}){let s=this.mesh(e),c=n0[e].scale,l=o.col??[1,1,1],u=o.a??1,d=0;for(let e=0;e<i.length-1;e++){let[f,p]=i[e],[m,h]=i[e+1],g=Math.hypot(m-f,h-p);if(g<1e-6)continue;let _=(f-m)/g,v=(h-p)/g,y=s.p.length/3;for(let e=0;e<2;e++)for(let i=0;i<=a;i++){let y=i/a*Math.PI*2,b=e?m:f,x=e?h:p,S=Math.sin(y),C=Math.cos(y),w=this.tp([t+S*b,n+x,r+C*b]),T=this.tn([S*v,_,C*v]);if(s.p.push(...w),s.n.push(...T),s.c.push(l[0],l[1],l[2],u),s.uv.push(i/a*Math.max(1,Math.round(6.28*Math.max(f,m)*c)),(d+(e?g:0))*c),o.emit){for(;s.e.length<s.p.length-3;)s.e.push(0);s.e.push(...o.emit)}}for(let e=0;e<a;e++){let t=y+e,n=y+a+1+e;s.x.push(t,t+1,n+1,t,n+1,n)}d+=g}}tube(e,t,n,r=6,i={}){let a=this.mesh(e),o=n0[e].scale,s=i.col??[1,1,1],c=i.a??1,l=a.p.length/3,u=0;for(let e=0;e<t.length;e++){let l=fy(py(t[Math.min(e+1,t.length-1)],t[Math.max(e-1,0)],-1)),d=Math.abs(l[1])<.9?fy(uy(l,[0,1,0])):fy(uy(l,[1,0,0])),f=uy(d,l);e&&(u+=dy(py(t[e],t[e-1],-1)));for(let l=0;l<=r;l++){let p=l/r*Math.PI*2,m=Math.sin(p),h=Math.cos(p),g=[d[0]*h+f[0]*m,d[1]*h+f[1]*m,d[2]*h+f[2]*m],_=this.tp(py(t[e],g,n));if(a.p.push(..._),a.n.push(...this.tn(g)),a.c.push(s[0],s[1],s[2],c),a.uv.push(l/r,u*o),i.emit){for(;a.e.length<a.p.length-3;)a.e.push(0);a.e.push(...i.emit)}}}for(let e=0;e<t.length-1;e++)for(let t=0;t<r;t++){let n=l+e*(r+1)+t,i=n+r+1;a.x.push(n,i,i+1,n,i+1,n+1)}}cable(e,t,n,r,i=.012,a=10,o={}){let s=[];for(let e=0;e<=a;e++){let i=e/a;s.push([t[0]+(n[0]-t[0])*i,t[1]+(n[1]-t[1])*i-r*4*i*(1-i),t[2]+(n[2]-t[2])*i])}this.tube(e,s,i,4,o)}tris(e,t,n={}){let r=this.mesh(e),i=n0[e].scale,a=n.col??[1,1,1],o=n.a??1;for(let e=0;e<t.length;e+=3){let n=this.tn(fy(uy(py(t[e+1],t[e],-1),py(t[e+2],t[e],-1))));for(let s=0;s<3;s++){let c=this.tp(t[e+s]),l=r.p.length/3;r.p.push(...c),r.n.push(...n),r.c.push(a[0],a[1],a[2],o);let u=Math.abs(n[0]);Math.abs(n[1])>.7?r.uv.push(c[0]*i,c[2]*i):u>.7?r.uv.push(c[2]*i,c[1]*i):r.uv.push(c[0]*i,c[1]*i),r.x.push(l)}}}field(e,t,n,r,i,a,o,s,c={}){let l=this.mesh(e),u=n0[e].scale,d=l.p.length/3,f=(r-t)/a,p=(i-n)/o;for(let e=0;e<=o;e++)for(let r=0;r<=a;r++){let i=t+r*f,a=n+e*p,o=s(i,a),d=fy([(s(i-f*.5,a)-s(i+f*.5,a))/f,1,(s(i,a-p*.5)-s(i,a+p*.5))/p]),m=this.tp([i,o,a]);l.p.push(...m),l.n.push(...this.tn(d));let h=c.colf?c.colf(i,o,a,d[1]):[...c.col??[1,1,1],c.a??1];l.c.push(h[0],h[1],h[2],h[3]);let g=c.uvf?c.uvf(i,o,a):[i,a];l.uv.push(g[0]*u,g[1]*u)}for(let e=0;e<o;e++)for(let r=0;r<a;r++){if(c.skip&&c.skip(t+(r+.5)*f,n+(e+.5)*p))continue;let i=d+e*(a+1)+r;l.x.push(i,i+a+1,i+a+2,i,i+a+2,i+1)}}lathe2disc(e,t,n,r,i,a){let o=[];for(let a=0;a<14;a++){let s=a/14*6.2832,c=(a+1)/14*6.2832,l=[e+Math.cos(s)*r,t+Math.sin(s)*r,n],u=[e+Math.cos(c)*r,t+Math.sin(c)*r,n];i>0?o.push([e,t,n],l,u):o.push([e,t,n],u,l)}this.tris(`bulb`,o,{col:a})}lathe2(e,t,n){let r=.095,i=[],a=[];for(let o=0;o<=6;o++){let s=Math.PI*o/6;i.push([e+Math.cos(s)*r,t+Math.sin(s)*r*.9,n]),a.push([e+Math.cos(s)*r*.92,t+.1+Math.sin(s)*r*.9,n-.34])}let o=.8+.35*((e*97.3%1+1)%1);this.loft(`roof`,[a,i],{open:!0,col:[o,o,o]});let s=[];for(let r=0;r<6;r++)s.push([e,t,n],i[r],i[r+1]);this.tris(`roof`,s,{col:[.18,.15,.13]})}loft(e,t,n={}){let r=this.mesh(e),i=n.col??[1,1,1],a=n.a??1,o=t.length,s=t[0].length,c=n0[e].scale,l=r.p.length/3,u=+!n.open,d=n.flip?-1:1,f=(e,r)=>t[Math.max(0,Math.min(o-1,e))][n.open?Math.max(0,Math.min(s-1,r)):(r+s)%s];for(let e=0;e<o;e++)for(let t=0;t<s+u;t++){let n=f(e,t),o=fy(uy(py(f(e,t+1),f(e,t-1),-1),py(f(e+1,t),f(e-1,t),-1)));r.p.push(...this.tp(n)),r.n.push(...this.tn([o[0]*d,o[1]*d,o[2]*d])),r.c.push(i[0],i[1],i[2],a),r.uv.push((n[0]+n[2])*c,(n[1]+n[2]*.3)*c)}let p=s+u;for(let e=0;e<o-1;e++)for(let t=0;t<p-1;t++){let n=l+e*p+t;d>0?r.x.push(n,n+1,n+p+1,n,n+p+1,n+p):r.x.push(n,n+p+1,n+1,n,n+p,n+p+1)}if(n.caps)for(let[r,i]of[[0,-1],[o-1,1]]){let a=t[r],o=[0,0,0];a.forEach(e=>{o[0]+=e[0]/s,o[1]+=e[1]/s,o[2]+=e[2]/s});let c=[];for(let e=0;e<s;e++){let t=a[e],n=a[(e+1)%s];i*d>0?c.push(o,t,n):c.push(o,n,t)}this.tris(e,c,n)}}lamp(e){this.lamps.push({...e,p:this.tp(e.p)})}solid(e,t,n,r){let i=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>this.tp([e+i*n/2,0,t+a*r/2])),a=i.map(e=>e[0]),o=i.map(e=>e[2]);this.col.push({x0:Math.min(...a),x1:Math.max(...a),z0:Math.min(...o),z1:Math.max(...o)})}wall(e,t,n,r,i={}){let a=[0,t],o=[0,n];for(let e of r)a.push(e.x,e.x+e.w),o.push(e.y,e.y+e.h);let s=(e,t)=>[...new Set(e.map(e=>+Math.max(0,Math.min(t,e)).toFixed(4)))].sort((e,t)=>e-t),c=s(a,t),l=s(o,n);for(let t=0;t<l.length-1;t++){let n=0;for(;n<c.length-1;){let a=e=>r.some(n=>c[e]>=n.x-.001&&c[e+1]<=n.x+n.w+.001&&l[t]>=n.y-.001&&l[t+1]<=n.y+n.h+.001);if(a(n)){n++;continue}let o=n;for(;o+1<c.length-1&&!a(o+1);)o++;this.quad(e,[c[n],l[t],0],[c[o+1]-c[n],0,0],[0,l[t+1]-l[t],0],{tess:.6,...i}),n=o+1}}for(let t of r){let n=t.d??.22,r=t.rev??e,a={tess:.8,col:t.revCol??i.col};this.quad(r,[t.x,t.y,0],[t.w,0,0],[0,0,-n],a),this.quad(r,[t.x,t.y+t.h,-n],[t.w,0,0],[0,0,n],a),this.quad(r,[t.x,t.y,0],[0,0,-n],[0,t.h,0],a),this.quad(r,[t.x+t.w,t.y,-n],[0,0,n],[0,t.h,0],a)}}count(){let e=0,t=0;for(let n of this.m.values())e+=n.p.length/3,t+=n.x.length/3;return{v:e,t}}},hy=2048,X=(e,t,n,r,i,a,o=`center`,s)=>{e.font=i,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.fillText(t,n,r,s)},gy=(e,t,n,r,i,a=8)=>{e.fillStyle=r,e.fillRect(0,0,t,n),i&&(e.strokeStyle=i,e.lineWidth=a,e.strokeRect(a*1.2,a*1.2,t-a*2.4,n-a*2.4))},_y=(e,t,n,r,i)=>{let a=i,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;for(let i=0;i<90*r;i++){let r=o()*t,i=o()*n,a=o()*n*.4,s=e.createLinearGradient(0,i,0,i+a);s.addColorStop(0,`rgba(30,22,14,${.1*o()})`),s.addColorStop(1,`rgba(30,22,14,0)`),e.fillStyle=s,e.fillRect(r,i,1+o()*5,a)}for(let i=0;i<40*r;i++)e.fillStyle=`rgba(40,26,16,${.16*o()})`,e.beginPath(),e.arc(o()*t,o()*n,o()*5,0,7),e.fill()},vy=`'Noto Sans TC'`,yy=`'Noto Serif TC'`,by=`'Manrope Variable'`,xy=`'Archivo Variable'`,Sy=(e,t,n,r)=>{e.lineJoin=e.lineCap=`round`,e.save(),e.globalCompositeOperation=`lighter`;for(let[i,a,o]of[[46,.5,1.4],[18,.8,1.1],[6,1,1]])e.shadowColor=n,e.shadowBlur=i,e.globalAlpha=a,e.strokeStyle=n,e.lineWidth=r*o,t(e);e.shadowBlur=0,e.globalAlpha=.92,e.strokeStyle=`#fff`,e.lineWidth=r*.34,t(e),e.restore()},Cy=(e,t,n,r,i,a,o=vy,s=5,c=500)=>{e.font=`${c} ${i}px ${o}`,e.textAlign=`center`,e.textBaseline=`middle`,Sy(e,e=>e.strokeText(t,n,r),a,s)},wy=(e,t,n,r,i,a,o,s=6)=>Sy(e,e=>{e.beginPath(),e.roundRect(t,n,r,i,a),e.stroke()},o,s),Ty=(e,t,n,r,i,a,o=30,s=5)=>{let c=[...t],l=(r-o*2)/c.length;c.forEach((t,r)=>Cy(e,t,n/2,o+l*(r+.5),i,a,vy,s))},Ey=(e,t,n,r)=>{e.save(),e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n),e.lineTo(t+r,n+r*.7),e.quadraticCurveTo(t+r,n+r*1.15,t+r/2,n+r*1.25),e.quadraticCurveTo(t,n+r*1.15,t,n+r*.7),e.closePath(),e.clip();for(let i=0;i<5;i++)for(let a=0;a<7;a++)e.fillStyle=(i+a)%2?`#f5f5f2`:`#c4161c`,e.fillRect(t+i*r/5,n+a*r/5,r/5+.5,r/5+.5);e.restore()},e2=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]))},t2=(e,t,n,r,i,a,o,s)=>{let c=t/2;e.clearRect(0,0,t,n),e.fillStyle=a,e.beginPath(),e.arc(c,c,c-2,0,7),e.fill(),e.strokeStyle=o,e.lineWidth=c*.05,e.beginPath(),e.arc(c,c,c*.93,0,7),e.stroke();let l=[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`];for(let t=0;t<60;t++){let n=t/60*6.2832;e.lineWidth=t%5?c*.012:c*.035,e.beginPath(),e.moveTo(c+Math.sin(n)*c*.84,c-Math.cos(n)*c*.84),e.lineTo(c+Math.sin(n)*c*.9,c-Math.cos(n)*c*.9),e.stroke()}for(let t=0;t<12;t++){let n=t/12*6.2832;X(e,s?l[t]:String(t||12),c+Math.sin(n)*c*.69,c-Math.cos(n)*c*.69,`${s?600:700} ${c*.2}px ${s?yy:by}`,o)}let u=(t,n,r)=>{e.lineWidth=r,e.lineCap=`round`,e.beginPath(),e.moveTo(c-Math.sin(t)*c*.12,c+Math.cos(t)*c*.12),e.lineTo(c+Math.sin(t)*n,c-Math.cos(t)*n),e.stroke()};u((r+i/60)/12*6.2832,c*.46,c*.07),u(i/60*6.2832,c*.76,c*.045)},n2=(e,t,n,r,i,a,o,s=!1)=>({id:e,sheet:`signs`,x:t,y:n,w:512,h:128,draw:(e,c,l)=>{gy(e,c,l,a,o,4),X(e,r,c/2,l*.42,`900 72px ${s?yy:vy}`,o,`center`,c-40),X(e,i,c/2,l*.82,`700 20px ${by}`,o,`center`,c-40),_y(e,c,l,.7,t+n+7)}}),r2=[{id:`plaque`,sheet:`signs`,x:0,y:0,w:512,h:256,draw:(e,t,n)=>{gy(e,t,n,`#e9e4d6`,`#23345c`,9),X(e,`TRG NA MOSTU`,t/2,n*.34,`700 60px ${xy}`,`#1d2c50`,`center`,t-60),e.fillStyle=`#23345c`,e.fillRect(t*.2,n*.515,t*.6,3),X(e,`PIAZZA DEL PONTE`,t/2,n*.7,`600 48px ${xy}`,`#1d2c50`,`center`,t-60);for(let[r,i]of[[24,24],[t-24,24],[24,n-24],[t-24,n-24]])e.fillStyle=`#6d5a43`,e.beginPath(),e.arc(r,i,6,0,7),e.fill();_y(e,t,n,1.4,11)}},{id:`konoba`,sheet:`signs`,x:512,y:0,w:768,h:192,draw:(e,t,n)=>{gy(e,t,n,`#2a1a10`);for(let n=0;n<40;n++)e.fillStyle=`rgba(90,58,34,${.06+.1*(n*37%10)/10})`,e.fillRect(0,n*5,t,2);X(e,`KONOBA`,t/2,n*.42,`600 104px ${yy}`,`#e8c987`,`center`),X(e,`kod zvona`,t/2,n*.84,`700 38px Caveat`,`#e8c987`)}},{id:`menu`,sheet:`signs`,x:1280,y:0,w:320,h:448,draw:(e,t,n)=>{gy(e,t,n,`#17191a`,`#6b4a2c`,14),X(e,`DANAS / OGGI`,t/2,58,`700 42px Caveat`,`#f3efe2`),[[`Crni rižot`,`Risotto nero`,`14 €`],[`Fuži s tartufima`,`Fusi al tartufo`,`17 €`],[`Riba na žaru`,`Pesce alla griglia`,`21 €`],[`Malvazija`,`Malvasia`,`4 €`]].forEach((n,r)=>{let i=116+r*80;X(e,n[0],34,i,`700 32px Caveat`,`#fff`,`left`),X(e,n[1],34,i+28,`400 25px Caveat`,`#d8d2bd`,`left`),X(e,n[2],t-34,i+8,`700 32px Caveat`,`#f2c661`,`right`)})}},{id:`ljekarna`,sheet:`signs`,x:0,y:256,w:512,h:128,draw:(e,t,n)=>{gy(e,t,n,`#f1f4ef`,`#0c7a45`,5),e.fillStyle=`#0c7a45`,e.fillRect(34,50,60,24),e.fillRect(52,32,24,60),X(e,`LJEKARNA`,300,46,`800 46px ${by}`,`#0c5a35`),X(e,`FARMACIA`,300,92,`600 32px ${by}`,`#0c5a35`),_y(e,t,n,.8,5)}},{id:`platePU`,sheet:`signs`,x:512,y:192,w:512,h:108,draw:(e,t,n)=>{gy(e,t,n,`#f4f4f0`,`#111`,4),e.fillStyle=`#1b3f94`,e.fillRect(7,7,46,n-14),X(e,`HR`,30,n*.74,`800 24px ${by}`,`#fff`);for(let t=0;t<12;t++){let n=t/12*6.283;e.fillStyle=`#ffd83d`,e.beginPath(),e.arc(30+Math.cos(n)*14,33+Math.sin(n)*14,2.4,0,7),e.fill()}X(e,`PU`,112,n*.54,`800 80px ${xy}`,`#111`),Ey(e,176,22,46),X(e,`842-SL`,368,n*.54,`800 78px ${xy}`,`#111`,`center`,260),_y(e,t,n,.8,77)}},{id:`boat`,sheet:`signs`,x:512,y:300,w:512,h:84,draw:(e,t,n)=>{gy(e,t,n,`#1f5d86`),X(e,`MARIJA`,t/2,n*.54,`700 64px ${yy}`,`#f6f1e2`)}},{id:`poster`,sheet:`signs`,x:0,y:384,w:360,h:500,draw:(e,t,n)=>{gy(e,t,n,`#d9c9a4`),e.fillStyle=`#7e2a1c`,e.fillRect(0,0,t,150),X(e,`VEČER ZVONA`,t/2,60,`800 44px ${xy}`,`#f2e6c8`,`center`,t-30),X(e,`SERATA DELLE CAMPANE`,t/2,112,`600 25px ${xy}`,`#f2e6c8`,`center`,t-30),e.fillStyle=`#3d2a1c`,e.beginPath(),e.moveTo(t/2-70,370),e.quadraticCurveTo(t/2-46,330,t/2-44,260),e.quadraticCurveTo(t/2-36,200,t/2,198),e.quadraticCurveTo(t/2+36,200,t/2+44,260),e.quadraticCurveTo(t/2+46,330,t/2+70,370),e.closePath(),e.fill(),e.beginPath(),e.arc(t/2,380,15,0,7),e.fill(),X(e,`subota / sabato`,t/2,428,`600 26px ${yy}`,`#3d2a1c`),X(e,`20:00`,t/2,464,`800 32px ${xy}`,`#7e2a1c`),_y(e,t,n,1.6,41)}},{id:`clockR`,sheet:`signs`,x:1600,y:0,w:256,h:256,draw:(e,t,n)=>t2(e,t,n,8,2,`#e9dfc6`,`#1c1a18`,!0)},{id:`clockN`,sheet:`signs`,x:1600,y:256,w:192,h:192,draw:(e,t,n)=>t2(e,t,n,12,8,`#f3f3ee`,`#15181a`,!1)},{id:`temple`,sheet:`signs`,x:1024,y:192,w:256,h:192,draw:(e,t,n)=>{gy(e,t,n,`#f5f5f1`,`#0d0d0d`,5),X(e,`Temple Street`,t/2,n*.33,`700 34px ${by}`,`#0d0d0d`,`center`,t-24),X(e,`廟 街`,t/2,n*.68,`700 66px ${vy}`,`#0d0d0d`),_y(e,t,n,1,3)}},{id:`plateHK`,sheet:`signs`,x:360,y:384,w:400,h:90,draw:(e,t,n)=>{gy(e,t,n,`#f2c21a`,`#111`,3),X(e,`SL 842`,t/2,n*.54,`800 76px ${xy}`,`#0b0b0b`)}},{id:`taxi`,sheet:`signs`,x:760,y:384,w:264,h:90,draw:(e,t,n)=>{gy(e,t,n,`#fdf6d8`),X(e,`TAXI 的士`,t/2,n*.54,`900 48px ${vy}`,`#b3121a`)}},{id:`look`,sheet:`signs`,x:360,y:480,w:664,h:404,draw:(e,t,n)=>{e.clearRect(0,0,t,n),X(e,`望右`,t*.5,n*.28,`900 176px ${vy}`,`#e9e9e2`),X(e,`LOOK RIGHT`,t*.5,n*.66,`800 100px ${xy}`,`#e9e9e2`,`center`,t-20),e.strokeStyle=`#e9e9e2`,e.lineWidth=22,e.lineCap=`butt`,e2(e,[[t*.2,n*.9],[t*.8,n*.9]]),e.stroke(),e2(e,[[t*.72,n*.81],[t*.82,n*.9],[t*.72,n*.99]]),e.stroke(),e.globalCompositeOperation=`destination-out`;let r=9,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let r=0;r<1400;r++)e.beginPath(),e.arc(i()*t,i()*n,i()*i()*7,0,7),e.fill();e.globalCompositeOperation=`source-over`}},{id:`yellowbox`,sheet:`signs`,x:1024,y:384,w:128,h:192,draw:(e,t,n)=>{gy(e,t,n,`#f0b80e`,`#1a1a1a`,3),X(e,`視障人士`,t/2,34,`700 25px ${vy}`,`#111`),X(e,`輔助裝置`,t/2,62,`700 25px ${vy}`,`#111`),e.fillStyle=`#1a1a1a`,e.beginPath(),e.arc(t/2,126,32,0,7),e.fill(),e.fillStyle=`#f0b80e`,e2(e,[[t/2-14,132],[t/2,108],[t/2+14,132]]),e.fill()}},n2(`f1`,1024,576,`冰室`,`ICE ROOM CAFE`,`#b81f1b`,`#f7e4a8`,!0),n2(`f2`,1536,576,`藥房`,`DISPENSARY`,`#0d5b3e`,`#f4f4ea`),n2(`f3`,1024,704,`涼茶`,`HERBAL TEA`,`#f0c23a`,`#7a120f`,!0),n2(`f4`,1536,704,`鐘錶維修`,`WATCH REPAIR`,`#122a52`,`#f2f2ee`),n2(`f5`,1024,832,`海味`,`DRIED SEAFOOD`,`#7a120f`,`#f3cf62`,!0),n2(`f6`,1536,832,`燒臘飯店`,`ROAST MEATS`,`#f4ead0`,`#a3161a`),n2(`f7`,1024,960,`五金`,`HARDWARE`,`#d7d9d6`,`#22272b`),n2(`f8`,1536,960,`麵家`,`NOODLES`,`#d9571b`,`#fff6dd`),{id:`bill`,sheet:`signs`,x:1152,y:384,w:128,h:192,draw:(e,t,n)=>{gy(e,t,n,`#e4ddc9`);for(let n=0;n<4;n++)e.fillStyle=[`#b3221d`,`#1d4f9c`,`#1c1c1c`,`#c98a12`][n],e.fillRect(8,10+n*46,t-16,12),X(e,[`招租`,`學車`,`補習`,`收購`][n],t/2,38+n*46,`900 28px ${vy}`,[`#b3221d`,`#1d4f9c`,`#1c1c1c`,`#c98a12`][n]);_y(e,t,n,1.4,9)}},{id:`glyphs`,sheet:`signs`,x:0,y:1024,w:1024,h:1024,draw:(e,t,n)=>{gy(e,t,n,`#000`);let r=[...`ЖΩ廟ﾎЯΨ街ʁϞ日ƸѬ押Ʌ文ΞЊ右ʭǂЮΔ麻ﾇꙮɸ`],i=77,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<16;t++)for(let n=0;n<16;n++)e.save(),e.translate(n*64+32,t*64+32),a()<.3&&e.rotate(Math.PI*Math.floor(a()*4)/2),X(e,r[Math.floor(a()*r.length)],0,0,`700 ${44+a()*14}px ${vy}`,`rgba(255,255,255,${.5+.5*a()})`),e.restore(),a()<.3&&(e.fillStyle=`#fff`,e.fillRect(n*64+a()*30,t*64+a()*60,40*a(),4+8*a()))}},{id:`bear`,sheet:`signs`,x:1024,y:1088,w:512,h:448,draw:(e,t,n)=>{e.clearRect(0,0,t,n),e.lineJoin=`round`,e2(e,[[t/2,26],[t-26,n-26],[26,n-26]]),e.closePath(),e.fillStyle=`#0a0a0a`,e.fill(),e.strokeStyle=`#c8161d`,e.lineWidth=40,e.stroke(),e.fillStyle=`#f4f4f2`,e.save(),e.translate(t*.5,n*.68),e.scale(.98,.98),e.beginPath(),e.moveTo(-98,62),e.lineTo(-92,10),e.quadraticCurveTo(-96,-30,-52,-44),e.quadraticCurveTo(-10,-58,28,-44),e.quadraticCurveTo(56,-42,72,-34),e.quadraticCurveTo(84,-44,94,-32),e.quadraticCurveTo(116,-20,128,-8),e.quadraticCurveTo(128,4,112,4),e.quadraticCurveTo(92,8,78,2),e.quadraticCurveTo(62,14,56,26),e.lineTo(60,62),e.lineTo(34,62),e.lineTo(26,30),e.quadraticCurveTo(-8,34,-30,24),e.lineTo(-46,40),e.lineTo(-44,62),e.lineTo(-68,62),e.lineTo(-70,44),e.lineTo(-74,62),e.closePath(),e.fill(),e.restore()}},{id:`gjelder`,sheet:`signs`,x:1024,y:1536,w:512,h:128,draw:(e,t,n)=>{gy(e,t,n,`#f3f3ee`,`#0a0a0a`,5),X(e,`Gjelder hele`,t/2,n*.32,`700 48px ${by}`,`#0a0a0a`),X(e,`Svalbard`,t/2,n*.72,`700 48px ${by}`,`#0a0a0a`)}},{id:`plateZN`,sheet:`signs`,x:1024,y:1664,w:400,h:90,draw:(e,t,n)=>{gy(e,t,n,`#0b0b0b`,`#e2b81a`,3),X(e,`ZN 1103`,t/2,n*.54,`800 74px ${xy}`,`#f0c61e`)}},{id:`sko`,sheet:`signs`,x:1536,y:1088,w:384,h:192,draw:(e,t,n)=>{gy(e,t,n,`#d9c08a`);for(let n=0;n<30;n++)e.fillStyle=`rgba(110,74,38,.12)`,e.fillRect(0,n*7,t,2);X(e,`Vennligst ta av`,t/2,n*.34,`700 40px ${by}`,`#2b1c10`),X(e,`deg skoene`,t/2,n*.66,`700 40px ${by}`,`#2b1c10`)}},{id:`taubane`,sheet:`signs`,x:1536,y:1280,w:384,h:128,draw:(e,t,n)=>{gy(e,t,n,`#5e2017`,`#e9e2cf`,4),X(e,`TAUBANE`,t/2,n*.38,`800 50px ${xy}`,`#f1ead8`),X(e,`Kull til havna`,t/2,n*.75,`600 28px ${by}`,`#f1ead8`),_y(e,t,n,1.2,13)}},{id:`n_mj`,sheet:`neon`,x:0,y:0,w:320,h:900,glow:[1,.12,.1],draw:(e,t,n)=>{wy(e,24,24,t-48,n-48,26,`#18e08a`,6),Ty(e,`麻雀`,t,n*.74,210,`#ff2b2b`,60,9),Cy(e,`樂`,t/2,n*.82,170,`#ffcf3a`,vy,7)}},{id:`n_cha`,sheet:`neon`,x:320,y:0,w:320,h:1e3,glow:[1,.55,.15],draw:(e,t,n)=>{wy(e,22,22,t-44,n-44,12,`#ff9a1f`,6),Ty(e,`茶餐廳`,t,n,200,`#ff4a1c`,70,8)}},{id:`n_sea`,sheet:`neon`,x:640,y:0,w:300,h:1160,glow:[.15,.85,.75],draw:(e,t,n)=>{wy(e,20,20,t-40,n-40,40,`#ff3d9a`,5),Ty(e,`海鮮酒家`,t,n,188,`#22f0d2`,70,8)}},{id:`n_pawn`,sheet:`neon`,x:940,y:0,w:640,h:760,glow:[1,.15,.12],draw:(e,t,n)=>{Sy(e,e=>{e.beginPath(),e.moveTo(t*.5,60),e.bezierCurveTo(t*.3,20,t*.1,50,t*.08,200),e.bezierCurveTo(t*.08,300,t*.26,300,t*.34,250),e.bezierCurveTo(t*.36,300,t*.42,330,t*.5,330),e.bezierCurveTo(t*.58,330,t*.64,300,t*.66,250),e.bezierCurveTo(t*.74,300,t*.92,300,t*.92,200),e.bezierCurveTo(t*.9,50,t*.7,20,t*.5,60),e.stroke()},`#19e27c`,10),Sy(e,e=>{e.beginPath(),e.arc(t/2,530,190,0,7),e.stroke()},`#19e27c`,10),Cy(e,`押`,t/2,540,250,`#ff2a22`,vy,12),Cy(e,`昌`,t/2,180,150,`#ff2a22`,vy,8)}},{id:`n_gold`,sheet:`neon`,x:1580,y:0,w:468,h:420,glow:[1,.75,.2],draw:(e,t,n)=>{wy(e,20,20,t-40,n-40,20,`#ffcc33`,6),Cy(e,`金行`,t/2,n*.42,190,`#ffb51c`,yy,8,700),Cy(e,`GOLD`,t/2,n*.82,70,`#ff5a3c`,xy,4,600)}},{id:`n_hotel`,sheet:`neon`,x:0,y:900,w:300,h:800,glow:[.35,.45,1],draw:(e,t,n)=>{wy(e,20,20,t-40,n-40,14,`#3f6bff`,6),Ty(e,`旅館`,t,n*.8,200,`#8ab4ff`,50,8),Cy(e,`GUEST`,t/2,n*.82,66,`#ff4fa0`,xy,4,600),Cy(e,`HOUSE`,t/2,n*.91,66,`#ff4fa0`,xy,4,600)}},{id:`n_club`,sheet:`neon`,x:300,y:1e3,w:340,h:900,glow:[.95,.2,.85],draw:(e,t,n)=>{wy(e,20,20,t-40,n-40,60,`#ff3fd0`,6),wy(e,44,44,t-88,n-88,44,`#6b4dff`,4),Ty(e,`夜總會`,t,n,190,`#ff62d8`,90,8)}},{id:`n_med`,sheet:`neon`,x:1580,y:420,w:468,h:340,glow:[.2,1,.5],draw:(e,t,n)=>{wy(e,18,18,t-36,n-36,14,`#ff3b30`,5),Cy(e,`藥房`,t/2,n*.5,200,`#29ff83`,vy,9)}},{id:`n_ice`,sheet:`neon`,x:940,y:760,w:560,h:300,glow:[.2,.8,1],draw:(e,t,n)=>{wy(e,18,18,t-36,n-36,60,`#31c9ff`,6),Cy(e,`冰室`,t*.5,n*.5,190,`#ff5237`,vy,8)}},{id:`n_24`,sheet:`neon`,x:1500,y:760,w:548,h:200,glow:[1,.3,.3],draw:(e,t,n)=>{Cy(e,`OPEN 24H`,t/2,n/2,104,`#ff4a4a`,xy,6,600)}},{id:`n_bbq`,sheet:`neon`,x:1500,y:960,w:548,h:300,glow:[1,.4,.12],draw:(e,t,n)=>{wy(e,18,18,t-36,n-36,16,`#ffd23a`,5),Cy(e,`燒臘`,t/2,n/2,190,`#ff3d1f`,vy,9)}},{id:`n_tea`,sheet:`neon`,x:940,y:1060,w:300,h:640,glow:[.4,1,.35],draw:(e,t,n)=>{Ty(e,`涼茶`,t,n,220,`#6dff4d`,40,9),wy(e,20,20,t-40,n-40,20,`#ffe14d`,5)}},{id:`n_arrow`,sheet:`neon`,x:1240,y:1260,w:420,h:420,glow:[1,.8,.2],draw:(e,t,n)=>{Sy(e,e=>{e2(e,[[50,n/2-50],[t*.55,n/2-50],[t*.55,60],[t-40,n/2],[t*.55,n-60],[t*.55,n/2+50],[50,n/2+50]]),e.closePath(),e.stroke()},`#ffd02e`,9)}},{id:`n_watch`,sheet:`neon`,x:1660,y:1260,w:388,h:720,glow:[.4,.7,1],draw:(e,t,n)=>{Sy(e,e=>{e.beginPath(),e.arc(t/2,170,130,0,7),e.stroke(),e2(e,[[t/2,170],[t/2,80]]),e.stroke(),e2(e,[[t/2,170],[t/2+66,200]]),e.stroke()},`#ffe07a`,7),function(e,t,n,r,i,a,o){let s=[...t],c=(i-r)/s.length;s.forEach((t,i)=>Cy(e,t,n/2,r+c*(i+.5),a,o,vy,8))}(e,`鐘錶`,t,330,n-30,170,`#5fb6ff`)}}],i2=new Map(r2.map(e=>[e.id,e])),a2=e=>{let t=i2.get(e);if(!t)throw Error(`no sign `+e);let n=1.5;return{uv:[(t.x+n)/hy,1-(t.y+t.h-n)/hy,(t.x+t.w-n)/hy,1-(t.y+n)/hy],s:t,ar:t.w/t.h}},Z=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function o2(e,t,n,r,i,a,o={}){let{uv:s,s:c,ar:l}=a2(t),u=o.h??a/l,d=o.k??1,f=c.glow?Z(c.glow,(o.bake??1)*d*1.5):void 0;e.quad(o.mat??(c.sheet===`neon`?`neon`:`sign`),[n-a/2,r-u/2,i],[a,0,0],[0,u,0],{uv:s,col:[d,d,d],a:1+(o.lit??0),emit:f,tess:1.2}),o.back&&e.quad(o.mat??(c.sheet===`neon`?`neon`:`sign`),[n+a/2,r-u/2,i-.16],[-a,0,0],[0,u,0],{uv:s,col:[d,d,d],emit:f,tess:1.2})}var s2=(e,t,n,r,i,a,o,s=[1,.62,.28])=>e.quad(`window`,[t,n,r],[i,0,0],[0,a,0],{col:s,a:o,tess:2,uv:[0,0,i,a],emit:o>.05?Z(s,o*1.4):void 0});function c2(e,t,n,r,i,a,o,s){let c=r/2;for(let l of[-1,1]){let u=l<0?t:t+r,d=l*(o>.5?s.r(-.02,.1):s.r(1.45,1.57));o<.5?e.at(t+r/2+l*c/2,n,-.05,0,()=>l2(e,c-.02,i,a)):e.at(u,n,.05,-d,()=>e.at(l*c/2,0,0,0,()=>l2(e,c-.02,i,a)))}}function l2(e,t,n,r){let i=.055,a={col:r,tess:2};e.box(`shutter`,-t/2+i/2,n/2,0,i,n,.04,a),e.box(`shutter`,t/2-i/2,n/2,0,i,n,.04,a);for(let r of[i/2,n*.5,n-i/2])e.box(`shutter`,0,r,0,t-i*2,i,.04,{...a,faces:`ZYyz`});let o=Math.round(n/.075);for(let a=0;a<o;a++){let s=i+(n-2*i)*a/o;e.quad(`shutter`,[-t/2+i,s,.016],[t-2*i,0,0],[0,(n-2*i)/o*1.05,-.03],{col:Z(r,.86+a%2*.1),tess:3})}e.quad(`shutter`,[t/2,0,-.022],[-t,0,0],[0,n,0],{col:Z(r,.6),tess:2})}function u2(e,t,n,r,i,a=.16,o=.07,s=!0,c=`trim`){e.box(c,t-a/2,n+i/2,o/2-.01,a,i,o,{faces:`ZxX`}),e.box(c,t+r+a/2,n+i/2,o/2-.01,a,i,o,{faces:`ZxX`}),e.box(c,t+r/2,n+i+a/2,o/2,r+a*2.2,a,o*1.2,{faces:`ZxXYy`}),s&&e.box(c,t+r/2,n-.05,o*.9,r+a*2.3,.1,o*2.6,{faces:`ZxXYy`})}function d2(e,t,n,r,i=1,a=9,o=[1,.52,.18]){e.lathe(`bulb`,t,n,r,[[.085*i,0],[.13*i,.3*i]],6,{col:Z(o,5.5),emit:Z(o,0)}),e.lathe(`iron`,t,n+.3*i,r,[[.17*i,0],[.09*i,.12*i],[.03*i,.17*i],[.02*i,.26*i]],6),e.lathe(`iron`,t,n-.05*i,r,[[.02*i,-.06*i],[.1*i,.02*i],[.095*i,.055*i]],6);for(let a=0;a<6;a++){let o=a/6*6.283;e.tube(`iron`,[[t+Math.sin(o)*.09*i,n,r+Math.cos(o)*.09*i],[t+Math.sin(o)*.138*i,n+.3*i,r+Math.cos(o)*.138*i]],.008*i,4)}e.lamp({p:[t,n+.15*i,r],c:o,i:a,r:.12*i,halo:1.1*i})}function f2(e,t,n,r=7){e.tube(`iron`,[[t,n+.5,.02],[t,n+.62,.3],[t,n+.62,.62]],.018,5),e.tube(`iron`,[[t,n+.15,.02],[t,n+.36,.22],[t,n+.6,.42]],.012,5),e.box(`iron`,t,n+.35,.012,.09,.6,.02),d2(e,t,n,.62,.9,r)}function p2(e,t,n,r=3.5,i=14,a=!1){e.lathe(`iron`,t,0,n,[[.22,0],[.22,.12],[.15,.18],[.14,.5],[.09,.62],[.075,.7],[.055,1.1],[.05,r-.35],[.08,r-.3],[.05,r-.22],[.035,r]],10),e.solid(t,n,.4,.4),a&&(e.tube(`iron`,[[t-.42,r-.12,n],[t-.3,r+.06,n],[t,r-.08,n],[t+.3,r+.06,n],[t+.42,r-.12,n]],.02,5),d2(e,t-.45,r-.1,n,1,i/2),d2(e,t+.45,r-.1,n,1,i/2)),d2(e,t,r,n,1.15,i)}function m2(e,t,n,r,i,a,o){e.box(`roof`,t,n,r,i,.15,.17,{tess:2,uvs:.3}),h2(e,t,n+.05,r,i*.5,.2,a,o,Math.round(i*70))}function h2(e,t,n,r,i,a,o,s,c,l=.6){for(let u=0;u<c;u++){let c=o.r(0,6.283),u=o.r(-.3,1.4),d=a*o.r(.5,1.25),f=[t+o.r(-i,i),n+Math.sin(u)*d-(o.chance(.35)?o.r(0,a)*l:0),r+Math.cos(c)*Math.cos(u)*d+(Math.cos(c)>0?.02:0)],p=o.chance(.33),m=p?o.r(.022,.04):o.r(.035,.07),h=p?o.pick(s):[o.r(.05,.11),o.r(.15,.27),o.r(.03,.06)],g=[o.r(-1,1),o.r(-.5,.5),o.r(-1,1)],_=[o.r(-.6,.6),1,o.r(-.6,.6)],v=Math.hypot(...g),y=Math.hypot(..._);e.quad(`leaf`,f,[g[0]/v*m,g[1]/v*m,g[2]/v*m],[_[0]/y*m,_[1]/y*m,_[2]/y*m],{col:h,tess:9})}}function g2(e,t,n,r,i,a,o=!1){e.lathe(`roof`,t,0,n,[[.14*r,0],[.2*r,.28*r],[.235*r,.29*r],[.235*r,.35*r],[.19*r,.35*r],[.17*r,.3*r],[.001,.3*r]],12,{uvs:.3}),h2(e,t,(o?.75:.45)*r,n,.14*r,(o?.42:.27)*r,i,a,Math.round((o?170:90)*r),.4)}function _2(e,t){let n=new cy(t.seed),r=t.fh??2.95,i=3.25,a=i+r*(t.fl-1)+.35,o=t.stone?`stone`:`plaster`,s=t.cols??[[.75,.05,.07],[.8,.12,.25],[.85,.55,.6]],c={col:t.col},l=[],u=t.w>7.9?4:t.w>6.4?3:t.w>4?2:1,d=.92,f=1.45,p=[];for(let e=1;e<t.fl;e++)for(let a=0;a<u;a++){let o=t.w*(a+.5)/u-d/2+(n.next()-.5)*.12,s=i+r*(e-1)+.85;t.balcony===e&&a===Math.floor(u/2)?(l.push({x:o,y:s-.8,w:d,h:2.2,rev:`trim`}),p.push({x:o,y:-e,f:e})):(l.push({x:o,y:s,w:d,h:e===t.fl-1?f*.86:f,rev:`trim`}),p.push({x:o,y:s,f:e}))}let m=t.w*n.r(.22,.4);(t.ground===`shop`||t.ground===`arch`)&&(m=t.w/2-1.1);let h=t.ground===`door`?1.1:2.2,g=t.ground===`door`?2.35:2.55;if(t.ground!==`plain`&&l.push({x:m,y:.02,w:h,h:g,d:.34,rev:`trim`}),t.ground!==`shop`&&t.ground!==`plain`&&t.w>4){let e=t.ground===`door`?t.w-1.7:.45;(t.ground!==`arch`||t.w>5.6)&&(l.push({x:e,y:1.05,w:.85,h:1.2,rev:`trim`}),p.push({x:e,y:1.05,f:0}))}e.wall(o,t.w,a,l,c);let _=t.side??`xX`;_.includes(`x`)&&e.quad(o,[0,0,-t.d],[0,0,t.d],[0,a,0],{...c,tess:1}),_.includes(`X`)&&e.quad(o,[t.w,0,0],[0,0,-t.d],[0,a,0],{...c,tess:1}),e.quad(o,[t.w,0,-t.d],[-t.w,0,0],[0,a,0],{...c,tess:3});let v=0,y=l.filter(e=>e.y<.5);for(let n of[...y,{x:t.w,w:0}]){let t=n.x-.17;t-v>.1&&e.box(`trim`,(v+t)/2,.33,.03,t-v,.66,.06,{faces:`ZYxX`}),v=n.x+n.w+.17}for(let n of[0,1])for(let r=.7;r<a-.5;r+=.42){let i=Math.round(r/.42)%2?.42:.27;e.box(`trim`,n?t.w-i/2:i/2,r+.2,.015,i,.395,.05,{faces:`ZxXYy`,tess:2})}for(let a of p){let o=n.chance(t.lit??.4)?n.r(.25,1):0;if(a.y<0){let c=i+r*(a.f-1)+.05;u2(e,a.x,c,d,2.2,.15,.06,!1),s2(e,a.x,c,-.2,d,2.2,o),v2(e,a.x,c,d,2.2,3),b2(e,a.x+d/2,c-.1,2.3,.8,n,s),c2(e,a.x,c,d,2.17,t.shut,1,n);continue}let c=a.f===0?1.2:a.f===t.fl-1?f*.86:f,l=a.f===0?.85:d;u2(e,a.x,a.y,l,c,.14);let u=a.f>0&&n.chance(.24);if(u||(s2(e,a.x,a.y,-.2,l,c,o),v2(e,a.x,a.y,l,c,2)),a.f===0){for(let t=0;t<5;t++)e.tube(`iron`,[[a.x+l*(t+.5)/5,a.y,-.05],[a.x+l*(t+.5)/5,a.y+c,-.05]],.011,4);e.tube(`iron`,[[a.x,a.y+c*.5,-.05],[a.x+l,a.y+c*.5,-.05]],.011,4)}else c2(e,a.x,a.y,l,c,t.shut,+!u,n),n.chance(.38)&&m2(e,a.x+l/2,a.y+.08,.18,l*.95,n,s)}if(t.ground===`door`&&(u2(e,m,0,h,g,.19,.09,!1),y2(e,m,0,h,g,-.3,Z(t.shut,.9)),e.box(`trim`,m+h/2,.06,.16,h+.5,.12,.46,{faces:`ZYxX`})),t.ground===`arch`||t.ground===`shop`){if(u2(e,m,0,h,g,.22,.1,!1),t.ground===`arch`)y2(e,m,0,h/2,g,-.3,Z(t.shut,.9)),y2(e,m+h/2,0,h/2,g,-.3,Z(t.shut,.9));else{s2(e,m,.5,-.3,h,g-.5,1.15,[1,.6,.26]),e.box(`door`,m+h/2,.26,-.28,h,.5,.06,{col:Z(t.shut,.8)});for(let n of[0,.333,.667,1])e.box(`door`,m+h*n,g/2,-.28,.07,g,.07,{col:Z(t.shut,.8)});e.box(`door`,m+h/2,g*.8,-.28,h,.06,.07,{col:Z(t.shut,.8)}),e.lamp({p:[m+h/2,1.9,-.1],c:[1,.55,.22],i:5,r:.3,halo:0})}}e.box(`trim`,t.w/2,a-.1,.09,t.w,.2,.22,{faces:`ZyY`}),e.box(`trim`,t.w/2,a-.27,.05,t.w,.1,.14,{faces:`Zy`});let b=.3,x=.46,S=t.d+x*2,C=a+b*S/2;e.quad(`roof`,[-.05,a,x],[t.w+.1,0,0],[0,C-a,-S/2],{tess:1.2}),e.quad(`roof`,[t.w+.05,a,-t.d-x],[-t.w-.1,0,0],[0,C-a,S/2],{tess:1.6}),e.quad(`trim`,[-.05,a-.02,0],[t.w+.1,0,0],[0,0,x].map((e,t)=>e),{tess:1.5,col:[.5,.42,.36]});for(let n=.02;n<t.w;n+=.21)e.lathe2(n+.09,a-.015,.47500000000000003);e.tris(o,[[0,a,x],[0,a,-t.d-x],[0,C,-t.d/2]].map(e=>e).reverse(),c),e.tris(o,[[t.w,a,x],[t.w,a,-t.d-x],[t.w,C,-t.d/2]].map(e=>e),c),e.tube(`iron`,[[.02,a-.03,.52],[t.w,a-.05,.52]],.055,6,{col:[2.6,1.9,1.5]});let w=n.chance(.5)?.3:t.w-.3;e.tube(`iron`,[[w,a-.06,.51],[w,a-.5,.12],[w,.1,.12]],.042,6,{col:[2.6,1.9,1.5]});for(let r=0;r<n.i(1,2);r++){let r=n.r(.8,t.w-.8),i=-n.r(1,t.d*.45),s=a+b*(x-i);e.box(o,r,s+.5,i,.55,1.6,.42,c),e.box(`trim`,r,s+1.32,i,.72,.09,.58);for(let t of[-.17,.17])e.box(`roof`,r+t,s+1.48,i,.1,.24,.4);e.quad(`roof`,[r-.38,s+1.6,i+.3],[.76,0,0],[0,.16,-.3],{tess:2}),e.quad(`roof`,[r+.38,s+1.6,i-.3],[-.76,0,0],[0,.16,.3],{tess:2})}t.lamp!==void 0&&f2(e,t.lamp,3.35),e.solid(t.w/2,-t.d/2,t.w,t.d+.1)}var v2=(e,t,n,r,i,a)=>{let o=[.62,.6,.55];for(let a of[.02,.5,.98])e.box(`door`,t+r*a,n+i/2,-.18,.055,i,.04,{col:o,faces:`ZxX`,tess:3});for(let s=0;s<=a;s++)e.box(`door`,t+r/2,n+i*s/a,-.18,r,.05,.04,{col:o,faces:`ZYy`,tess:3})};function y2(e,t,n,r,i,a,o){e.quad(`door`,[t,n,a],[r,0,0],[0,i,0],{col:o});for(let[s,c]of[[.12,.3],[.4,.33],[.76,.18]])e.box(`door`,t+r/2,n+i*(s+c/2),a+.012,r*.72,i*c,.03,{col:Z(o,.9),faces:`ZxXYy`}),e.box(`door`,t+r/2,n+i*(s+c/2),a+.03,r*.54,i*c-.16,.03,{col:o,faces:`ZxXYy`});e.lathe(`brushed`,t+r*.88,n+i*.44,a+.07,[[.03,-.03],[.035,0],[.03,.03]],8,{col:[1.6,1.1,.5]})}function b2(e,t,n,r,i,a,o){e.box(`trim`,t,n,i/2,r,.13,i,{});for(let r of[-.7,.7])e.box(`trim`,t+r,n-.2,.22,.15,.28,.44,{faces:`ZxXy`});let s=[[t-r/2+.04,n+1,.02],[t-r/2+.04,n+1,i-.04],[t+r/2-.04,n+1,i-.04],[t+r/2-.04,n+1,.02]];e.tube(`iron`,s,.02,5),e.tube(`iron`,s.map(e=>py(e,[0,-.86,0])),.013,4);let c=Math.round(r/.115);for(let a=0;a<=c;a++){let o=t-r/2+.04+(r-.08)*a/c;e.tube(`iron`,[[o,n+.06,i-.04],[o,n+.4,i+.02],[o,n+1,i-.04]],.008,4)}for(let a=1;a<6;a++)for(let o of[-1,1])e.tube(`iron`,[[t+o*(r/2-.04),n+.06,i*a/6],[t+o*(r/2-.04),n+1,i*a/6]],.008,4);m2(e,t,n+.82,i+.06,r*.8,a,o)}function x2(e,t,n,r){e.cable(`iron`,t,n,.28,.006,14);for(let i=1;i<7;i++){if(r.chance(.15))continue;let a=i/7,o=r.r(.38,.75),s=r.r(.5,1.15),c=t[0]+(n[0]-t[0])*a,l=t[2]+(n[2]-t[2])*a,u=t[1]+(n[1]-t[1])*a-1.12*a*(1-a),d=r.pick([[.85,.84,.8],[.82,.8,.74],[.25,.38,.55],[.7,.24,.2],[.8,.68,.42],[.9,.9,.9]]),f=Math.hypot(n[0]-t[0],n[2]-t[2]),p=(n[0]-t[0])/f,m=(n[2]-t[2])/f,h=r.r(0,6),g=r.r(.03,.07),_=(e,t)=>{let n=e/7-.5,r=t/6,i=Math.sin(n*9+h+r*1.5)*g*(1.1-r)+Math.sin(n*4.2-h)*g*.7*(1-r);return[c+p*o*n*(1-.06*(1-r))-m*i,u-s*(1-r)-Math.abs(n)*-.03*(1-r)-(1-r)*Math.sin(n*7+h)*.012,l+m*o*n+p*i+(1-r)*.05]},v=[];for(let e=0;e<=6;e++)v.push(Array.from({length:8},(t,n)=>_(n,e)));e.loft(`cloth`,v,{open:!0,col:d});for(let t of[-.4,.4])e.box(`timber`,c+p*o*t,u+.01,l+m*o*t,.012,.06,.02,{col:[2.4,2,1.5],tess:9})}}function S2(e,t,n,r,i){e.at(t,0,n,r,()=>{e.lathe(`iron`,0,0,0,[[.24,0],[.22,.03],[.03,.06],[.025,.7]],10),e.lathe(`trim`,0,.7,0,[[.36,0],[.36,.03],[.001,.031]],20,{col:[.9,.9,.88]}),e.lathe(`bulb`,.1,.73,.05,[[.03,0],[.035,.07],[.02,.075]],8,{col:[2.6,1.05,.28]}),e.lamp({p:[.1,.86,.05],c:[1,.5,.15],i:.5,r:.05,halo:.25});for(let t of[0,2.2,4.3])e.at(Math.sin(t)*.72,0,Math.cos(t)*.72,t+Math.PI+i.r(-.3,.3),()=>C2(e));e.solid(0,0,.9,.9)})}function C2(e){let t=[2.2,2.6,2.4];for(let[n,r]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]])e.tube(`iron`,[[n*1.1,0,r*1.15],[n,.45,r]],.012,4,{col:t});e.box(`shutter`,0,.46,0,.42,.025,.4,{col:[.42,.29,.17],tess:3}),e.tube(`iron`,[[-.19,.45,-.19],[-.2,.85,-.25],[0,.92,-.27],[.2,.85,-.25],[.19,.45,-.19]],.013,5,{col:t});for(let t=0;t<3;t++)e.box(`shutter`,0,.58+t*.1,-.225-t*.013,.37,.05,.015,{col:[.42,.29,.17],tess:3})}var Q=(e,t,n,r,i,a=14,o=2.6)=>Array.from({length:a},(s,c)=>{let l=c/a*6.2832,u=Math.cos(l),d=Math.sin(l);return[e+Math.sign(u)*Math.abs(u)**(2/o)*r,t+Math.sign(d)*Math.abs(d)**(2/o)*i,n]}),w2=(e,t,n,r,i,a,o=[.6,.6,.62])=>{let s=(e,i)=>Array.from({length:22},(a,o)=>{let s=-o/22*6.2832;return[t+i,n+Math.sin(s)*e,r+Math.cos(s)*e]});e.loft(`rubber`,[s(i*.66,-a/2),s(i*.92,-a/2),s(i,-a*.3),s(i,a*.3),s(i*.92,a/2),s(i*.66,a/2)],{flip:!1}),e.loft(`brushed`,[s(.001,-a*.3),s(i*.5,-a*.42),s(i*.66,-a*.5)],{col:o,flip:!1}),e.loft(`brushed`,[s(i*.66,a*.5),s(i*.5,a*.42),s(.001,a*.3)],{col:o})};function T2(e,t){let n={col:t};w2(e,0,.235,.62,.235,.1),w2(e,0,.235,-.55,.235,.11),e.loft(`carpaint`,[Q(0,.46,-.94,.05,.07),Q(0,.5,-.86,.16,.16),Q(0,.52,-.62,.225,.21),Q(0,.53,-.32,.21,.2),Q(0,.5,-.1,.15,.17),Q(0,.44,-.02,.11,.12)],{...n,caps:!0}),e.loft(`carpaint`,[Q(0,.26,-.12,.17,.035,12,4),Q(0,.245,.12,.18,.03,12,4),Q(0,.25,.34,.18,.03,12,4),Q(0,.3,.44,.19,.05,12,4)],{...n,caps:!0});let r=(e,t,n,r)=>Array.from({length:12},(i,a)=>{let o=a/12*6.2832;return[Math.cos(o)*n,e,t-Math.sin(o)*r+Math.cos(o)**2*-.05]});e.loft(`carpaint`,[r(.28,.45,.19,.03),r(.45,.47,.215,.035),r(.68,.43,.215,.035),r(.84,.37,.15,.04),r(.92,.34,.07,.04)],{...n,caps:!0}),e.loft(`carpaint`,[Q(0,.42,.84,.02,.04),Q(0,.47,.76,.065,.1),Q(0,.49,.62,.085,.115),Q(0,.47,.48,.07,.1)],{...n,caps:!0}),e.loft(`carpaint`,[Q(0,.98,.22,.06,.05),Q(0,1,.3,.11,.08),Q(0,.99,.4,.095,.075),Q(0,.985,.44,.07,.06)],{...n,caps:!0}),e.lathe(`brushed`,0,0,0,[[.001,0],[.001,0]],3),e.loft(`window`,[Q(0,.985,.435,.066,.066,14,2),Q(0,.985,.46,.05,.05,14,2),Q(0,.985,.466,.001,.001,14,2)],{col:[1,.9,.75],a:0}),e.tube(`brushed`,[[-.31,1.01,.22],[-.12,1.03,.3],[.12,1.03,.3],[.31,1.01,.22]],.016,6);for(let t of[-1,1])e.tube(`rubber`,[[t*.32,1.01,.215],[t*.2,1.02,.265]],.024,6),e.tube(`brushed`,[[t*.2,1.03,.28],[t*.3,1.22,.26]],.007,4),e.loft(`brushed`,[Q(t*.31,1.26,.25,.06,.045,10,2),Q(t*.31,1.26,.27,.05,.035,10,2)],{caps:!0});e.loft(`leather`,[Q(0,.77,-.8,.06,.03),Q(0,.79,-.7,.13,.055),Q(0,.8,-.45,.135,.06),Q(0,.78,-.18,.115,.055),Q(0,.74,-.06,.07,.04)],{caps:!0,col:[3.6,2.4,1.5]}),e.tube(`brushed`,[[-.13,.74,-.62],[-.15,.8,-.92],[.15,.8,-.92],[.13,.74,-.62]],.012,5),e.tube(`brushed`,[[.13,.24,-.35],[.17,.22,-.62],[.17,.25,-.88]],.032,8),e.box(`plastic`,0,.6,-.935,.1,.06,.03,{col:[.7,.02,.02]}),e.tube(`iron`,[[-.12,.28,.05],[-.26,.01,.1]],.012,4),e.solid(0,-.15,.5,1.7)}function E2(e,t,n,r,i){let a=[];for(let e=0;e<=9;e++){let r=e/9,i=-t/2+t*r,o=n/2*Math.max(0,1-Math.max(0,r*1.18-.3)**2.2)**.8*(r<.1?.88:1)*(1-r**9),s=.46+.34*r**3+.05*(1-r),c=o*.72,l=-.14+.22*r**5;a.push([[-o,s,i],[-(o+c)/2-.02,(s+l)/2,i],[-c,l,i],[0,l-.01,i],[c,l,i],[(o+c)/2+.02,(s+l)/2,i],[o,s,i]])}e.loft(`paint`,a,{open:!0,col:r});let o=a.map(e=>e.map(e=>[e[0]*.93,e[1]+(e[1]<.2?.07:-.01),e[2]]));e.loft(`timber`,o,{open:!0,flip:!0,col:[2.2,1.9,1.6]});for(let t of[0,6])e.tube(`timber`,a.map(e=>py(e[t],[0,.015,0])),.032,5,{col:i});e.quad(`paint`,[n/2*.88,-.14,-t/2],[-n*.88,0,0],[0,.66,0],{col:r});for(let r of[.22,.5,.74]){let i=n*.8*(r>.7?.62:1);e.box(`timber`,0,.3,-t/2+t*r,i,.035,.24,{col:[2.6,2.1,1.6]})}}var e4=[[.92,.62,.34],[.86,.44,.3],[.95,.8,.56],[.8,.55,.44],[.9,.72,.6],[.74,.72,.56],[.96,.86,.7],[.84,.52,.24],[.7,.4,.3]],t4=[[.09,.26,.2],[.1,.24,.38],[.22,.34,.22],[.34,.17,.09],[.13,.33,.37],[.42,.44,.4]],n4=[[.8,.04,.06],[.85,.1,.24],[.86,.5,.6],[.92,.86,.84]];function r4(e,t,n,r,i,a,o=!1){e.box(`vista`,0,i/2,0,n,i,r,{col:a,tess:2.4,faces:`xXZz`});let s=1.35;e.quad(`roof`,[-n/2-.3,i,r/2+.3],[n+.6,0,0],[0,s,-r/2-.3],{tess:2.5,uvs:.7}),e.quad(`roof`,[n/2+.3,i,-r/2-.3],[-n-.6,0,0],[0,s,r/2+.3],{tess:2.5,uvs:.7}),e.tris(`vista`,[[-n/2,i,r/2],[0,i,0],[-n/2,i+s,0]],{col:a}),e.tris(`vista`,[[-n/2,i+s*.98,0],[-n/2,i,-r/2],[-n/2,i,r/2]],{col:a}),e.tris(`vista`,[[n/2,i+s*.98,0],[n/2,i,r/2],[n/2,i,-r/2]],{col:a});let c=Math.floor(n/2.1),l=Math.floor(i/2.9);for(let i=0;i<l;i++)for(let a=0;a<c;a++){let o=-n/2+(a+.5)*n/c-.45,s=i*2.9+1,l=t.chance(.3)?t.r(.5,1.3):0;e.quad(`window`,[o,s,r/2+.02],[.9,0,0],[0,1.3,0],{col:[1,.6,.26],a:l,tess:9,uv:[0,0,.9,1.3],emit:l?[1.2,.7,.3]:void 0});let u=Z(t.pick(t4),.9);for(let t of[-.62,1])e.quad(`shutter`,[o+t,s,r/2+.03],[.5,0,0],[0,1.3,0],{col:u,tess:9})}if(e.box(`vista`,n*.2,i+1.3,-.5,.6,1.5,.5,{col:a,tess:9}),o){e.box(`stone`,0,1.6,r/2+.12,n,3.2,.3,{faces:`Zy`,tess:2});for(let a of[-1,1]){let o=Math.floor(r/2.4);for(let s=1;s<Math.floor(i/2.9);s++)for(let i=0;i<o;i++)if(t.chance(.88)){let c=t.chance(.4)?t.r(.5,1.2):0,l=r/2-(i+.5)*r/o+.45,u=Z(t.pick(t4),.9);e.quad(`window`,[a*(n/2+.02),s*2.9+1,a*l],[0,0,-a*.9],[0,1.3,0],{col:[1,.6,.26],a:c,tess:9,uv:[0,0,.9,1.3]});for(let t of[.62,-1])e.quad(`shutter`,[a*(n/2+.04),s*2.9+1,a*(l+t)],[0,0,-a*.5],[0,1.3,0],{col:u,tess:9})}}}}function i4(e,t,n,r,i,a,o=!1){let s=()=>Z([.085,.125,.038],a.r(.7,1.3)),c=(t,n,r,o,c,l)=>{e.lathe(`leaf`,t,n,r,[[.001,-c*.55],[o*.75,-c*.42],[o*.96,0],[o*.7,c*.6],[.001,c*.9]],8,{col:s()});for(let u=0;u<l;u++){let l=a.r(0,6.283),u=a.r(-.5,1.4),d=a.r(.35,.75)*i,f=[a.r(-1,1),a.r(-.5,.5),a.r(-1,1)],p=Math.hypot(...f);e.quad(`leaf`,[t+Math.cos(l)*Math.cos(u)*o*.95,n+Math.sin(u)*c*.85,r+Math.sin(l)*Math.cos(u)*o*.95],[f[0]/p*d,f[1]/p*d,f[2]/p*d],[a.r(-.3,.3)*d,d,a.r(-.3,.3)*d],{col:s(),tess:9})}};if(o){e.lathe(`leaf`,t,n,r,[[.2,0],[.75*i,.8*i],[.85*i,2.6*i],[.55*i,5.6*i],[.001,8.4*i]],8,{col:s()});for(let o=0;o<34;o++){let o=a.next(),c=a.r(0,6.283),l=a.r(.3,.55)*i,u=.85*i*(1-o*o);e.quad(`leaf`,[t+Math.cos(c)*u,n+(.8+o*6.6)*i,r+Math.sin(c)*u],[Math.sin(c)*l,0,-Math.cos(c)*l],[0,l*1.7,0],{col:s(),tess:9})}return}let l=4.6*i,u=a.r(-.6,.6),d=a.r(-.6,.6);e.tube(`timber`,[[t,n,r],[t+u*.3,n+l*.5,r+d*.3],[t+u,n+l,r+d]],.19*i,5);for(let e=0;e<4;e++){let o=e/4*6.283+a.r(-.4,.4),s=e?1.5*i:0;c(t+u+Math.cos(o)*s,n+l+a.r(-.3,.5)*i+(e?0:.6*i),r+d+Math.sin(o)*s,a.r(1.7,2.3)*i,a.r(.9,1.25)*i,16)}}function a4(e,t,n,r){e.at(t,n,r,.12,()=>{let t=[1.02,.96,.86],n=7.4;e.box(`stone`,0,17,0,n,34,n,{tess:1.6,faces:`xXzZ`,uvs:.5,col:[1.05,.98,.88]});for(let r of[-1,1])for(let i of[-1,1])e.box(`trim`,r*n/2*.93,17,i*n/2*.93,.9,34,.9,{tess:2.4,col:t,faces:`xXzZ`});for(let n of[-1.9,0,1.9])for(let[r,i]of[[n,3.75],[n,-3.75]])e.box(`trim`,r,17,i,.5,34,.2,{tess:3,col:t,faces:`xXzZ`});for(let n of[-1.9,0,1.9])for(let r of[-1,1])e.box(`trim`,r*3.75,17,n,.2,34,.5,{tess:3,col:t,faces:`xXzZ`});let r=(r,i,a=.7)=>e.box(`trim`,0,r,0,n+i,a,n+i,{col:t,tess:2});r(34.2,.9),r(35,1.5,.5);for(let[n,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(`trim`,n*3,38.6,r*3,1.2,6.8,1.2,{col:t,tess:1.5});for(let n of[-1.05,1.05])for(let r of[-1,1])e.lathe(`trim`,n,35.2,r*3.1,[[.36,0],[.27,.3],[.25,4.7],[.4,5]],8,{col:t}),e.lathe(`trim`,r*3.1,35.2,n,[[.36,0],[.27,.3],[.25,4.7],[.4,5]],8,{col:t});for(let n of[-1,1])e.box(`trim`,0,41.2,n*3.1,6,1.7,.9,{col:t}),e.box(`trim`,n*3.1,41.2,0,.9,1.7,6,{col:t});e.box(`dark`,0,38.5,0,3,6,3,{col:[.6,.5,.4]});for(let[t,n]of[[-1.2,1.9],[1.2,1.9],[0,-1.9]])e.lathe(`brushed`,t,37.6,n,[[.78,0],[.6,.4],[.5,1],[.3,1.35],[.001,1.4]],12,{col:[.75,.5,.25]});r(42.4,1),r(43,1.7,.5),e.box(`stone`,0,45.4,0,6,4.4,6,{col:[1.05,.98,.88],tess:1.6});for(let t of[0,1,2,3])e.at(0,45.4,0,t*Math.PI/2,()=>o2(e,`clockR`,0,0,3.05,2.9));e.box(`trim`,0,47.8,0,6.8,.5,6.8,{col:t});let i=3.1,a=[0,58.6,0],o=[[-3.1,48,i],[i,48,i],[i,48,-3.1],[-3.1,48,-3.1]];for(let t=0;t<4;t++)e.tris(`roof`,[o[t],o[(t+1)%4],a],{col:[1,1.05,1]});e.lathe(`brushed`,0,58.4,0,[[.42,0],[.5,.4],[.2,.8]],10,{col:[.9,.62,.3]}),e.lathe(`brushed`,0,59.1,0,[[.55,0],[.48,.9],[.34,1.9],[.42,2.6],[.36,3],[.14,3.25],[.2,3.5],[.19,3.75],[.001,3.95]],10,{col:[.45,.75,.62]}),e.tube(`brushed`,[[.3,61.8,0],[1,62.2,.1],[1.3,63.1,.1]],.09,6,{col:[.45,.75,.62]}),e.at(14,0,4,0,()=>{e.box(`vista`,0,7,0,20,14,40,{col:[.98,.9,.76],tess:3,faces:`xXzZ`}),e.box(`stone`,0,-5,0,20.8,10.2,40.8,{tess:3,faces:`xXzZY`}),e.quad(`roof`,[-10.6,14,20.5],[10.6,5,0],[0,0,-41],{tess:3}),e.quad(`roof`,[0,19,20.5],[10.6,-5,0],[0,0,-41],{tess:3}),e.tris(`vista`,[[-10,14,20],[10,14,20],[0,18.9,20]],{col:[.98,.9,.76]}),e.box(`trim`,0,14,20,21,.6,.8);for(let t of[-7.5,-2.6,2.6,7.5])e.box(`trim`,t,7,20.15,1,14,.4,{tess:3});e.quad(`window`,[-1.4,8,20.3],[2.8,0,0],[0,3,0],{a:.5,col:[1,.6,.3],tess:4});for(let t=0;t<5;t++)e.quad(`window`,[-10.05,8.4,15-t*7.4],[0,0,2.2],[0,3.2,0],{a:.35,col:[1,.6,.3],tess:4})})})}var o4=[[.78,.8,.7],[.86,.72,.66],[.66,.76,.76],[.9,.86,.74],[.7,.7,.72],[.62,.72,.6],[.84,.8,.84]],s4=[[1,.66,.32],[1,.74,.44],[.72,.92,1],[.62,.95,.84],[1,.52,.3],[.9,.95,1]];function c4(e,t,n,r,i){let a=new cy(r),o=4.1,s=3.05,c=o+n*s,l=a.chance(.5)?`ftile`:`render`,u=a.pick(o4),d={col:u},f=Math.max(2,Math.round(t/2.9)),p=a.i(0,2);if(e.box(`render`,.22,o/2,-.1,.44,o,.5,{col:Z(u,.7),faces:`ZxX`}),e.box(`render`,t-.22,o/2,-.1,.44,o,.5,{col:Z(u,.7),faces:`ZxX`}),e.box(`render`,t/2,3.9499999999999997,-.05,t,.5,.5,{col:Z(u,.7),faces:`ZyY`}),i.open){let n=i.lit??a.pick(s4),r=.44,o=t-.44,s=o-r;e.quad(`render`,[r,.13,-3.2],[s,0,0],[0,3.6,0],{col:[.8,.8,.78]}),e.quad(`render`,[r,.13,-.2],[0,0,-3],[0,3.6,0],{col:[.8,.8,.78]}),e.quad(`render`,[o,.13,-3.2],[0,0,3],[0,3.6,0],{col:[.8,.8,.78]}),e.quad(`render`,[r,3.6,-3.2],[s,0,0],[0,0,3.2],{col:[.8,.8,.8]}),e.quad(`ftile`,[r,.135,0],[s,0,0],[0,0,-3.2],{col:[.7,.72,.7]});for(let t of[.3,.7])e.box(`bulb`,r+s*t,3.5,-1.4,.1,.06,2,{col:Z(n,5)}),e.lamp({p:[r+s*t,3.3,-1.2],c:n,i:4.2,r:.3,halo:0});let c=[[.42,.1,.07],[.55,.38,.12],[.12,.26,.18],[.12,.18,.32],[.55,.52,.46],[.34,.13,.18],[.3,.22,.14]];for(let t=0;t<5;t++)for(let n=0;n<s/.34;n++){let r=a.r(.12,.36);e.box(`plastic`,.64+n*.34,.55+t*.52+r/2,-2.98,.26,r,.28,{col:Z(a.pick(c),a.r(.6,1.1)),tess:9,faces:`ZYxX`})}for(let t=0;t<5;t++)e.box(`steel`,r+s/2,.52+t*.52,-2.98,s,.04,.34,{tess:1.5});e.box(`ftile`,r+s*.32,.55,-1,s*.5,.9,.6,{col:[.5,.55,.55]});for(let t=0;t<7;t++)e.box(`plastic`,r+s*.1+t*s*.07,1.08,-1,.16,.14+a.r(0,.12),.3,{col:a.pick(c),tess:9})}else{let n=3.45,r=a.pick([[.45,.5,.52],[.3,.42,.4],[.55,.45,.38]]);for(let i=0;i<34;i++){let a=.13+n*i/34,o=n/34;e.quad(`steel`,[.44,a,-.22],[t-.88,0,0],[0,o*.5,.035],{col:r,tess:1.6}),e.quad(`steel`,[.44,a+o*.5,-.185],[t-.88,0,0],[0,o*.5,-.035],{col:r,tess:1.6})}a.chance(.7)&&o2(e,`bill`,a.r(1,t-1),1.7,-.16,.42),a.chance(.6)&&o2(e,`bill`,a.r(1,t-1),1.45,-.155,.36),e.box(`steel`,t/2,3.66,-.05,t-.8,.28,.36,{col:Z(r,.8)})}if(i.sign&&(e.box(`steel`,t/2,3.98,.34,t-.5,.98,.22,{col:[.35,.35,.36]}),o2(e,i.sign,t/2,3.98,.46,Math.min(t-.6,3.7),{lit:i.open?.9:.12}),e.lamp({p:[t/2,3.9,1.1],c:a.pick(s4),i:i.open?2.6:.7,r:.3,halo:0})),a.chance(.8)){let n=a.pick([[.16,.32,.24],[.52,.12,.1],[.14,.22,.4],[.6,.56,.44]]);e.quad(`tarp`,[.2,3.35,1.55],[t-.4,0,0],[0,.5,-1.4],{col:n,tess:.5}),e.quad(`tarp`,[.2,3.13,1.55],[t-.4,0,0],[0,.22,0],{col:Z(n,.8),tess:1});for(let n of[.3,t/2,t-.3])e.tube(`steel`,[[n,3.35,1.52],[n,3.4,.1]],.015,4)}let m=t/f;for(let r=0;r<n;r++){let i=o+r*s,c=r>5,h=[],g=p===1&&r<n-1,_=m*(p===2?.82:.62),v=p===2?1.55:1.35;for(let e=0;e<f;e++)h.push({x:m*(e+.5)-_/2,y:.95,w:_,h:v,d:.12,rev:`render`});e.at(0,i,g?.55:0,0,()=>{e.wall(l,t,s,h,{col:u,tess:c?1.6:.8}),g&&(e.quad(l,[0,0,0],[0,0,-.55].map(e=>e),[0,s,0],d),e.quad(l,[t,0,-.55],[0,0,.55],[0,s,0],d),r===0&&e.quad(l,[0,0,-.55],[t,0,0],[0,0,.55],{col:Z(u,.6)}));for(let t of h){let n=a.chance(.42)?a.r(.35,1.15):0;if(s2(e,t.x,t.y,-.11,t.w,t.h,n,a.pick(s4)),c)a.chance(.4)&&e.box(`steel`,t.x+.3,t.y-.35,.22,.7,.5,.42,{col:[.75,.75,.72],tess:9});else{let n=p===2?4:2;for(let r=0;r<=n;r++)e.box(`steel`,t.x+t.w*r/n,t.y+t.h/2,-.07,.045,t.h,.05,{faces:`ZxX`,tess:3,col:[.55,.6,.58]});if(e.box(`steel`,t.x+t.w/2,t.y+t.h*.66,-.07,t.w,.045,.05,{faces:`ZyY`,tess:3,col:[.55,.6,.58]}),e.box(`render`,t.x+t.w/2,t.y-.06,.06,t.w+.2,.1,.2,{col:Z(u,.8),faces:`ZYyxX`,tess:2}),a.chance(.34)&&p!==2){for(let n=0;n<=7;n++)e.tube(`steel`,[[t.x-.05+(t.w+.1)*n/7,t.y-.1,.26],[t.x-.05+(t.w+.1)*n/7,t.y+t.h+.1,.26]],.009,3,{col:[.4,.4,.4]});for(let n of[0,.5,1])e.tube(`steel`,[[t.x-.05,t.y-.1+(t.h+.2)*n,.02],[t.x-.05,t.y-.1+(t.h+.2)*n,.26],[t.x+t.w+.05,t.y-.1+(t.h+.2)*n,.26],[t.x+t.w+.05,t.y-.1+(t.h+.2)*n,.02]],.012,3,{col:[.4,.4,.4]})}a.chance(.6)&&l4(e,t.x+(a.chance(.5)?-.02:t.w-.62),t.y-.62,.02,a)}}}),e.box(`render`,t/2,i,g?.6:.05,t,.16,.14,{col:Z(u,.72),faces:`ZyY`,tess:1.6})}for(let n of[.16,t-.2,t*a.r(.4,.6)])e.tube(`steel`,[[n,o,.1],[n,6.1,.1],[n,c*.6,.1],[n,c,.1]],a.r(.035,.07),5,{col:[.5,.5,.46]});if(a.chance(.7)){let n=a.r(1,t-1),r=o+s*a.i(1,3);for(let t of[0,.5])e.tube(`timber`,[[n,r+.8+t*.1,.1],[n+.3+t,r+1,1.7]],.014,4,{col:[2,1.8,1.3]});for(let t=0;t<4;t++)e.quad(`cloth`,[n+.15+t*.06,r+.2,.5+t*.3],[.05,0,.26],[0,.66,0],{col:a.pick([[.8,.8,.8],[.3,.45,.6],[.7,.3,.3]]),tess:.4})}e.quad(l,[0,0,-9],[0,0,9],[0,c,0],{col:u,tess:3}),e.quad(l,[t,0,0],[0,0,-9],[0,c,0],{col:u,tess:3}),e.quad(`render`,[0,c,0],[t,0,0],[0,0,-9],{tess:4}),e.box(`render`,t/2,c+.45,-.1,t,.9,.2,{col:Z(u,.8),tess:2}),e.box(`render`,t*.3,c+1.4,-3,3,2.8,3,{col:Z(u,.8),tess:3}),e.lathe(`steel`,t*.75,c,-2.4,[[.9,0],[.9,1.8],[.001,2]],10),e.solid(t/2,-4.5,t,9.1+(i.open?-5.4:0)),i.open&&e.solid(t/2,-.9,t-1,.9)}function l4(e,t,n,r,i){let a=i.r(.75,1.05);e.box(`steel`,t+.32,n+.22,r+.24,.64,.46,.46,{col:[a,a,a*.96],tess:9,faces:`ZxXYy`}),e.lathe(`steel`,t+.24,n+.22,r+.475,[[.001,0],[.17,.001]],12,{col:[.12,.12,.12]});for(let i=0;i<4;i++)e.box(`steel`,t+.24,n+.08+i*.09,r+.48,.36,.012,.012,{col:[a,a,a],tess:9,faces:`ZY`});for(let i of[.08,.56])e.box(`steel`,t+i,n-.04,r+.24,.04,.05,.5,{tess:9,col:[.3,.2,.15]})}function u4(e,t,n,r,i,a,o,s=1){let{s:c,ar:l}=a2(n),u=a*l,d=6.1*t,f=d-t*(o+u/2);e.box(`dark`,f,i,r,u+.08,a+.08,.15,{col:[.4,.4,.42],tess:3});for(let t of[0,1])e.at(f,0,r+(t?-.085:.085),t?Math.PI:0,()=>o2(e,n,0,i,0,u,{bake:0,k:s}));for(let n of[a*.32,-a*.32])e.tube(`steel`,[[d,i+n,r],[f+t*u/2,i+n,r]],.035,5,{col:[.4,.35,.3]});e.cable(`steel`,[d,i+a*.5+1.4,r],[f,i+a/2,r],0,.01,2),e.cable(`steel`,[d,i+a*.5+1,r-.9],[f-t*u*.3,i+a/2,r],0,.01,2);let p=c.glow,m=a>3.4?2:1;for(let t=0;t<m;t++)for(let n of[1,-1])e.lamp({p:[f,i+(m>1?(t-.5)*a*.5:0),r+n*.75],c:p,i:6.4*s*Math.min(2.2,u*a*.3)/m,r:.45,halo:t||n<0?0:a*.62})}function d4(e,t,n,r,i=!0){let a=(e,t,n,r,i=6)=>Q(0,(n+r)/2,e,t,(r-n)/2,20,i),o={col:t};e.loft(`carpaint`,[a(-2.34,.7,.42,.74,4),a(-2.3,.8,.34,.9),a(-2.1,.84,.28,.97),a(-1.2,.85,.26,.99),a(0,.855,.25,.97),a(1,.85,.26,.95),a(1.9,.83,.28,.9),a(2.22,.79,.32,.82),a(2.3,.7,.38,.72,4)],{...o,caps:!0}),e.loft(`window`,[a(-1.62,.64,.92,.96,5),a(-1.18,.67,.92,1.38,5),a(-.9,.69,.92,1.41,5),a(.45,.69,.92,1.41,5),a(.72,.67,.92,1.36,5),a(1.22,.64,.92,.95,5)],{col:[.5,.7,.8],a:0}),e.loft(`carpaint`,[a(-1.22,.6,1.34,1.38,4),a(-1,.68,1.33,1.45,4),a(.3,.69,1.33,1.46,4),a(.62,.66,1.33,1.4,4)],{col:n,caps:!0});for(let t of[-1,1]){e.tube(`carpaint`,[[t*.67,.95,-1.6],[t*.66,1.36,-1.12]],.035,6,o),e.tube(`carpaint`,[[t*.7,.95,-.28],[t*.685,1.38,-.25]],.035,6,o),e.tube(`carpaint`,[[t*.67,.95,1.2],[t*.66,1.36,.66]],.032,6,o),e.box(`steel`,t*.862,.62,0,.012,.05,3.9,{tess:2,col:[.8,.8,.8]}),e.box(`carpaint`,t*.82,.99,.92,.16,.12,.1,o);for(let n of[-.75,.35])e.box(`steel`,t*.86,.86,n-.3,.015,.03,.16,{col:[.8,.8,.8],tess:9});w2(e,t*.74,.31,1.42,.31,.19),w2(e,t*.74,.31,-1.42,.31,.19)}e.box(`steel`,0,.4,2.28,1.62,.16,.12,{col:[.7,.7,.7]}),e.box(`steel`,0,.42,-2.33,1.62,.16,.12,{col:[.7,.7,.7]}),e.box(`dark`,0,.64,2.285,.84,.15,.05);for(let t of[-1,1])e.box(`bulb`,t*.6,.66,2.285,.3,.15,.05,{col:r?[7,6.4,5]:[.4,.4,.4],tess:9}),e.box(`bulb`,t*.62,.72,-2.325,.3,.15,.04,{col:r?[5,.14,.08]:[3,.1,.06],tess:9}),e.box(`bulb`,t*.62,.6,-2.33,.3,.06,.03,{col:[2.2,1,.1],tess:9}),r&&(e.lamp({p:[t*.6,.66,2.55],c:[1,.92,.74],i:7,r:.1,halo:1.2,bake:!1}),e.lamp({p:[t*.6,.6,5],c:[1,.92,.74],i:4,r:.3,halo:0})),e.lamp({p:[t*.62,.7,-2.5],c:[1,.07,.04],i:5,r:.1,halo:.55,bake:!1}),e.lamp({p:[t*.4,.45,-3.5],c:[1,.07,.04],i:1.4,r:.2,halo:0});i&&(e.box(`plastic`,0,1.56,-.2,.56,.17,.14,{col:[.95,.9,.7]}),o2(e,`taxi`,0,1.56,-.125,.54,{lit:2.6,h:.165}),e.at(0,0,-.275,Math.PI,()=>o2(e,`taxi`,0,1.56,0,.54,{lit:2.6,h:.165})),e.lamp({p:[0,1.75,-.2],c:[1,.85,.5],i:.5,r:.1,halo:.6})),e.solid(0,0,1.75,4.7)}function f4(e){let t=[.88,.84,.66],n=(e,t,n,r)=>Q(0,(n+r)/2,e,t,(r-n)/2,24,8);e.loft(`carpaint`,[n(-3.4,.92,.5,2.3),n(-3.3,1,.35,2.5),n(0,1.02,.32,2.55),n(2.6,1.02,.32,2.55),n(3.2,.99,.34,2.42),n(3.38,.92,.4,1.6)],{col:t,caps:!0}),e.loft(`carpaint`,[n(-3.36,.96,2.3,2.52),n(-3.2,1.025,2.28,2.62),n(2.7,1.025,2.28,2.62),n(3.22,.95,2.28,2.5)],{col:[.72,.05,.04],caps:!0});for(let t of[-1,1]){for(let n=0;n<5;n++)e.at(t*1.035,0,0,t*Math.PI/2,()=>s2(e,-2.9+n*1.12,1.3,0,1,.85,.5,[.8,1,.92]));w2(e,t*.86,.4,2,.4,.22),w2(e,t*.86,.4,-2,.4,.22),e.box(`bulb`,t*.72,.78,3.42,.26,.2,.06,{col:[7,6.4,5],tess:9}),e.lamp({p:[t*.72,.8,3.7],c:[1,.92,.74],i:8,r:.1,halo:1.5,bake:!1}),e.lamp({p:[t*.72,.7,6.2],c:[1,.92,.74],i:4.5,r:.3,halo:0})}e.quad(`window`,[-.86,1.4,3.445],[1.72,0,0],[0,.88,-.19],{a:.3,col:[.8,1,.9],uv:[0,0,1.7,.9]}),e.box(`bulb`,0,2.42,3.24,1,.2,.06,{col:[5,.5,.2],tess:9}),e.box(`steel`,0,.48,3.42,1.9,.2,.1,{col:[.3,.3,.3]}),e.solid(0,0,2.1,7)}function p4(e,t,n){let r=new cy(n),i=1.7,a=r.pick([[[.62,.06,.05],[.84,.82,.76]],[[.08,.2,.5],[.84,.82,.76]],[[.05,.34,.2],[.84,.8,.6]]]);for(let[n,r]of[[0,0],[t,0],[0,-1.7],[t,-1.7]])e.tube(`steel`,[[n,.1,r],[n,2.45,r]],.022,5);let o=Math.round(t/.3);for(let n=0;n<o;n++){let r=-.15+(t+.3)*n/o,i=(t+.3)/o;e.quad(`tarp`,[r,2.36,.45],[i,0,0],[0,.34,-1.3],{col:a[n%2],tess:.5}),e.quad(`tarp`,[r,2.7,-.85],[i,0,0],[0,-.26,-1.1],{col:a[n%2],tess:.5}),e.quad(`tarp`,[r,2.16,.45],[i,0,0],[0,.2,0],{col:Z(a[n%2],.9),tess:1})}e.box(`timber`,t/2,.86,-.75,t,.06,i*.8,{col:[1.8,1.4,1]}),e.quad(`tarp`,[0,.12,.05],[t,0,0],[0,.72,0],{col:Z(a[0],.7),tess:.4});let s=[[.52,.12,.07],[.62,.4,.08],[.14,.3,.15],[.09,.18,.36],[.62,.58,.5],[.42,.13,.26],[.08,.28,.3],[.26,.18,.1]];for(let n=0;n<4;n++)for(let i=0;i<t/.21;i++){let t=r.r(.05,.2);e.box(`plastic`,.12+i*.21,.9+t/2+n*.05,-.12-n*.3,.17,t,.22,{col:Z(r.pick(s),r.r(.5,1.1)),tess:9,faces:`ZYxX`})}for(let n=0;n<t/.28;n++)r.chance(.8)&&e.quad(`cloth`,[.1+n*.28,1.55-r.r(0,.3),-1.64],[.24,0,0],[0,.72,0],{col:r.pick(s),tess:.4});e.cable(`steel`,[0,2.3,0],[t,2.3,0],.1,.008,8);for(let n=0;n<Math.round(t/.75);n++){let t=.35+n*.75;e.lathe(`bulb`,t,2.07,-.02,[[.001,-.06],[.05,-.02],[.045,.04],[.02,.08]],8,{col:[9,5.4,2.2]}),e.lamp({p:[t,2.05,-.02],c:[1,.6,.24],i:1.5,r:.06,halo:.7})}e.solid(t/2,-.85,t,i)}var m4=[[.62,.1,.06],[.8,.5,.1],[.12,.3,.2],[.13,.25,.42],[.7,.3,.1],[.46,.16,.14],[.72,.62,.4],[.24,.34,.36]],h4=(e,t)=>.5+.5*Math.sin(e*.31+1.3*Math.sin(t*.17+.6))*Math.cos(t*.23+Math.sin(e*.19));function g4(e,t){let n=Math.abs(e),r=Math.exp(-(((n-4.7)/.75)**2))*(.42+.25*h4(e*2,t*2)),i=-.1*Math.exp(-((e/3.4)**6)),a=-.035*Math.exp(-(((n-1.05)/.22)**2)),o=n>5.2?Math.min(1,(n-5.2)/3)*(.18+.32*h4(e,t)):0;return r+i+a+o+.025*Math.sin(e*2.3+t*1.7)*Math.sin(t*2.9)}var _4=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},v4=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(_4(n,r)*(1-o)+_4(n+1,r)*o)*(1-s)+(_4(n,r+1)*(1-o)+_4(n+1,r+1)*o)*s},y4=(e,t)=>{let n=e<0?-1:1,r=74+16*Math.sin(t*.011+n)+9*Math.sin(t*.037+2*n),i=Math.max(0,(Math.abs(e)-r)/210),a=(330+30*Math.sin(t*.008+n*2))*(1-Math.exp(-((i*1.75)**1.35))),o=(1-Math.abs(Math.sin(t*.021+2.4*v4(t*.013,n*5)+n)))**2.2;a-=o*70*Math.exp(-(((i-.42)/.34)**2));let s=Math.max(0,(-t-420)/420);a=Math.max(a,300*(1-Math.exp(-((s*1.6)**1.8)))*(1-.35*Math.exp(-((e/60)**2))));let c=Math.min(1,i*6+s*6);return a+=((v4(e*.012+9,t*.012)-.5)*46+(v4(e*.035,t*.035+4)-.5)*20+(v4(e*.09,t*.09)-.5)*8)*c};function b4(e,t){let n=new cy(t.seed),r=t.w,i=5.1,a=i+r*.56,o={col:t.col},s=[{x:r*.5-.5,y:3.35,w:1,h:1.25,d:.1}];t.porch?s.push({x:r-1.75,y:.08,w:1,h:2.1,d:.1},{x:.8,y:.95,w:1.45,h:1.2,d:.1}):s.push({x:r-2.35,y:.95,w:1.45,h:1.2,d:.1},{x:.8,y:.95,w:1.45,h:1.2,d:.1}),e.at(0,.85,0,0,()=>{e.wall(`clad`,r,i,s,o);let c=[.86,.86,.82];for(let n=0;n<8;n++){let s=r*n/8,c=r*(n+1)/8,l=i+(a-i)*(1-Math.abs(s/r*2-1)),u=i+(a-i)*(1-Math.abs(c/r*2-1));for(let[n,r]of[[0,1],[-t.d,-1]]){let t=[s,i,n],a=[c,i,n],d=[c,u,n],f=[s,l,n];e.tris(`clad`,r>0?[t,a,d,t,d,f]:[t,d,a,t,f,d],o)}}e.quad(`clad`,[0,0,-t.d],[0,0,t.d],[0,i,0],{...o,tess:.8}),e.quad(`clad`,[r,0,0],[0,0,-t.d],[0,i,0],{...o,tess:.8}),e.quad(`clad`,[r,0,-t.d],[-r,0,0],[0,i,0],{...o,tess:2});for(let r of s){let i=r.y<.5;if(u2(e,r.x,r.y,r.w,r.h,.12,.05,!i,`hull`),i)e.quad(`hull`,[r.x,r.y,-.08],[r.w,0,0],[0,r.h,0],{col:[.8,.78,.7]}),s2(e,r.x+.22,r.y+1.15,-.07,.56,.65,1,[1,.66,.34]);else{s2(e,r.x,r.y,-.09,r.w,r.h,n.chance(t.lit)?n.r(.7,1.35):.06,n.pick([[1,.6,.27],[1,.68,.38],[1,.54,.22]]));for(let t of[0,.5,1])e.box(`hull`,r.x+r.w*t,r.y+r.h/2,-.06,.05,r.h,.04,{col:c,tess:9});e.box(`hull`,r.x+r.w/2,r.y+r.h*.5,-.06,r.w,.04,.04,{col:c,tess:9}),e.box(`snowcap`,r.x+r.w/2,r.y+.035,.07,r.w+.2,.07,.15,{tess:.5})}}for(let i of[-1,1])for(let a=0;a<3;a++){let o=-1.4-a*(t.d-2.4)/2.2;e.at(i<0?0:r,0,o,i*Math.PI/2,()=>{s2(e,-.6,1,.012,1.2,1.15,n.chance(t.lit)?n.r(.7,1.3):.06,[1,.6,.28]),u2(e,-.6,1,1.2,1.15,.11,.05,!0,`hull`),e.box(`hull`,0,1.57,.03,.05,1.15,.04,{col:c,tess:9})})}for(let t of[.06,r-.06])e.box(`hull`,t,i/2,.02,.14,i,.06,{col:c,tess:1.5});e.box(`hull`,r/2,.06,.02,r,.14,.06,{col:c,tess:1.5}),Math.hypot(r/2+.5,(a-i)*(r/2+.5)/(r/2));let l=Math.atan2(a-i,r/2);for(let n of[-1,1]){let o=r/2+n*(r/2+.5),s=i-(a-i)*.5/(r/2),u=(e,t,i)=>{let c=o+(r/2-o)*e,u=s+(a-s)*e;return[c+n*Math.sin(l)*t*1,u+Math.cos(l)*t,i]};for(let t of[.38])e.tris(`hull`,n<0?[u(0,-.02,t),u(1,-.02,t),u(1,.22,t),u(0,-.02,t),u(1,.22,t),u(0,.22,t)]:[u(0,-.02,t),u(1,.22,t),u(1,-.02,t),u(0,-.02,t),u(0,.22,t),u(1,.22,t)],{col:c});{let r=[],i=[[-.02,.02],[-.055,.14],[-.05,.3],[0,.42],[.06,.46],[.2,.47],[.4,.46],[.6,.47],[.8,.46],[1,.45]];for(let e=0;e<=12;e++){let n=.46-(t.d+.9)*e/12,a=Math.min(1,Math.min(e,12-e)*.8+.45);r.push(i.map(([r,i])=>u(r,i*a*(1+.12*Math.sin(e*1.3+r*5+t.seed)),n)))}e.loft(`snowcap`,r,{open:!0,flip:n>0});let a=r[0],o=[];for(let e=0;e<a.length-1;e++){let t=u(i[e][0],0,.46),r=u(i[e+1][0],0,.46);if(n>0?o.push(t,a[e+1],r,t,a[e],a[e+1]):o.push(t,r,a[e+1],t,a[e+1],a[e]),e===a.length-2){let e=o.length;for(let t=0;t<e;t+=3)o.push(o[t],o[t+2],o[t+1])}}e.tris(`snowcap`,o,{})}e.quad(`timber`,n<0?u(0,-.03,.4):u(0,-.03,-t.d-.4),[0,0,n<0?-t.d-.8:t.d+.8],[r/2-o,a-s,0],{tess:1.5})}e.box(`panel`,r*.3,a-.5,-t.d*.5,.5,1.8,.5,{col:[2,2,2]}),e.box(`snowcap`,r*.3,a+.5,-t.d*.5,.62,.22,.62),t.clock&&(e.lathe(`brushed`,r*.5,2.62,.05,[[.001,0],[.001,.001]],3),e.box(`hull`,r/2,2.66,.06,.86,.86,.1,{col:[.12,.12,.13]}),o2(e,`clockN`,r/2,2.66,.125,.78,{lit:2.2}),e.lamp({p:[r/2,2.7,.8],c:[1,.9,.75],i:1.6,r:.2,halo:.5}))});for(let n=0;n<4;n++)for(let i=0;i<4;i++)e.lathe(`timber`,.35+(r-.7)*n/3,-.5,-.35-(t.d-.7)*i/3,[[.13,0],[.12,1.35]],7);for(let n of[-.35,-t.d/2,-t.d+.35])e.box(`timber`,r/2,.73,n,r-.2,.2,.16,{tess:2});if(t.porch){let n=r-1.25;e.box(`timber`,n,.83,.75,1.7,.1,1.5,{col:[1.4,1.3,1.2]}),e.box(`snowcap`,n+.55,.9199999999999999,.8,.5,.1,1.3,{tess:.4});for(let t=0;t<4;t++)e.box(`timber`,n,.63-t*.2,1.62+t*.26,1.3,.06,.28,{col:[1.4,1.3,1.2]});for(let[t,r]of[[n-.8,1.45],[n+.8,1.45],[n+.8,.05]])e.box(`timber`,t,1.35,r,.07,1.05,.07);if(e.box(`timber`,n+.8,1.85,.75,.07,.07,1.5),e.lathe(`bulb`,n-.85,3.1,.16,[[.05,-.09],[.075,0],[.05,.09]],8,{col:[8,4.6,2]}),e.lamp({p:[n-.85,3.0500000000000003,.45],c:[1,.62,.28],i:4.2,r:.1,halo:.9}),t.shoes){e.at(n+1.08,2.3,.03,0,()=>o2(e,`sko`,0,0,.01,.52));for(let t=0;t<3;t++)for(let r of[0,.13]){let i=n-.5+t*.36+r;e.loft(`leather`,[Q(i,.95,.3,.045,.05),Q(i,.95,.4,.05,.055),Q(i,.9349999999999999,.52,.05,.04),Q(i,.9249999999999999,.58,.03,.025)],{caps:!0,col:[3,2.2,1.6]}),e.lathe(`leather`,i,.95,.34,[[.05,0],[.052,.22],[.058,.26]],9,{col:[2.4,1.9,1.5]})}}e.solid(n,.8,1.8,1.7)}e.solid(r/2,-t.d/2,r+.1,t.d+.1)}function x4(e,t,n){let r={tess:1.5};for(let n of[-1.5,1.5])for(let r of[-1,1])e.tube(`timber`,[[r*2.5,-.5,n*1.25],[r*.75,t,n*.6]],.15,7);for(let n of[-1,1])e.tube(`timber`,[[n*1.9,t*.3,-1.7],[n*1.9,t*.3,1.7]],.1,6),e.tube(`timber`,[[n*2.4,.1,-1.85],[n*1.5,t*.55,1.3]],.08,6),e.tube(`timber`,[[n*2.4,.1,1.85],[n*1.5,t*.55,-1.3]],.08,6),e.tube(`timber`,[[n*1.25,t*.66,-1.2],[n*1.25,t*.66,1.2]],.1,6);for(let n of[-1,1])e.tube(`timber`,[[-2.1,t*.22,n*1.7],[2.1,t*.22,n*1.7]],.11,6),e.tube(`timber`,[[-1.5,t*.58,n*1.25],[1.5,t*.58,n*1.25]],.1,6),e.tube(`timber`,[[-2.1,t*.22,n*1.7],[1.5,t*.58,n*1.25]],.07,5);e.box(`timber`,0,t+.1,0,4.4,.3,.4,r),e.box(`timber`,0,t+.1,.8,3.4,.22,.24,r),e.box(`timber`,0,t+.1,-.8,3.4,.22,.24,r),e.box(`snowcap`,0,t+.34,0,4.3,.2,.42,{tess:.5});for(let n of[-1.9,1.9])e.lathe(`steel`,n,t+.5,0,[[.001,-.05],[.28,-.05],[.28,.05],[.001,.05]],12,{col:[.4,.3,.25]});for(let t of[-1.6,1.6])for(let n of[-1,1])e.lathe(`snowcap`,n*2.45,-.15,t*1.2,[[.75,0],[.55,.22],[.25,.36],[.001,.4]],10);n&&e.at(2.24,0,0,Math.PI/2,()=>{e.box(`timber`,0,2.15,0,3.6,.14,.1),e.box(`timber`,0,1.75,.03,1.7,.62,.05),o2(e,`taubane`,0,1.75,.07,1.55)}),e.solid(0,0,5,3.6)}function S4(e,t){let n={col:t};e.loft(`carpaint`,[Q(0,.62,-.35,.24,.16),Q(0,.66,.05,.31,.22),Q(0,.66,.45,.36,.25),Q(0,.56,.85,.33,.2),Q(0,.46,1.18,.2,.11),Q(0,.43,1.28,.08,.05)],{...n,caps:!0}),e.loft(`leather`,[Q(0,.7,-1.25,.13,.1),Q(0,.74,-1,.19,.14),Q(0,.76,-.5,.19,.13),Q(0,.8,-.2,.15,.1)],{caps:!0,col:[1.6,1.6,1.7]}),e.loft(`rubber`,[Q(0,.27,-1.5,.19,.15),Q(0,.24,-1.3,.21,.24),Q(0,.24,0,.21,.24),Q(0,.3,.35,.19,.15)],{caps:!0}),e.box(`dark`,0,.5,-.95,.46,.14,1);for(let t of[-1,1])e.tube(`steel`,[[t*.3,.45,.7],[t*.46,.16,.85]],.03,6),e.loft(`hull`,[Q(t*.47,.1,.3,.07,.02),Q(t*.47,.07,.6,.075,.025),Q(t*.47,.07,1.15,.07,.025),Q(t*.47,.16,1.42,.05,.02),Q(t*.47,.3,1.52,.035,.015)],{caps:!0,col:[.05,.05,.05]}),e.box(`bulb`,t*.15,.62,1.045,.15,.08,.03,{col:[.6,.6,.6],tess:9});e.quad(`window`,[-.24,.86,.52],[.48,0,0],[0,.3,-.2],{a:0}),e.tube(`steel`,[[-.32,1,.02],[0,.94,.16],[.32,1,.02]],.015,6),e.box(`bulb`,0,.62,-1.46,.34,.05,.02,{col:[.6,.02,.01],tess:9}),e.box(`dark`,0,.52,-1.485,.44,.16,.02);for(let[t,n,r]of[[0,.3,.5],[0,-.7,.3],[.1,.75,.32]])e.lathe(`snowcap`,t,n>0?.8:.86,n,[[r*.55,0],[r*.4,.05],[.001,.08]],9);e.solid(0,-.1,.9,2.8)}var C4=[.12,.72,1],w4=[1,.6,.28],T4=(e,t,n,r,i,a,o,s,c=1.5,l=0)=>{e.at(t,n,r,0,()=>{e.box(`dark`,0,a/2,-.03,i+.05,a+.05,.05,{col:[1.2,1.2,1.3]}),e.quad(`screen`,[-i/2,0,.002],[i,0,0],[0,a,l],{col:[o,s,c],uv:[0,0,1,1],tess:9})})};function E4(e,t,n){let r=2.3;e.box(`desk`,0,.74,0,r,.05,.85,{tess:.5}),e.box(`dark`,0,.7,.4,r,.03,.05);for(let t of[-1,1])e.box(`dark`,t*(r/2-.04),.36,0,.05,.72,.75);e.box(`dark`,0,.45,-.36,2.1999999999999997,.5,.03),e.box(`bulb`,0,.705,-.4,2.0999999999999996,.012,.012,{col:Z(C4,2.2),tess:9}),e.lamp({p:[0,.6,-.55],c:C4,i:.28,r:.3,halo:0});for(let[r,i]of(n===3?[-.76,0,.76]:[-.42,.42]).entries())e.at(i,.92,-.2+Math.abs(i)*.16,-i*.42,()=>{T4(e,0,0,0,.72,.42,t.i(0,4),t.next(),1.35),e.box(`dark`,0,-.08,-.05,.05,.2,.04),e.lathe(`dark`,0,-.155,-.03,[[.12,0],[.12,.012],[.001,.013]],14)}),r===0&&e.lamp({p:[i,1.15,.25],c:[.25,.72,1],i:.55,r:.25,halo:0});e.box(`plastic`,-.1,.775,.22,.46,.018,.15,{col:[.06,.06,.07]});for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(`plastic`,-.31+n*.034,.788,.165+t*.034,.028,.009,.028,{col:[.12,.12,.13],tess:9,faces:`ZYxX`});e.loft(`plastic`,[Q(.24,.785,.17,.025,.012),Q(.24,.788,.22,.032,.016),Q(.24,.784,.275,.024,.01)],{caps:!0,col:[.08,.08,.09]}),e.lathe(`plastic`,t.r(.6,.9),.766,.15,[[.036,0],[.04,.09],[.036,.092],[.034,.01],[.001,.012]],12,{col:t.pick([[.7,.68,.62],[.12,.22,.3],[.45,.1,.08]])});for(let n=0;n<3;n++)e.at(-.85+t.r(-.1,.15),.767+n*.003,.12+t.r(-.06,.06),t.r(-.5,.5),()=>e.quad(`paper`,[-.105,0,.148],[.21,0,0],[0,0,-.297],{tess:9}));e.at(t.r(-.3,.3),0,.95,Math.PI+t.r(-.5,.5),()=>e3(e)),e.solid(0,.05,r,1)}function e3(e){for(let t=0;t<5;t++){let n=t/5*6.283;e.tube(`dark`,[[0,.1,0],[Math.sin(n)*.28,.07,Math.cos(n)*.28]],.022,5),e.lathe(`rubber`,Math.sin(n)*.28,0,Math.cos(n)*.28,[[.02,0],[.032,.03],[.02,.06]],7)}e.lathe(`brushed`,0,.1,0,[[.03,0],[.025,.33]],8),e.loft(`leather`,[Q(0,.47,-.24,.18,.04),Q(0,.48,-.12,.24,.055),Q(0,.48,.12,.245,.055),Q(0,.465,.25,.2,.045)],{caps:!0});let t=(e,t,n)=>Q(0,0,0,t,.045).map(t=>[t[0],e,n+t[1]-t[0]**2*-.5]).reverse();e.loft(`leather`,[t(.58,.17,-.25),t(.7,.22,-.27),t(.95,.22,-.31),t(1.12,.17,-.35)],{caps:!0});for(let t of[-1,1])e.tube(`dark`,[[t*.22,.46,-.1],[t*.3,.52,-.08],[t*.3,.66,-.05]],.016,5),e.box(`leather`,t*.3,.67,.02,.06,.03,.25)}var t3={hq:function(){let e=new my,t=new cy(7),n=11.5,r=n*Math.cos(Math.PI/16),i=2*n*Math.sin(Math.PI/16),a=5.4;e.quad(`hqfloor`,[-13,0,13],[26,0,0],[0,0,-26],{tess:.55});for(let t=0;t<16;t++){let n=t/16*Math.PI*2,o=n>Math.PI?n-2*Math.PI:n,s=Math.abs(o)<1.3;e.at(Math.sin(n)*r,0,-Math.cos(n)*r,-n,()=>{let n=-i/2;if(s){e.box(`panel`,0,.22,.05,i,.44,.5,{}),e.box(`brushed`,0,.455,.12,i,.03,.62,{}),e.box(`bulb`,0,.03,.315,i*.96,.02,.02,{col:Z(C4,1.6),tess:9}),e.box(`panel`,0,4.95,.05,i,.9,.5,{});for(let t of[n,n+i/3,n+i*2/3,n+i])e.box(`dark`,t,a/2,.02,t===n||t===n+i?.3:.07,a,t===n||t===n+i?.42:.12,{tess:1,col:[1.3,1.3,1.4]});e.box(`dark`,0,3.3,.02,i,.06,.1,{col:[1.3,1.3,1.4]}),t%2==0&&e.lamp({p:[0,.25,.9],c:C4,i:.5,r:.4,halo:0})}else{e.quad(`panel`,[n,0,0],[i,0,0],[0,a,0],{tess:.7});for(let t=0;t<3;t++)e.box(`panel`,n+i*(t+.5)/3,1.05,.04,i/3-.06,1.9,.08,{tess:.8,col:[1.15,1.15,1.15]}),e.box(`panel`,n+i*(t+.5)/3,3.7,.04,i/3-.06,2.9,.08,{tess:.8,col:[.9,.9,.9]});e.box(`dark`,0,2.1,.05,i,.12,.12);for(let t of[n+.07,n+i-.07])e.box(`bulb`,t,2.7,.12,.025,4.6,.025,{col:Z(C4,1.8),tess:9});e.lamp({p:[n+.1,2.6,.5],c:C4,i:.55,r:.5,halo:0})}})}e.quad(`dark`,[-13,a,-13],[26,0,0],[0,0,26],{tess:1.2,col:[.9,.9,1]});for(let[t,n,r,i]of[[4.4,[.75,.88,1],3,.16],[8.2,[1,.8,.58],1.6,.1]]){let a=(e,t)=>Array.from({length:56},(n,r)=>{let i=-r/56*6.2832;return[Math.sin(i)*e,t,Math.cos(i)*e]});e.loft(`bulb`,[a(t-i,5.180000000000001),a(t+i,5.180000000000001)],{col:Z(n,r)}),e.loft(`dark`,[a(t-i-.12,5.380000000000001),a(t-i-.1,5.16),a(t-i,5.16)],{col:[1.4,1.4,1.5]}),e.loft(`dark`,[a(t+i,5.16),a(t+i+.1,5.16),a(t+i+.12,5.380000000000001)],{col:[1.4,1.4,1.5]});for(let r=0;r<12;r++){let i=r/12*6.2832;e.lamp({p:[Math.sin(i)*t,5,Math.cos(i)*t],c:n,i:t<6?.95:.55,r:.25,halo:0})}}for(let t=0;t<8;t++){let n=(t+.5)/8*6.2832;e.at(0,0,0,n,()=>e.box(`dark`,0,5.24,-7.6,.3,.34,6.2,{tess:1,col:[1.3,1.3,1.4]}))}let o=(e,t,n=64)=>Array.from({length:n},(r,i)=>{let a=i/n*6.2832;return[Math.sin(a)*e,t,Math.cos(a)*e]}),s=(t,n,r)=>e.lathe(n,0,0,0,t,64,r?{col:r}:{});s([[3.1,0],[3.1,.16],[2.98,.19],[2.45,.19]],`panel`,[1.5,1.5,1.6]),s([[2.45,.19],[2.45,.36],[2.34,.39],[1.72,.39]],`panel`,[1.2,1.2,1.3]),s([[1.62,.39],[1.45,.78],[1.4,.92],[1.32,.95],[.001,.95]],`dark`,[1.6,1.6,1.7]);for(let[t,n,r]of[[3.115,.08,3.2],[2.465,.275,3.2],[1.43,.87,4.5]])e.loft(`bulb`,[o(t+.006,n-.012),o(t+.006,n+.012)],{col:Z(C4,r)});e.loft(`bulb`,[o(1.12,.962),o(1.02,.962)],{col:Z(C4,6)});for(let t=0;t<12;t++){let n=t/12*6.2832;e.lamp({p:[Math.sin(n)*3.4,.16,Math.cos(n)*3.4],c:C4,i:.22,r:.2,halo:0})}e.lamp({p:[0,2.35,0],c:[.16,.62,1],i:8.5,r:1.1,halo:4.6});for(let t=0;t<24;t++)e.at(0,0,0,t/24*6.2832,()=>e.box(`brushed`,0,.6,1.56,.05,.36,.03,{tess:9}));for(let[n,r]of[[-1.12,3],[-1.62,2],[1.12,3],[.66,2],[-.66,2]])e.at(Math.sin(n)*6.9,0,-Math.cos(n)*6.9,-n+Math.PI+0,()=>e.at(0,0,0,Math.PI,()=>E4(e,t,r)));e.at(-9.3,0,2.2,Math.PI/2-.12,()=>{e.box(`desk`,0,.42,0,2.7,.84,.8,{tess:.6}),e.box(`dark`,0,1.42,-.22,2.6,1.12,.42,{col:[1.8,1.7,1.6]}),e.box(`brushed`,0,.86,.05,2.7,.04,.86);for(let t=0;t<3;t++){let n=-.86+t*.86;if(e.box(`panel`,n,1.42,0,.8,1.02,.03,{col:[1.6,1.55,1.5]}),t<2){for(let t of[-.19,.19])e.at(n+t,1.68,.03,0,()=>{let t=[Q(0,0,0,.16,.16,28,2),Q(0,0,.035,.16,.16,28,2),Q(0,0,.035,.05,.05,28,2),Q(0,0,.05,.045,.045,28,2),Q(0,0,.055,.001,.001,28,2)];e.loft(`brushed`,t,{col:[.9,.8,.7]})});e.tube(`leather`,[[n-.19,1.52,.05],[n,1.42,.06],[n+.19,1.52,.05]],.006,4,{col:[3,2,1.4]});for(let t=0;t<4;t++)e.lathe2disc(n-.27+t*.18,1.28,.025,.035,1,[.6,.5,.4]);e.box(`bulb`,n,1.12,.02,.5,.06,.02,{col:[2.2,1.1,.3],tess:9})}else e.quad(`screen`,[n-.34,1.42,.02],[.68,0,0],[0,.42,0],{col:[0,.4,1.6],uv:[0,0,1,1],tess:9}),e.quad(`screen`,[n-.34,1,.02],[.68,0,0],[0,.34,0],{col:[4,.7,1.3],uv:[0,0,1,1],tess:9})}e.lathe(`brushed`,.9,.88,.28,[[.1,0],[.1,.05],[.09,.06],[.001,.06]],24);for(let t=0;t<8;t++)e.lathe(`plastic`,-1.1+t*.2,.88,.3,[[.022,0],[.02,.035],[.001,.036]],10,{col:t%3?[.1,.1,.1]:[.55,.12,.05]});e.tube(`dark`,[[-.2,.88,.2],[-.25,1.1,.3],[-.15,1.22,.42]],.012,6),e.lathe(`brushed`,-.15,1.18,.42,[[.03,0],[.035,.09],[.001,.11]],10),e.lamp({p:[-.4,1.4,.7],c:w4,i:1.5,r:.2,halo:0}),e.lamp({p:[.8,1.4,.7],c:C4,i:.7,r:.2,halo:0}),e.solid(0,0,2.8,1.1)}),e.at(-5.6,0,9.35,Math.PI-.54,()=>{e.box(`desk`,0,2,.05,3.7,2.2,.08,{col:[1.4,1.3,1.2]}),e.quad(`cork`,[-1.78,.98,.095],[3.56,0,0],[0,2.04,0],{tess:.3});let n=[];for(let r=0;r<15;r++){let i=-1.5+r%5*.74+t.r(-.1,.1),a=1.32+Math.floor(r/5)*.62+t.r(-.08,.08),o=t.r(-.14,.14),s=t.r(.24,.36),c=s*t.pick([.75,1.2,.8]);n.push([i,a+c*.42]);let l=Math.cos(o),u=Math.sin(o);if(e.quad(`paper`,[i-s/2*l,a-c/2,.11+r*6e-4],[s*l,s*u,0],[-c*u,c*l,0],{tess:9,col:t.pick([[1,1,1],[.9,.86,.74],[.62,.66,.7]])}),r%2==0){let n=t.pick([[.36,.22,.12],[.12,.22,.32],[.3,.32,.28],[.44,.3,.16]]);e.quad(`hull`,[i-s*.43*l,a-c*.34,.112+r*6e-4],[s*.86*l,s*.86*u,0],[-c*.74*u,c*.74*l,0],{tess:9,col:n})}e.lathe(`plastic`,i,a+c*.42,.118,[[.012,0],[.012,.001]],6,{col:[.7,.05,.04]}),e.box(`plastic`,i,a+c*.42,.125,.02,.02,.02,{col:[.75,.05,.04],tess:9})}for(let[t,r]of[[0,6],[6,12],[6,8],[8,14],[1,8],[3,8],[12,13],[5,6]])e.tube(`plastic`,[[...n[t],.13],[...n[r],.13]],.0035,3,{col:[.62,.03,.02]});for(let t of[-1.1,0,1.1])e.tube(`dark`,[[t,3.15,.1],[t,3.35,.45]],.015,5),e.lathe(`dark`,t,3.24,.5,[[.09,0],[.05,.12],[.02,.16]],10,{col:[2,2,2]}),e.lathe(`bulb`,t,3.235,.5,[[.06,0],[.001,.001]].reverse(),10,{col:[7,4.6,2.4]}),e.lamp({p:[t,3.1,.62],c:w4,i:1.9,r:.08,halo:.35});e.solid(0,.1,3.7,.5)}),e.at(5.4,0,9.5,Math.PI+.52,()=>{for(let n of[-1.05,1.05]){for(let t of[-1,1])e.box(`dark`,n+t,1.35,.25,.04,2.7,.55,{col:[1.6,1.6,1.7]});for(let r=0;r<6;r++)if(e.box(`dark`,n,.1+r*.5,.25,2,.03,.55,{col:[1.6,1.6,1.7]}),r<5){let i=n-.95;for(;i<n+.85;){let n=t.r(.05,.13),a=t.r(.28,.42),o=t.pick([[.34,.26,.17],[.16,.22,.26],[.42,.12,.08],[.48,.44,.36],[.12,.12,.13],[.2,.28,.2]]);t.chance(.93)&&(e.box(`paper`,i+n/2,.12+r*.5+a/2,.28+t.r(-.03,.03),n-.006,a,.38,{col:o,tess:9,faces:`ZYxX`}),e.box(`paper`,i+n/2,.12+r*.5+a*.7,.475,n*.7,a*.2,.012,{col:[1,.97,.88],tess:9,faces:`Z`})),i+=n}}e.box(`bulb`,n,2.62,.5,1.8,.015,.02,{col:[3.2,2.2,1.2],tess:9}),e.lamp({p:[n,2.5,.8],c:w4,i:1.4,r:.3,halo:0})}e.solid(0,.3,4.3,.8)}),e.at(8,0,3.4,0,()=>{e.lathe(`dark`,0,0,0,[[.5,0],[.45,.08],[.2,.14],[.18,.78]],20,{col:[1.8,1.8,1.9]}),e.lathe(`brushed`,0,.78,0,[[1.02,0],[1.12,.02],[1.12,.07],[1.02,.08]],48),e.lathe(`screen`,0,.862,0,[[1.02,0],[.001,.002]],48,{col:[3,.3,1.1]}),e.quad(`screen`,[-.72,.868,.72],[1.44,0,0],[0,0,-1.44],{col:[2,.61,1.7],uv:[0,0,1,1],tess:9});for(let t=0;t<4;t++){let n=t/4*6.2832+.6;e.at(Math.sin(n)*1.62,0,Math.cos(n)*1.62,n+Math.PI,()=>e3(e))}e.lamp({p:[0,1.25,0],c:C4,i:1.5,r:.4,halo:0}),e.lathe(`dark`,0,3.4,0,[[.36,0],[.3,.14],[.05,.22],[.02,2]],20,{col:[2,2,2]}),e.lathe(`bulb`,0,3.41,0,[[.001,0],[.3,.001]].reverse(),20,{col:[3,3.6,4.2]}),e.lamp({p:[0,3.2,0],c:[.75,.9,1],i:2.6,r:.2,halo:.5}),e.solid(0,0,2.2,2.2)}),e.at(-9,0,6.2,Math.PI/2+.42,()=>{e.box(`desk`,0,.76,0,1.9,.06,.9,{col:[2,1.7,1.4],tess:.4});for(let t of[-.82,.82])e.box(`desk`,t,.38,0,.22,.74,.8,{col:[1.8,1.5,1.2]});e.lathe(`brushed`,-.7,.79,-.2,[[.1,0],[.09,.02],[.015,.03],[.012,.42]],12,{col:[1.5,1.1,.5]}),e.lathe(`cloth`,-.7,1.16,-.2,[[.17,0],[.1,.18]],16,{col:[.1,.34,.2]}),e.lathe(`bulb`,-.7,1.18,-.2,[[.05,0],[.05,.1]],8,{col:[6,3.6,1.5]}),e.lamp({p:[-.66,1.08,-.16],c:w4,i:2.8,r:.06,halo:.6}),e.box(`leather`,.05,.81,.05,.44,.03,.32,{col:[5,2.6,1.4]}),e.box(`paper`,.05,.828,.05,.41,.012,.3),e.at(.62,.795,.1,.3,()=>{e.quad(`paper`,[-.09,0,.12],[.18,0,0],[0,0,-.24],{tess:9}),e.quad(`hull`,[-.075,.002,.06],[.15,0,0],[0,0,-.16],{tess:9,col:[.4,.22,.12]})}),e.lathe(`plastic`,.5,.79,-.22,[[.04,0],[.045,.1],[.04,.102],[.036,.02],[.001,.02]],14,{col:[.1,.18,.24]}),e.at(0,0,.95,Math.PI+.3,()=>e3(e)),e.solid(0,0,2,1)});for(let[t,n,r,i]of[[4.2,5.4,-.62+Math.PI,5],[-3.7,5.6,.58+Math.PI,1]])e.at(t,0,n,r+Math.PI,()=>{e.loft(`panel`,[Q(0,0,0,.34,.24,20,7),Q(0,0,0,.3,.2,20,7)].map((e,t)=>e.map(e=>[e[0],t*.95,-e[1]])),{col:[1.8,1.8,1.9]}),e.box(`dark`,0,1.32,-.06,1.06,.72,.08,{col:[1.8,1.8,1.9]}),e.quad(`screen`,[-.49,1,-.015],[.98,0,0],[0,.64,0],{col:[i,.2,1.8],uv:[0,0,1,1],tess:9}),e.box(`bulb`,0,.05,.25,.56,.015,.015,{col:Z(i===5?[1,.55,.15]:C4,3),tess:9}),e.lamp({p:[0,1.4,.55],c:i===5?[1,.72,.42]:C4,i:1.1,r:.3,halo:0}),e.box(`brushed`,0,.95,.06,.72,.03,.3),e.solid(0,0,.9,.6)});e.at(0,0,11.2,Math.PI,()=>{e.box(`dark`,0,1.35,.1,2.2,2.7,.12,{col:[1.6,1.6,1.7]}),e.box(`brushed`,0,1.35,.17,.02,2.6,.01),e.box(`bulb`,0,2.82,.14,1.4,.03,.03,{col:[4,.5,.2],tess:9}),e.lamp({p:[0,2.7,.6],c:[1,.2,.08],i:.7,r:.2,halo:.4})});for(let[n,r]of[[-9.6,-2.6],[9.6,-2.2],[2.6,10.1],[-2.7,10.2]]){e.lathe(`dark`,n,0,r,[[.22,0],[.28,.5],[.25,.5],[.24,.42],[.001,.42]],16,{col:[2.4,2.4,2.5]});for(let i=0;i<16;i++){let i=t.r(0,6.28),a=t.r(.7,1.5),o=t.r(.25,.8),s=[0,.35,.7,1].map(e=>[n+Math.sin(i)*o*e*e,.42+a*e*(1.25-.45*e),r+Math.cos(i)*o*e*e]),c=[Math.cos(i),0,-Math.sin(i)],l=s.map((e,t)=>{let n=[.02,.075,.065,.004][t];return[[e[0]-c[0]*n,e[1],e[2]-c[2]*n],[e[0],e[1]-.02,e[2]],[e[0]+c[0]*n,e[1],e[2]+c[2]*n]]});e.loft(`leaf`,l,{open:!0,col:[.05,.15+t.r(0,.06),.06]})}e.solid(n,r,.6,.6)}let c=new cy(33);for(let t=0;t<230;t++){let t=c.r(-1.55,1.55),n=150+520*c.next()**.7,r=c.r(18,44),i=c.r(30,150)*(1+.7*c.next()**3)-60,a=Math.sin(t)*n,o=-Math.cos(t)*n,s=c.r(.5,1.2),l=c.next();for(let[t,n]of[[[a-r/2,-90,o+r/2],[r,0,0]],[[a+r/2,-90,o+r/2],[0,0,-r]],[[a-r/2,-90,o-r/2],[0,0,r]]])e.quad(`city`,t,n,[0,i- -90,0],{col:[s,s,s],a:l,tess:999,uv:[0,0,r,i- -90]});i>70&&e.box(`bulb`,a,i+1,o,1.4,1.4,1.4,{col:[6,.3,.2],tess:9})}return{id:`hq`,b:e,spawn:{p:[0,0,8.6],yaw:0,pitch:.02},bounds:[-11,-11,11,11],circle:[3.45,10.55],sky:`hq`,amb:{up:[.012,.018,.032],hor:[.03,.042,.066],down:[.01,.012,.02]},fog:{c:[.02,.036,.055],d:.006,h:0,sun:0},exposure:1,key:.15,rain:0,snow:0,reflect:0,grade:{lift:[0,.004,.012],gain:[1,1,1.02],sat:1.06,con:1.09,bloom:.2},step:`hard`,probe:[0,2.4,6],evidence:[],anchors:[],sounds:[{id:`hqroom`,p:[0,3,0],gain:.8,ref:40,loop:!0},{id:`rainglass`,p:[0,3,-11],gain:.7,ref:8,loop:!0},{id:`holo`,p:[0,2,0],gain:.55,ref:2.6,loop:!0},{id:`radiochatter`,p:[-9.2,1.4,2.2],gain:.5,ref:1.8,loop:!0},{id:`thunder`,p:[0,20,-60],gain:.45,ref:80,every:[30,70]}],stations:[{id:`cases`,p:[0,2.3,0],r:1.5,label:`Signal globe`,hint:`Choose a case`},{id:`radio`,p:[-9.2,1.4,2.2],r:1.4,label:`Radio console`,hint:`Replay recovered transmissions`},{id:`board`,p:[-5.6,2,9.35],r:1.7,label:`Evidence wall`,hint:`Open the deduction board`},{id:`archive`,p:[5.4,1.4,9.5],r:1.8,label:`Case archive`,hint:`Solved cases and replays`},{id:`ops`,p:[8,1.1,3.4],r:1.3,label:`Operations table`,hint:`Play with someone`},{id:`desk`,p:[-9,.95,6.2],r:1.1,label:`Your desk`,hint:`Profile and achievements`},{id:`daily`,p:[4.2,1.3,5.4],r:.8,label:`Daily terminal`,hint:`Today's lost signal`},{id:`files`,p:[-3.7,1.3,5.6],r:.8,label:`Case computer`,hint:`Case files and leaderboard`}],reveal:{from:[0,2,8],to:[0,2,8],look:[0,2,0]}}},rovinj:function(){let e=new my,t=new cy(842),n=.42;e.quad(`paving`,[-5,0,30],[10,0,0],[0,0,-66],{tess:n}),e.quad(`paving`,[-22,0,4.6],[17,0,0],[0,0,-19.2],{tess:n}),e.quad(`paving2`,[-22,0,40],[9.6,0,0],[0,0,-35.4],{tess:1.4}),e.box(`stone`,-22.25,-1.35,22,.7,2.9,35,{faces:`YxzZ`,tess:2}),e.quad(`paving2`,[-22,0,-14.6],[12,0,0],[0,0,-30],{tess:1.6}),e.box(`stone`,-22.25,-1.35,-29.6,.7,2.9,30,{faces:`YxzZ`,tess:2});for(let t=29;t>-35;t-=.62)e.box(`trim`,.1,.004,t,.34,.012,.58,{faces:`Y`,tess:2,col:[.72,.72,.7]});e.box(`stone`,-22.25,-1.35,-5,.7,2.9,19.2,{faces:`YxzZ`}),e.quad(`stone`,[-22.6,-3.2,-14.6],[0,0,19.2],[0,3.1,0],{});for(let t of[2.6,-2.5,-7.2,-12])e.lathe(`trim`,-21.5,0,t,[[.17,0],[.15,.42],[.23,.5],[.21,.62],[.001,.68]],10,{col:[.6,.58,.54]});e.solid(-22.5,-5,1.2,20);for(let t=0;t<6;t++)e.box(`trim`,-23.1,-.25-t*.28,3.4-t*.42,.9,.28,.46,{faces:`YzZx`});let r=e=>({d:8,fl:3,col:e4[e.seed%e4.length],shut:t4[e.seed*3%t4.length],ground:`door`,cols:n4,...e}),i=[[29,r({w:6.6,seed:4,fl:3,ground:`arch`,lamp:5.6})],[22.4,r({w:5.6,seed:11,fl:4,col:e4[2],shut:t4[0]})],[16.8,r({w:7.2,seed:13,fl:3,ground:`shop`,col:e4[1],shut:t4[1],balcony:1,lamp:6.6})],[9.6,r({w:5.2,seed:21,fl:3,stone:!0,col:[1,.98,.93],shut:t4[3]})],[4.4,r({w:7,seed:25,fl:4,ground:`shop`,col:e4[0],shut:t4[0],lamp:.5,lit:.7})],[-2.6,r({w:6.2,seed:31,fl:3,col:e4[6],shut:t4[4],balcony:1,lit:.6})],[-8.8,r({w:5.4,seed:38,fl:4,col:e4[3],shut:t4[2],ground:`arch`,lamp:4.9})],[-14.2,r({w:6.8,seed:41,fl:3,col:e4[4],shut:t4[1]})],[-21,r({w:5.8,seed:47,fl:3,stone:!0,col:[1,.97,.9],shut:t4[0],lamp:1})],[-26.8,r({w:7.4,seed:53,fl:3,col:e4[7],shut:t4[5],ground:`arch`})]];for(let[t,n]of i)e.at(4.7,0,t-n.w,-Math.PI/2,()=>_2(e,n));let a=[[29,r({w:7.2,seed:61,fl:3,col:e4[5],shut:t4[2],ground:`door`,lamp:.8})],[21.8,r({w:6,seed:67,fl:4,col:e4[7],shut:t4[0],ground:`arch`,balcony:1})],[15.8,r({w:5.4,seed:71,fl:3,stone:!0,col:[1,.96,.9],shut:t4[1]})],[10.4,r({w:5.8,seed:75,fl:3,col:e4[8],shut:t4[4],ground:`shop`,lit:.6,lamp:.6,side:`xX`})],[-14.6,r({w:6.4,seed:83,fl:3,col:e4[2],shut:t4[0],ground:`arch`,d:9,lamp:5.8})],[-21,r({w:5.6,seed:89,fl:4,col:e4[0],shut:t4[2],d:10})],[-26.6,r({w:7.4,seed:97,fl:3,col:e4[4],shut:t4[3],d:10})]];for(let[t,n]of a)e.at(-4.7,0,t,Math.PI/2,()=>_2(e,n));e.at(-14.78,0,-34.2,-Math.PI/2,()=>_2(e,r({w:9.6,d:3,seed:104,fl:3,col:e4[6],shut:t4[4],ground:`arch`,side:`xX`,lit:.5,balcony:1}))),e.at(-14.78,0,-24.5,-Math.PI/2,()=>_2(e,r({w:9.9,d:3,seed:109,fl:3,col:e4[1],shut:t4[2],ground:`door`,side:`xX`,lit:.5}))),e.at(-4.7,0,-34.2,0,()=>{e.wall(`stone`,9.4,4.4,[{x:3.2,y:0,w:2.8,h:3.1,d:1.2}],{})}),e.box(`trim`,0,4.45,-34.7,9.8,.16,1.3),e.quad(`stone`,[-1.5,0,-35.4],[2.8,0,0],[0,3.1,0],{col:[.5,.5,.5]}),e.solid(0,-35,10,1.4);for(let n=0;n<9;n++)h2(e,t.r(-4,4),4.5,-34.5,.4,.4,t,n4,40,1.6);let o=(e,t)=>{let n=Math.max(0,Math.min(1,(-t-40)/105));return 25*n*n*(3-2*n)*Math.exp(-(((e-6)/60)**2))-(e<-26?Math.min(3,(-26-e)*.25):0)},s=(e,t)=>.5*Math.sin(e*.71+2*Math.sin(t*.23))*Math.sin(t*.63)+.3*Math.sin(e*1.7+t*.9),c=(e,t)=>o(e,t)-1.4+s(e,t)*Math.min(1,Math.max(0,(-t-40)/8))*(e<-22||e>46?1:.3);e.field(`shore`,-75,-190,95,-36,84,76,c,{colf:(e,t,n,r)=>{let i=.5+.5*Math.sin(e*.9+n*.37)*Math.sin(n*.81-e*.21),a=Math.max(0,Math.min(1,(t+.55+i*.9)/.9))*Math.min(1,r*1.3),o=t<-1.15?.5:1;return[(1.9*(1-a)+(.42+.3*i)*a)*o,(1.75*(1-a)+(.58+.2*i)*a)*o,(1.5*(1-a)+.22*a)*o,1]}});{let t=new cy(77);for(let n=0;n<74;n++){let r=n<22,i=r?-t.r(36,52):n<60?t.r(47,88):t.r(-6,40),a=r?-t.r(52,150):n<60?-t.r(44,175):-t.r(136,172),o=c(i,a);o>-.7&&i4(e,i,o-.2,a,t.r(.8,1.35),t,t.chance(.22))}}let l=new cy(9);for(let t=0;t<74;t++){let t=-l.r(44,132),n=l.r(-30,42),r=o(n,t)-1.6,i=l.r(5.5,9),a=l.r(6,9),s=l.r(6.5,11),c=Z(l.pick(e4),l.r(.85,1.05));e.at(n,r,t,l.r(-.35,.35),()=>r4(e,l,i,a,s,c))}{let t=new cy(31),n=-60;for(let r=0;r<10;r++){let i=t.r(6,9),a=t.r(7.5,11.5),o=Z(t.pick(e4),t.r(.9,1.08)),s=-25.5-5*Math.sin(r*.42)-t.r(0,1.6);n-=i*.5,e.at(s,-2.2,n,Math.PI/2+t.r(-.05,.05),()=>r4(e,t,i,8,a+2.2,o,!0)),n-=i*.5-.1}}a4(e,10,o(10,-150)-.5,-150),e.quad(`sea`,[-900,-1.45,420],[877,0,0],[0,0,-1300],{tess:7});let u=(t,n,r,i,a)=>{let o=new cy(a).r(0,6);e.field(`hill`,t-r,n-r,t+r,n+r,26,26,(e,a)=>{let s=(e-t)/r,c=(a-n)/r*1.9,l=1-s*s-c*c;return-2.6+i*Math.max(0,l)*(.8+.25*Math.sin(s*7+o)+.15*Math.sin(c*9))+(l>.15?.9*Math.sin(e*.9)*Math.cos(a*.8):0)},{col:[.12,.15,.075]})};u(-255,-30,80,17,3),u(-430,-330,120,20,8),u(-560,90,90,13,5),u(-170,170,60,10,6),e.at(-24.6,-1.42,-3.2,.06,()=>{E2(e,5.4,1.9,[.1,.3,.46],[.9,.82,.62]),e.tube(`timber`,[[0,.2,.55],[.02,4.3,.4]],.045,6,{col:[2.4,2,1.6]}),e.tube(`timber`,[[.04,3.9,1.3],[.06,1.05,-1.9]],.028,5,{col:[2.4,2,1.6]});let t=(e,t)=>[.1*Math.sin(e*3.1)*Math.sin(t*3.1)+.05,.95+(1-e)*3*(1-t*.52)+e*.05*(1-t),1.25-t*3.15+e*.15];for(let n=0;n<10;n++)for(let r=0;r<10;r++){let i=[t(n/10,r/10),t(n/10,(r+1)/10),t((n+1)/10,(r+1)/10),t((n+1)/10,r/10)],a=n<4?[.86,.32,.08]:n<6?[.92,.78,.3]:[.8,.24,.07];e.tris(`cloth`,[i[0],i[2],i[1],i[0],i[3],i[2]],{col:a})}e.at(.905,0,.4,Math.PI/2-.05,()=>o2(e,`boat`,0,.27,.035,1)),e.cable(`cloth`,[.9,.5,1.6],[3,1.9,1.9],.25,.012,8,{col:[.6,.5,.36]})}),e.at(-24.4,-1.42,-9.6,-.05,()=>E2(e,4.6,1.7,[.86,.85,.8],[.55,.12,.1])),e.at(-26.9,-1.42,-7.2,.22,()=>E2(e,4.8,1.75,[.16,.42,.3],[.92,.88,.76])),e.at(-24.5,-1.42,1.4,.03,()=>E2(e,4.2,1.6,[.62,.14,.1],[.92,.88,.76])),p2(e,-3.2,1.6,3.6,20),p2(e,-3.5,-13.4,3.6,16),p2(e,-12.5,-12.6,3.4,14,!0),p2(e,3.6,13.6,3.4,15),p2(e,3.3,-22.6,3.4,12),e.at(3.65,0,6.1,2.62,()=>T2(e,[.62,.025,.018])),e.at(3.65,0,6.1,2.62,()=>e.at(0,.445,-.965,Math.PI,()=>o2(e,`platePU`,0,0,.012,.34)));for(let[n,r,i]of[[-9.6,-1.2,.3],[-12.4,.6,1.1],[-13.2,-3.2,.7],[-9.8,-4.8,2.2],[-16.4,-1.4,1.7]])S2(e,n,r,i,t);for(let[t,n]of[[-11.1,-.7],[-14.8,-2.6]])e.lathe(`iron`,t,0,n,[[.3,0],[.3,.07],[.03,.1],[.028,2.9]],10),e.lathe(`cloth`,t,1.25,n,[[.05,0],[.13,.1],[.15,.6],[.1,1.3],[.02,1.62]],9,{col:[.82,.74,.58]}),e.solid(t,n,.5,.5);e.at(-4.71,0,4.585,Math.PI,()=>_2(e,r({w:8.1,d:4.2,seed:78,fl:3,col:e4[8],shut:t4[4],ground:`plain`,side:``,lit:.6}))),e.at(-13.75,0,-14.56,0,()=>_2(e,r({w:9.06,d:5,seed:86,fl:3,col:e4[2],shut:t4[0],ground:`arch`,side:``,lit:.5,balcony:1,lamp:7.6}))),e.at(-12.8,0,4.5,Math.PI,()=>{e.at(-8.05,0,0,0,()=>{for(let[t,n]of[[1,1],[4.9,1],[2.95,0]])if(n){e.box(`trim`,t+.6,1.55,.03,1.5,1.5,.08,{faces:`ZxXYy`}),s2(e,t,.95,.08,1.2,1.2,1.2,[1,.58,.24]);for(let n of[0,.5,1])e.box(`door`,t+1.2*n,1.55,.1,.05,1.2,.04,{col:[.2,.1,.05]});e.box(`door`,t+.6,1.55,.1,1.2,.05,.04,{col:[.2,.1,.05]})}else e.box(`trim`,t+.6,1.35,.03,1.6,2.7,.1,{faces:`ZxXY`}),e.quad(`door`,[t,.02,.09],[1.2,0,0],[0,2.35,0],{col:[.24,.12,.06]}),s2(e,t+.18,1.15,.1,.84,1,1.1,[1,.58,.24]);e.box(`door`,3.55,3.05,.1,3.5,.84,.07,{col:[.12,.06,.03]}),o2(e,`konoba`,3.55,3.05,.145,3.2);for(let t of[2.1,5])e.tube(`iron`,[[t,3.6,.1],[t,3.72,.5]],.012,4),e.lamp({p:[t,3.55,.55],c:[1,.6,.28],i:2.4,r:.06,halo:.4}),e.lathe(`iron`,t,3.52,.52,[[.09,0],[.03,.12],[.01,.18]],8);e.quad(`cloth`,[.5,2.55,1.9],[6.2,0,0],[0,.55,-1.86],{col:[.86,.8,.66],tess:.3});for(let t=0;t<12;t++)e.quad(`cloth`,[.5+t*.5167+.02,2.33,1.9],[.47,0,0],[0,.22,0],{col:t%2?[.52,.12,.08]:[.86,.8,.66],tess:1});for(let t of[.6,6.6])e.tube(`iron`,[[t,2.55,1.88],[t,2.6,.05]],.014,4)})}),e.at(-7.1,0,1.9,Math.PI+.35,()=>{e.at(0,0,0,0,()=>{o2(e,`menu`,0,.78,.02,.72);for(let t of[-1,1])e.tube(`timber`,[[t*.36,0,.03],[t*.33,1.38,0]],.022,4),e.tube(`timber`,[[t*.34,0,-.45],[t*.33,1.34,0]],.018,4);e.quad(`timber`,[.36,.27,.012],[-.72,0,0],[0,1.02,0],{})})}),e.solid(-7.1,1.7,.8,.6),e.at(4.66,0,-2,-Math.PI/2,()=>{e.box(`trim`,.62,2.72,.02,.8,.44,.05,{col:[.7,.7,.7]}),o2(e,`plaque`,.62,2.72,.05,.74)}),e.at(4.62,0,9.65,-Math.PI/2,()=>{e.box(`paint`,3.6,3.02,.1,2.5,.64,.12,{col:[.7,.75,.7]}),o2(e,`ljekarna`,3.6,3.02,.165,2.42,{k:1.15}),e.box(`iron`,.15,3.7,.55,.05,.05,1);for(let t of[-1,1])e.at(.15+t*.03,3.35,.75,t*Math.PI/2,()=>{e.quad(`bulb`,[-.24,-.08,.02],[.48,0,0],[0,.16,0],{col:[.15,3.2,.9],emit:[.1,2.2,.6]}),e.quad(`bulb`,[-.08,-.24,.021],[.16,0,0],[0,.48,0],{col:[.15,3.2,.9],emit:[.1,2.2,.6]})});e.lamp({p:[.15,3.35,.8],c:[.1,1,.35],i:3.2,r:.2,halo:.9})}),e.at(-4.66,0,14.6,Math.PI/2,()=>{e.box(`timber`,.9,1.62,.03,.98,1.32,.05),o2(e,`poster`,.9,1.62,.062,.84)}),x2(e,[-4.6,6.9,13.4],[4.6,7.2,12.6],t),x2(e,[-4.6,7.4,23.6],[4.6,6.7,24.2],t),x2(e,[-4.6,6.5,-19.6],[4.6,7.1,-18.8],t);for(let t of[20,9,-16.4,-24])e.cable(`iron`,[-4.7,8.2+t%3*.3,t],[4.7,8.6,t-1.2],.35,.012,10);{let t=[-5.6,5,4.4];for(let n of[[-14.6,4.4,-12.6],[-5,4.8,-14.7],[-20.5,4,-6]]){e.cable(`iron`,t,n,1.1,.008,26);for(let r=1;r<14;r++){let i=r/14,a=[t[0]+(n[0]-t[0])*i,t[1]+(n[1]-t[1])*i-4.4*i*(1-i)-.07,t[2]+(n[2]-t[2])*i];e.lathe(`bulb`,a[0],a[1],a[2],[[.001,-.045],[.034,-.01],[.03,.03],[.01,.05]],6,{col:[7,3.6,1.3]}),e.lamp({p:a,c:[1,.56,.22],i:.55,r:.04,halo:.34})}}e.tube(`iron`,[[-20.5,0,-6],[-20.5,4.1,-6]],.04,6)}for(let[n,r,i,a]of[[4.15,20.2,1.2,1],[4.2,15,1,0],[-4.2,19.6,1.1,1],[-4.25,12.4,1,0],[4.2,.4,1.3,1],[4.2,-5.2,1,0],[4.15,-11.8,1.2,1],[-4.2,-16.6,1.2,1],[-6.4,3.9,1.3,1],[-12.2,3.95,1.3,1],[-4.2,-23.4,1,0],[4.2,-19.2,1,0]])g2(e,n,r,i,t,n4,!!a),e.solid(n,r,.4,.4);for(let n=0;n<26;n++){let r=n/26;h2(e,4.55,2.9+Math.sin(r*5)*.5+r*3.8,5.4+r*3.2,.1,.42,t,[[.72,.06,.42],[.8,.12,.52]],46,.8)}for(let[t,n]of[[-6,-14],[-9.4,-14.1]]){e.box(`timber`,t,.35,n,1.3,.06,.4,{col:[2,1.7,1.4]});for(let r of[-.5,.5])e.box(`trim`,t+r,.17,n,.12,.34,.36);e.solid(t,n,1.3,.5)}for(let[t,n,r]of[[-20.4,-10.2,.3],[-20.2,-11,1.2],[-20.5,.4,.1]])e.at(t,0,n,r,()=>{for(let t=0;t<4;t++)for(let n of[-1,1])e.box(`timber`,0,.08+t*.1,n*.28,.7,.075,.02,{col:[2,1.7,1.4],tess:3}),e.box(`timber`,n*.34,.08+t*.1,0,.02,.075,.56,{col:[2,1.7,1.4],tess:3});e.box(`timber`,0,.03,0,.68,.02,.54,{col:[1.4,1.2,1]})});return{id:`rovinj`,b:e,spawn:{p:[.9,0,21.5],yaw:.1,pitch:.02},bounds:[-21.6,-33.6,4.45,27.5],sky:`dusk`,sun:{az:296,el:7.7,c:[1,.47,.17],i:10},amb:{up:[.42,.52,.82],hor:[1.05,.72,.5],down:[.1,.08,.07]},fog:{c:[.8,.47,.28],d:.0042,h:.045,sun:1.5},exposure:.86,rain:0,snow:0,reflect:0,grade:{lift:[.004,.002,.012],gain:[1.06,1,.93],sat:1.1,con:1.08,bloom:.16},step:`wet`,probe:[-3,2.4,-2],birds:14,dust:1,evidence:[{id:`plaque`,p:[4.6,2.72,-1.38],r:.5,cam:[2.7,2.1,-1.5],needs:`language`},{id:`menu`,p:[-7.1,.8,1.88],r:.6,cam:[-6.7,1.15,.75],needs:`language`},{id:`plate`,p:[3.17,.45,6.94],r:.5,cam:[2.5,.75,8.1],needs:`language`},{id:`tower`,p:[10,62,-150],r:14,cam:[1.2,2.2,-4],needs:`distance`},{id:`sunset`,p:[-260,8,-128],r:34,cam:[-15,1.9,-5],needs:`distance`},{id:`boat`,p:[-24.6,.2,-3],r:1.6,cam:[-20.6,1.7,-.6],needs:`colour`},{id:`bells`,p:[10,58,-150],r:0,cam:[0,0,0],needs:`sound`}],anchors:[{band:`form`,p:[-3,1.35,13.2]},{band:`colour`,p:[2.6,1.5,3.2]},{band:`language`,p:[3.9,1.6,-5.6]},{band:`distance`,p:[-18.6,1.4,-5.2]},{band:`sound`,p:[-1,1.6,-26.5]}],sounds:[{id:`sea`,p:[-24,-1,-5],gain:.9,ref:7,loop:!0},{id:`gulls`,p:[-40,14,-20],gain:.55,ref:20,every:[9,22]},{id:`murmur`,p:[-8,1.6,6],gain:.42,ref:4,loop:!0},{id:`drip`,p:[4.2,2,14],gain:.4,ref:2,loop:!0},{id:`drip`,p:[-4.3,2,20],gain:.3,ref:2,loop:!0},{id:`bells`,p:[10,50,-90],gain:1.1,ref:60,band:`sound`,every:[26,40]},{id:`swifts`,p:[0,18,0],gain:.35,ref:14,every:[7,15]}],reveal:{from:[-2.4,1.9,9],to:[-9,26,22],look:[2,9,-50]}}},hongkong:function(){let e=new my,t=new cy(917);e.quad(`asphalt`,[-3.6,0,34],[7.2,0,0],[0,0,-112],{tess:.5});for(let t of[-1,1])e.quad(`pave`,t<0?[-6.3,.13,34]:[3.6,.13,34],[2.7,0,0],[0,0,-112],{tess:.5}),e.box(`kerb`,t*3.66,.065,-22,.16,.13,112,{faces:`xXY`,tess:1});e.quad(`asphalt`,[-40,0,-78],[80,0,0],[0,0,-14],{tess:1.6});for(let t of[-1,1])for(let n of[3.42,3.26])e.quad(`roadpaint`,[t*n-.045,.004,33],[.09,0,0],[0,0,-30.5],{col:[.8,.58,.06],tess:2});for(let t of[-1,1])for(let n of[3.42,3.26])e.quad(`roadpaint`,[t*n-.045,.004,-1.6],[.09,0,0],[0,0,-76],{col:[.8,.58,.06],tess:2});for(let t=-3.1;t<3.3;t+=1)e.quad(`roadpaint`,[t-.24,.005,2.3],[.5,0,0],[0,0,-3.4],{col:[.78,.78,.74],tess:.8});e.quad(`roadpaint`,[-3.2,.005,4.6],[3.1,0,0],[0,0,-.3],{col:[.78,.78,.74]});for(let t=-4;t>-76;t-=4.2)e.quad(`roadpaint`,[-.06,.004,t],[.12,0,0],[0,0,-2],{col:[.78,.78,.74]});{let{uv:t}=a2(`look`);e.quad(`decal`,[-3.3,.007,-.6],[0,0,1.9],[1.16,0,0],{uv:t,tess:9})}for(let[t,n]of[[-2.2,9],[1.9,-9.6]])e.lathe(`steel`,t,.003,n,[[.36,0],[.001,.004]],24,{col:[.35,.35,.35]});let n=[`f1`,`f2`,`f3`,`f4`,`f5`,`f6`,`f7`,`f8`],r=[[8.2,8,!0,0],[6.6,10,!1,6],[9,9,!0,5],[7.2,11,!0,2],[8.4,8,!1,3],[7.4,10,!0,7],[9.2,9,!1,4],[8,11,!0,1],[9,9,!0,0],[8.6,10,!1,6],[9,9,!0,5],[8.6,10,!0,2]],i=[[7.6,9,!1,4],[8.8,8,!0,7],[7,11,!0,1],[8.6,9,!1,6],[7.8,10,!0,0],[9.2,8,!0,5],[7,11,!1,3],[8.8,9,!0,4],[8.6,10,!0,7],[9,8,!1,1],[8.6,11,!0,0],[8.8,9,!0,6]],a=32;r.forEach(([t,r,i,o],s)=>{a<-74||(e.at(-6.2,0,a,Math.PI/2,()=>c4(e,t,r,300+s*7,{sign:n[o],open:i})),a-=t)}),a=32,i.forEach(([t,r,i,o],s)=>{a<-74||(e.at(6.2,0,a-t,-Math.PI/2,()=>c4(e,t,r,500+s*11,{sign:n[o],open:i})),a-=t)});{let t=-30,r=0;for(;t<30;){let i=8+r%3,a=t;e.at(a,0,-92,0,()=>c4(e,i,8+r*5%4,700+r,{sign:n[r*3%8],open:r%2==0})),t+=i,r++}}e.at(8.5,0,38,Math.PI,()=>{c4(e,8.4,9,811,{sign:`f6`,open:!0})}),e.at(.2,0,38,Math.PI,()=>c4(e,8.4,8,813,{sign:`f3`,open:!1})),u4(e,-1,`n_mj`,14.2,8.4,5.4,.7,1.15),u4(e,1,`n_cha`,11.4,7.6,5.6,.6,1.1),u4(e,-1,`n_ice`,6.4,5.9,1.7,.4),u4(e,1,`n_pawn`,-5.4,7.6,3.9,.5,1.25),u4(e,-1,`n_sea`,-4.6,9.4,6.2,.8,1.1),u4(e,1,`n_med`,2.6,5.7,1.8,.4),u4(e,-1,`n_tea`,-11.6,6.5,3.4,.5),u4(e,1,`n_hotel`,-14.2,9.6,5.2,.6,1.1),u4(e,-1,`n_gold`,-18.4,7,2.7,.5),u4(e,1,`n_bbq`,-20.6,5.9,1.9,.5),u4(e,-1,`n_club`,-27.5,9,5.6,.7,1.1),u4(e,1,`n_watch`,-30.2,8.4,4.6,.5),u4(e,-1,`n_24`,-35.4,5.8,1.1,.4),u4(e,1,`n_cha`,-41,10,5.4,.6),u4(e,-1,`n_mj`,-46.5,8.4,5.2,.7),u4(e,1,`n_pawn`,-53.5,8.6,4,.5),u4(e,-1,`n_med`,-57,6.4,2,.5),u4(e,1,`n_club`,-64,9,5.4,.6),u4(e,-1,`n_gold`,-67,8,3,.5),u4(e,1,`n_tea`,21.8,7,3.4,.5),u4(e,-1,`n_hotel`,23.6,8.8,4.8,.6),e.at(-6,0,-91.7,0,()=>o2(e,`n_sea`,3.2,13,0,2.6,{bake:1})),e.at(1.2,0,-91.7,0,()=>o2(e,`n_gold`,2,9.4,0,5,{bake:1}));for(let t of[-3,3])e.lamp({p:[t,11,-90],c:[1,.6,.4],i:20,r:.6,halo:5});e.at(-1.85,0,7.6,Math.PI,()=>{d4(e,[.7,.025,.02],[.62,.64,.66],!0),e.at(0,.56,-2.37,Math.PI,()=>o2(e,`plateHK`,0,0,.03,.52,{lit:.8}))}),e.at(1.9,0,-8.6,0,()=>f4(e)),e.at(-1.85,0,-24,Math.PI,()=>d4(e,[.7,.025,.02],[.62,.64,.66],!0)),e.at(1.95,0,-33,0,()=>d4(e,[.7,.025,.02],[.62,.64,.66],!0));for(let[t,n,r]of[[-13.2,3.2,1],[-17,2.8,2],[-20.8,3.2,3],[-24.6,2.8,4],[-42,3.2,6],[-46,3,7]])e.at(4.1,.03,t-n,-Math.PI/2,()=>p4(e,n,r));for(let[t,n,r]of[[24.6,3,11],[20.6,3,12]])e.at(4.2,.03,t-n,-Math.PI/2,()=>p4(e,n,r));e.at(-4.3,.03,19.5,Math.PI/2,()=>p4(e,3,14)),e.at(-4.3,.03,-30,Math.PI/2,()=>p4(e,3.2,15));for(let[t,n,r]of[[-3.95,2.9,1],[3.95,-1.7,-1]]){e.tube(`steel`,[[t,.13,n],[t,3.4,n]],.055,8,{col:[.55,.55,.55]}),e.box(`dark`,t,3,n+.14*r,.28,.86,.24,{col:[.5,.5,.5]});for(let[i,a]of[[0,[9,.4,.3]],[1,[.25,.18,.02]],[2,[.03,.2,.1]]])e.lathe2disc(t,3.27-i*.27,n+.27*r,.095,r,a);e.box(`dark`,t-r*.02,2.2,n,.24,.5,.26,{col:[.5,.5,.5]}),e.box(`bulb`,t+(t<0?.13:-.13),2.32,n,.02,.16,.14,{col:[8,.3,.2],tess:9}),e.box(`paint`,t+(t<0?.1:-.1),1.12,n,.14,.3,.2,{col:[.85,.55,.03]}),e.at(t+(t<0?.175:-.175),1.12,n,t<0?Math.PI/2:-Math.PI/2,()=>o2(e,`yellowbox`,0,0,0,.19)),e.lamp({p:[t,3.25,n+.5*r],c:[1,.06,.03],i:2.2,r:.1,halo:.8}),e.solid(t,n,.25,.25)}e.at(-4.35,0,5.4,.32,()=>{for(let t of[-.36,.36])e.tube(`steel`,[[t,.13,-.02],[t,2.75,-.02]],.03,6,{col:[.5,.5,.5]});e.box(`steel`,0,2.44,-.005,.8,.62,.03,{col:[.7,.7,.7]}),o2(e,`temple`,0,2.44,.014,.76,{lit:.35}),e.solid(0,0,.8,.2)});for(let[t,n]of[[-3.95,17],[3.95,8],[-3.95,-14.5],[3.95,-29],[-3.95,-40],[3.95,-58]]){let r=Math.sign(-t);e.tube(`steel`,[[t,.13,n],[t,6.6,n],[t+r*.5,7.3,n],[t+r*1.7,7.45,n]],.06,7,{col:[.45,.45,.45]}),e.box(`steel`,t+r*1.9,7.42,n,.7,.1,.26,{col:[.4,.4,.4]}),e.box(`bulb`,t+r*1.9,7.36,n,.56,.03,.2,{col:[8,5.8,3.4],tess:9}),e.lamp({p:[t+r*1.9,7.2,n],c:[1,.78,.5],i:13,r:.2,halo:1.3}),e.solid(t,n,.25,.25)}for(let n=0;n<22;n++){let r=28-n*4.4+t.r(-1,1),i=t.r(6.5,14);e.cable(`steel`,[-6.2,i,r],[6.2,i+t.r(-1.5,1.5),r+t.r(-3,3)],t.r(.3,.9),.013,12,{col:[.15,.15,.15]})}for(let[t,n,r]of[[-5.4,11.4,.2],[5.3,15.5,.8],[-5.5,-7.5,.1],[5.5,-8.4,1.1],[-5.2,-21,.5]])e.at(t,.13,n,r,()=>{e.box(`plastic`,0,.2,0,.5,.38,.36,{col:[.1,.3,.52]}),e.box(`plastic`,.05,.58,.02,.5,.36,.36,{col:[.6,.16,.1]}),e.box(`timber`,.6,.16,.1,.5,.3,.4,{col:[2,1.6,1.2]}),e.solid(.2,0,1.1,.6)});for(let[t,n]of[[-5.5,1.2],[5.6,5.2]])e.lathe(`paint`,t,.13,n,[[.24,0],[.26,.8],[.28,.82],[.2,.98],[.001,1]],12,{col:[.75,.3,.06]}),e.solid(t,n,.5,.5);return{id:`hongkong`,b:e,spawn:{p:[-.2,0,27],yaw:.02,pitch:.05},bounds:[-6,-74,6,33],sky:`city`,amb:{up:[.014,.016,.03],hor:[.05,.032,.036],down:[.02,.015,.015]},fog:{c:[.105,.058,.075],d:.0105,h:.012,sun:0},exposure:1,key:.115,rain:1,snow:0,reflect:0,grade:{lift:[0,.006,.014],gain:[1.02,.99,1.05],sat:1.14,con:1.1,bloom:.24},step:`wet`,probe:[0,3.2,-2],steam:[[3.6,.2,-14.2],[-2.2,.05,9],[1.9,.05,-9.6],[-4.4,.8,18]],evidence:[{id:`temple`,p:[-4.35,2.44,5.4],r:.5,cam:[-3.7,1.85,7.3],needs:`language`},{id:`taxi`,p:[-1.85,.56,10],r:.8,cam:[-1.5,1.05,12.3],needs:`colour`},{id:`look`,p:[-2.6,.02,.35],r:.95,cam:[-4.6,1.8,.4],needs:`language`},{id:`pawn`,p:[3.6,7.6,-5.4],r:1.9,cam:[.6,2.2,2.2],needs:`distance`},{id:`mahjong`,p:[-4.5,8.4,14.2],r:2.2,cam:[-1.2,2,21.5],needs:`language`},{id:`ticks`,p:[-3.95,1.12,2.9],r:.4,cam:[-3,1.45,4],needs:`sound`},{id:`tea`,p:[-5.1,6.5,-11.6],r:1.6,cam:[-2,2,-5],needs:`language`}],anchors:[{band:`form`,p:[1.4,1.5,18.2]},{band:`colour`,p:[-4.7,1.5,9.2]},{band:`language`,p:[4.6,1.6,1.2]},{band:`distance`,p:[-1.2,1.4,-5.8]},{band:`sound`,p:[3.2,1.6,-11.2]}],sounds:[{id:`rain`,p:[0,6,0],gain:.85,ref:60,loop:!0},{id:`ticks`,p:[-3.95,1.2,2.9],gain:1,ref:2.6,loop:!0,band:`sound`},{id:`neonhum`,p:[-4.5,7,14],gain:.5,ref:3,loop:!0},{id:`neonhum`,p:[3.6,7,-5.4],gain:.5,ref:3,loop:!0},{id:`sizzle`,p:[4.6,1.2,-14],gain:.6,ref:2.4,loop:!0},{id:`engine`,p:[-1.85,.5,7],gain:.45,ref:2.4,loop:!0},{id:`engine`,p:[1.9,.5,-8],gain:.5,ref:2.8,loop:!0},{id:`drip`,p:[-5,2.5,12],gain:.6,ref:2,loop:!0},{id:`thunder`,p:[0,40,-80],gain:.8,ref:90,every:[28,60]},{id:`cityhum`,p:[0,10,-60],gain:.6,ref:60,loop:!0}],reveal:{from:[0,1.9,22],to:[0,30,20],look:[0,8,-40]}}},longyearbyen:function(){let e=new my,t=new cy(1103);e.field(`snow`,-42,-78,42,40,190,200,g4),e.field(`snow`,-110,-430,110,80,60,110,(e,t)=>(e>-42&&e<42&&t>-78&&t<40?-.9:.15+.6*h4(e*.4,t*.4))+Math.max(0,y4(e,t)-4),{skip:(e,t)=>e>-40&&e<40&&t>-76&&t<38});let n=(t,n,r,i,a,o)=>e.field(`rock`,t,r,n,i,a,o,(e,t)=>y4(e,t)-3,{uvf:(e,r,i)=>n<100&&t>-100?[e,r-i*.5]:[i,r+Math.abs(e)*.6],colf:(e,t)=>[1,1,1,Math.max(0,Math.min(1,(t-5)/26))]});n(-560,-62,-900,260,92,190),n(62,560,-900,260,92,190),n(-62,62,-900,-420,30,80),[[25,6.8,9,0,{}],[15.6,6.4,9,3,{porch:!0,shoes:!0}],[6.4,6.8,9.5,1,{clock:!0,porch:!0}],[-3.2,6.6,9,5,{}],[-12.8,6.8,9,2,{porch:!0}],[-31,6.6,9,4,{}],[-41,6.8,9,6,{}],[-51,6.4,9,0,{}]].forEach(([t,n,r,i,a],o)=>e.at(-9.6-o%2*.5,g4(-10,t-3)-.1,t,Math.PI/2,()=>b4(e,{w:n,d:r,col:m4[i],seed:40+o*3,lit:.72,...a}))),[[23,6.6,9,1,{porch:!0}],[13.4,6.8,9,4,{}],[3.8,6.4,9,2,{porch:!0}],[-15.5,6.8,9,0,{}],[-25.2,6.6,9,3,{porch:!0}],[-35,6.6,9,6,{}],[-45,6.8,9,5,{}],[-55,6.6,9,1,{}]].forEach(([t,n,r,i,a],o)=>e.at(9.6+o%2*.4,g4(10,t-3)-.1,t-n,-Math.PI/2,()=>b4(e,{w:n,d:r,col:m4[i],seed:140+o*5,lit:.72,...a})));for(let n=0;n<26;n++){let r=(n%2?1:-1)*t.r(26,50),i=t.r(-150,30),a=t.pick(m4);e.at(r,.2,i,t.r(-.2,.2),()=>{e.box(`clad`,0,2.6,0,7,4.4,9,{col:a,tess:3});for(let t of[-1,1])e.quad(`snowcap`,t>0?[3.9,4.5,4.9]:[-3.9,4.5,-4.9],[0,0,-9.8*t],[-3.9*t,3.6,0],{tess:2.5});e.tris(`clad`,[[-3.5,4.8,4.5],[3.5,4.8,4.5],[0,8,4.5]],{col:a});for(let n=0;n<3;n++)t.chance(.7)&&(s2(e,-2.9+n*2.2,1.6,4.52,1.2,1.1,1.2,[1,.6,.27]),e.at(r>0?-3.52:3.52,0,-2.6+n*2.6,r>0?-Math.PI/2:Math.PI/2,()=>s2(e,-.6,1.6,0,1.2,1.1,1.2,[1,.6,.27])))})}for(let[t,n]of[[-5.3,19],[5.4,7.5],[-5.3,-7.8],[5.4,-21],[-5.3,-36],[5.4,-52],[-5.3,-68]]){let r=g4(t,n),i=-Math.sign(t);e.tube(`steel`,[[t,r-.2,n],[t,r+5.4,n],[t+i*.5,r+5.95,n],[t+i*1.3,r+6.05,n]],.055,7,{col:[.35,.38,.4]}),e.box(`steel`,t+i*1.5,r+6.05,n,.62,.09,.22,{col:[.3,.3,.32]}),e.box(`bulb`,t+i*1.5,r+6,n,.5,.02,.17,{col:[9,5.6,2.6],tess:9}),e.box(`snowcap`,t+i*1.5,r+6.14,n,.6,.1,.22,{tess:.4}),e.lamp({p:[t+i*1.5,r+5.85,n],c:[1,.6,.26],i:15,r:.16,halo:1.5}),e.lathe(`snowcap`,t,r-.1,n,[[.42,0],[.3,.2],[.08,.34]],9),e.solid(t,n,.3,.3)}let r=[-24,-58,-96,-138,-184,-236,-296],i=null;for(let[t,n]of r.entries()){let r=-22-t*5.2,a=9.5+t%3,o=t<2?g4(r,n):.3+Math.max(0,y4(r,n)-3.4);e.at(r,o,n,.15,()=>x4(e,a,t===0));let s=[r,o+a+.8,n];if(i)for(let t of[-1.9,1.9])e.cable(`steel`,[i[0]+t,i[1],i[2]],[s[0]+t,s[1],s[2]],1.6,.035,14,{col:[.2,.2,.2]});else for(let t of[-1.9,1.9])e.cable(`steel`,s.map((e,n)=>n===0?e+t:e),[r+t+9,o+8.5,n+60],1.8,.035,14,{col:[.2,.2,.2]});i=s}e.at(-24.6,0,-41,.15,()=>{e.tube(`steel`,[[-1.9,9.6,0],[-1.9,8.2,0]],.05,6),e.box(`steel`,-1.9,7.6,0,.9,1,1.3,{col:[.35,.2,.13]}),e.box(`snowcap`,-1.9,8.16,0,.86,.2,1.26,{tess:.4})}),e.at(5,g4(5,-9.2)-.1,-9.2,-.42,()=>{for(let t of[-0])e.tube(`steel`,[[t,-.4,0],[t,2.9,0]],.045,8,{col:[.6,.6,.6]});o2(e,`bear`,0,2.34,.055,1.14),e.quad(`steel`,[.57,1.84,.045],[-1.14,0,0],[0,1,0],{col:[.5,.5,.5]}),o2(e,`gjelder`,0,1.5,.06,1.02),e.box(`steel`,0,1.5,.035,1.02,.255,.03,{col:[.5,.5,.5]});let t=[];for(let e=0;e<=5;e++){let n=e/5;t.push(Array.from({length:15},(e,t)=>[-.55+1.1*t/14,1.345+(1.475+.028*Math.sin(t*1.9)+.018*Math.sin(t*4.1)-1.345)*n,.066+.06*Math.sin(n*2.6+.3)*(.7+.3*Math.sin(t*1.3))]))}e.loft(`snowcap`,t,{open:!0}),e.lathe(`snowcap`,0,-.1,0,[[.6,0],[.42,.25],[.1,.42]],10),e.box(`snowcap`,0,2.92,0,.12,.1,.12),e.solid(0,0,.5,.3)}),e.lamp({p:[4.2,3.4,-7.4],c:[1,.7,.4],i:1.6,r:.15,halo:0}),e.at(5.9,g4(5.9,11.2)+.02,11.2,2.75,()=>{S4(e,[.68,.3,.04]),e.at(0,.52,-1.505,Math.PI,()=>o2(e,`plateZN`,0,0,0,.4,{lit:.25}))}),e.at(6.6,g4(6.6,13.6)+.02,13.6,2.4,()=>S4(e,[.1,.16,.22])),e.at(-6.6,g4(-6.6,-2.2),-2.2,.5,()=>S4(e,[.42,.05,.04])),e.at(6.4,g4(6.4,4.4)+.05,4.4,.35,()=>{for(let t of[-.28,.28]){e.tube(`timber`,[[t,.06,-1.1],[t,.06,.9],[t,.22,1.2],[t,.46,1.3]],.028,5,{col:[2,1.7,1.3]});for(let n of[-.9,-.2,.5])e.box(`timber`,t,.2,n,.04,.3,.05,{col:[2,1.7,1.3]})}for(let t=0;t<6;t++)e.box(`timber`,-.25+t*.1,.36,-.2,.07,.025,1.8,{col:[2,1.7,1.3]});e.box(`tarp`,0,.52,-.2,.5,.3,1.1,{col:[.12,.24,.2]}),e.solid(0,0,.8,2.4)});for(let[t,n]of[[7.6,-6.2],[8.3,-6.6],[7.9,-7.1]]){let r=g4(t,n)-.05;e.lathe(`paint`,t,r,n,[[.29,0],[.29,.3],[.305,.32],[.29,.34],[.29,.6],[.305,.62],[.29,.64],[.29,.88],[.001,.88]],14,{col:t>8.1?[.55,.18,.05]:[.1,.22,.36]}),e.lathe(`snowcap`,t,r+.88,n,[[.27,0],[.2,.1],[.001,.14]],10),e.solid(t,n,.6,.6)}for(let t=0;t<40;t++)e.at(-7.2+t%8*.02,g4(-7.2,8)+.12+Math.floor(t/8)*.2,8.6-t%8*.21,Math.PI/2,()=>e.loft(`timber`,[Q(0,0,0,.093,.093,8,2),Q(0,0,.9,.093,.093,8,2)],{caps:!0,col:[1.9,1.6,1.3]}));return{id:`longyearbyen`,b:e,spawn:{p:[.6,0,26],yaw:.03,pitch:.1},bounds:[-20,-60,14,34],floor:g4,sky:`arctic`,sun:{az:152,el:23,c:[.62,.76,1],i:.62},amb:{up:[.03,.026,.05],hor:[.034,.04,.07],down:[.02,.02,.03]},fog:{c:[.03,.038,.066],d:.0022,h:.012,sun:0},exposure:1,key:.105,rain:0,snow:.55,reflect:null,grade:{lift:[.001,.004,.016],gain:[1,1,1.05],sat:1.12,con:1.07,bloom:.2},step:`snow`,probe:[0,2.6,0],evidence:[{id:`bear`,p:[5.05,2,-9.15],r:.8,cam:[4,1.9,-6.7],needs:`language`},{id:`plate`,p:[5.33,.66,12.6],r:.5,cam:[4.85,1.15,13.75],needs:`language`},{id:`stilts`,p:[-9.6,.6,13],r:1.6,cam:[-5.6,1.4,14.8],needs:`form`},{id:`clock`,p:[-10,3.7,3],r:1,cam:[-6.2,2.2,3.4],needs:`colour`},{id:`trestle`,p:[-22,5,-24],r:4.5,cam:[-9.2,1.9,-25.8],needs:`distance`},{id:`aurora`,p:[-30,120,-200],r:60,cam:[1,2,6],needs:`distance`},{id:`huskies`,p:[16,1,-34],r:0,cam:[0,0,0],needs:`sound`}],anchors:[{band:`form`,p:[-2.4,1.5,17.5]},{band:`colour`,p:[4.4,1.6,9.6]},{band:`language`,p:[-5.4,1.7,-4.4]},{band:`distance`,p:[2.2,1.6,-15.5]},{band:`sound`,p:[-1.4,1.6,-28]}],sounds:[{id:`arcticwind`,p:[0,10,0],gain:.8,ref:90,loop:!0},{id:`lamphum`,p:[-3.8,5.8,19],gain:.35,ref:2.4,loop:!0},{id:`lamphum`,p:[3.9,5.8,7.5],gain:.35,ref:2.4,loop:!0},{id:`huskies`,p:[16,1,-34],gain:1,ref:26,band:`sound`,every:[16,28]},{id:`cablecreak`,p:[-22,8,-24],gain:.7,ref:12,every:[11,24]},{id:`generator`,p:[24,1,6],gain:.5,ref:9,loop:!0}],reveal:{from:[1,2,20],to:[-5,32,42],look:[-5,40,-80]}}}};function $(e,t=null,...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e===`class`?r.className=n:e===`style`?r.style.cssText=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e in r&&![`list`,`form`,`type`,`role`].includes(e)?r[e]=n:r.setAttribute(e,n===!0?``:String(n)));return n3(r,n),r}var n3=(e,t)=>{for(let n of t)n!=null&&n!==!1&&(Array.isArray(n)?n3(e,n):e.append(n instanceof Node?n:String(n)))},r3=(e,...t)=>(e.replaceChildren(),n3(e,t),e),i3={wave:`M2 12h3l2-7 4 14 4-11 2 4h5`,pin:`M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z`,eye:`M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z`,web:`M5 5h4v4H5zM15 5h4v4h-4zM10 15h4v4h-4zM7 9l5 6M17 9l-5 6M9 7h6`,turn:`M4 12a8 8 0 1 0 3-6.200M4 4v4h4`,ear:`M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a3 3 0 0 1-5 2M10 9a2 2 0 0 1 4 0`,pair:`M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.500 19c.5-3.500 2.700-5 5.500-5s5 1.500 5.500 5M15 14c3 0 5.500 1.200 6.500 5`,day:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,chain:`M10 14a4 4 0 0 1 0-5.600l2.800-2.800a4 4 0 0 1 5.600 5.600L17 12.600M14 10a4 4 0 0 1 0 5.600l-2.800 2.800a4 4 0 0 1-5.600-5.600L7 11.400`,box:`M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10`,globe:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18`,book:`M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 17a2 2 0 0 1 2-1h12M9 8h6`,gear:`M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100`,trophy:`M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.200 4.500 3.300 4.800M17 6h3c0 3-1.200 4.500-3.300 4.800M12 14v3M8.500 20h7M10 17h4`,user:`M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6`,home:`M4 11l8-7 8 7v9h-5v-6H9v6H4z`,close:`M6 6l12 12M18 6L6 18`,play:`M8 5l11 7-11 7z`,pause:`M8 5v14M16 5v14`,lens:`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.200 16.200L21 21`,copy:`M9 9h11v11H9zM5 15H4V4h11v1`,spark:`M12 3v6M12 15v6M3 12h6M15 12h6`};function a3(e,t=20){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`width`,String(t)),n.setAttribute(`height`,String(t)),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return r.setAttribute(`d`,i3[e]??i3.wave),r.setAttribute(`fill`,`none`),r.setAttribute(`stroke`,`currentColor`),r.setAttribute(`stroke-width`,`1.6`),r.setAttribute(`stroke-linecap`,`round`),r.setAttribute(`stroke-linejoin`,`round`),n.append(r),n}function o3(e){let t=()=>[...e.querySelectorAll(`button:not(:disabled),input,select,textarea,a[href],[tabindex="0"]`)].filter(e=>e.offsetParent!==null);return e.addEventListener(`keydown`,n=>{if(n.key!==`Tab`)return;let r=t();if(!r.length)return;let i=document.activeElement;n.shiftKey&&(i===r[0]||!e.contains(i))?(n.preventDefault(),r[r.length-1].focus()):!n.shiftKey&&i===r[r.length-1]&&(n.preventDefault(),r[0].focus())}),()=>(t().find(e=>e.dataset.first!==void 0)??t()[0])?.focus({preventScroll:!0})}var s3=e=>new Promise(t=>setTimeout(t,e));function c3(e,t){let n=$(`canvas`,{class:e}),r=n.getContext(`2d`),i=0,a=0;return{e:n,draw:(e=0)=>{let o=Math.min(2,devicePixelRatio||1),s=n.clientWidth,c=n.clientHeight;s&&c&&((s!==i||c!==a||n.width!==Math.round(s*o))&&(i=s,a=c,n.width=Math.round(s*o),n.height=Math.round(c*o)),r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,s,c),t(r,s,c,e))}}}var l3=`claude`in window,u3=window.claude?.use??null,d3=async(e,t=9e3)=>u3?Promise.race([u3(e).catch(()=>null),new Promise(e=>setTimeout(()=>e(null),t))]):null,f3=()=>crypto.randomUUID?.()??Math.random().toString(36).slice(2)+Date.now().toString(36),p3=()=>{try{return sessionStorage.getItem(`sl-tab`)??(sessionStorage.setItem(`sl-tab`,f3().slice(0,6)),sessionStorage.getItem(`sl-tab`))}catch{return f3().slice(0,6)}},m3=()=>Array.from({length:5},()=>`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random()*32)]).join(``),h3=null;async function g3(){if(!(u3||location.protocol===`file:`))try{let e=new AbortController;setTimeout(()=>e.abort(),1500),(await(await fetch(`/api/health`,{signal:e.signal})).json())?.game===`signal-lost`&&(h3=``)}catch{h3=null}}var _3=async(e,t)=>{let n=await fetch(h3+e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t)});if(!n.ok)throw Error((await n.json().catch(()=>({}))).detail??n.statusText);return n.json()},v3={async start(e,t){if(h3===null)return null;try{return await _3(`/api/sessions`,{player:J.id,name:J.name,case_id:e,blackbox:t.blackbox,room:t.room??null})}catch{return null}},async events(e,t){h3!==null&&await _3(`/api/sessions/${e.session}/events`,{token:e.token,events:t.map(e=>({key:e.key,t:e.t,type:e.type,data:Object.fromEntries(Object.entries(e).filter(([e])=>![`t`,`type`,`key`].includes(e)))}))})},async submit(e,t){return await _3(`/api/sessions/${e.session}/submit`,{token:e.token,...t,key:`submit`})},async board(e){if(h3!==null)try{return(await fetch(`${h3}/api/leaderboard?case_id=${e}&player=${J.id}`).then(e=>e.json())).rows}catch{return null}let t=await b3();if(!t)return null;try{return(await t.db.collection(`scores`).get()).docs.map(e=>({id:e.id,...e.data()})).filter(t=>typeof t.best?.[e]==`number`).map(n=>({name:String(n.name??`Investigator`).slice(0,24),score:Number(n.best[e]),dist:Number(n.dist?.[e]??0),me:n.id===t.id})).sort((e,t)=>t.score-e.score).slice(0,25)}catch{return null}},async publish(){let e=await b3();if(e)try{await e.db.doc(`scores/`+e.id).set({name:J.name,best:{...J.best},dist:Object.fromEntries(Object.values(J.results).map(e=>[e.caseId,Math.round(e.dist)])),xp:J.xp})}catch{}}},y3=null,b3=()=>y3??=(async()=>{let[e,t]=await Promise.all([d3(`db`),d3(`user`)]),n=await t?.id().catch(()=>null);return e&&n?{db:e,id:n}:null})();async function x3(e,t){if(e=e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,8),h3!==null)return C3(e,t);let n=await d3(`room`);if(n)try{return await T3(n,e,t)}catch{}return w3(e,t)}var S3=(e,t,n,r)=>({kind:e,code:t,me:r,role:n,peers:[],up:!1,send(){},on(){},onPeers(){},onUp(){},close(){}});function C3(e,t){let n=S3(`server`,e,t,`${J.id}-${t}-${p3()}`),r,i=!1,a=400,o=0,s=new Map,c=new Set,l=new Set;return new Promise((u,d)=>{let f=!0,p=()=>{r=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws/${e}?pid=${encodeURIComponent(n.me)}&name=${encodeURIComponent(J.name)}&role=${t}&since=${o}`),r.onopen=()=>{a=400,n.up=!0,n.onUp(!0);for(let e of s.values())r.send(e);f&&(f=!1,u(n))},r.onmessage=e=>{let t=JSON.parse(e.data);t.type===`_peers`?(n.peers=t.data.peers.map(e=>({...e,me:e.id===n.me})),n.onPeers(n.peers)):t.type===`_error`?f&&(i=!0,d(Error(t.data.message))):(t.seq&&(o=Math.max(o,t.seq)),t.id&&s.delete(t.id),t.type===`_ack`||t.id&&l.has(t.id)||(t.id&&l.add(t.id),n.on({type:t.type,data:t.data??{},from:t.from,mine:t.from===n.me,seq:t.seq,replayed:t.from===n.me&&!c.has(t.id)})))},r.onclose=e=>{n.up&&(n.up=!1,n.onUp(!1)),e.code===4001&&(i=!0),i||(f?(f=!1,d(Error(`Could not reach the server.`))):(setTimeout(p,a),a=Math.min(6e3,a*1.8)))}};n.send=(e,t={})=>{let n=f3(),i=JSON.stringify({id:n,type:e,data:t});s.set(n,i),c.add(n),r.readyState===1&&r.send(i)},n.close=()=>{i=!0,r?.close()},p()})}function w3(e,t){let n=f3().slice(0,8),r=S3(`tabs`,e,t,n),i=new BroadcastChannel(`signal-lost-`+e),a=new Map,o=()=>{let e=Date.now();for(let[t,n]of a)e-n.t>5e3&&a.delete(t);let i=[{id:n,name:J.name,role:t,me:!0},...[...a.values()].map(({id:e,name:t,role:n})=>({id:e,name:t,role:n,me:!1}))];JSON.stringify(i)!==JSON.stringify(r.peers)&&(r.peers=i,r.onPeers(i))},s=()=>i.postMessage({k:`hi`,p:{id:n,name:J.name,role:t}});i.onmessage=e=>{let t=e.data;if(t.k===`hi`){let e=!a.has(t.p.id);a.set(t.p.id,{...t.p,me:!1,t:Date.now()}),o(),e&&s()}else t.k===`bye`?(a.delete(t.id),o()):r.on({type:t.type,data:t.data,from:t.from,mine:!1})};let c=setInterval(()=>{s(),o()},1800);return r.send=(e,t={})=>{i.postMessage({type:e,data:t,from:n}),queueMicrotask(()=>r.on({type:e,data:t,from:n,mine:!0}))},r.close=()=>{clearInterval(c),i.postMessage({k:`bye`,id:n}),i.close()},s(),o(),r.up=!0,Promise.resolve(r)}async function T3(e,t,n){let r=await e.join(`sl-`+t.toLowerCase()),i=S3(`room`,t,n,``);return await r.presence({name:J.name.slice(0,24),role:n}),r.onPeers(e=>{i.peers=e.peers.map(e=>(e.sameTab&&(i.me=e.peer),{id:e.peer,name:String(e.presence.name??`Investigator`).slice(0,24),role:e.presence.role===`orbital`?`orbital`:`field`,me:e.sameTab})),i.onPeers(i.peers)}),r.on(`g`,e=>{if(e.sameTab)return;let t=e.data;typeof t?.type==`string`&&i.on({type:t.type,data:t.data??{},from:e.peer,mine:!1})}),r.onConnection(e=>{i.up=e,i.onUp(e)}),i.send=(e,t={})=>{r.emit(`g`,{type:e,data:t}).catch(()=>{}),queueMicrotask(()=>i.on({type:e,data:t,from:i.me,mine:!0}))},i.close=()=>{r.leave().catch(()=>{})},i}function E3(e,t){let n=hv(e),r=t.dist/1e3,i=r<=25?5e3:Math.round(5e3*Math.exp(-(r-25)/900)),a=new Set(t.deductions.filter(e=>n.deductions.some(t=>t.id===e&&!t.trap))),o=Math.min(2e3,a.size*400),s=[...new Set(t.argument)].slice(0,3).reduce((e,t)=>e+(n.evidence.find(e=>e.id===t)?.key??0),0),c=Math.round(Math.min(1,s/9)*1e3),l=Math.max(0,1e3-t.cost*200-t.badLinks*40),u=Math.round(1e3*Math.max(0,Math.min(1,1-(t.seconds-420)/1500))),d=i+o+c+l+u;return{accuracy:i,reasoning:o,argument:c,efficiency:l,time:u,total:t.blackbox?Math.round(d*1.25):d}}var e6=Math.PI/180;function t6(e,t,n,r){let i=6378137,a=1/298.257223563,o=i*.9966471893352525,s=(r-t)*e6,c=Math.atan(.9966471893352525*Math.tan(e*e6)),l=Math.atan(.9966471893352525*Math.tan(n*e6)),u=Math.sin(c),d=Math.cos(c),f=Math.sin(l),p=Math.cos(l),m=s;for(let e=0;e<100;e++){let e=Math.sin(m),t=Math.cos(m),n=Math.hypot(p*e,d*f-u*p*t);if(n===0)return 0;let r=u*f+d*p*t,c=Math.atan2(n,r),l=d*p*e/n,h=1-l*l,g=h?r-2*u*f/h:0,_=a/16*h*(4+a*(4-3*h)),v=m;if(m=s+(1-_)*a*l*(c+_*n*(g+_*r*(-1+2*g*g))),Math.abs(m-v)<1e-12){let e=h*(i*i-o*o)/(o*o),t=1+e/16384*(4096+e*(-768+e*(320-175*e))),a=e/1024*(256+e*(-128+e*(74-47*e))),s=a*n*(g+a/4*(r*(-1+2*g*g)-a/6*g*(-3+4*n*n)*(-3+4*g*g)));return o*t*(c-s)}}let h=Math.sin((n-e)*e6/2)**2+Math.cos(e*e6)*Math.cos(n*e6)*Math.sin((r-t)*e6/2)**2;return 12742017.6*Math.asin(Math.min(1,Math.sqrt(h)))}function n6(e){let t=(e.getTime()-Date.UTC(2e3,0,1,12))/864e5,n=(357.529+.98560028*t)*e6,r=(280.459+.98564736*t+1.915*Math.sin(n)+.02*Math.sin(2*n))*e6;return Math.asin(Math.sin(23.439*e6)*Math.sin(r))/e6}function r6(e,t,n){let r=(n.getTime()-Date.UTC(2e3,0,1,12))/864e5,i=(357.529+.98560028*r)*e6,a=(280.459+.98564736*r+1.915*Math.sin(i)+.02*Math.sin(2*i))*e6,o=23.439*e6,s=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),l=((18.697374558+24.06570982441908*r)*15+t)*e6-s,u=Math.asin(Math.sin(e*e6)*Math.sin(c)+Math.cos(e*e6)*Math.cos(c)*Math.cos(l)),d=Math.atan2(-Math.sin(l),Math.tan(c)*Math.cos(e*e6)-Math.sin(e*e6)*Math.cos(l));return{el:u/e6,az:(d/e6%360+360)%360}}function i6(e,t){let n=n6(t)*e6,r=(Math.sin(-.833*e6)-Math.sin(e*e6)*Math.sin(n))/(Math.cos(e*e6)*Math.cos(n));return r>=1?0:r<=-1?24:2*Math.acos(r)/e6/15}var a6=(e,t,n=4)=>`${Math.abs(e).toFixed(n)}° ${e>=0?`N`:`S`}, ${Math.abs(t).toFixed(n)}° ${t>=0?`E`:`W`}`,o6=e=>e<1e3?`${Math.round(e)} m`:e<1e4?`${(e/1e3).toFixed(1)} km`:`${Math.round(e/1e3).toLocaleString(`en-US`)} km`,s6=e=>(e=Math.max(0,Math.round(e)),`${Math.floor(e/60)}m ${String(e%60).padStart(2,`0`)}s`),c6=`modulepreload`,l6=function(e,t){return new URL(e,t).href},u6={},d6={},f6=function(e){return e.pathname.endsWith(`.css`)},p6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=l6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=f6(i);return p6(u6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?d6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:c6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete d6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(d6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},h6=class{c;blackbox;events=[];elapsed=0;locks=new Set;found=new Map;links=[];deds=[];bad=0;hints=[];cost=0;credits=5;cand=[];pin=null;pos={};link=null;remote=null;done=!1;orbit=new Set;chat=[];silent=!1;heard=[];subs=new Set;queue=[];timer=0;n=0;constructor(e,t){this.c=e,this.blackbox=t}on(e){return this.subs.add(e),()=>{this.subs.delete(e)}}get integrity(){return Math.round(18+82*this.locks.size/pv.length)}get next(){return pv.find(e=>!this.locks.has(e.id))?.id??null}async open(e){this.remote=await v3.start(this.c.id,{blackbox:this.blackbox,room:e}),this.add(`start`,{case:this.c.id,blackbox:this.blackbox})}add(e,t={},n=!0){let r={t:Math.round(this.elapsed*10)/10,type:e,...t};return this.apply(r)?(this.events.push(r),n&&(this.queue.push({...r,key:`${this.n++}-${e}`}),clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.flush(),700),this.link&&[`lock`,`evidence`,`link`,`orbit`,`pin`,`hint`].includes(e)&&this.link.send(e,t)),this.subs.forEach(e=>e(r,n)),r):null}apply(e){switch(e.type){case`lock`:{let t=e.band;return!this.locks.has(t)&&(this.locks.add(t),!0)}case`evidence`:{let t=e.id;return this.found.has(t)||!this.c.evidence.some(e=>e.id===t)?!1:(this.found.set(t,{t:e.t}),!0)}case`orbit`:{let t=e.id;return!this.orbit.has(t)&&(this.orbit.add(t),!0)}case`link`:{let[t,n]=[e.a,e.b].sort();if(t===n||this.links.some(e=>e[0]===t&&e[1]===n))return!1;let r=gv(this.c,t,n);return r?(this.links.push([t,n]),e.ok=!0,e.deduction=r.id,this.deds.includes(r.id)||(this.deds.push(r.id),e.fresh=!0),!0):(this.bad++,e.ok=!1,!0)}case`hint`:{let t=e.i;if(this.hints.includes(t))return!1;let n=this.c.hints[t];return!n||n.cost>this.credits?!1:(this.hints.push(t),this.credits-=n.cost,this.cost+=n.cost,!0)}case`pin`:return this.pin={lat:e.lat,lon:e.lon},!0;default:return!0}}photo(e,t){let n=this.found.get(e);n&&(n.photo=t)}deduction(e){return this.c.deductions.find(t=>t.id===e)}field(){let e=null,t=new Set,n;for(let r of this.deds){let i=this.deduction(r);if(!i.trap){if(i.in){let t=new Set(i.in),n=e;e=n?new Set([...n].filter(e=>t.has(e))):t}i.out?.forEach(e=>t.add(e)),i.lat&&(n=n?[Math.max(n[0],i.lat[0]),Math.min(n[1],i.lat[1])]:i.lat)}}return{inS:e,out:t,lat:n}}async flush(){if(!this.remote||!this.queue.length)return;let e=this.queue.splice(0);try{await v3.events(this.remote,e)}catch{this.queue.unshift(...e)}}async submit(e){let t=this.pin;this.add(`submit`,{lat:t.lat,lon:t.lon,argument:e}),this.done=!0;let n=Math.round(this.elapsed);if(this.remote)try{await this.flush();let r=await v3.submit(this.remote,{...t,argument:e,seconds:n});return clearTimeout(this.timer),this.remote=null,{dist:r.dist,actual:r.actual,parts:r.parts}}catch{}let{VAULT:r}=await m6(async()=>{let{VAULT:e}=await import(`./vault-CNJvWi9U.js`);return{VAULT:e}},[],import.meta.url),i=r[this.c.id],a=t6(t.lat,t.lon,i.lat,i.lon);return{dist:a,actual:i,parts:E3(this.c.id,{dist:a,deductions:this.deds,badLinks:this.bad,hints:this.hints.length,cost:this.cost,argument:e,seconds:n,blackbox:this.blackbox})}}},g6=(e,t)=>e.c.evidence.find(e=>e.id===t)?.name.toLowerCase()??t,_6=e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1];function v6(e){let t=[...e.found.keys()];if(!t.length)return`Nothing logged yet. Recover form first, then walk up to anything that looks like it was put there on purpose.`;let n=e.c.evidence.length-t.length;return`You have ${t.length} of ${e.c.evidence.length}: ${_6(t.map(t=>g6(e,t)))}.${n?` ${n} still out there.`:` That is everything this place holds.`} ${e.deds.filter(t=>!e.deduction(t).trap).length} connections hold.`}function y6(e){let t=e.pin,n=e.deds.map(t=>e.deduction(t)).filter(e=>e.trap),r=e.field();if(n.length){let e=n[0];return`“${e.title}” is the weak one. ${e.text}`}if(!t&&!e.cand.length)return`You haven’t committed to anywhere. Put a pin down or shortlist a country and I can test it.`;let i=[...e.cand].sort((e,t)=>t.k-e.k)[0];if(i&&r.inS&&!r.inS.has(i.iso)){let t=e.deds.map(t=>e.deduction(t)).find(e=>!e.trap&&e.in&&!e.in.includes(i.iso));return`${i.name} doesn’t survive “${t?.title??`your own board`}”. ${t?.text??``}`}return i&&r.out.has(i.iso)?`${i.name} is ruled out by your own board.`:i?`Nothing you have contradicts ${i.name}. That isn’t the same as proof.`:`Nothing on the board contradicts that pin yet.`}function b6(e){let t=e.next;if(t&&!e.locks.has(`form`))return`Recover form first. Walk toward the noise, raise the receiver with R, and follow the needle.`;let n=e.c.evidence.filter(t=>!e.found.has(t.id));if(e.c.evidence.some(e=>e.kind===`message`)&&!e.found.has(`message`)&&e.locks.has(`sound`))return`Listen to the last line again. Treat it as a fact you can measure.`;if(t){let e=pv.find(e=>e.id===t);return`${e.name} is still missing. ${e.what} when you recover it.`}let r=e.c.deductions.filter(t=>!t.trap&&!e.deds.includes(t.id)&&t.needs.some(t=>t.every(t=>e.found.has(t))));if(r.length){let t=r[0].needs.find(t=>t.every(t=>e.found.has(t)));return e.blackbox?`You already hold two cards that belong together. I’m not saying which.`:`Put the ${g6(e,t[0])} next to something else you’ve found. It constrains more than you’ve used it for.`}if(n.length){let e=n.sort((e,t)=>t.key-e.key)[0];return e.kind===`audio`?`Stop and listen. One of these sounds is worth recording.`:e.kind===`landscape`?`Look further away. The horizon is evidence too.`:`There is still something at eye level you haven’t read.`}return e.pin?`You have what you need. Submit when you’re ready to be wrong.`:`You have what you need. Open the map and commit.`}function x6(e,t){let n=t.toLowerCase();if(/\b(answer|where (is|are|am)|what (city|country|place)|location|tell me)\b/.test(n)&&!/why|what next/.test(n))return`I won’t name it. I can tell you which of your ideas fails, though. Ask me what contradicts your hypothesis.`;if(/(have|got|so far|evidence|summar|collected)/.test(n)&&!/matter|why|explain/.test(n))return v6(e);if(/(contradict|wrong|rule|against|test|weak)/.test(n))return y6(e);if(/(next|stuck|help|should i|what now|missing)/.test(n))return b6(e);let r=[...e.found.keys()].find(t=>e.c.evidence.find(e=>e.id===t).name.toLowerCase().split(/\s+/).some(e=>e.length>3&&n.includes(e)));if(r)return function(e,t){let n=e.c.evidence.find(e=>e.id===t);return n&&e.found.has(t)?`${n.name}. ${n.matters}`:`I can only explain what you’ve logged.`}(e,r);let i=e.cand.filter(e=>n.includes(e.name.toLowerCase()));if(/(compare|between| or )/.test(n)&&e.cand.length>1){let t=e.field(),[n,r]=i.length>1?i:e.cand,a=e=>t.out.has(e.iso)||t.inS&&!t.inS.has(e.iso)?`${e.name} fails at least one of your connections`:`${e.name} survives everything on the board`;return`${a(n)}. ${a(r)}.`}return`Ask me what you have, what to do next, what contradicts your hypothesis, or why one piece of evidence matters.`}var S6=e=>e===`audio`?`ear`:e===`message`?`wave`:`lens`,C6=class{s;globe;o;root=$(`div`,{class:`full on`,role:`dialog`,"aria-label":`Casebook`});tab=`notes`;body=$(`div`,{style:`flex:1;display:flex;flex-direction:column;min-height:0;position:relative`});tabs=$(`nav`,{class:`tabs`,"aria-label":`Casebook sections`});off=[];raf=0;sel=null;open_=!1;mapOn=!1;constructor(e,t,n){this.s=e,this.globe=t,this.o=n}open(e){this.open_=!0,this.tab=e,r3(this.root,$(`header`,null,$(`h1`,{style:`flex:0 1 auto`},this.s.c.title),this.tabs,$(`span`,{style:`flex:1`}),$(`span`,{class:`mute mono`,id:`cbt`}),$(`button`,{class:`ib`,"aria-label":`Close casebook`,onclick:()=>this.close()},a3(`close`))),this.body),this.off.push(this.s.on(()=>{this.tab!==`board`&&this.tab!==`map`?this.render():this.sync?.()})),this.render(),Y.ui(`page`,.5),o3(this.root)()}close(){this.stop(),this.off.forEach(e=>e()),this.off=[],this.open_=!1,this.root.remove(),this.o.onClose(),Y.ui(`close`,.4)}sync=null;stop(){cancelAnimationFrame(this.raf),this.sync=null,this.mapOn=!1,this.o.setGlobe(!1),this.cleanup.forEach(e=>e()),this.cleanup=[]}cleanup=[];render(){this.stop(),r3(this.tabs,[[`notes`,`Notebook`],[`analyzer`,`Analyzer`],[`board`,`Board`],[`map`,`Map`]].map(([e,t])=>$(`button`,{class:this.tab===e?`cur`:``,"aria-current":this.tab===e?`page`:null,"data-first":this.tab===e?``:null,onclick:()=>{this.tab=e,Y.ui(e===`notes`?`page`:`click`,.4),this.render()}},t)));let e=this.root.querySelector(`#cbt`);e&&(e.textContent=s6(this.s.elapsed)),this.root.classList.toggle(`clear`,this.tab===`map`),r3(this.body),{notes:()=>this.notes(),analyzer:()=>this.analyzer(),board:()=>this.board(),map:()=>this.map()}[this.tab]()}pic(e,t=`ph`){let n=this.s.found.get(e),r=this.s.c.evidence.find(t=>t.id===e);return n?.photo?$(`img`,{src:n.photo,alt:``,draggable:!1}):$(`div`,{class:t},a3(S6(r.kind),26))}notes(){let e=this.s,t=e.c,n=[...e.found.keys()],r=this.sel&&e.found.has(this.sel)?this.sel:n[n.length-1],i=t.evidence.find(e=>e.id===r),a=e.deds.filter(t=>!e.deduction(t).trap);n3(this.body,[$(`div`,{class:`note`},$(`div`,{class:`pages`},$(`section`,{class:`pg`},$(`h2`,null,`Evidence, ${n.length} of ${t.evidence.length}`),$(`p`,{class:`small`},`“${t.line}”`),n.length?$(`div`,{class:`pols`},n.map(e=>$(`button`,{class:`pol`+(e===r?` cur`:``),onclick:()=>{this.sel=e,this.render()}},this.pic(e),t.evidence.find(t=>t.id===e).name))):$(`p`,{style:`margin-top:34px`},`Nothing here yet. Recover the signal, then inspect whatever you can read.`)),$(`section`,{class:`pg`},i?[$(`h2`,null,i.name),$(`p`,null,i.obs),$(`p`,{style:`margin-top:34px`},i.matters)]:[$(`h2`,null,`Case `+t.no),$(`p`,null,t.place)],$(`h2`,{style:`margin-top:34px`},`What holds so far`),a.length?a.map(t=>$(`p`,null,`– `+e.deduction(t).title)):$(`p`,{class:`small`},`No connections yet. Two cards that limit each other are worth more than ten that don’t.`),e.cand.length?[$(`h2`,{style:`margin-top:34px`},`Shortlist`),e.cand.map(e=>$(`p`,null,`${e.name}, ${e.k}%`))]:null,e.pin?$(`p`,{class:`small`},`Pin at `+a6(e.pin.lat,e.pin.lon,2)):null)))])}analyzer(){let e=this.s,t=[...e.found.keys()];if(!t.length){n3(this.body,[$(`div`,{class:`body`,style:`padding-top:40px`},$(`p`,{class:`mute`},`Log something first. Photographs, recordings and readings open here.`))]);return}let n=this.sel&&e.found.has(this.sel)?this.sel:t[0],r=e.c.evidence.find(e=>e.id===n),i=$(`div`,{class:`main`});n3(this.body,[$(`div`,{class:`ana`},$(`div`,{class:`lst`},t.map(t=>$(`button`,{class:t===n?`cur`:``,onclick:()=>{this.sel=t,this.render()}},this.pic(t),e.c.evidence.find(e=>e.id===t).name))),i)]),r.kind===`audio`?this.spectro(i,r.audio):r.kind===`message`?n3(i,[$(`blockquote`,{class:`disp`,style:`font-size:34px;margin:8px 0 6px;line-height:1.15`},`“${e.c.line}”`),$(`p`,null,$(`button`,{class:`btn sm`,onclick:()=>Y.say(e.c.voice.sound.id,e.c.voice.sound.text)},a3(`play`,16),`Play it again`))]):this.zoomer(i,e.found.get(n)?.photo),n3(i,[$(`div`,{class:`cols`},$(`div`,null,$(`h3`,null,`What you saw`),$(`p`,null,r.obs)),$(`div`,null,$(`h3`,null,`Why it matters`),$(`p`,null,r.matters)),e.blackbox?null:$(`div`,null,$(`h3`,null,`From the archive`),$(`p`,null,r.archive)))]),this.sunTool(i,r.kind===`landscape`||r.kind===`message`||n===`clock`)}zoomer(e,t){if(!t){e.append($(`p`,{class:`mute`},`No photograph of this one. Your partner logged it.`));return}let n=$(`img`,{src:t,alt:`Evidence photograph`}),r=1,i=50,a=50,o=!1,s=()=>{n.style.transform=`scale(${r})`,n.style.transformOrigin=`${i}% ${a}%`,n.style.filter=o?`contrast(1.5) brightness(1.25) saturate(.35)`:``},c=$(`div`,{class:`zoomer`,onpointermove:e=>{let t=c.getBoundingClientRect();i=(e.clientX-t.left)/t.width*100,a=(e.clientY-t.top)/t.height*100,s()},onwheel:e=>{e.preventDefault(),r=Math.max(1,Math.min(6,r*(e.deltaY<0?1.15:.87))),l.value=String(r),s()}},n),l=$(`input`,{type:`range`,min:`1`,max:`6`,step:`.1`,value:`1`,"aria-label":`Magnification`,oninput:()=>{r=+l.value,s()}});e.append(c,$(`div`,{style:`display:flex;gap:18px;align-items:center;margin-top:10px`},$(`span`,{class:`mute`,style:`flex:none`},`Magnify`),l,$(`button`,{class:`btn sm`,onclick:()=>{o=!o,s(),Y.ui(`click`,.3)}},a3(`lens`,16),`Enhance`)))}spectro(e,t){let n=!1,r=null,i=120,a=7e3,o=null,s=0,c=1,l=1024,u=9e3,d=(e,t)=>t-Math.log(e/80)/Math.log(u/80)*t,f=(e,t)=>80*(u/80)**(1-e/t),p=null;Y.load(t).then(e=>{if(!e){n=!0;return}c=e.duration;let t=e.getChannelData(0),i=Math.floor((t.length-l)/520);r=[];let a=Array.from({length:l},(e,t)=>.5-.5*Math.cos(2*Math.PI*t/l));for(let e=0;e<520;e++){let n=new Float32Array(l),o=new Float32Array(l);for(let r=0;r<l;r++)n[r]=t[e*i+r]*a[r];w6(n,o);let s=new Float32Array(l/2);for(let e=0;e<l/2;e++)s[e]=Math.log10(1e-7+n[e]*n[e]+o[e]*o[e]);r.push(s)}let o=-9;for(let e of r)for(let t of e)t>o&&(o=t);p=document.createElement(`canvas`),p.width=520,p.height=200;let s=p.getContext(`2d`),u=s.createImageData(520,200);for(let t=0;t<200;t++){let n=Math.min(l/2-1,Math.max(1,Math.round(f(t,200)/e.sampleRate*l)));for(let e=0;e<520;e++){let i=Math.max(0,Math.min(1,(r[e][n]-o+5.2)/5.2)),a=(t*520+e)*4;u.data[a]=255*i**2.6,u.data[a+1]=235*i**1.25,u.data[a+2]=60+195*i**.8*(i>.02),u.data[a+3]=255*Math.min(1,i*2.2)}}s.putImageData(u,0,0)});let m=c3(`spec`,(e,t,r)=>{p?e.drawImage(p,0,0,t,r):(e.fillStyle=`#8d9aa1`,e.font=`14px Manrope Variable`,e.fillText(n?`This recording didn’t load. Check your sound settings and open it again.`:`Reading the recording…`,14,24)),e.fillStyle=`#04080acc`,e.fillRect(0,0,t,d(a,r)),e.fillRect(0,d(i,r),t,r),e.strokeStyle=`#e5a651`,e.lineWidth=1;for(let n of[i,a])e.beginPath(),e.moveTo(0,d(n,r)),e.lineTo(t,d(n,r)),e.stroke();e.font=`12px JetBrains Mono Variable`,e.fillStyle=`#c3ccd0`;for(let t of[100,300,1e3,3e3,8e3])e.fillText(t>=1e3?t/1e3+` kHz`:t+` Hz`,6,d(t,r)-3);if(o){let n=(Y.c.currentTime-s)%c/c*t;e.fillStyle=`#fff`,e.fillRect(n,0,1.5,r)}}),h=Y.ready?Y.c.createBiquadFilter():null,g=Y.ready?Y.c.createBiquadFilter():null;h&&g&&(h.type=`lowpass`,g.type=`highpass`,h.connect(g).connect(Y.voice));let _=()=>{h&&g&&(h.frequency.value=a,g.frequency.value=i),v.textContent=`Hearing ${Math.round(i)} to ${Math.round(a)} Hz`},v=$(`span`,{class:`mono`}),y=null,b=e=>{let t=m.e.getBoundingClientRect(),n=Math.max(80,Math.min(u,f(e.clientY-t.top,t.height)));y===`lo`?i=Math.min(n,a*.8):y===`hi`&&(a=Math.max(n,i*1.25)),_()};m.e.addEventListener(`pointerdown`,e=>{let t=m.e.getBoundingClientRect(),n=e.clientY-t.top;y=Math.abs(n-d(i,t.height))<Math.abs(n-d(a,t.height))?`lo`:`hi`,m.e.setPointerCapture(e.pointerId),b(e)}),m.e.addEventListener(`pointermove`,e=>y&&b(e)),m.e.addEventListener(`pointerup`,()=>y=null);let x=()=>{try{o?.s.stop()}catch{}o=null,S.lastChild.textContent=`Play on loop`},S=$(`button`,{class:`btn sm`,onclick:async()=>{if(o){x();return}if(!h)return;let e=await Y.play(t,{bus:h,g:1.2});e&&(e.s.loop=!0,o=e,s=Y.c.currentTime,S.lastChild.textContent=`Stop`)}},a3(`play`,16),$(`span`,null,`Play on loop`));e.append(m.e,$(`div`,{style:`display:flex;gap:18px;align-items:center;margin-top:10px;flex-wrap:wrap`},S,v,$(`span`,{class:`mute`},`Drag the two amber lines to isolate a band. A spectrogram helps you listen; it can’t locate anything by itself.`))),_();let C=()=>{m.draw(),this.raf=requestAnimationFrame(C)};C(),this.cleanup.push(x)}sunTool(e,t){let n=304,r=60,i=()=>new Date(Date.UTC(2026,0,1+n,12)),a=$(`p`,{style:`margin-top:8px`}),o=c3(`spec`,(e,t,i)=>{let a=e=>e/365*t,o=e=>(90-e)/180*i;for(let n=0;n<t;n+=3)for(let r=0;r<i;r+=3){let a=i6(90-r/i*180,new Date(Date.UTC(2026,0,1+n/t*365,12))),o=a/24;e.fillStyle=a===0?`#0a1024`:a===24?`#f3c871`:`rgb(${30+190*o},${50+130*o},${78+40*o})`,e.fillRect(n,r,3,3)}e.strokeStyle=`#fff`,e.lineWidth=1,e.beginPath(),e.moveTo(a(n),0),e.lineTo(a(n),i),e.moveTo(0,o(r)),e.lineTo(t,o(r)),e.stroke(),e.fillStyle=`#fff`,e.font=`12px Manrope Variable`;for(let t of[60,30,0,-30,-60])e.fillText(t===0?`Equator`:Math.abs(t)+(t>0?`° N`:`° S`),6,o(t)-3);`JFMAMJJASOND`.split(``).forEach((n,r)=>e.fillText(n,(r+.4)/12*t,i-6))});o.e.style.height=`180px`,o.e.style.cursor=`crosshair`;let s=()=>{let e=i6(r,i()),t=r6(r,0,new Date(Date.UTC(2026,0,1+n,12))),s=0;for(let e=90;e>40;e-=.1)if(i6(e,i())>0){s=e;break}a.textContent=`${i().toLocaleDateString(`en-GB`,{day:`numeric`,month:`long`,timeZone:`UTC`})} at ${Math.abs(r).toFixed(0)}° ${r>=0?`north`:`south`}: ${e===0?`the sun does not rise`:e===24?`the sun does not set`:`${Math.floor(e)} h ${Math.round(e%1*60)} min of daylight, noon sun ${t.el.toFixed(0)}° high`}.${s&&s<89.9?` North of ${s.toFixed(1)}° it stays down all day.`:``}`,o.draw()},c=!1,l=e=>{let t=o.e.getBoundingClientRect();n=Math.max(0,Math.min(364,(e.clientX-t.left)/t.width*365)),r=Math.max(-89,Math.min(89,90-(e.clientY-t.top)/t.height*180)),s()};o.e.addEventListener(`pointerdown`,e=>{c=!0,o.e.setPointerCapture(e.pointerId),l(e)}),o.e.addEventListener(`pointermove`,e=>c&&l(e)),o.e.addEventListener(`pointerup`,()=>c=!1);let u=$(`details`,{style:`margin-top:26px`,ontoggle:()=>s()},$(`summary`,{style:`cursor:pointer;font-weight:660;padding:6px 0`},`Daylight table: what the sun does at any latitude`),$(`p`,{class:`mute`,style:`margin:4px 0 10px`},`Drag across the year and up the globe. Dark is no sun at all, gold is midnight sun.`),o.e,a);t&&(u.open=!0),e.append(u),requestAnimationFrame(s)}board(){let e=this.s,t=e.c;this.body.classList.add(`bodyb`),this.cleanup.push(()=>this.body.classList.remove(`bodyb`));let n=$(`div`,{class:`cork`}),r=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.append(r),this.body.append(n);let i=new Map,a=new Map,o=null,s=null,c=()=>n.clientWidth,l=()=>n.clientHeight,u=t.evidence.map(e=>e.id),d=()=>c()<=820,f=t=>{if(e.pos[t])return e.pos[t];let n=u.indexOf(t),r=u.length;if(d()){let r=Math.max(3,Math.floor(c()/124)),i=(c()-108*r)/(r+1);return e.pos[t]=[(i+n%r*(108+i))/c(),(26+Math.floor(n/r)*142+n*37%9)/l()]}let i=Math.ceil(r/2),a=n<i,o=a?n:n-i,s=a?i:r-i,f=c(),p=a?.05:f>900?Math.min(.48,440/f):.05,m=.985-152/f;return e.pos[t]=[p+(m-p)*(s>1?o/(s-1):.5),(a?.07:.66)+(n*37%5-2)*.01]},p=e=>{let t=i.get(e);return[t.offsetLeft+t.offsetWidth/2,t.offsetTop+2]},m=()=>{r.replaceChildren();let n=(e,t,n,i,a,o=2.6)=>{let s=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),c=Math.min(46,Math.hypot(n-e,i-t)*.1),l=`M${e} ${t}Q${(e+n)/2} ${(t+i)/2+c} ${n} ${i}`;for(let[e,t,n]of[[`#0006`,o+.6,4],[a,o,0]]){let i=s.cloneNode();i.setAttribute(`d`,l),i.setAttribute(`fill`,`none`),i.setAttribute(`stroke`,e),i.setAttribute(`stroke-width`,String(t)),i.setAttribute(`transform`,`translate(0 ${n})`),i.setAttribute(`stroke-linecap`,`round`),r.append(i)}};for(let[r,a]of e.links)if(i.has(r)&&i.has(a)){let e=gv(t,r,a),[i,o]=p(r),[s,c]=p(a);n(i,o,s,c,e?.trap?`#c98a3a`:`#c3271a`)}if(s){let[e,t]=p(s.a);n(e,t,s.x,s.y,`#ff6a5a`,2)}},h=e=>{o=e,i.forEach((t,n)=>t.classList.toggle(`sel`,n===e))},g=(t,n)=>{if(t===n)return;let r=e.add(`link`,{a:t,b:n});if(!r)x(`You’ve already tied those two.`);else{if(r.ok){Y.ui(`link`,.8);let t=e.deduction(r.deduction);x(r.fresh?t.trap?`Careful. That one feels better than it is.`:`That holds.`:`Same conclusion by another route.`),r.fresh&&!t.trap&&Y.play(`n_link`,{bus:Y.voice})}else Y.ui(`nolink`,.8),x(`Those two don’t limit each other. Look for a pair where one rules something out.`);b()}},_=r=>{let a=t.evidence.find(e=>e.id===r),o=$(`div`,{class:`card`,tabindex:`0`,role:`button`,"aria-label":`${a.name}. Press Enter to pick it, then Enter on another card to connect them.`},$(`div`,{class:`tack`,title:`Drag to another card to connect`}),this.pic(r),a.name),u=null,d=o.firstChild;return d.addEventListener(`pointerdown`,e=>{e.stopPropagation(),e.preventDefault(),s={a:r,x:e.clientX-n.getBoundingClientRect().left,y:e.clientY-n.getBoundingClientRect().top},d.setPointerCapture(e.pointerId),Y.ui(`cork`,.5)}),d.addEventListener(`pointermove`,e=>{if(!s)return;let t=n.getBoundingClientRect();s.x=e.clientX-t.left,s.y=e.clientY-t.top,m()}),d.addEventListener(`pointerup`,e=>{if(!s)return;s=null;let t=document.elementsFromPoint(e.clientX,e.clientY).map(e=>e.closest?.(`.card`)).find(e=>e&&e!==o);if(t)for(let[e,n]of i)n===t&&g(r,e);m()}),o.addEventListener(`pointerdown`,e=>{u={x:e.clientX,y:e.clientY,l:o.offsetLeft,t:o.offsetTop,mv:!1},o.setPointerCapture(e.pointerId),o.style.zIndex=String(10+performance.now()%1e6|0)}),o.addEventListener(`pointermove`,t=>{if(!u)return;let n=t.clientX-u.x,i=t.clientY-u.y;if(Math.abs(n)+Math.abs(i)>5&&(u.mv=!0),u.mv){let t=Math.max(0,Math.min(c()-o.offsetWidth,u.l+n)),a=Math.max(8,Math.min(l()-o.offsetHeight,u.t+i));o.style.left=t+`px`,o.style.top=a+`px`,e.pos[r]=[t/c(),a/l()],m()}}),o.addEventListener(`pointerup`,()=>{u&&!u.mv?v(r):u&&(Y.ui(`cork`,.3),e.link?.send(`card`,{id:r,p:e.pos[r]})),u=null}),o.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),v(r))}),o},v=e=>{if(o&&o!==e){let t=o;h(null),g(t,e)}else h(o===e?null:e)},y=()=>{let t=c(),n=l();i.forEach((e,r)=>{let[i,a]=f(r);e.style.left=Math.min(t-(d()?110:152),i*t)+`px`,e.style.top=Math.min(n-150,a*n)+`px`}),e.deds.forEach((r,i)=>{let o=a.get(r);if(!o)return;let s=`ded:`+r,c=40+Math.ceil(u.length/Math.max(3,Math.floor(t/124)))*142,l=e.pos[s]??=d()?[(8+i%2*(t/2-4))/t,(c+Math.floor(i/2)*178+i%2*14)/n]:t>1100?[.03+i%5*.195,(i<5?.335:.47)+i%2*.045]:[.05+i%4*.235,i<4?.335+i%2*.035:.6];o.style.left=Math.max(4,Math.min(t-o.offsetWidth-4,l[0]*t))+`px`,o.style.top=Math.min(n-160,l[1]*n)+`px`}),m()},b=()=>{for(let t of e.found.keys())if(!i.has(t)){let e=_(t);i.set(t,e),n.append(e)}for(let t of e.deds)if(!a.has(t)){let r=e.deduction(t),i=$(`div`,{class:`ded`+(r.trap?` trap`:``)},$(`b`,null,r.title),r.text),o=null;i.style.pointerEvents=`auto`,i.style.cursor=`grab`,i.addEventListener(`pointerdown`,e=>{o={x:e.clientX,y:e.clientY,l:i.offsetLeft,t:i.offsetTop},i.setPointerCapture(e.pointerId)}),i.addEventListener(`pointermove`,n=>{if(!o)return;let r=o.l+n.clientX-o.x,a=o.t+n.clientY-o.y;i.style.left=r+`px`,i.style.top=a+`px`,e.pos[`ded:`+t]=[r/c(),a/l()]}),i.addEventListener(`pointerup`,()=>o=null),a.set(t,i),n.append(i)}y()},x=e=>{},S=this.nova(e=>{x=e});n.append(S),this.sync=b,b();let C=new ResizeObserver(y);C.observe(n),this.cleanup.push(()=>C.disconnect()),e.found.size?e.links.length?x(b6(e)):x(`Drag from one red pin to another, or click two cards. Look for pairs where one rules something out.`):x(`The board is empty. Come back when you’ve logged two things.`)}nova(e){let t=this.s,n=$(`p`,{"aria-live":`polite`}),r=e=>{n.textContent=e};e(r);let i=[[`What do we have?`,()=>v6(t)],[`What next?`,()=>b6(t)],[`What contradicts me?`,()=>y6(t)]],a=$(`input`,{placeholder:`Ask NOVA about this case`,"aria-label":`Ask NOVA`,maxLength:120}),o=$(`button`,{onclick:()=>{let e=t.c.hints.findIndex((e,n)=>!t.hints.includes(n));if(e<0){r(`That was my last one.`);return}let n=t.c.hints[e];n.cost>t.credits?r(`That costs ${n.cost} and you have ${t.credits}.`):t.add(`hint`,{i:e})&&(r(n.text),Y.ui(`type`,.6),s())}}),s=()=>{let e=t.c.hints.findIndex((e,n)=>!t.hints.includes(n));o.textContent=e<0?`No hints left`:`Buy a hint (${t.c.hints[e].cost} of ${t.credits} credits)`};return s(),$(`div`,{class:`novas`},$(`div`,{class:`hd`},$(`i`),`NOVA`),n,t.blackbox?null:$(`div`,{class:`qs`},i.map(([e,t])=>$(`button`,{onclick:()=>{r(t()),Y.ui(`click`,.3)}},e)),o),$(`form`,{onsubmit:e=>{e.preventDefault(),a.value.trim()&&(r(t.blackbox?`Black box. I’m only allowed to listen.`:x6(t,a.value)),a.value=``)}},a,$(`button`,{class:`btn sm`,type:`submit`},`Ask`)))}map(){let e=this.s,t=this.globe;this.mapOn=!0,this.o.setGlobe(!0),t.u.uMap.value=1,t.u.uCloud.value=0,t.clear();let n=$(`div`,{class:`on`,style:`position:absolute;inset:0;touch-action:none;cursor:crosshair`}),r=$(`div`,{class:`lbls`}),i=$(`div`,{class:`side`}),a=$(`div`,{class:`mapui`},n,r,i);this.body.append(a);let o=null,s=-1,c=()=>{let n=e.field();t.tint(e.blackbox?null:n.inS,e.blackbox?new Set:n.out,e.blackbox?void 0:n.lat)},l=()=>{o&&t.pins.remove(o),o=e.pin?t.pin(e.pin.lat,e.pin.lon,[1.6,.42,.22]):null},u=()=>{let n=e.field(),r=e.pin,a=r?t.near(r.lat,r.lon):null,o=r?t.country(r.lat,r.lon):null;r3(i,$(`div`,{class:`bx`},$(`h3`,null,r?`Your pin`:`Place your pin`),r?[$(`p`,null,o?.name??`Open water`,a?$(`span`,{class:`mute`},`, ${a.km<12?`at`:Math.round(a.km)+` km from`} ${a.name}`):null),$(`p`,{class:`mono mute`},a6(r.lat,r.lon,3)),$(`div`,{style:`display:flex;gap:8px;margin-top:12px;flex-wrap:wrap`},$(`button`,{class:`btn go sm`,"data-first":``,onclick:()=>this.argue()},`Submit final answer`),o&&!e.cand.some(e=>e.iso===o.iso)?$(`button`,{class:`btn sm`,onclick:()=>{e.cand.push({iso:o.iso,name:o.name,k:50}),e.add(`candidate`,{iso:o.iso,name:o.name}),d(),u()}},`Shortlist`):null)]:$(`p`,{class:`mute`},`Drag to turn the globe, scroll to zoom, click to place the pin. You get one final answer.`)),$(`div`,{class:`bx`},$(`h3`,null,`Shortlist`),e.cand.length?e.cand.map(t=>{let r=!e.blackbox&&(n.out.has(t.iso)||n.inS&&!n.inS.has(t.iso)),i=$(`span`,{class:`mono`},t.k+`%`);return $(`div`,{class:`cand`},$(`div`,{class:`t`},$(`span`,{style:r?`text-decoration:line-through;color:#8d9aa1`:``},t.name),$(`span`,{style:`display:flex;gap:6px;align-items:center`},i,$(`button`,{class:`ib`,style:`width:30px;height:30px`,"aria-label":`Remove `+t.name,onclick:()=>{e.cand=e.cand.filter(e=>e!==t),u()}},a3(`close`,14)))),$(`input`,{type:`range`,min:`0`,max:`100`,value:String(t.k),"aria-label":`Confidence in ${t.name}`,oninput:e=>{t.k=+e.target.value,i.textContent=t.k+`%`},onchange:()=>e.add(`confidence`,{iso:t.iso,k:t.k})}),r?$(`small`,{class:`amb`},`Fails something on your board`):null)}):$(`p`,{class:`mute`},`Pin a country and shortlist it to keep score of your own certainty. These numbers are yours, not the game’s.`)),$(`div`,{class:`bx`},$(`h3`,null,`What your board allows`),e.blackbox?$(`p`,{class:`mute`},`Black box: the map won’t help you.`):n.inS||n.lat?[n.inS?$(`p`,null,n.inS.size?[...n.inS].map(e=>t.geo.countries.find(t=>t[1]===e)?.[0]).filter(Boolean).slice(0,9).join(`, `)+(n.inS.size>9?` and ${n.inS.size-9} more`:``):`Nothing. Two of your connections disagree.`):null,n.lat?$(`p`,{class:`mute`},`Between ${n.lat[0]}° and ${n.lat[1]}° north`):null]:$(`p`,{class:`mute`},`Connect evidence on the board and the globe narrows with it.`)))},d=()=>{let t=e.cand.reduce((e,t)=>e+t.k,0);t>100&&e.cand.forEach(e=>e.k=Math.round(e.k/t*100))},f=null,p=new Map,m=0;n.addEventListener(`pointerdown`,e=>{p.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.setPointerCapture(e.pointerId),f={x:e.clientX,y:e.clientY,mv:0},m=0}),n.addEventListener(`pointermove`,e=>{let n=e.clientX/innerWidth*2-1,r=1-e.clientY/innerHeight*2;if(p.has(e.pointerId)&&(p.set(e.pointerId,{x:e.clientX,y:e.clientY}),p.size===2)){let[e,n]=[...p.values()],r=Math.hypot(e.x-n.x,e.y-n.y);m&&t.zoom(m/r),m=r,f&&(f.mv=99)}else if(f){let n=e.clientX-f.x,r=e.clientY-f.y;f.mv+=Math.abs(n)+Math.abs(r),t.orbit(n,r),f.x=e.clientX,f.y=e.clientY}else{let e=t.ray(n,r);s=(e?t.country(e.lat,e.lon):null)?.id??-1,t.u.uHover.value=s}});let h=n=>{if(p.delete(n.pointerId),f&&f.mv<7&&n.type===`pointerup`){let r=t.ray(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2);r&&(e.add(`pin`,r),l(),Y.ui(`pin`,.8),u())}f=null};n.addEventListener(`pointerup`,h),n.addEventListener(`pointercancel`,h),n.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0032))},{passive:!1});let g=n=>{if(!n.target.closest(`input`)){if(n.key===`ArrowLeft`)t.orbit(24,0);else if(n.key===`ArrowRight`)t.orbit(-24,0);else if(n.key===`ArrowUp`)t.orbit(0,24);else if(n.key===`ArrowDown`)t.orbit(0,-24);else if(n.key===`+`||n.key===`=`)t.zoom(.8);else if(n.key===`-`)t.zoom(1.25);else if(n.key.toLowerCase()===`p`)e.add(`pin`,{lat:t.lat,lon:((t.lon+180)%360+360)%360-180}),l(),Y.ui(`pin`,.8),u();else return;n.preventDefault()}};addEventListener(`keydown`,g),this.cleanup.push(()=>removeEventListener(`keydown`,g)),t.loaded.then(()=>{c(),l(),u()}),t.geo||i.append($(`div`,{class:`bx`},`Loading the globe…`)),this.sync=()=>{c(),l(),u()};let _=[],v=0,y=()=>{if(this.raf=requestAnimationFrame(y),!t.geo||v++%2)return;let e=innerWidth,n=innerHeight,a=t.dist-1,o=[],s=i.getBoundingClientRect(),c=0,l=this.root.querySelector(`header`).getBoundingClientRect().bottom,u=this.body.getBoundingClientRect().top,d=(i,a,d,f,p)=>{let m=t.screen(a,d,e,n);if(!m.front||m.x<20||m.x>e-20||m.y<l+8||m.y>n-14||m.x+p/2>s.left-6&&m.x-p/2<s.right+6&&m.y<s.bottom+8&&m.y>s.top-8)return;for(let e of o)if(Math.abs(e[1]-m.y)<17&&Math.abs(e[0]-m.x)<(e[2]+p)/2+8)return;o.push([m.x,m.y,p]);let h=_[c]??=r.appendChild($(`div`));h.className=`lbl `+f,h.textContent=i,h.style.left=m.x+`px`,h.style.top=m.y-u+`px`,h.style.display=``,c++},f=a>1.5?2:a>.8?3:a>.4?4:a>.2?5:7;if(a>.1)for(let e of t.geo.countries)e[5]<=f&&c<60&&d(e[0],e[3],e[4],`c`,e[0].length*8);let p=a>.9?-1:a>.45?0:a>.25?2:a>.13?4:a>.07?6:8;if(p>=0)for(let e of t.geo.cities){if(e[3]>p||c>95)break;Math.abs(e[1]-t.lat)>62*a+3||d(e[0],e[1],e[2],`city`,e[0].length*7+10)}for(let e=c;e<_.length;e++)_[e].style.display=`none`};y()}argue(){let e=this.s,t=[...e.found.keys()],n=new Set,r=Math.min(3,t.length),i=$(`button`,{class:`btn go`,disabled:r>0,onclick:()=>{o.remove(),this.stop(),this.off.forEach(e=>e()),this.open_=!1,this.root.remove(),this.o.onSubmit([...n])}},`Send final answer`),a=this.globe.country(e.pin.lat,e.pin.lon),o=$(`div`,{class:`veil on`,style:`display:grid;place-items:center;padding:16px`,role:`dialog`,"aria-label":`Final answer`},$(`div`,{style:`background:#101417;border-radius:6px;padding:26px 28px;width:min(720px,100%);max-height:92vh;overflow:auto`},$(`h2`,{style:`font-size:28px;margin-bottom:8px`},r?`What makes you sure?`:`Submit without evidence?`),$(`p`,{class:`mute`,style:`margin-bottom:6px`},r?`Choose the ${r===1?`one piece`:r+` pieces`} of evidence that best support ${a?.name??`this pin`}. The strongest argument scores highest.`:`You can, but there’s nothing behind it.`),$(`div`,{class:`pols`,style:`font-family:var(--hand)`},t.map(t=>{let a=$(`button`,{class:`pol`,"aria-pressed":`false`,onclick:()=>{n.has(t)?n.delete(t):n.size<3&&n.add(t),a.classList.toggle(`cur`,n.has(t)),a.style.outline=n.has(t)?`3px solid #62d4e6`:``,a.setAttribute(`aria-pressed`,String(n.has(t))),i.disabled=n.size<r,Y.ui(`cork`,.4)}},this.pic(t),e.c.evidence.find(e=>e.id===t).name);return a})),$(`div`,{style:`display:flex;gap:10px;justify-content:flex-end;margin-top:22px;flex-wrap:wrap`},$(`button`,{class:`btn quiet`,onclick:()=>o.remove()},`Keep investigating`),i)));this.root.append(o),o3(o)()}};function w6(e,t){let n=e.length;for(let r=1,i=0;r<n;r++){let a=n>>1;for(;i&a;a>>=1)i^=a;i^=a,r<i&&([e[r],e[i]]=[e[i],e[r]],[t[r],t[i]]=[t[i],t[r]])}for(let r=2;r<=n;r<<=1){let i=-2*Math.PI/r,a=Math.cos(i),o=Math.sin(i);for(let i=0;i<n;i+=r){let n=1,s=0;for(let c=0;c<r/2;c++){let l=i+c,u=l+r/2,d=e[u]*n-t[u]*s,f=e[u]*s+t[u]*n;e[u]=e[l]-d,t[u]=t[l]-f,e[l]+=d,t[l]+=f;let p=n*a-s*o;s=n*o+s*a,n=p}}}}var T6=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),E6={rovinj:[23.4,-90],hongkong:[-8,-15],longyearbyen:[-22.8,13]},eb=()=>J.settings.motion||J.settings.safe;async function tb(e){e.state=`title`;let t=e.ensureGlobe();await t.loaded,e.view.override={scene:t.scene,cam:t.cam},t.u.uMap.value=0,t.u.uCloud.value=.95;let n=t.u.uSun.value,r=e.view.post;Object.assign(r,{sig:1,exposure:1.05,bloom:.22,fade:1,sat:1.05,con:1.06,vig:.5});let i=nb();t.scene.add(i.g);let a=-1,o=!0,s=0,c=0,l=e=>{let r=e*.012,a=34+Math.sin(r)*4,o=8+e*.55,c=ny(a,o,1),l=c.clone().multiplyScalar(1.3-s*.25),u=ny(a+17,o+24,1);t.cam.position.copy(l),t.cam.up.copy(c),t.cam.lookAt(u.multiplyScalar(1.02+s*.05)),t.cam.fov=44-s*18,t.cam.near=.001;let d=ny(a-12,o+101,1);n.copy(d).normalize(),t.sync(e);let f=new U;t.cam.getWorldDirection(f);let p=f.clone().cross(c).normalize();i.g.position.copy(l).addScaledVector(f,.3).addScaledVector(p,.098+Math.sin(e*.05)*.008).addScaledVector(c,.052),i.g.quaternion.setFromRotationMatrix(new cr().lookAt(new U,f.clone().add(p.clone().multiplyScalar(-.8)),c)),i.g.rotateX(.4),i.sun.value.copy(n)};e.tick=(e,t)=>{a<0&&(a=t),c+=(1-c)*e*.6,o&&l(t-a+20),r.glitch=eb()?0:Math.max(0,r.glitch-e*.8)};let u=!J.seenIntro,d=$(`h1`,{class:`mark`,"data-t":`SIGNAL
  LOST`},$(`span`,null,`SIGNAL`),$(`span`,{class:`l2`},`LOST`)),f=$(`div`,{class:`title`},d,$(`p`,{class:`sub`},`The world is hiding in plain sight.`),$(`div`,{class:`row`},$(`button`,{class:`btn go`,"data-first":``,onclick:()=>void p()},`Establish connection`),$(`button`,{class:`btn`,onclick:()=>e.station(`settings`)},a3(`gear`,18),`Settings`),u?null:$(`button`,{class:`btn quiet`,onclick:()=>{f.remove(),h(!0)}},`Replay the first transmission`))),p=async()=>{await Y.init(),Y.ui(`click`,.7),f.classList.remove(`in`),f.style.pointerEvents=`none`;let n=performance.now();if(!eb()){Y.ui(`boom`,.5);let e=()=>{let t=T6((performance.now()-n)/1500);s=t,t<1&&o&&requestAnimationFrame(e)};e(),await s3(1050),r.glitch=1,Y.ui(`static`,.5),await s3(420)}o=!1,Y.score(null,{fade:1.5}),await e.fade(!0,300),f.remove(),t.scene.remove(i.g),e.tick=null,r.fade=0,t.cam.fov=38,t.u.uMap.value=1,await e.hq(!0)},m=()=>{J.seenIntro=!0,Cv(),f.classList.add(`on`),e.ui.append(f),f.offsetWidth,f.classList.add(`in`),eb()||(d.classList.add(`gx`),setTimeout(()=>d.classList.remove(`gx`),900)),o3(f)()},h=async(t=!1)=>{if(!u&&!t){r.fade=0,m();return}await Y.init();let n=!1,i=()=>{n=!0,e.skip=null,Y.hushVoice()};e.skip=i;let a=async e=>{let t=performance.now()+e;for(;!n&&performance.now()<t;)await s3(40)};r.fade=1,Y.score(`m_intro`,{once:!0,g:1.7});let o=$(`div`,{style:`position:absolute;inset:0`},$(`button`,{class:`btn quiet on`,style:`position:absolute;right:22px;bottom:20px`,onclick:i},`Skip`)),s=$(`i`,{style:`position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2px;border-radius:50%;background:#4de0a0;box-shadow:0 0 16px 3px #4de0a0aa`});o.append(s),e.ui.append(o),Y.ui(`static`,.22),await a(2600);let c=async e=>{for(let t=0;t<e&&!n;t++){let e=$(`span`,{class:`coords`,style:`left:${8+Math.random()*74}%;top:${10+Math.random()*74}%`},a6(Math.random()*150-70,Math.random()*360-180));o.append(e),await a(130+Math.random()*180),e.remove()}},l=async e=>{eb()||(r.glitch=1,r.fade=.25,Y.ui(`static`,.3),await a(e),r.fade=1)};for(let[e,t]of[[`v_intro1`,`If you’re receiving this transmission, something has gone wrong.`],[`v_intro2`,`We don’t know where it originated. We don’t know who sent it.`],[`v_intro3`,`And we don’t know how long it will remain accessible.`]].entries()){if(n)break;let r=await Y.say(t[0],t[1],`Unknown sender`);c(3+e*2),await a(r*1e3*.7),e&&await l(150+e*60),await a(r*1e3*.3+120)}s.remove(),n||await a(900),o.remove(),e.skip=null,n&&Y.ui(`boom`,.6),eb()||(r.glitch=1,r.flash=.5);let d=performance.now(),f=()=>{let e=(performance.now()-d)/1600;r.fade=Math.max(0,1-e),r.flash=Math.max(0,.5-e),e<1&&requestAnimationFrame(f)};f(),await s3(eb()?50:500),m()};if(u){r.fade=1;let t=$(`div`,{class:`pre on`},$(`div`,{class:`dot`}),$(`p`,{style:`font-size:20px;max-width:30ch`},`A signal is waiting.`),$(`button`,{class:`btn go`,"data-first":``,onclick:()=>{t.remove(),h()}},`Receive it`),$(`p`,{class:`mute`,style:`max-width:40ch`},`Best with headphones. The opening flickers; you can turn that off.`),$(`label`,{style:`display:flex;gap:12px;align-items:center`},$(`input`,{type:`checkbox`,class:`sw on`,checked:J.settings.safe,onchange:e=>{J.settings.safe=e.target.checked,Cv()}}),`No flicker or glitching`));e.ui.append(t),o3(t)()}else h()}function nb(){let e=new di,t={value:new U(1,0,0)},n=(e,n=1)=>new du({glslVersion:gt,side:2,uniforms:{s:t},vertexShader:`precision highp float;in vec3 position,normal;uniform mat4 projectionMatrix,viewMatrix,modelMatrix;out vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;in vec3 n,p;uniform vec3 s;layout(location=0) out vec4 o;void main(){float d=max(dot(n,s),0.);vec3 c=${e};o=vec4(c*(d*${(2.6*n).toFixed(1)}+.035)+vec3(.02,.05,.10)*(.5-.5*n.y),1.);}`}),r=new xs(new nl(.011,.012,.018),n(`vec3(.72,.60,.36)*(.7+.3*step(.5,fract(p.x*420.+p.y*300.)))`));e.add(r);let i=n(`mix(vec3(.05,.09,.24),vec3(.5,.55,.62),max(step(.93,fract(p.x*230.)),step(.90,fract(p.y*170.))))`);for(let t of[-1,1]){let r=new xs(new nl(.04,.014,4e-4),i);r.position.x=t*.029,e.add(r);let a=new xs(new rl(6e-4,6e-4,.008),n(`vec3(.6)`));a.rotation.z=Math.PI/2,a.position.x=t*.008,e.add(a)}let a=new xs(new eu(.0085,24,10,0,6.3,0,1),n(`vec3(.85)`,.8));return a.rotation.x=Math.PI/2,a.position.z=-.017,e.add(a),{g:e,sun:t}}async function rb(e,t,n,r){let i=t.s,a=t.w,o=e.view,s=o.post,c=e.globe,l=i.pin,u=n.dist<25e3;e.state=`cinema`;let d=!1,f=$(`div`,{class:`rev`}),p=$(`button`,{class:`btn quiet on`,style:`position:absolute;right:22px;bottom:20px;z-index:3`,onclick:()=>m()},`Skip`),m=()=>{d=!0,e.skip=null};e.skip=m,e.ui.append(f,p);let h=o.cam,g=new U(...a.reveal.from),_=new U(...a.reveal.to),v=new U(...a.reveal.look),y=h.position.clone();Y.score(null,{fade:1.6}),Y.hush(0,1.6),s.dof=0;let b=$(`div`,{class:`co`});f.append(b);let x=a6(n.actual.lat,n.actual.lon),S=0,C=0,w=!1,T=0,E=!1,D=!1,O=null,k=eb()?.6:1,A=s.lens,ee=()=>{s.lens=A,c.u.uLine.value=0,D&&(D=!1,o.override=null,o.grade()),o.bands.forEach(e=>e.w=9999),s.sig=1,s.glitch=0,s.fade=0,s.ping=-1,o.resetExposure()},j=()=>{let e=$(`div`,{class:`nm`},$(`h1`,{class:`disp`},i.c.report.place.split(`,`)[0]),$(`p`,null,i.c.report.country+(u?``:`. You were ${o6(n.dist)} away.`)));f.append(e)};await new Promise(t=>{e.tick=(e,r)=>{C||=r;let a=d?99:(r-C)/k*(eb()?1.6:1);if(S===0){if(s.fade=T6(a/1.1),a>1.5){let e=Math.min(x.length,Math.floor((a-1.5)*13));e>T&&(T=e,b.textContent=x.slice(0,e),!d&&e%2&&Y.ui(`type`,.5))}h.position.copy(y),a>4&&(S=1,b.remove(),d||Y.score(`m_reveal`,{once:!0,g:1.75}))}if(S===0&&a<4&&a>.1&&!E&&(E=!0),S===1){let t=a-4;s.fade=Math.max(0,1-t/.5),E&&(E=!1,s.sig=0,o.bands.forEach(e=>{e.set(g.x,g.y,g.z,0)}),eb()||(s.glitch=1)),o.bands.forEach((e,n)=>{let r=t-.6-n*.85;e.w=r>0?1+r*5+r*r*r*1.6:0}),s.glitch=Math.max(0,s.glitch-e);let r=T6(t/8.2);if(h.position.lerpVectors(g,_,r),h.position.y=g.y+(_.y-g.y)*r*r,ib(h,v.clone().lerp(new U(v.x,v.y+6,v.z),r)),h.fov=58,h.updateProjectionMatrix(),a>11.2){S=2,eb()||(s.glitch=1),d||Y.ui(`static`,.35),D=!0,o.override={scene:c.scene,cam:c.cam},c.clear(),c.u.uMap.value=0,c.u.uCloud.value=.55,c.u.uGlow.value=1,s.exposure=1.1,s.bloom=.2,c.u.uSun.value.copy(ny(...E6[i.c.id])).normalize(),c.u.uCity.value=2,c.u.uLine.value=.42,s.lens=0,c.jump(n.actual.lat,n.actual.lon,1.1);let e=n.dist>9e6?3.1:n.dist>2e6?2.7:n.dist>4e5?1.9:1.55;c.fly(n.actual.lat,n.actual.lon,e),c.pin(l.lat,l.lon,[1.7,.5,.25],.8),O=c.arc(l,n.actual,u?[.3,1.6,1.1]:[1.7,.8,.3]),c.pin(n.actual.lat,n.actual.lon,[.3,1.8,1.9],1)}}if(S===2&&(s.glitch=Math.max(0,s.glitch-e*1.6),O&&(O.value=T6((a-12.3)/2.6)),c.tick(e*.5,r),a>15.6&&(c.zoom(1-e*(a-15.6)*3.4),s.flash=eb()?0:T6((a-16.3)/.7),eb()&&(s.fade=T6((a-16.3)/.7))),a>17&&(S=3,w=!0)),w&&(w=!1,ee(),s.flash=eb()||d?0:1,Y.hush(.9,5),Y.broken(1),j(),d&&Y.score(`m_reveal`,{once:!0,g:1.75}),setTimeout(()=>void Y.say(`n_`+i.c.id,i.c.report.place+`.`,`NOVA`),1500),setTimeout(()=>void Y.say(u?`n_close`:`n_far`,u?`You found it.`:`Not there. But you were listening to the right things.`,`NOVA`),4300)),S===3){s.flash=Math.max(0,s.flash-e*.8),s.fade=Math.max(0,s.fade-e*1.5);let n=(r-C)*.02;h.position.set(_.x+Math.sin(n*3)*3.2,_.y*.55+3+Math.sin(n*2)*1.2,_.z+Math.cos(n*2)*1.5),ib(h,v),h.fov=54,h.updateProjectionMatrix();let i=new U;h.getWorldDirection(i),Y.listener(h.position,i),(d?r-C>0&&++T>170:a>24.5)&&(S=4,t())}if(S===4){let e=(r-C)*.02;h.position.set(_.x+Math.sin(e*3)*3.2,_.y*.55+3+Math.sin(e*2)*1.2,_.z+Math.cos(e*2)*1.5),ib(h,v)}d&&S<3&&(S=3,w=!0,b.remove(),T=0)}}),e.skip=null,p.remove(),f.remove();let M={caseId:i.c.id,score:n.parts.total,parts:n.parts,dist:n.dist,actual:n.actual,lat:l.lat,lon:l.lon,seconds:Math.round(i.elapsed),hints:i.cost,deductions:i.deds.filter(e=>!i.deduction(e).trap),traps:i.deds.filter(e=>i.deduction(e).trap),argument:r,events:i.events,at:Date.now(),coop:i.link&&!t.o.duel?i.link.peers.find(e=>!e.me)?.name:void 0,blackbox:i.blackbox},N=e.record(M,i);v3.publish(),i.link?.send(t.o.duel?`result`:`revealed`,{score:M.score,dist:M.dist,lat:l.lat,lon:l.lon}),ab(e,M,{gain:N,shot:await e.photo(),rival:t.rival})}var ib=(e,t)=>{e.up.set(0,1,0),e.lookAt(t)};function ab(e,t,n={}){let r=mv.find(e=>e.id===t.caseId),i=t.actual,a=t.dist<25e3,o=(e,t,n)=>$(`div`,{class:`bar`},$(`span`,null,e),$(`i`,{style:`--w:${Math.max(0,Math.min(100,t/n*100))}%`}),$(`span`,null,t.toLocaleString(`en-US`))),s=r.evidence.filter(e=>!t.events.some(t=>t.type===`evidence`&&t.id===e.id)),c=e=>r.evidence.find(t=>t.id===e)?.name??e,l=e=>$(`ul`,null,e.map(e=>$(`li`,null,e))),u=`SIGNAL LOST, case ${r.no}
${a?`Located`:`Missed by `+o6(t.dist)}. ${t.score.toLocaleString(`en-US`)} points in ${s6(t.seconds)}.
${r.evidence.map(e=>t.argument.includes(e.id)?`◆`:s.includes(e)?`◇`:`◈`).join(``)}  ${t.deductions.length}/5 connections`,d=$(`img`,{alt:`Result card`,style:`width:100%;border-radius:4px;display:none;margin-top:14px`}),f=$(`div`,{class:`report`,role:`dialog`,"aria-label":`Investigation report`},$(`div`,{class:`in`},$(`h1`,null,a?`It was ${r.report.place}`:`It was ${r.report.place}, not there`),$(`p`,{class:`mute mono`},a6(i.lat,i.lon)),$(`div`,{class:`big`},$(`b`,null,t.score.toLocaleString(`en-US`)),$(`span`,{class:`mute`},`points${n.gain?`, ${n.gain.toLocaleString(`en-US`)} experience`:``}`)),$(`p`,null,a?`Your pin was ${o6(t.dist)} from the camera.`:`Your pin was ${o6(t.dist)} away.`,t.coop?` Solved with ${t.coop}.`:``,n.rival?` `+n.rival:``),$(`section`,null,o(`Accuracy`,t.parts.accuracy,5e3),o(`Connections`,t.parts.reasoning,2e3),o(`Argument`,t.parts.argument,1e3),o(`Efficiency`,t.parts.efficiency,1e3),o(`Time`,t.parts.time,1e3)),$(`section`,null,$(`h2`,null,`Why here`),$(`p`,null,r.report.why)),$(`section`,null,$(`h2`,null,`Why it was hard`),$(`p`,null,r.report.hard)),$(`section`,null,$(`h2`,null,`Your argument`),t.argument.length?l(t.argument.map(e=>`${c(e)}${r.report.key.includes(e)?`, one of the strongest pieces here`:``}`)):$(`p`,{class:`mute`},`None given.`),s.length?$(`p`,{class:`mute`,style:`margin-top:8px`},`You walked past: ${s.map(e=>e.name.toLowerCase()).join(`, `)}.`):null),$(`section`,null,$(`h2`,null,`About ${r.report.place.split(`,`)[0]}`),l(r.report.context),$(`p`,{class:`mute`,style:`margin-top:8px;font-size:14px`},`The place and these facts are real. The street you walked is an artistic reconstruction, and the transmission is fiction.`)),$(`section`,null,$(`h2`,null,`Replay`),sb(t)),$(`section`,{style:`display:flex;gap:10px;flex-wrap:wrap`},$(`button`,{class:`btn go`,"data-first":``,onclick:()=>{f.remove(),n.back?n.back():e.hq()}},n.back?`Back`:`Return to headquarters`),$(`button`,{class:`btn`,onclick:async()=>{try{await navigator.clipboard.writeText(u),e.toast(`Result copied`,`It doesn’t give the place away.`)}catch{e.toast(`Copy was blocked`,`Select the text by hand instead.`,!0)}}},a3(`copy`,16),`Copy result`),n.shot?$(`button`,{class:`btn`,onclick:()=>{ob(t,n.shot,a).then(e=>{d.src=e,d.style.display=`block`,d.scrollIntoView({behavior:`smooth`,block:`center`})})}},`Make a picture card`):null),d));e.ui.append(f),o3(f)(),Y.ui(`stamp`,.7)}async function ob(e,t,n){let r=mv.find(t=>t.id===e.caseId),i=document.createElement(`canvas`);i.width=1200,i.height=630;let a=i.getContext(`2d`),o=new Image;o.src=t,await o.decode();let s=Math.max(1200/o.width,630/o.height);a.filter=`saturate(.9)`,a.drawImage(o,(1200-o.width*s)/2,(630-o.height*s)/2,o.width*s,o.height*s),a.filter=`none`;let c=a.createLinearGradient(0,0,0,630);c.addColorStop(0,`#05070933`),c.addColorStop(1,`#050709ee`),a.fillStyle=c,a.fillRect(0,0,1200,630),a.fillStyle=`#fff`,a.font=`780 84px "Archivo Variable"`,a.letterSpacing=`-3px`,a.fillText(r.title,56,440,1088),a.letterSpacing=`0px`,a.font=`600 34px "Manrope Variable"`,a.fillText(`${e.score.toLocaleString(`en-US`)} points. ${n?`Located in `+s6(e.seconds):`Missed by `+o6(e.dist)}.`,58,506),a.fillStyle=`#62d4e6`;for(let e=0;e<=100;e++)a.fillRect(58+e*10.8,560,2,e%10?10:20);return a.fillStyle=`#fff`,a.font=`780 26px "Archivo Variable"`,a.fillText(`SIGNAL LOST`,58,70),i.toDataURL(`image/jpeg`,.9)}function sb(e){let t=mv.find(t=>t.id===e.caseId),n=Math.max(30,e.seconds),r=e=>t.evidence.find(t=>t.id===e)?.name??String(e),i=e=>({start:`Stepped inside`,lock:`Recovered ${pv.find(t=>t.id===e.band)?.name.toLowerCase()}`,evidence:`Logged: ${r(e.id)}`,link:e.ok?`Connected ${r(e.a).toLowerCase()} and ${r(e.b).toLowerCase()}: ${t.deductions.find(t=>t.id===e.deduction)?.title}`:`Tried ${r(e.a).toLowerCase()} with ${r(e.b).toLowerCase()}. Nothing.`,hint:`Bought a hint`,pin:`Moved the pin to ${a6(Number(e.lat),Number(e.lon),1)}`,candidate:`Shortlisted ${e.name}`,confidence:`Changed their mind about a country`,submit:`Sent the final answer`,orbit:`Heard from orbit`})[e.type]??e.type,a=e.events.filter(e=>e.type!==`confidence`),o=$(`u`),s=$(`p`,{style:`min-height:48px`}),c=(e,t)=>e===`lock`?`d`:e===`link`?t?`d`:`w`:e===`hint`?`w`:e===`pin`?`x`:``,l=e=>{o.style.left=e/n*100+`%`;let t=a.filter(t=>t.t<=e+.01).pop();s.textContent=t?`${s6(t.t)}. ${i(t)}.`:`Drag along the line.`},u=$(`div`,{class:`tl2 on`},a.map(e=>$(`b`,{class:c(e.type,e.ok),style:`left:${Math.min(99.6,e.t/n*100)}%`,title:i(e)})),o),d=$(`input`,{type:`range`,min:`0`,max:String(n),step:`.5`,value:`0`,"aria-label":`Replay position`,oninput:()=>l(+d.value)}),f=0,p=$(`button`,{class:`btn sm`,onclick:()=>{f?(clearInterval(f),f=0,p.lastChild.textContent=`Play`):(+d.value>=n&&(d.value=`0`),p.lastChild.textContent=`Stop`,f=window.setInterval(()=>{let e=+d.value+n/260;d.value=String(e),l(e),(e>=n||!p.isConnected)&&(clearInterval(f),f=0,p.lastChild.textContent=`Play`)},50))}},a3(`play`,15),$(`span`,null,`Play`));return l(0),$(`div`,null,u,d,$(`div`,{style:`display:flex;gap:16px;align-items:flex-start;margin-top:6px`},p,s))}async function cb(e){e.state=`cinema`,e.player.on=!1,e.player.free(),e.nav?.remove();let t=e.ensureGlobe();await t.loaded,Y.score(`m_finale`,{once:!0,g:1.6}),Y.hush(.35,3);let n=e.view.post;await e.fade(!0,900),e.cleanUi(),e.state=`cinema`,e.view.override={scene:t.scene,cam:t.cam},t.clear(),t.u.uMap.value=0,t.u.uCloud.value=.5,t.u.uCity.value=2.4,t.u.uLine.value=.3,n.exposure=1.15,n.bloom=.22;let r={lat:52.2,lon:62};t.u.uSun.value.copy(ny(-10,-70)).normalize(),t.jump(48,40,3),t.fly(50,60,2.35);let i=[],a=!1,o=0,s=0;e.skip=()=>{a=!0,e.skip=null},e.tick=(e,r)=>{s||=r,t.tick(e*.25,r),t.orbit(-e*5,0),i.forEach(t=>t.value=Math.min(1,t.value+e*.22)),n.glitch=eb()?0:Math.max(0,n.glitch-e)};let c=async e=>{let t=performance.now()+e;for(;!a&&performance.now()<t;)await s3(40)};await e.fade(!1,1500),await c(1500);let l=mv.map(e=>J.results[e.id].actual);for(let e of l)t.pin(e.lat,e.lon,[.3,1.7,1.8]),Y.ui(`ping`,.5),await c(700);let u=await Y.say(_v[0].id,_v[0].text);await c(u*1e3+500);for(let e of l)i.push(t.arc(e,r,[1.8,.85,.3])),Y.ui(`lock`,.35),await c(900);await c(2600),u=await Y.say(_v[1].id,_v[1].text),await c(u*1e3+700),t.pin(r.lat,r.lon,[2,.5,.3],1.5),eb()||(n.glitch=1),Y.ui(`static`,.4),await c(1500),await e.fade(!0,900),t.u.uCity.value=1,t.u.uLine.value=0,e.view.override=null;let d=$(`div`,{class:`pre on`},$(`p`,{class:`mono sig`,style:`font-size:17px`},`Station Six. You are here.`));e.ui.append(d),await e.fade(!1,900),await c(1800),u=await Y.say(_v[2].id,_v[2].text,`You`),await c(u*1e3+1200),r3(d,$(`h1`,{style:`font-size:clamp(34px,5vw,68px);max-width:16ch`},`The world is hiding in plain sight.`),$(`p`,{class:`mute`,style:`max-width:46ch`},`You’ve closed the first chain, The Missing Frequency. The three places are real; go and see them. Station Six, the voice and the signal are fiction.`),$(`button`,{class:`btn go`,"data-first":``,onclick:()=>{J.finale=!0,Cv(),e.hq()}},`Return to headquarters`)),o3(d)(),o++,J.finale=!0,Cv(),e.skip=null}var lb=e=>(88+e*20).toFixed(1),ub=e=>Math.round(e*360),db={form:`Form recovered.`,colour:`Colour recovered.`,language:`Language recovered.`,distance:`Distance recovered.`,sound:`Sound recovered.`},fb=class{g;s;w;o;active=!1;book;wave=new Map;hud;goal=$(`p`,{class:`goal`});prompt=$(`div`,{class:`prompt`,style:`opacity:0`});dot=$(`div`,{class:`dotc`});rxE;rx={up:!1,i:-1,f:.5,p:.5,hold:0,m:0,near:0,turn:0};scope;dial;comp;hot=null;insp=null;ping=-1;glitch=1;off;f=new U;why=``;ended=!1;rxI=$(`span`,null);rxS=$(`span`,{class:`mono`});sf=$(`input`,{type:`range`,min:`0`,max:`1`,step:`.001`,"aria-label":`Frequency`});sp=$(`input`,{type:`range`,min:`0`,max:`1`,step:`.001`,"aria-label":`Phase`});comms=null;rival=``;commsList=$(`div`,{class:`chat`});keysE;brief=null;mm;wh;constructor(e,t,n,r){this.g=e,this.s=t,this.w=n,this.o=r;let i=e.view;n.anchors.forEach((e,t)=>{i.bands[t].set(e.p[0],e.p[1]+(n.floor?.(e.p[0],e.p[2])??0),e.p[2],0),i.hot[t].set(i.bands[t].x,i.bands[t].y,i.bands[t].z,0)}),i.post.sig=0,i.post.lens=n.rain?.55:0,i.post.glitch=1,Y.enter(n,!0),Y.hush(.55),Y.broken(0),this.book=new C6(t,e.ensureGlobe(),{onClose:()=>{this.resume()},onSubmit:e=>void this.finish(e),setGlobe:t=>{e.view.override=t?{scene:e.globe.scene,cam:e.globe.cam}:null,t?(e.globe.u.uGlow.value=1,e.view.resetExposure(),e.view.post.exposure=1,e.view.post.bloom=.12):e.view.grade()}}),this.scope=c3(``,(e,t,n)=>this.drawScope(e,t,n)),this.dial=c3(``,(e,t)=>this.drawDial(e,t)),this.comp=c3(``,(e,t)=>this.drawCompass(e,t)),this.comp.e.className=`cmp`,this.rxE=$(`div`,{class:`rx`,role:`group`,"aria-label":`Receiver`},this.scope.e,$(`div`,{class:`ln`},this.rxI,this.rxS,$(`button`,{class:`rxc`,onclick:()=>this.toggleRx()},`Lower`)),$(`div`,{class:`sl on`},this.sf,this.sp)),this.sf.oninput=()=>{this.rx.f=+this.sf.value},this.sp.oninput=()=>{this.rx.p=+this.sp.value};let a=[[`R`,`Receiver`,()=>this.toggleRx()],[`E`,`Inspect`,()=>this.use()],[`Q`,`Ping`,()=>this.doPing()],[`J`,`Casebook`,()=>this.open(`notes`)],[`B`,`Board`,()=>this.open(`board`)],[`M`,`Map`,()=>this.open(`map`)]];t.link&&a.push([`C`,`Talk`,()=>this.toggleComms()]),a.push([`Esc`,`Menu`,()=>this.menu()]),this.keysE=$(`div`,{class:`keys on`},a.map(([e,t,n])=>$(`button`,{onclick:n,tabindex:`-1`},t,$(`kbd`,null,e)))),this.hud=$(`div`,{class:`hud off`},$(`div`,{class:`tl`},$(`h2`,null,t.c.title),this.dial.e,this.goal),this.comp.e,this.keysE,this.dot,this.prompt,this.rxE),e.ui.prepend($(`div`,{class:`play`},this.hud,e.stick())),this.off=t.on((e,t)=>this.event(e,t)),e.tick=(e,t)=>this.update(e,t),e.canvas.onclick=()=>{this.active&&this.hot&&(e.player.locked||document.body.classList.contains(`touch`))&&this.use()},this.mm=t=>{this.rx.i>=0&&this.rx.up&&this.active&&e.player.locked&&(this.rx.f=pb(this.rx.f+t.movementX*55e-5),this.rx.p=mb(this.rx.p-t.movementY*.0011))},this.wh=e=>{this.rx.i>=0&&this.rx.up&&this.active&&(this.rx.f=pb(this.rx.f+Math.sign(e.deltaY)*.0022))},addEventListener(`pointermove`,this.mm),addEventListener(`wheel`,this.wh,{passive:!0}),this.showBrief(),t.link&&this.buildComms()}dispose(){this.off(),removeEventListener(`pointermove`,this.mm),removeEventListener(`wheel`,this.wh),Y.receiver(!1),this.book.open_&&this.book.root.remove()}showBrief(){let e=this.s.c,t=(e,t)=>$(`li`,null,$(`span`,null,e),$(`span`,null,t));this.brief=$(`div`,{class:`brief on`},$(`p`,{class:`no`},`Incoming transmission ${e.no}. Signal at 18%.`),$(`h1`,null,e.title),$(`ul`,null,t(`Architecture`,e.origin.arch),t(`Vegetation`,e.origin.veg),t(`Language`,e.origin.lang),t(`Climate`,e.origin.climate),t(`Coordinates`,`unavailable`)),$(`div`,{class:`row`},$(`button`,{class:`btn go`,onclick:()=>this.start()},`Step inside`),$(`button`,{class:`btn quiet`,onclick:()=>void this.g.hq()},`Back to headquarters`)),$(`p`,{class:`mute`,style:`margin-top:14px;font-size:14px;max-width:56ch`},`The place is real. This is an artistic reconstruction of it, and the story around it is fiction.`)),this.g.ui.append(this.brief),o3(this.brief)(),Y.ui(`static`,.5)}start(){this.brief?.remove(),this.brief=null,this.active=!0,this.g.player.on=!0,this.hud.classList.remove(`off`),this.g.player.lock(),Y.score(`m_`+this.w.id,{fade:9,g:.55}),J.seenHowto||(J.seenHowto=!0,Cv(),this.later(()=>void Y.say(`n_howto`,`This place is broken. Walk toward the noise, raise the receiver, and tune until the beating stops.`,`NOVA`),900)),this.objective()}resume(){this.active=!this.ended,this.g.player.on=this.active,this.hud.classList.toggle(`off`,!this.active),this.g.paused=!1,this.active&&!document.body.classList.contains(`touch`)&&this.g.player.lock(),Y.hush(this.s.locks.has(`sound`)?1:.75)}quiet=!1;later(e,t){setTimeout(()=>{!this.ended&&this.g.field===this&&e()},t)}event(e,t){if(e.type===`lock`&&this.recovered(e.band,t),e.type===`evidence`&&!t&&!this.quiet&&this.g.toast(`Your partner logged something`,this.s.c.evidence.find(t=>t.id===e.id)?.name),e.type===`orbit`){let n=this.s.c.orbital.find(t=>t.id===e.id);n&&!t&&(this.g.toast(`From orbit: `+n.name,n.obs),Y.ui(`ping`,.4))}e.type===`link`&&!t&&e.ok&&!this.quiet&&this.g.toast(`Your partner connected two cards`,this.s.deduction(e.deduction).title),this.s.found.size>=2&&!this.s.links.length&&e.type===`evidence`&&this.s.found.size===3&&this.later(()=>void Y.say(`n_board`,`You have enough to start connecting. Open the board.`,`NOVA`),1600),this.o.duel&&this.s.link?.send(`rival`,{locks:this.s.locks.size,found:this.s.found.size,deds:this.s.deds.length}),this.objective()}recovered(e,t){let n=this.w.anchors.findIndex(t=>t.band===e);this.wave.set(n,.1),this.glitch=1,Y.ui(`lock`,.9),Y.ui(`wave`,.8),Y.recover(e);let r=this.s.locks.size;if(Y.broken(r/5),!this.quiet){this.later(()=>void Y.say(`n_`+e,db[e],`NOVA`),500);let t=this.s.c.voice[e];this.later(()=>void Y.say(t.id,t.text),2500)}if(e===`sound`){Y.hush(1,3);let e=this.s.c.evidence.find(e=>e.kind===`message`);e&&this.later(()=>{this.s.add(`evidence`,{id:e.id})&&this.g.toast(`Logged: `+e.name,e.obs)},6800)}r===5&&this.later(()=>{Y.say(`n_restored`,`Signal restored. Now read it. What happened here, and where are we?`,`NOVA`)},8200),Y.score(`m_`+this.w.id,{g:.55+r*.09}),this.g.achieve(`first`)}objective(){let e=this.s,t=e.next,n=e.c.evidence.length-e.found.size;this.goal.textContent=(this.rival?this.rival+` `:``)+(t&&!e.locks.size?document.body.classList.contains(`touch`)?`Open the receiver and follow the needle to the first carrier.`:`Raise the receiver with R and follow the needle to the first carrier.`:t&&e.found.size<e.locks.size?`Next carrier: ${pv.find(e=>e.id===t).name.toLowerCase()}. Inspect anything you can read on the way.`:t?`Next carrier: ${pv.find(e=>e.id===t).name.toLowerCase()}.`:e.found.size<2?`The place is whole. Inspect what doesn’t fit.`:e.links.length?e.deds.filter(t=>!e.deduction(t).trap).length<3?`${n?n+` more to find. `:``}Connect cards that rule something out.`:`When you’re sure, open the map and place your pin.`:`Open the board and connect what you have.`)}key(e){if(this.brief)return;if(this.book.open_){(e.code===`KeyJ`||e.code===`KeyB`&&this.book.tab===`board`||e.code===`KeyM`&&this.book.tab===`map`)&&this.book.close();return}if(this.insp){e.code===`KeyE`&&this.insp.k>=1&&this.endInspect();return}if(!this.active||e.repeat)return;let t={KeyR:()=>this.toggleRx(),KeyE:()=>this.use(),KeyQ:()=>this.doPing(),KeyJ:()=>this.open(`notes`),KeyT:()=>this.open(`analyzer`),KeyB:()=>this.open(`board`),KeyM:()=>this.open(`map`),KeyC:()=>this.toggleComms()};t[e.code]&&(e.preventDefault(),t[e.code]())}escape(){return this.brief?!1:this.book.open_?(this.book.close(),!0):this.insp?(this.endInspect(),!0):this.rx.up?(this.toggleRx(),!0):this.active&&!this.ended?(this.menu(),!0):!1}menu(){this.g.sheet(`Paused`,[$(`p`,{class:`mute`,style:`margin-bottom:18px`},`${this.s.integrity}% recovered, ${this.s.found.size} of ${this.s.c.evidence.length} pieces logged.`),$(`div`,{style:`display:grid;gap:10px;max-width:320px`},$(`button`,{class:`btn go`,onclick:()=>{this.g.closePanel(),this.resume()}},`Keep investigating`),$(`button`,{class:`btn`,onclick:()=>this.g.station(`settings`)},`Settings`),$(`button`,{class:`btn`,onclick:()=>void this.g.hq()},`Abandon case and leave`)),$(`h2`,{style:`font-size:21px;margin:30px 0 8px`},`How it works`),...hb()])}open(e){this.brief||this.insp||this.ended||!this.active||(this.rx.up&&this.toggleRx(),this.active=!1,this.g.player.on=!1,this.g.player.free(),this.hud.classList.add(`off`),this.g.ui.append(this.book.root),this.book.open(e),Y.hush(.35))}doPing(){this.ping>=0&&this.ping<.9||(this.ping=0,this.g.view.pingP.copy(this.g.view.cam.position),Y.ui(`ping`,.5))}toggleRx(){this.active&&(!this.s.next&&!this.rx.up?this.g.toast(`Nothing left to tune`,`All five carriers are locked.`):(this.rx.up=!this.rx.up,this.rxE.classList.toggle(`up`,this.rx.up),this.keysE.style.visibility=this.rx.up&&innerWidth<1100?`hidden`:``,Y.receiver(this.rx.up),Y.ui(`click`,.5),this.rx.up||(this.rx.i=-1)))}canRead(e){return!e.needs||this.s.locks.has(e.needs)}use(){let e=this.hot;if(!e||!this.active||this.insp)return;let t=this.s.c.evidence.find(t=>t.id===e.id);if(!this.canRead(e)){Y.ui(`error`,.35);return}this.rx.up&&this.toggleRx(),this.active=!1,this.g.player.on=!1,this.g.player.free(),this.hud.classList.add(`off`);let n=this.g.view.cam;if(t.kind===`audio`){Y.ui(`shutter`,.4),Y.play(t.audio,{bus:Y.voice,g:.9,dur:9}),this.insp={ev:e,k:1,from:n.position.clone(),q:n.quaternion.clone(),fov:n.fov,to:n.position.clone(),tq:n.quaternion.clone(),tf:n.fov,dir:1,e:null},this.log(e.id,null),this.card(e.id);return}let r=this.w.floor?.(e.cam[0],e.cam[2])??0,i=new U(...e.p).distanceTo(n.position)>14?n.position.clone():new U(e.cam[0],e.cam[1]+(this.w.floor?r*.5:0),e.cam[2]),a=new U(...e.p),o=a.distanceTo(i);new ui().position.copy(i);let s=innerWidth>820?.26:0,c=Math.max(9,Math.min(58,2*Math.atan(e.r*1.75/o)*57.3)),l=new U().subVectors(a,i).cross(new U(0,1,0)).normalize(),u=a.clone().addScaledVector(l,s*o*Math.tan(c/114.6)*(innerWidth/innerHeight)),d=new cr().lookAt(i,u,new U(0,1,0));this.insp={ev:e,k:0,from:n.position.clone(),q:n.quaternion.clone(),fov:n.fov,to:i,tq:new pn().setFromRotationMatrix(d),tf:c,dir:1,e:null},Y.ui(`open`,.3)}log(e,t){let n=!this.s.found.has(e);return n&&(this.s.add(`evidence`,{id:e}),Y.ui(`found`,.6)),t&&this.s.photo(e,t),n}card(e){let t=this.s.c.evidence.find(t=>t.id===e),n=$(`div`,{class:`insp on`,role:`dialog`,"aria-label":t.name},$(`h2`,null,t.name),$(`p`,null,t.obs),this.s.blackbox?null:$(`p`,{class:`q`},t.matters),$(`div`,{class:`row`},$(`button`,{class:`btn go sm`,"data-first":``,onclick:()=>this.endInspect()},`Keep looking`),$(`button`,{class:`btn sm`,onclick:()=>{this.endInspect(!0),this.book.sel=e,this.active=!0,this.open(`analyzer`)}},a3(`lens`,16),`Analyze`)));this.insp.e=n,this.g.ui.append(n),o3(n)()}endInspect(e=!1){let t=this.insp;!t||t.dir<0||(t.e?.remove(),t.dir=-1,Y.hushVoice(),e?(this.insp=null,this.restoreCam(t.fov)):Y.ui(`close`,.3))}restoreCam(e){let t=this.g.view.cam;t.fov=e,t.updateProjectionMatrix(),this.g.view.post.dof=0}update(e,t){let n=this.g.view,r=n.cam,i=this.s,a=this.g;if(!(this.brief||this.book.open_||a.panel)&&!this.ended&&(i.elapsed+=e),this.book.open_){this.book.mapOn?a.globe.tick(e,t):a.paused=!0,this.book.mapOn&&(a.paused=!1);return}a.paused=!1;let o=this.rx.up&&this.rx.i>=0;if(this.brief){let e=t*.05;r.position.set(this.w.spawn.p[0]+Math.sin(e)*.5,1.75+(this.w.floor?.(this.w.spawn.p[0],this.w.spawn.p[2])??0),this.w.spawn.p[2]),r.rotation.set((this.w.spawn.pitch??0)+.03,this.w.spawn.yaw-.26+Math.sin(e*1.3)*.05,0,`YXZ`)}else if(this.insp)this.inspect(e);else{let t=a.player;o&&t.keys.has(`KeyW`),t.update(e,r,!this.active||o)}r.getWorldDirection(this.f),Y.listener(r.position,this.f);for(let[t,r]of this.wave){let i=r+e*(3.2+r*.62);this.wave.set(t,i),n.bands[t].w=i,i>420&&(n.bands[t].w=9999,this.wave.delete(t))}i.locks.size===5&&!this.wave.size&&(n.post.sig=1),this.ping>=0&&(this.ping+=e,n.post.ping=this.ping,this.ping>4&&(this.ping=-1,n.post.ping=-1));let s=J.settings.motion||J.settings.safe;this.glitch=Math.max(0,this.glitch-e*.75);let c=i.locks.size<5&&!s&&Math.sin(t*.9)*Math.sin(t*2.3+1)>.93?.22*(1-i.locks.size/5):0;n.post.glitch=s?0:Math.max(this.glitch*.55,c);let l=-1,u=1e9,d=i.next,f=a.player.p;if(this.w.anchors.forEach((t,r)=>{let a=!i.locks.has(t.band),o=Math.hypot(t.p[0]-f.x,t.p[2]-f.z),s=t.band===d;n.hot[r].w+=((a?s?this.rx.up?1:.62:this.rx.up?.4:.14:0)-n.hot[r].w)*Math.min(1,e*4),a&&(s?o-6:o)<u&&(s||o<2.6)&&(u=s?o-6:o,l=r)}),l>=0){let e=this.w.anchors[l],t=e.p[0]-f.x,n=e.p[2]-f.z,r=Math.hypot(t,n);this.rx.near=Math.max(0,1-r/26);let o=Math.atan2(-t,-n)-a.player.yaw;if(o=Math.atan2(Math.sin(o),Math.cos(o)),this.rx.turn=o,this.rx.up&&r<2.7&&this.rx.i!==l){this.rx.i=l;let t=i.c.carriers[e.band];this.rx.f=pb(t[0]+(t[0]>.5?-1:1)*(.2+.12*(l*37%10)/10)),this.rx.p=mb(t[1]+.33),this.rx.hold=0,Y.ui(`hover`,.5)}}o?this.tune(e):this.rx.up&&(Y.tune(.5,.5+.4*(1-this.rx.near),this.rx.near*this.rx.near,this.rx.near*.5),this.rxI.textContent=this.rx.near>.9?`Close. Keep walking.`:Math.abs(this.rx.turn)<.35?`Carrier ahead`:this.rx.turn>0?`Turn left`:`Turn right`,this.rxS.textContent=`signal ${Math.round(this.rx.near*100)}%`),this.active&&!o?this.look(r):this.active&&(this.prompt.style.opacity=`0`,this.dot.classList.remove(`hot`)),this.hud.classList.contains(`off`)||(this.dial.draw(t),this.comp.draw(t),this.rx.up&&this.scope.draw(t))}look(e){let t=null,n=0,r=new U;for(let i of this.w.evidence){r.set(...i.p).sub(e.position);let a=r.length(),o=r.normalize().dot(this.f),s=i.r===0||this.s.c.evidence.find(e=>e.id===i.id)?.kind===`audio`,c=Math.cos(s?a<6?.3:.22:Math.max(.035,Math.atan(i.r/a)*.95));if((s?a<7||a>15:a<6.5||i.r/a>.055)&&o>c&&o-c>-1&&o>n){if(s&&!this.canRead(i))continue;n=o,t=i}}let i=t?this.canRead(t):!1,a=t?t.id+i+this.s.found.has(t.id):``;if(a!==this.why){if(this.why=a,this.hot=t,t){let e=this.s.c.evidence.find(e=>e.id===t.id),n=pv.find(e=>e.id===t.needs);r3(this.prompt,i?[$(`kbd`,null,`E`),$(`span`,null,e.kind===`audio`?`Record what you’re hearing`:this.s.found.has(e.id)?`Look again`:`Inspect`)]:$(`span`,{class:`why`},`Too corrupted. Recover ${n?.name.toLowerCase()} first.`)),i&&Y.ui(`hover`,.2)}this.prompt.style.opacity=t?`1`:`0`,this.dot.classList.toggle(`hot`,!!t&&i)}}inspect(e){let t=this.insp,n=this.g.view.cam,r=J.settings.motion?20:1.05,i=t.k;t.k=Math.max(0,Math.min(1,t.k+e*r*t.dir));let a=t.k*t.k*(3-2*t.k);n.position.lerpVectors(t.from,t.to,a),n.quaternion.slerpQuaternions(t.q,t.tq,a),n.fov=t.fov+(t.tf-t.fov)*a,n.updateProjectionMatrix();let o=new U(...t.ev.p).distanceTo(n.position);this.g.view.post.focus=Math.min(60,o),this.g.view.post.dof=o>30?0:a*.8,t.dir>0&&i<1&&t.k>=1&&!t.e&&(Y.ui(`shutter`,.6),this.g.view.post.flash=J.settings.safe?0:.35,this.g.photo().then(e=>{this.log(t.ev.id,e||null)}),this.card(t.ev.id)),this.g.view.post.flash=Math.max(0,this.g.view.post.flash-e*1.6),t.dir<0&&t.k<=0&&(this.insp=null,this.restoreCam(t.fov),this.why=`-`,this.resume())}tune(e){let t=this.rx,n=this.w.anchors[t.i].band,r=this.s.c.carriers[n],i=this.g.player.keys,a=i.has(`ShiftLeft`)?.25:1;if(this.s.locks.has(n)){t.i=-1;return}let o=this.g.player.move,s=(i.has(`KeyD`)||i.has(`ArrowRight`)?1:0)-(i.has(`KeyA`)||i.has(`ArrowLeft`)?1:0)+o.x,c=(i.has(`KeyW`)||i.has(`ArrowUp`)?1:0)-(i.has(`KeyS`)||i.has(`ArrowDown`)?1:0)+o.y;t.f=pb(t.f+s*e*.085*a),t.p=mb(t.p+c*e*.15*a),this.sf.value=String(t.f),this.sp.value=String(t.p);let l=Math.abs(t.f-r[0]),u=Math.min(Math.abs(t.p-r[1]),1-Math.abs(t.p-r[1])),d=Math.max(0,1-l/.13)*.62+Math.max(0,1-u/.3)*.38;t.m=d;let f=l<.0085&&u<.028;t.hold=f?t.hold+e:Math.max(0,t.hold-e*2),Y.tune(r[0],t.f,1,d);let p=this.blind();this.rxI.textContent=f?`Hold it there`:p?`No reference signal. Ask orbit for the carrier.`:l>.02?`A and D shift the pitch until the wobble stops`:`W and S slide the wave until the two lines meet`,this.rxS.textContent=`${lb(t.f)} MHz  ${ub(t.p)}°`,t.hold>.85&&(l<.0025&&u<.008&&this.g.achieve(`ear`),this.s.add(`lock`,{band:n}),t.i=-1,this.toggleRx())}blind(){return!!this.s.link&&!this.o.duel&&this.s.link.peers.some(e=>e.role===`orbital`)}drawScope(e,t,n){let r=this.rx,i=performance.now()/1e3;e.strokeStyle=`#17262b`,e.lineWidth=1,e.beginPath();for(let r=1;r<12;r++)e.moveTo(t*r/12,0),e.lineTo(t*r/12,n-26);e.moveTo(0,(n-26)/2),e.lineTo(t,(n-26)/2),e.stroke();let a=(n-26)/2,o=(n,r,i,o,s,c=[])=>{e.strokeStyle=i,e.lineWidth=o,e.setLineDash(c),e.beginPath();for(let i=0;i<=t;i+=2){let o=i/t,c=Math.sin((o-.5)*(18+n*46)+r*6.2832)*a*.62*Math.sin(Math.PI*o)**.6,l=a+c+(s?(Math.random()-.5)*s:0);i?e.lineTo(i,l):e.moveTo(i,l)}e.stroke(),e.setLineDash([])};if(r.i>=0){let i=this.s.c.carriers[this.w.anchors[r.i].band];this.blind()||o(i[0],i[1],`#e5a651`,1.6,0,[3,4]),o(r.f,r.p,`#62d4e6`,2.4,(1-r.m)*26),r.hold>0&&(e.fillStyle=`#62d4e6`,e.fillRect(0,n-29,t*Math.min(1,r.hold/.85),3))}else{e.strokeStyle=`#62d4e6`,e.lineWidth=1.6,e.beginPath();for(let n=0;n<=t;n+=2){let o=n/t,s=.5-r.turn/Math.PI*.5,c=Math.exp(-(((o-s)*9)**2))*r.near,l=a+(Math.random()-.5)*(34-24*c)-c*a*.85*(.75+.25*Math.sin(o*160+i*22));n?e.lineTo(n,l):e.moveTo(n,l)}e.stroke()}let s=n-24;for(let r=0;r<=100;r++){let i=r/100*t;e.fillStyle=r%10?`#4b585e`:`#aab6bb`,e.fillRect(i,s,1,r%10?7:12),r%20==0&&r&&r<100&&(e.font=`10px JetBrains Mono Variable`,e.fillText(String(88+r/5),i+3,n-3))}let c=r.i>=0?r.f:.5-r.turn/Math.PI*.5;e.fillStyle=`#ff6a4d`,e.fillRect(Math.max(0,Math.min(1,c))*t-1,s-3,2.5,24)}drawDial(e,t){let n=this.s,r=n.integrity/100;for(let n=0;n<=50;n++){let i=n/50*(t-2);e.fillStyle=n/50<=r?`#62d4e6`:`#ffffff55`,e.fillRect(i,4,1.4,n%10?7:13)}e.fillStyle=`#fff`,e.fillRect(r*(t-3),0,2.4,20),e.font=`600 14px Manrope Variable`,e.shadowColor=`#000`,e.shadowBlur=5,e.fillStyle=`#fff`,e.fillText(`${n.integrity}% recovered`,0,38);let i=0;e.font=`600 12.5px Manrope Variable`;for(let t of pv){let r=n.locks.has(t.id),a=n.next===t.id;e.fillStyle=r?`#62d4e6`:a?`#fff`:`#ffffffa6`,e.fillText(t.name,i,55),i+=e.measureText(t.name).width+13}e.shadowBlur=0}drawCompass(e,t){let n=(-this.g.player.yaw*180/Math.PI%360+360)%360,r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`#fff0`),r.addColorStop(.25,`#fff`),r.addColorStop(.75,`#fff`),r.addColorStop(1,`#fff0`),e.fillStyle=r,e.shadowColor=`#000`,e.shadowBlur=4,e.font=`650 13px Manrope Variable`,e.textAlign=`center`;for(let r=-70;r<=70;r++){let i=Math.round(n+r),a=t/2+(i-n)/70*t/2;i%5||(e.fillRect(a,0,1,i%15?6:10),i%45==0&&e.fillText([`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`][(i/45%8+8)%8],a,26))}e.shadowBlur=0,e.fillStyle=`#ff6a4d`,e.fillRect(t/2-1,0,2,13),e.textAlign=`left`}buildComms(){let e=this.s.link;this.comms=$(`div`,{class:`novas`,style:`display:none`},$(`div`,{class:`hd`},$(`i`),`Partner line`),this.commsList,$(`div`,{class:`qs`},[`Yes`,`No`,`Say again`,`Higher`,`Lower`,`I need the carrier`,`Look at the board`,`I’m sure`].map(t=>$(`button`,{onclick:()=>e.send(`quick`,{text:t})},t))),this.s.silent?$(`p`,{class:`mute`,style:`margin-top:9px`},`Silent investigator: signals, cards and pins only.`):(()=>{let t=$(`input`,{placeholder:`Message`,maxLength:160,"aria-label":`Message your partner`});return $(`form`,{onsubmit:n=>{n.preventDefault(),t.value.trim()&&e.send(`chat`,{text:t.value.trim()}),t.value=``}},t,$(`button`,{class:`btn sm`,type:`submit`},`Send`))})()),this.g.ui.append(this.comms)}heard(e,t,n){this.commsList.append($(`div`,null,$(`b`,null,n?`You`:e),t)),this.commsList.scrollTop=1e6,n||(Y.ui(`ping`,.3),this.comms?.style.display===`none`&&this.g.toast(e,t))}toggleComms(){if(!this.comms)return;let e=this.comms.style.display===`none`;this.comms.style.display=e?``:`none`,e?(this.g.player.free(),(this.comms.querySelector(`input`)??this.comms.querySelector(`button`))?.focus()):this.g.player.lock()}async finish(e){this.ended=!0,this.active=!1,this.g.player.on=!1,this.hud.classList.add(`off`),this.comms?.remove(),this.g.view.override=null,this.g.view.grade(),this.g.paused=!1;let t=this.s.submit(e);Y.say(`n_submit`,`Final answer received. Stand by.`,`NOVA`),await s3(200);let n=await t;await rb(this.g,this,n,e)}},pb=e=>Math.max(0,Math.min(1,e)),mb=e=>(e%1+1)%1,hb=()=>[[`Tune`,`Each place is missing five things. Raise the receiver, follow the needle to a carrier, then match its pitch and phase. When the wobble between the two tones disappears, that part of the world comes back.`],[`Look`,`Nothing glows. If something is worth reading, the dot in the centre of your view opens. Some things need a particular carrier first.`],[`Connect`,`On the board, tie two cards together. A pair that rules something out becomes a finding and narrows the globe. Some pairs feel right and prove nothing.`],[`Commit`,`Place one pin, choose the three pieces of evidence behind it, and send it. You get one final answer.`]].map(([e,t])=>$(`div`,{class:`rowk`,style:`display:block`},$(`b`,null,e),$(`p`,{class:`mute`},t))),gb=e=>e>0&&!J.results[mv[e-1].id];function _b(e){let t=!1,n=$(`div`,null,mv.map((n,r)=>{let i=J.results[n.id],a=gb(r);return $(`button`,{class:`case`,disabled:a,"data-first":!a&&!i?``:null,onclick:()=>void e.begin(n.id,{blackbox:t})},$(`img`,{src:`./assets/img/${n.id}_${i?`found`:`lost`}.jpg`,alt:``,loading:`lazy`}),$(`div`,null,$(`span`,{class:`m`},a?`Locked. Close the case before it.`:i?`${n.report.place}. Best ${J.best[n.id].toLocaleString(`en-US`)}`:`${n.difficulty}. Case ${n.no}`),$(`h3`,null,n.title),$(`p`,null,i?`${n.report.country}. Open it again to beat your score.`:n.place+`.`)))}));e.sheet(`The Missing Frequency`,[$(`p`,{class:`mute`,style:`margin-bottom:12px`},`Three transmissions, one voice. Each place is real; what happened there is the fiction.`),n,$(`label`,{class:`set`,style:`margin-top:14px;cursor:pointer`},$(`span`,null,$(`b`,null,`Black box`),$(`small`,null,`No hints, no explanations, and the globe won’t narrow. Worth 25% more.`)),$(`input`,{type:`checkbox`,class:`sw`,onchange:e=>{t=e.target.checked,Y.ui(`click`,.4)}})),$(`div`,{class:`set`},$(`span`,null,$(`b`,null,`Daily lost signal`),$(`small`,null,`One coastline, five credits, the same for everyone today.`)),$(`button`,{class:`btn`,onclick:()=>void e8(e)},`Open today’s signal`))])}function vb(e){let t=mv.filter(e=>J.results[e.id]),n=(e,t)=>$(`button`,{class:`rowk`,style:`width:100%;text-align:left;font-weight:520;line-height:1.45`,onclick:()=>void Y.say(e,t)},$(`span`,null,t),a3(`play`,18));e.sheet(`Recovered transmissions`,[t.length?null:$(`p`,{class:`mute`},`Every carrier you lock releases one more line of the recording. Close a case and its lines are kept here.`),$(`div`,null,$(`h2`,{style:`font-size:20px;margin:6px 0 4px`},`First contact`),n(`v_intro1`,`If you’re receiving this transmission, something has gone wrong.`),n(`v_intro2`,`We don’t know where it originated. We don’t know who sent it.`),n(`v_intro3`,`And we don’t know how long it will remain accessible.`)),...t.map(e=>$(`div`,{style:`margin-top:22px`},$(`h2`,{style:`font-size:20px;margin-bottom:4px`},e.report.place),pv.map(t=>n(e.voice[t.id].id,e.voice[t.id].text)))),J.finale?$(`div`,{style:`margin-top:22px`},$(`h2`,{style:`font-size:20px;margin-bottom:4px`},`Station Six`),_v.map(e=>n(e.id,e.text)),$(`button`,{class:`btn`,style:`margin-top:14px`,onclick:()=>void cb(e)},`Draw the lines again`)):null])}function yb(e){let t=mv.filter(e=>J.results[e.id]);e.sheet(`Evidence wall`,[$(`p`,{class:`mute`,style:`margin-bottom:10px`},t.length?`Your finished boards, as you left them.`:`Boards are built inside a case. Finish one and it goes up on this wall.`),...t.map(t=>$(`button`,{class:`case`,onclick:()=>{e.closePanel(!0);let n=new h6(t,!1);for(let e of J.results[t.id].events)n.elapsed=e.t,n.add(e.type,Object.fromEntries(Object.entries(e).filter(([e])=>![`t`,`type`,`ok`,`fresh`,`deduction`].includes(e))),!1);n.done=!0;let r=new C6(n,e.ensureGlobe(),{onClose:()=>{e.paused=!1,e.player.on=e.state===`hq`},onSubmit:()=>{},setGlobe:t=>{e.view.override=t?{scene:e.globe.scene,cam:e.globe.cam}:null}});e.player.free(),e.player.on=!1,e.ui.append(r.root),r.open(`board`)}},$(`img`,{src:`./assets/img/${t.id}_found.jpg`,alt:``}),$(`div`,null,$(`span`,{class:`m`},`${J.results[t.id].deductions.length} of 5 connections`),$(`h3`,null,t.title),$(`p`,null,t.report.place)))),t.length?null:$(`button`,{class:`btn`,style:`margin-top:8px`,onclick:()=>_b(e)},`Choose a case`)])}function bb(e){let t=Object.values(J.results).sort((e,t)=>t.at-e.at);e.sheet(`Case archive`,[t.length?null:$(`p`,{class:`mute`},`Closed cases are filed here with a full replay: every pin, every connection, everything you walked past.`),...t.map(t=>{let n=hv(t.caseId);return $(`button`,{class:`case`,onclick:()=>{e.closePanel(!0),e.nav&&(e.nav.style.display=`none`),ab(e,t,{back:()=>{e.nav&&(e.nav.style.display=``),e.player.on=!0}})}},$(`img`,{src:`./assets/img/${n.id}_found.jpg`,alt:``}),$(`div`,null,$(`span`,{class:`m`},`${t.score.toLocaleString(`en-US`)} points, ${t.dist<25e3?`located`:o6(t.dist)+` off`}`),$(`h3`,null,n.title),$(`p`,null,`${n.report.place}. ${s6(t.seconds)}${t.coop?`, with `+t.coop:``}.`)))})])}function xb(e){let t=wv(),n=$(`input`,{value:J.name,maxLength:24,"aria-label":`Your name`,onchange:()=>{J.name=n.value.trim().slice(0,24)||`Investigator`,Cv()}}),r=c3(``,(e,n)=>{for(let r=0;r<=80;r++)e.fillStyle=r/80<=t.k?`#62d4e6`:`#47545a`,e.fillRect(r/80*(n-2),r%10?10:3,1.4,r%10?9:16)});r.e.style.cssText=`width:100%;height:22px;margin:12px 0 4px`;let i=Object.entries(J.skill).sort((e,t)=>t[1]-e[1]);e.sheet(`Your desk`,[$(`div`,{style:`display:grid;grid-template-columns:1fr auto;gap:14px;align-items:end`},n,$(`b`,{style:`font:660 21px/1.2 var(--disp);font-stretch:112%`},t.name)),r.e,$(`p`,{class:`mute`},t.next>t.from?`${J.xp.toLocaleString(`en-US`)} experience. ${(t.next-J.xp).toLocaleString(`en-US`)} to the next rank.`:`${J.xp.toLocaleString(`en-US`)} experience. Top rank.`),$(`div`,{class:`big3`},$(`div`,null,$(`b`,null,J.cases),$(`span`,null,`cases played`)),$(`div`,null,$(`b`,null,`${Object.keys(J.results).length}/${mv.length}`),$(`span`,null,`places found`)),$(`div`,null,$(`b`,null,J.cases?Math.round(J.accSum/J.cases*100)+`%`:`–`),$(`span`,null,`accuracy`)),$(`div`,null,$(`b`,null,Cb()),$(`span`,null,`day streak`))),i.length?$(`p`,{style:`margin-bottom:20px`},`You read ${i[0][0]} best.${i.length>1&&i[i.length-1][1]<i[0][1]?` Work on ${i[i.length-1][0]}.`:``}`):null,$(`h2`,{style:`font-size:21px;margin-bottom:4px`},`Achievements`),$(`div`,{class:`ach`},yv.map(e=>$(`div`,{class:J.ach[e.id]?`got`:``},a3(e.icon,28),$(`span`,null,e.name,$(`small`,null,e.what)))))]),requestAnimationFrame(()=>r.draw())}var Sb=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},Cb=()=>{let e=0,t=new Date;for(;;){let n=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`;if(J.daily[n])e++;else if(e||n!==Sb())break;t.setDate(t.getDate()-1)}return e};function wb(e){let t=J.settings,n=()=>{Cv(),Y.volumes(),document.body.classList.toggle(`calm`,t.motion),(e.state===`hq`||e.state===`field`)&&(e.view.cam.fov=t.fov,e.view.cam.updateProjectionMatrix())},r=(e,r,i,a,o,s=``)=>$(`div`,{class:`set`},$(`label`,{htmlFor:`s_`+e},r,s?$(`small`,null,s):null),$(`input`,{id:`s_`+e,type:`range`,min:String(i),max:String(a),step:String(o),value:String(t[e]),oninput:r=>{t[e]=+r.target.value,n()},onchange:()=>Y.ui(`click`,.4)})),i=(e,r,i)=>$(`label`,{class:`set`,style:`cursor:pointer`},$(`span`,null,r,$(`small`,null,i)),$(`input`,{type:`checkbox`,class:`sw`,checked:t[e],onchange:r=>{t[e]=r.target.checked,n()}})),a=$(`select`,{id:`s_q`,onchange:()=>{t.quality=a.value,Cv(),e.quality()}},[[`auto`,`Automatic`],[`cinematic`,`Cinematic`],[`high`,`High`],[`balanced`,`Balanced`],[`performance`,`Performance`],[`low`,`Low`]].map(([e,n])=>$(`option`,{value:e,selected:t.quality===e},n))),o=e=>$(`h2`,{style:`font-size:21px;margin:26px 0 4px`},e),s=!1,c=$(`button`,{class:`btn`,onclick:()=>{s?Tv():(s=!0,c.textContent=`Erase everything? Click again`)}},`Erase my progress`);e.sheet(`Settings`,[$(`div`,{class:`set`},$(`label`,{htmlFor:`s_q`},`Graphics`,$(`small`,null,`Automatic holds your frame rate steady by adjusting detail`)),a),r(`fov`,`Field of view`,52,86,1),o(`Sound`),r(`master`,`Overall`,0,1,.01),r(`music`,`Music`,0,1,.01),r(`sfx`,`World and effects`,0,1,.01),r(`voice`,`Voices`,0,1,.01),o(`Controls`),r(`sens`,`Look sensitivity`,.3,2.5,.05),i(`invert`,`Invert vertical look`,`Push up to look down`),o(`Comfort`),i(`subtitles`,`Subtitles`,`Captions for every voice line`),i(`motion`,`Reduce motion`,`No head sway, camera moves become cuts`),i(`safe`,`No flicker or glitching`,`Removes flashes and screen tearing`),o(`How to play`),...hb(),o(`Credits`),$(`p`,{class:`mute`},`Earth imagery: NASA Blue Marble and Black Marble. Clouds: Solar System Scope, CC BY 4.0. Geography: Natural Earth. Voices: Kokoro-82M. Rendering: three.js. Music, sound, textures, places and code were made for this game. The three places and the facts about them are real; Station Six and its transmissions are fiction.`),$(`div`,{style:`display:flex;gap:10px;flex-wrap:wrap;margin-top:22px`},e.state===`hq`?$(`button`,{class:`btn`,onclick:()=>{(async()=>{e.closePanel(!0),await e.fade(!0,500),e.cleanUi(),Y.leave(),Y.score(null),await tb(e),await e.fade(!1,10)})()}},`Back to title`):null,c)])}async function Tb(e){let t=$(`div`),n=mv[0].id,r=$(`div`,{class:`tabs`,style:`margin-bottom:10px;flex-wrap:wrap`}),i=async()=>{r3(r,mv.map(e=>$(`button`,{class:n===e.id?`cur`:``,onclick:()=>{n=e.id,i()}},`Case `+e.no))),r3(t,$(`p`,{class:`mute`},`Reading the board…`));let e=n,a=await v3.board(e);if(e===n){if(a?.length)r3(t,$(`table`,null,$(`thead`,null,$(`tr`,null,[``,`Investigator`,`Distance`,`Score`].map(e=>$(`th`,null,e)))),$(`tbody`,null,a.map((e,t)=>$(`tr`,{class:e.me?`me`:``},$(`td`,null,t+1),$(`td`,null,e.name),$(`td`,null,e.dist<25e3?`located`:o6(e.dist)),$(`td`,null,e.score.toLocaleString(`en-US`)))))));else{let n=J.best[e];r3(t,n?$(`div`,{class:`big3`},$(`div`,null,$(`b`,null,n.toLocaleString(`en-US`)),$(`span`,null,`your best`))):null,$(`p`,{class:`mute`},a?`Nobody has closed this case yet. The first name on the board could be yours.`:`Shared rankings appear when the game server is running. Your own bests are kept here either way.`))}}};e.sheet(`Leaderboard`,[r,t]),await i()}var Eb=null;async function e8(e){e.closePanel(!0),e.player.free(),e.player.on=!1;let t=e.ensureGlobe();await t.loaded,Eb??=await fetch(`./assets/earth/daily.json`).then(e=>e.json());let n=Sb(),r=Math.floor(new Date(n+`T12:00:00`).getTime()/864e5),i=Eb.map((e,t)=>t).sort((e,t)=>(e*7919+131)%1009-(t*7919+131)%1009),a=Eb[i[r%Eb.length]],o=J.daily[n],s=0,c=5,l=null,u=!!o,d=new Set,f=$(`div`,{class:`full on`,role:`dialog`,"aria-label":`Daily lost signal`}),p=0,m=0,h=.24,g=a.r*111.2,_=i6(a.lat,new Date),v=[[`coast`,`Sharpen the coastline`,1,()=>`The shoreline is now complete.`],[`band`,`Read the latitude`,1,()=>`Between ${Math.floor(Math.abs(a.lat)/10)*10}° and ${Math.floor(Math.abs(a.lat)/10)*10+10}° ${a.lat>=0?`north`:`south`}. ${_.toFixed(1)} hours of daylight today.`],[`drive`,`Watch the traffic`,1,()=>`They drive on the ${a.drive}.`],[`lang`,`Decode the language`,2,()=>`You hear ${a.lang}.`]],y=c3(`sat`,(e,t,n)=>{let r=performance.now()/1e3;m+=(h-m)*.04;let i=Math.min(t,n)*.46,o=t/2,s=n/2;e.save(),e.beginPath(),e.arc(o,s,i,0,7),e.clip(),e.fillStyle=`#071318`,e.fillRect(0,0,t,n);let c=(t,n,a,c)=>{e.strokeStyle=n,e.lineWidth=a,e.lineJoin=`round`;for(let n of t){e.beginPath();let t=!1;for(let a=0;a<n.length;a+=2){let l=Math.sin(n[a]*.013+n[a+1]*.017)*.5+.5,u=(1-m)*9*(Math.sin(a*7.1+r*9)*.5),d=l<c,f=o+n[a]/1e3*i+u,p=s-n[a+1]/1e3*i;d?(t?e.lineTo(f,p):e.moveTo(f,p),t=!0):t=!1}e.stroke()}};if(c(a.rivers,`#2f7f95`,1.2,d.has(`coast`)||u?1:0),c(a.coast,`#62d4e633`,9,m*1.1),c(a.coast,`#a5ecf7`,2,m*1.1),!u)for(let t=0;t<900*(1-m);t++)e.fillStyle=`rgba(150,200,210,${Math.random()*.3})`,e.fillRect(o-i+Math.random()*2*i,s-i+Math.random()*2*i,2,1);let l=r*.9,f=e.createConicGradient(l,o,s);f.addColorStop(0,`#62d4e600`),f.addColorStop(.93,`#62d4e600`),f.addColorStop(1,`#62d4e650`),e.fillStyle=f,e.fillRect(0,0,t,n),e.restore(),e.strokeStyle=`#33464d`,e.lineWidth=1;for(let t of[.5,1])e.beginPath(),e.arc(o,s,i*t,0,7),e.stroke();e.fillStyle=`#c3ccd0`,e.font=`600 13px Manrope Variable`,e.textAlign=`center`,e.fillText(`N`,o,s-i+16),e.fillText(`${Math.round(g)} km`,o+i*.5,s+i-10>s?s+15:s),e.textAlign=`left`,u&&(e.fillStyle=`#ff6a4d`,e.beginPath(),e.arc(o,s,4,0,7),e.fill())}),b=$(`div`,{class:`r`}),x=()=>{cancelAnimationFrame(p),f.remove(),e.view.override=null,e.view.grade(),e.player.on=e.state===`hq`,e.paused=!1,S&&(e.tick=S),e.nav&&(e.nav.style.display=``),Y.ui(`close`,.4)},S=e.tick,C=$(`div`,{style:`position:absolute;inset:0;display:none`}),w=()=>{let r=J.daily[n];r3(b,u&&r?[$(`h2`,{style:`font-size:30px;margin-bottom:6px`},a.name),$(`p`,null,a.country),$(`p`,{class:`mute mono`},a6(a.lat,a.lon,2)),$(`div`,{class:`big3`},$(`div`,null,$(`b`,null,r.score.toLocaleString(`en-US`)),$(`span`,null,`points`)),$(`div`,null,$(`b`,null,o6(r.dist*1e3)),$(`span`,null,`away`)),$(`div`,null,$(`b`,null,Cb()),$(`span`,null,`day streak`))),$(`p`,{class:`mute`},`A new signal arrives at midnight.`),$(`button`,{class:`btn`,style:`margin-top:16px`,onclick:async()=>{try{await navigator.clipboard.writeText(`SIGNAL LOST daily, ${n}
${r.score.toLocaleString(`en-US`)} points, ${o6(r.dist*1e3)} off, ${r.used} of 5 credits`),e.toast(`Result copied`)}catch{e.toast(`Copy was blocked`,``,!0)}}},a3(`copy`,16),`Copy result`)]:[$(`h2`,{style:`font-size:26px;margin-bottom:8px`},`Where is this coast?`),$(`p`,{class:`mute`,style:`margin-bottom:14px`},`The city sits at the centre of the scope. North is up. You have ${c} ${c===1?`credit`:`credits`} left, and each unspent one is worth 200 points.`),...v.map(([e,t,n,r])=>d.has(e)?$(`div`,{class:`rowk`},$(`span`,null,r())):$(`div`,{class:`rowk`,style:`align-items:center`},$(`span`,null,t),$(`button`,{class:`btn sm`,disabled:n>c,onclick:()=>{d.add(e),c-=n,s+=n,e===`coast`&&(h=1.05),Y.ui(`lock`,.5),w()}},`${n} ${n===1?`credit`:`credits`}`))),$(`div`,{style:`display:flex;gap:10px;margin-top:20px;flex-wrap:wrap`},$(`button`,{class:`btn go`,"data-first":``,onclick:()=>E()},l?`Move your pin`:`Place your pin`),l?$(`button`,{class:`btn`,onclick:()=>T()},`Send answer`):null),l?$(`p`,{class:`mute`,style:`margin-top:10px`},`Pin in ${t.country(l.lat,l.lon)?.name??`open water`}.`):null])},T=()=>{let t=t6(l.lat,l.lon,a.lat,a.lon),r=Math.round(4e3*Math.exp(-Math.max(0,t/1e3-40)/1400))+c*200;J.daily[n]={score:r,dist:Math.round(t/1e3),name:a.name,used:s},J.xp+=Math.round(r*.25),Cv(),u=!0,h=1.05,Y.ui(`found`,.8),Cb()>=3&&e.achieve(`daily`),w(),E(!0)},E=(n=!1)=>{Y.ui(`open`,.4),f.style.background=`none`,D.style.display=`none`,C.style.display=`block`,e.view.override={scene:t.scene,cam:t.cam},e.paused=!1,t.u.uMap.value=1,t.u.uCloud.value=0,t.tint(null,new Set),e.view.post.exposure=1,t.clear();let r=l?t.pin(l.lat,l.lon,[1.6,.42,.22]):null,i=null;n&&l&&(t.pin(a.lat,a.lon,[.3,1.8,1.9]),i=t.arc(l,a,[.4,1.5,1.6]),t.fly(a.lat,a.lon,2.2)),e.tick=(e,n)=>{t.tick(e,n),i&&(i.value=Math.min(1,i.value+e*.5))};let o=()=>{f.style.background=``,D.style.display=``,r3(C),C.style.display=`none`,e.view.override=null,e.tick=S,w()},s=$(`span`,{style:`font-weight:640`},n?`${a.name}, ${a.country}`:l?``:`Click the globe`),c=$(`div`,{class:`on`,style:`position:absolute;inset:0;touch-action:none;cursor:crosshair`}),u=null;c.addEventListener(`pointerdown`,e=>{u={x:e.clientX,y:e.clientY,m:0},c.setPointerCapture(e.pointerId)}),c.addEventListener(`pointermove`,e=>{u&&(u.m+=Math.abs(e.clientX-u.x)+Math.abs(e.clientY-u.y),t.orbit(e.clientX-u.x,e.clientY-u.y),u.x=e.clientX,u.y=e.clientY)}),c.addEventListener(`pointerup`,e=>{if(u&&u.m<7&&!n){let n=t.ray(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);n&&(l=n,r&&t.pins.remove(r),r=t.pin(n.lat,n.lon,[1.6,.42,.22]),Y.ui(`pin`,.8),s.textContent=t.country(n.lat,n.lon)?.name??`Open water`)}u=null}),c.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0032))},{passive:!1}),r3(C,c,$(`div`,{class:`on`,style:`position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;gap:18px;align-items:center;background:#0d1214f2;padding:12px 14px 12px 20px;border-radius:6px`},s,$(`button`,{class:`btn go sm`,onclick:o},n?`See the result`:`Done`)))},D=$(`div`,{class:`orbc`},y.e,b);n3(f,[$(`header`,null,$(`h1`,null,`Daily lost signal, ${new Date(n+`T12:00:00`).toLocaleDateString(`en-GB`,{day:`numeric`,month:`long`})}`),$(`button`,{class:`ib`,"aria-label":`Close`,onclick:x},a3(`close`))),D,C]),f.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),x())}),e.nav&&(e.nav.style.display=`none`),e.ui.append(f),u&&(h=1.05),w(),o3(f)(),Y.ui(`open`,.5),u||Y.say(`n_daily`,`Today’s lost signal. One coastline. Five credits.`,`NOVA`);let O=()=>{f.isConnected&&(D.style.display!==`none`&&(y.draw(),e.paused=!0),p=requestAnimationFrame(O))};O()}async function t8(e){let t=`field`,n=!1,r=!1,i=$(`input`,{placeholder:`Room code`,maxLength:8,"aria-label":`Room code`,style:`text-transform:uppercase;font-family:var(--mono);letter-spacing:.12em;width:170px`}),a=$(`p`,{class:`amb`,role:`alert`}),o=$(`input`,{value:J.name===`Investigator`?``:J.name,placeholder:`Your name`,maxLength:24,"aria-label":`Your name`,style:`width:min(100%,340px);margin-bottom:18px`,onchange:()=>{J.name=o.value.trim().slice(0,24)||`Investigator`,Cv()}}),s=$(`div`),c=null,l=async(e,n)=>{if(a.textContent=``,!e)a.textContent=`Type the code your partner gave you.`;else try{c=await x3(e,n),t=n,d()}catch(e){a.textContent=e instanceof Error?e.message:`Couldn’t join that room.`}},u=()=>r3(s,$(`div`,{class:`roles`},$(`div`,{class:`role`},$(`h3`,null,`On the ground`),$(`p`,{class:`mute`},`You walk the place. You see the streets, the signs and the light, but your receiver has no reference signal.`)),$(`div`,{class:`role`},$(`h3`,null,`In orbit`),$(`p`,{class:`mute`},`You see the coastline, the relief, the sun and the carrier table. You never see the street.`))),$(`p`,{style:`margin:6px 0 20px`},`Neither of you can close the case alone. Talk.`),o,$(`div`,{style:`display:flex;gap:10px;flex-wrap:wrap`},$(`button`,{class:`btn go`,"data-first":``,onclick:()=>void l(m3(),`field`)},`Open a room, take the ground`),$(`button`,{class:`btn`,onclick:()=>void l(m3(),`orbital`)},`Open a room, take orbit`)),$(`h2`,{style:`font-size:21px;margin:30px 0 10px`},`Join a room`),$(`div`,{style:`display:flex;gap:10px;flex-wrap:wrap`},i,$(`button`,{class:`btn`,onclick:()=>void l(i.value,`orbital`)},`Join in orbit`),$(`button`,{class:`btn`,onclick:()=>void l(i.value,`field`)},`Join on the ground`)),a,$(`p`,{class:`mute`,style:`margin-top:26px;font-size:14px`},h3===null?`If both of you have this page open, a code is all you need. You can also try it alone in two browser tabs.`:`Rooms run on the game server and survive a dropped connection.`),l3?$(`p`,{style:`margin-top:14px`},document.createElement(`claude-share`)):null),d=()=>{let i=c,a=()=>{let e=i.peers.find(e=>!e.me),a=!!e,o=e&&e.role===t;r3(s,$(`p`,{class:`mute`},`Room code`),$(`p`,{class:`mono`,style:`font-size:44px;letter-spacing:.1em;line-height:1.2;user-select:all;-webkit-user-select:all`},i.code),$(`div`,{class:`roles`,style:`margin-top:18px`},[`field`,`orbital`].map(e=>{let n=i.peers.filter(t=>t.role===e);return $(`div`,{class:`role`+(e===t?` me`:``)},$(`h3`,null,e===`field`?`On the ground`:`In orbit`),$(`p`,{class:n.length?``:`mute`},n.length?n.map(e=>e.name+(e.me?` (you)`:``)).join(`, `):`Waiting for someone`))})),t===`field`?[$(`h2`,{style:`font-size:21px;margin:22px 0 4px`},a?o?`Choose a case for the duel`:`Choose a case`:`Waiting for your partner`),o?$(`p`,{class:`mute`,style:`margin-bottom:8px`},`You’re both on the ground, so this is a duel: same case, separate boards, best score wins.`):a?$(`label`,{class:`set`,style:`cursor:pointer`},$(`span`,null,$(`b`,null,`Silent investigator`),$(`small`,null,`The ground can’t type. Signals, cards and pins only.`)),$(`input`,{type:`checkbox`,class:`sw`,checked:r,onchange:e=>{r=e.target.checked}})):$(`p`,{class:`mute`},`Send them the code. It works as soon as they join.`),a?mv.map((e,t)=>$(`button`,{class:`case`,disabled:gb(t),onclick:()=>{n=!!o,i.send(`begin`,{caseId:e.id,duel:n,silent:r})}},$(`img`,{src:`./assets/img/${e.id}_${J.results[e.id]?`found`:`lost`}.jpg`,alt:``}),$(`div`,null,$(`span`,{class:`m`},`Case `+e.no),$(`h3`,null,e.title),$(`p`,null,e.place)))):null]:$(`p`,{style:`margin-top:22px`},a?`Your partner picks the case. Your console opens when they do.`:`Send your partner the code.`))};i.onPeers=a,i.onUp=t=>{t||e.toast(`Connection dropped`,`Trying to get back.`,!0)},i.on=n=>{if(n.type===`begin`){let r=String(n.data.caseId);if(!mv.some(e=>e.id===r))return;f=!0,e.closePanel(!0);let a=[];i.on=e=>{a.push(e)},(t===`field`||n.data.duel?n8(e,i,r,!!n.data.duel,!!n.data.silent):r8(e,i,r)).then(()=>{let e=i.on;a.forEach(t=>e(t))})}},a()},f=!1;e.sheet(`Two sides of the signal`,[s],{onClose:()=>{f||c?.close()}}),u()}async function n8(e,t,n,r,i){await e.begin(n,{link:t,duel:r});let a=e.field,o=a.s;o.silent=i,i&&(a.comms?.remove(),a.buildComms()),Y.say(`n_partner`,`Your partner is on the line.`,`NOVA`);let s=()=>t.peers.find(e=>!e.me)?.name??`Partner`;t.onUp=t=>e.toast(t?`Back online`:`Connection dropped`,t?``:`You can keep playing. I’ll reconnect.`,!t);let c=t.peers.length>1;t.onPeers=i=>{let a=i.length>1;a!==c&&(c=a,e.toast(a?`${s()} is back`:`Your partner left`,a?``:`The receiver shows its reference signal again.`),a&&t.send(`sync`,{caseId:n,duel:r,events:o.events.filter(e=>[`lock`,`evidence`,`link`,`orbit`,`pin`].includes(e.type)).slice(-60)}))},t.on=t=>{t.type===`quick`||t.type===`chat`?a.heard(t.mine?`You`:s(),String(t.data.text??``).slice(0,160),t.mine):t.mine?t.replayed&&[`lock`,`evidence`,`link`,`orbit`,`hint`,`pin`].includes(t.type)&&(a.quiet||(a.quiet=!0,e.toast(`Welcome back`,`Your progress in this room is restored.`)),o.add(t.type,t.data,!1)):r?(t.type===`rival`&&(a.rival=`${s()}: ${t.data.locks} of 5 carriers, ${t.data.found} logged, ${t.data.deds} connected.`),t.type===`result`&&(a.rival=`${s()} scored ${Number(t.data.score).toLocaleString(`en-US`)}.`,e.toast(a.rival)),a.objective()):t.type===`orbit`?o.add(`orbit`,{id:String(t.data.id)},!1):t.type===`link`?o.add(`link`,{a:String(t.data.a),b:String(t.data.b)},!1):t.type===`opin`&&e.toast(`${s()} pinned a place`,e.globe?.country(Number(t.data.lat),Number(t.data.lon))?.name??`Open the map to compare.`)}}async function r8(e,t,n){e.closePanel(!0),e.player.free(),e.player.on=!1;let r=hv(n),i=await fetch(`./assets/earth/orbit.json`).then(e=>e.json()).then(e=>e[n]),a=e.ensureGlobe();await a.loaded;let o=new h6(r,!1);o.link=null;let s=$(`div`,{class:`full on`,role:`dialog`,"aria-label":`Orbital console`}),c=$(`div`,{class:`chat`}),l=$(`div`,{class:`r`}),u=()=>t.peers.find(e=>!e.me)?.name??`Ground`,d=1,f=!1;Y.score(`m_`+n,{g:.7});let p=c3(`sat`,(e,t,n)=>{let r=performance.now()/1e3,a=Math.min(t,n)*.47*d,o=t/2,s=n/2;e.fillStyle=`#04090b`,e.fillRect(0,0,t,n);let c=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.lineJoin=`round`;for(let n of t){e.beginPath();for(let t=0;t<n.length;t+=2)e.lineTo(o+n[t]/1e3*a,s-n[t+1]/1e3*a);e.stroke()}};for(let e=6;e>0;e--)c(i.coast,`rgba(98,212,230,${.045*(7-e)/6})`,e*7);c(i.rivers,`#2f7f95`,1),c(i.coast,`#a5ecf7`,1.8),e.strokeStyle=`#1c2a30`,e.lineWidth=1;for(let r=-8;r<=8;r++)e.beginPath(),e.moveTo(o+r*a/4,0),e.lineTo(o+r*a/4,n),e.moveTo(0,s+r*a/4),e.lineTo(t,s+r*a/4),e.stroke();let l=r*60%(n+120)-60,u=e.createLinearGradient(0,l-60,0,l);u.addColorStop(0,`#62d4e600`),u.addColorStop(1,`#62d4e622`),e.fillStyle=u,e.fillRect(0,l-60,t,60),e.strokeStyle=`#ff6a4d`,e.lineWidth=1.5;let f=10+Math.sin(r*3)*2;e.strokeRect(o-f,s-f,f*2,f*2),e.fillStyle=`#c3ccd0`,e.font=`600 13px Manrope Variable`,e.fillText(`N`,14,24),e.fillRect(14,n-22,a/4,2),e.fillText(`${Math.round(i.r*111.2/4*10)/10} km`,14,n-30)});p.e.addEventListener(`wheel`,e=>{e.preventDefault(),d=Math.max(.8,Math.min(6,d*(e.deltaY<0?1.12:.9)))},{passive:!1});let m=$(`input`,{placeholder:`Message`,maxLength:160,"aria-label":`Message your partner`}),h=(e,t,n)=>{c.append($(`div`,null,$(`b`,null,n?`You`:e),t)),c.scrollTop=1e6,n||Y.ui(`ping`,.4)},g=`Ground hasn’t locked anything yet.`,_=e=>(88+e*20).toFixed(1),v=()=>{let e=o.found.size;r3(l,$(`h2`,{style:`font-size:23px;margin-bottom:4px`},`Carrier table`),$(`p`,{class:`mute`},`Your partner can’t see these numbers. Read them out.`),$(`div`,{class:`chart`,style:`margin:10px 0 24px`},pv.map(e=>{let t=o.locks.has(e.id),n=r.carriers[e.id];return $(`div`,{style:t?`color:#6f7d84`:``},$(`b`,{style:`font-weight:640`},e.name),$(`span`,{class:`mono`},_(n[0])+` MHz`),$(`span`,{class:`mono`},Math.round(n[1]*360)+`° phase`),$(`span`,{class:t?`sig`:`mute`},t?`Locked`:`Open`))})),$(`h2`,{style:`font-size:23px;margin-bottom:4px`},`What orbit can see`),r.orbital.map(e=>$(`div`,{class:`rowk`,style:`align-items:flex-start`},$(`span`,null,$(`b`,null,e.name),$(`br`),$(`span`,{class:`mute`},e.obs)),$(`button`,{class:`btn sm`,disabled:o.orbit.has(e.id),onclick:()=>{t.send(`orbit`,{id:e.id}),o.add(`orbit`,{id:e.id},!1),Y.ui(`ping`,.5),v()}},o.orbit.has(e.id)?`Sent`:`Send`))),$(`h2`,{style:`font-size:23px;margin:26px 0 4px`},`From the ground`),$(`p`,{class:`mute`},g),e?$(`ul`,{style:`margin:8px 0 0;padding-left:18px`},[...o.found.keys()].map(e=>$(`li`,null,r.evidence.find(t=>t.id===e).name))):null,o.deds.length?$(`p`,{style:`margin-top:8px`},`Connections: `+o.deds.map(e=>o.deduction(e).title).join(`. `)+`.`):null,$(`h2`,{style:`font-size:23px;margin:26px 0 8px`},`Partner line`),c,$(`form`,{style:`display:flex;gap:8px;margin-top:10px`,onsubmit:e=>{e.preventDefault(),m.value.trim()&&t.send(`chat`,{text:m.value.trim()}),m.value=``}},m,$(`button`,{class:`btn`,type:`submit`},`Send`)),$(`button`,{class:`btn`,style:`margin-top:14px`,onclick:()=>b()},a3(`globe`,18),`Suggest a pin on the globe`))};t.on=e=>{if(e.type===`chat`||e.type===`quick`)h(u(),String(e.data.text??``).slice(0,160),e.mine);else if(!e.mine){if(e.type===`sync`&&Array.isArray(e.data.events)){for(let t of e.data.events)o.add(t.type,t,!1);v()}[`lock`,`evidence`,`link`].includes(e.type)&&(o.add(e.type,e.data,!1),g=e.type===`lock`?`${u()} recovered ${pv.find(t=>t.id===e.data.band)?.name.toLowerCase()}.`:e.type===`evidence`?`${u()} logged: ${r.evidence.find(t=>t.id===e.data.id)?.name}.`:`${u()} tried a connection.`,Y.ui(e.type===`lock`?`lock`:`found`,.4),v()),e.type===`pin`&&(g=`${u()} is considering ${a.country(Number(e.data.lat),Number(e.data.lon))?.name??`open water`}.`,v()),e.type===`revealed`&&y(e.data)}};let y=t=>{let n=Number(t.dist)<25e3;e.achieve(`pair`),J.xp+=Math.round(Number(t.score)*.5)||0,Cv(),r3(s,$(`div`,{class:`report`,style:`background:#06090b`},$(`div`,{class:`in`},$(`h1`,null,`It was ${r.report.place}`),$(`p`,{class:`mute mono`},r.report.country),$(`div`,{class:`big`},$(`b`,null,Number(t.score).toLocaleString(`en-US`)),$(`span`,{class:`mute`},`points together`)),$(`p`,null,n?`Your partner’s pin was on it.`:`The pin was ${o6(Number(t.dist))} away.`),$(`section`,null,$(`h2`,null,`Why here`),$(`p`,null,r.report.why)),$(`section`,null,$(`h2`,null,`What your partner saw`),$(`img`,{src:`./assets/img/${r.id}_found.jpg`,alt:r.report.place,style:`width:100%;border-radius:4px`})),$(`section`,null,$(`button`,{class:`btn go`,onclick:()=>void e.hq()},`Return to headquarters`))))),Y.ui(`stamp`,.7),Y.score(`m_reveal`,{once:!0,g:1.4})},b=()=>{f=!0,s.style.display=`none`,e.view.override={scene:a.scene,cam:a.cam},e.paused=!1,a.u.uMap.value=1,a.u.uCloud.value=0,a.tint(o.field().inS,o.field().out,o.field().lat),a.clear();let n=e.tick;e.tick=(e,t)=>a.tick(e,t);let r=null,i=$(`div`,{class:`on`,style:`position:absolute;inset:0;touch-action:none;cursor:crosshair`}),c=null;i.addEventListener(`pointerdown`,e=>{c={x:e.clientX,y:e.clientY,m:0},i.setPointerCapture(e.pointerId)}),i.addEventListener(`pointermove`,e=>{c&&(c.m+=Math.abs(e.clientX-c.x)+Math.abs(e.clientY-c.y),a.orbit(e.clientX-c.x,e.clientY-c.y),c.x=e.clientX,c.y=e.clientY)}),i.addEventListener(`pointerup`,e=>{if(c&&c.m<7){let n=a.ray(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);n&&(r&&a.pins.remove(r),r=a.pin(n.lat,n.lon,[.4,1.5,1.6]),t.send(`opin`,n),Y.ui(`pin`,.8))}c=null}),i.addEventListener(`wheel`,e=>{e.preventDefault(),a.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0032))},{passive:!1});let l=$(`button`,{class:`btn go on`,style:`position:absolute;left:50%;bottom:26px;transform:translateX(-50%)`,onclick:()=>{i.remove(),l.remove(),s.style.display=``,e.view.override=null,e.tick=n,f=!1}},`Back to the console`);e.ui.append(i,l)},x=!1,S=$(`button`,{class:`btn sm`,onclick:()=>{x?(t.close(),e.hq()):(x=!0,S.textContent=`Leave your partner?`)}},`Leave`);n3(s,[$(`header`,null,$(`h1`,null,`Orbit, case ${r.no}`),$(`span`,{class:`mute`},`Room ${t.code}`),S),$(`div`,{class:`orbc`},p.e,l)]),e.nav&&(e.nav.style.display=`none`),e.ui.append(s),v();let C=()=>{s.isConnected&&(f||(p.draw(),e.paused=!0),requestAnimationFrame(C))};C()}var i8=class{ui=document.getElementById(`ui`);canvas=document.getElementById(`gl`);view;player;globe;tick=null;state=`busy`;field=null;last=0;cap=$(`div`,{class:`cap`,"aria-live":`polite`,style:`opacity:0`});toasts=$(`div`,{class:`toasts`,"aria-live":`polite`});capT=0;fade_=$(`div`,{class:`fade`,style:`opacity:0`});panel=null;onPanelClose=null;grab=null;paused=!1;link=null;ft=[];cool=0;holo=null;nav=null;hoverStation=null;skip=null;auto=!0;audio=Y;constructor(){this.view=new rv(this.canvas),this.view.r.debug.onShaderError=(e,t,n,r)=>console.error(`shader`,e.getShaderInfoLog(r)||e.getShaderInfoLog(n)||e.getProgramInfoLog(t)),this.player=new ty(this.canvas),this.quality(),this.view.resize(innerWidth,innerHeight,!0),addEventListener(`resize`,()=>this.view.resize(innerWidth,innerHeight)),this.ui.append(this.cap,this.toasts,this.fade_),document.body.classList.toggle(`calm`,J.settings.motion),matchMedia(`(pointer: coarse)`).matches&&document.body.classList.add(`touch`),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&document.body.classList.add(`touch`)},{once:!0}),Y.onCaption=(e,t,n)=>{clearTimeout(this.capT),!e||!J.settings.subtitles?this.cap.style.opacity=`0`:(r3(this.cap,$(`small`,null,t),e),this.cap.className=`cap`+(t===`NOVA`?` nova`:``),this.cap.style.opacity=`1`,this.capT=window.setTimeout(()=>this.cap.style.opacity=`0`,n*1e3+500))},addEventListener(`keydown`,e=>this.key(e)),document.addEventListener(`visibilitychange`,()=>{Y.ready&&(document.hidden?Y.c.suspend():Y.c.resume())}),this.view.onRefused=()=>this.toast(`Part of the picture is missing`,`Your graphics driver refused a shader. Try another browser, or update this one.`,!0),this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.toast(`Graphics were reset`,`Reload the page to carry on. Your solved cases are saved.`,!0)}),requestAnimationFrame(e=>this.loop(e))}quality(){let e=J.settings.quality;if(this.auto=e===`auto`,e!==`auto`){this.view.scaleK=1,this.view.q!==e&&this.view.setQuality(e);return}let t=this.view.r.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),i=`balanced`;/swiftshader|llvmpipe|software|basic render/i.test(r)?i=`low`:/apple (m\d|gpu)|rtx|radeon (rx|pro)|geforce gtx 1[6-9]|arc/i.test(r)?i=`high`:/intel|mali|adreno [1-6]\d\d|uhd|iris/i.test(r)&&(i=`performance`),matchMedia(`(pointer: coarse)`).matches&&(i=i===`high`?`balanced`:`performance`),this.view.q=i}govern(e){if(!this.auto||document.hidden||(this.ft.push(e),this.ft.length<75))return;let t=this.ft.sort((e,t)=>e-t)[Math.floor(this.ft.length*.6)];if(this.ft=[],this.cool-->0)return;let n=this.view;if(t>23&&n.scaleK>.56)n.scaleK*=.86,n.resize(innerWidth,innerHeight,!0),this.cool=1;else if(t>26&&n.q!==`low`){let e=[`cinematic`,`high`,`balanced`,`performance`,`low`];n.q=e[e.indexOf(n.q)+1],n.scaleK=.8,n.resize(innerWidth,innerHeight,!0),this.cool=2}else t<12.5&&n.scaleK<1&&(n.scaleK=Math.min(1,n.scaleK*1.12),n.resize(innerWidth,innerHeight,!0),this.cool=3)}loop(e){requestAnimationFrame(e=>this.loop(e));let t=this.last?e-this.last:16;this.last=e;let n=Math.min(.05,t/1e3);this.view.time=this.view.time%3600;try{if(this.tick?.(n,e/1e3),!this.paused&&(this.view.world||this.view.override)){if(this.view.render(n),this.grab){let e=this.grab;this.grab=null;let t=document.createElement(`canvas`);t.width=640,t.height=360;let n=t.getContext(`2d`),r=this.canvas.width,i=this.canvas.height,a=Math.max(640/r,360/i);n.drawImage(this.canvas,(640-r*a)/2,(360-i*a)/2,r*a,i*a),e(t.toDataURL(`image/jpeg`,.84))}this.govern(t)}}catch(e){console.error(e)}}photo(){return new Promise(e=>{this.grab=e,setTimeout(()=>{this.grab===e&&(this.grab=null,e(``))},4e3)})}toast(e,t=``,n=!1){let r=$(`div`,{class:`toast`+(n?` a`:``)},$(`b`,null,e),t?$(`span`,null,t):null);for(this.toasts.append(r);this.toasts.children.length>4;)this.toasts.firstChild.remove();setTimeout(()=>r.remove(),5200+t.length*22)}async fade(e,t=600){this.fade_.style.transitionDuration=(J.settings.motion?0:t)+`ms`,this.ui.append(this.fade_),this.fade_.offsetWidth,this.fade_.style.opacity=e?`1`:`0`,await s3(J.settings.motion?10:t)}sheet(e,t,n={}){this.closePanel(!0),Y.ui(`open`,.4),this.player.free(),this.player.on=!1;let r=$(`div`,{class:`veil on`,onpointerdown:e=>{e.target===r&&this.closePanel()}},$(`section`,{class:`sheet`+(n.wide?` wide`:``),role:`dialog`,"aria-label":e,"aria-modal":`true`},$(`header`,null,$(`h1`,null,e),$(`button`,{class:`ib`,"aria-label":`Close`,onclick:()=>this.closePanel()},a3(`close`))),$(`div`,{class:`body`},t)));return this.panel=r,this.onPanelClose=n.onClose??null,this.ui.append(r),o3(r)(),r}closePanel(e=!1){if(!this.panel)return;this.panel.remove(),this.panel=null;let t=this.onPanelClose;this.onPanelClose=null,e||(Y.ui(`close`,.35),this.player.on=this.state===`hq`||this.state===`field`&&!!this.field?.active),t?.()}achieve(e){if(J.ach[e])return;J.ach[e]=Date.now(),Cv();let t=yv.find(t=>t.id===e);this.toast(t.name,t.what),Y.ui(`achieve`,.5)}key(e){if(!(e.target.closest?.(`input,textarea,select`)&&e.key!==`Escape`)){if(e.key===`Escape`){if(this.panel){this.closePanel(),e.preventDefault();return}if(this.field?.escape()){e.preventDefault();return}if(this.skip){this.skip();return}}(e.key===` `||e.key===`Enter`)&&this.skip&&!e.target.closest?.(`button`)?(this.skip(),e.preventDefault()):this.panel||(this.state===`hq`&&e.code===`KeyE`&&this.hoverStation?this.station(this.hoverStation):this.state===`field`&&this.field?.key(e))}}async load(e,t){this.state=`busy`;let n=0,r=0,i=c3(``,(e,t,i)=>{r+=(n-r)*.12;for(let n=0;n<=60;n++){let a=n/60*(t-2)+1;e.fillStyle=n/60<=r?`#62d4e6`:`#47545a`,e.fillRect(a,i-(n%10?9:17),1,n%10?9:17)}e.fillStyle=`#eef1f0`,e.fillRect(1+r*(t-4),4,2,i-4)}),a=$(`div`,{class:`load`},$(`p`,{style:`font-size:19px;margin-bottom:10px;color:#eef1f0`},t),i.e);this.ui.append(a);let o=setInterval(()=>i.draw(),40);this.paused=!0,await s3(30);let s=t3[e]();return n=.08,await s3(20),this.holo=null,await this.view.load(s,e=>{n=Math.max(n,e*.92)}),lv(this.view,s),e===`hq`&&(this.holo=await fv(this.view,mv.map(e=>J.results[e.id]?.actual??null))),this.player.place(s),this.view.cam.fov=J.settings.fov,this.view.cam.updateProjectionMatrix(),this.view.override=null,n=1,await s3(120),this.view.r.compile(this.view.scene,this.view.cam),clearInterval(o),a.remove(),this.view.resetExposure(),this.paused=!1,s}ensureGlobe(){return this.globe??=new sy}async boot(){document.getElementById(`boot`)?.remove(),await tb(this)}async hq(e=!1){await this.fade(!0,500),this.field?.dispose(),this.field=null,this.link?.close(),this.link=null,this.cleanUi(),this.view.override=null,Y.leave(),Y.score(null);let t=await this.load(`hq`,`Opening the operations room`);this.state=`hq`,Object.assign(this.view.post,{sig:1,glitch:0,letter:0,dof:0,lens:0,flash:0,fade:0,sat:t.grade.sat}),Y.enter(t,!1),Y.hush(1),Y.broken(1),Y.score(`m_hq`),this.buildNav(`hq`);let n=$(`div`,{class:`prompt`,style:`opacity:0`}),r=$(`div`,{class:`dotc`}),i=$(`p`,{class:`cap hqhelp`,style:`bottom:34px;font-size:15px;font-weight:560;opacity:.9`});i.textContent=document.body.classList.contains(`touch`)?`Drag to look, tap a console to use it`:`Click to look around. Walk with W A S D, use a console with E.`;let a=$(`div`,{class:`play`},this.stick());this.ui.prepend(a,n,r,i),this.player.on=!0;let o=new U,s=new U,c=e&&!J.settings.motion?{t:0}:null;c&&(this.player.on=!1),this.tick=(e,a)=>{if(this.player.update(e,this.view.cam,!!this.panel),c&&c.t<5.5){c.t+=e;let t=1-(1-Math.min(1,c.t/5.5))**3;this.view.cam.position.set(Math.sin((1-t)*1.2)*2.4,3.1-1.42*t,10.2-1.6*t),this.view.cam.lookAt(0,2.5-.5*t,-2),c.t>=5.5&&(this.player.on=!this.panel)}this.holo?.tick(e),this.holo&&(this.holo.u.uForm.value=Math.min(1,this.holo.u.uForm.value+e*.5));let l=this.view.cam;l.getWorldDirection(o),Y.listener(l.position,o);let u=null,d=0;for(let e of t.stations){s.set(...e.p).sub(l.position);let t=s.length(),n=s.normalize().dot(o),r=Math.cos(Math.atan(e.r/t));t<(e.id===`cases`?9:5.2)&&n>r&&n>d&&(d=n,u=e.id)}if(u!==this.hoverStation){this.hoverStation=u;let e=t.stations.find(e=>e.id===u);e&&(r3(n,$(`kbd`,null,`E`),$(`span`,null,e.label+`: `+e.hint.toLowerCase())),Y.ui(`hover`,.25)),n.style.opacity=e?`1`:`0`,r.classList.toggle(`hot`,!!e)}this.player.moved>4&&(i.style.opacity=`0`)},this.canvas.onclick=()=>{this.state===`hq`&&this.hoverStation&&(this.player.locked||document.body.classList.contains(`touch`))&&this.station(this.hoverStation)},await this.fade(!1,1100),mv.every(e=>J.results[e.id])&&!J.finale?setTimeout(()=>void cb(this),1600):e&&setTimeout(()=>void Y.say(`n_`+(J.cases?`hello`:`first`),J.cases?`Welcome back, Investigator. Another signal is waiting.`:`I’m Nova. I read signals. You read places.`,`NOVA`),3200)}cleanUi(){this.canvas.onclick=null,this.closePanel(!0),this.hoverStation=null,this.tick=null,this.skip=null,this.player.on=!1,this.player.free(),this.nav?.remove(),this.nav=null;for(let e of[...this.ui.children])e!==this.cap&&e!==this.toasts&&e!==this.fade_&&e.remove()}buildNav(e){let t=[[`cases`,`Investigate`,`globe`],[`ops`,`Co-op`,`pair`],[`daily`,`Daily`,`day`],[`files`,`Leaderboard`,`trophy`],[`archive`,`Archive`,`book`],[`desk`,`Profile`,`user`],[`settings`,`Settings`,`gear`]];this.nav=$(`nav`,{class:`nav on`,"aria-label":`Main`},t.map(([e,t,n])=>$(`button`,{"aria-label":t,onclick:()=>this.station(e),onpointerenter:()=>Y.ui(`hover`,.15)},a3(n,18),$(`span`,null,t)))),this.ui.append(this.nav)}stick(){let e=$(`i`),t=$(`div`,{class:`stick`},e),n=-1,r=n=>{let r=t.getBoundingClientRect(),i=(n.clientX-r.left-66)/50,a=(n.clientY-r.top-66)/50,o=Math.hypot(i,a);o>1&&(i/=o,a/=o),e.style.transform=`translate(${i*38}px,${a*38}px)`,this.player.move={x:i,y:-a}};t.addEventListener(`pointerdown`,e=>{n=e.pointerId,t.setPointerCapture(n),r(e)}),t.addEventListener(`pointermove`,e=>{e.pointerId===n&&r(e)});let i=()=>{n=-1,e.style.transform=``,this.player.move={x:0,y:0}};return t.addEventListener(`pointerup`,i),t.addEventListener(`pointercancel`,i),t}station(e){({cases:()=>_b(this),radio:()=>vb(this),board:()=>yb(this),archive:()=>bb(this),ops:()=>void t8(this),desk:()=>xb(this),daily:()=>void e8(this),files:()=>void Tb(this),settings:()=>wb(this)})[e]?.()}async begin(e,t={}){this.closePanel(!0);let n=new h6(hv(e),!!t.blackbox);n.link=t.link??null,n.open(t.link?.code),await this.fade(!0,500),this.holo=null,this.cleanUi(),Y.leave(),Y.score(null);let r=await this.load(e,`Receiving case `+n.c.no);t.link&&(this.link=t.link),Object.assign(this.view.post,{fade:0,flash:0,letter:0,dof:0,ping:-1}),this.field=new fb(this,n,r,{duel:!!t.duel}),this.state=`field`,await this.fade(!1,900)}record(e,t){let n=J.best[e.caseId]??0,r=wv().name;J.results[e.caseId]=e,J.best[e.caseId]=Math.max(n,e.score);let i=Math.round(e.score*(n?.35:1));J.xp+=i,J.cases++,J.accSum+=Math.max(0,1-e.dist/2e6);for(let[e,n]of Object.entries({language:[`plaque`,`menu`,`temple`,`mahjong`,`tea`,`bear`,`look`].some(e=>t.found.has(e)),terrain:[`sunset`,`aurora`,`tower`,`trestle`].some(e=>t.found.has(e)),sound:[`bells`,`ticks`,`huskies`].some(e=>t.found.has(e)),objects:[`plate`,`taxi`,`boat`,`pawn`,`stilts`,`clock`].some(e=>t.found.has(e))}))J.skill[e]=(J.skill[e]??0)+ +!!n;Cv(),e.dist<25e3&&(this.achieve(`case`),t.hints.length||this.achieve(`nohint`),e.traps.length&&this.achieve(`trap`),e.blackbox&&this.achieve(`blackbox`)),e.deductions.length>=5&&this.achieve(`full`),e.coop&&this.achieve(`pair`),mv.every(e=>J.results[e.id])&&this.achieve(`chain`);let a=wv().name;return a!==r&&this.toast(`New rank`,a),i}},a8=document.getElementById(`bootmsg`);try{if(!document.createElement(`canvas`).getContext(`webgl2`))throw Error(`This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration switched on.`);g3(),await Promise.race([Promise.all([document.fonts.load(`780 60px "Archivo Variable"`),document.fonts.load(`600 16px "Manrope Variable"`)]),new Promise(e=>setTimeout(e,2500))]);let e=new i8;window.game=e,await e.boot()}catch(e){console.error(e),a8.textContent=e instanceof Error?e.message:`Something stopped the game from starting. Reload to try again.`}