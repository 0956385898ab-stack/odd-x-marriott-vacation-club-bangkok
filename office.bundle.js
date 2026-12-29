(()=>{var Xd=0,fu=1,qd=2;var vf=1,Yd=2,Ei=3,Ki=0,_n=1,In=2,Ji=0,ur=1,du=2,pu=3,mu=4,jd=5,Is=100,Zd=101,Jd=102,$d=103,Kd=104,Qd=200,tp=201,ep=202,np=203,jl=204,Zl=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,up=214,Jl=0,$l=1,Kl=2,mr=3,Ql=4,tc=5,ec=6,nc=7,Mf=0,fp=1,dp=2,$i=0,pp=1,mp=2,gp=3,xp=4,_p=5,yp=6,vp=7;var bf=300,gr=301,xr=302,ic=303,sc=304,Ba=306,rc=1e3,Ds=1001,oc=1002,ti=1003,Mp=1004;var Xo=1005;var hi=1006,pl=1007;var Us=1008;var Pi=1009,Sf=1010,wf=1011,so=1012,_h=1013,Ns=1014,Ci=1015,_o=1016,yh=1017,vh=1018,_r=1020,Tf=35902,Ef=1021,Af=1022,Qn=1023,Cf=1024,Rf=1025,fr=1026,yr=1027,If=1028,Mh=1029,Pf=1030,bh=1031;var Sh=1033,ga=33776,xa=33777,_a=33778,ya=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,yc=37813,vc=37814,Mc=37815,bc=37816,Sc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,va=36492,Cc=36494,Rc=36495,Lf=36283,Ic=36284,Pc=36285,Lc=36286;var Ma=2300,Dc=2301,ml=2302,gu=2400,xu=2401,_u=2402;var bp=3200,Sp=3201;var Df=0,wp=1,ji="",un="srgb",Ar="srgb-linear",ka="linear",ye="srgb";var Js=7680;var yu=519,Tp=512,Ep=513,Ap=514,Uf=515,Cp=516,Rp=517,Ip=518,Pp=519,vu=35044;var Mu="300 es",Ri=2e3,ba=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gl=Math.PI/180,Uc=180/Math.PI;function yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function on(n,t,e){return Math.max(t,Math.min(e,n))}function Lp(n,t){return(n%t+t)%t}function xl(n,t,e){return(1-e)*n+e*t}function jr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],_=s[0],g=s[3],d=s[6],x=s[1],v=s[4],y=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*_+o*x+l*P,r[3]=a*g+o*v+l*A,r[6]=a*d+o*y+l*R,r[1]=c*_+h*x+u*P,r[4]=c*g+h*v+u*A,r[7]=c*d+h*y+u*R,r[2]=f*_+p*x+m*P,r[5]=f*g+p*v+m*A,r[8]=f*d+p*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Ht;function Nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=Sa("canvas");return n.style.display="block",n}var bu={};function Qr(n){n in bu||(bu[n]=!0,console.warn(n))}function Up(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Np(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?ka:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Su=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Tu=[.3127,.329],Eu=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Ar]:{primaries:Su,whitePoint:Tu,transfer:ka,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Su,whitePoint:Tu,transfer:ye,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var $s,Nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=Sa("canvas")),$s.width=t.width,$s.height=t.height;let i=$s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,wa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yl(s[a].image)):r.push(yl(s[a]))}else r=yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zp=0,Pn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=hi,a=Us,o=Qn,l=Pi,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=yo(),this.name="",this.source=new wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=bf;Pn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,P=(d+1)/2,A=(h+f)/4,R=(u+_)/4,N=(m+g)/4;return v>y&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=R/i):y>P?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=N/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=N/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ta=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==m){let g=1-o,d=l*f+c*p+h*m+u*_,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let P=Math.sqrt(v),A=Math.atan2(P,d*x);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}let y=o*x;if(l=l*g+f*y,c=c*g+p*y,h=h*g+m*y,u=u*g+_*y,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new F,Cu=new ts,Fs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Yo.subVectors(this.max,Zr),Ks.subVectors(t.a,Zr),Qs.subVectors(t.b,Zr),tr.subVectors(t.c,Zr),Hi.subVectors(Qs,Ks),Gi.subVectors(tr,Qs),Ss.subVectors(Ks,tr);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-Ss.z,Ss.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,Ss.z,0,-Ss.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-Ss.y,Ss.x,0];return!Ml(e,Ks,Qs,tr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Ks,Qs,tr,Yo))?!1:(jo.crossVectors(Hi,Gi),e=[jo.x,jo.y,jo.z],Ml(e,Ks,Qs,tr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,qo=new Fs,Ks=new F,Qs=new F,tr=new F,Hi=new F,Gi=new F,Ss=new F,Zr=new F,Yo=new F,jo=new F,ws=new F;function Ml(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bp=new Fs,Jr=new F,bl=new F,vr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(bl)),this.expandByPoint(Jr.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new F,Sl=new F,Zo=new F,Wi=new F,wl=new F,Jo=new F,Tl=new F,ro=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sl.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=Wi.dot(this.direction),l=-Wi.dot(Zo),c=Wi.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(Zo,f),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){wl.subVectors(e,t),Jo.subVectors(i,t),Tl.crossVectors(wl,Jo);let a=this.direction.dot(Tl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,t);let l=o*this.direction.dot(Jo.crossVectors(Wi,Jo));if(l<0)return null;let c=o*this.direction.dot(wl.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(Tl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Vp)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(i,An),Xi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(i,An)),Xi.normalize(),$o.crossVectors(An,Xi),s[0]=Xi.x,s[4]=$o.x,s[8]=An.x,s[1]=Xi.y,s[5]=$o.y,s[9]=An.y,s[2]=Xi.z,s[6]=$o.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],_=i[6],g=i[10],d=i[14],x=i[3],v=i[7],y=i[11],P=i[15],A=s[0],R=s[4],N=s[8],S=s[12],b=s[1],L=s[5],H=s[9],M=s[13],E=s[2],I=s[6],D=s[10],V=s[14],W=s[3],nt=s[7],at=s[11],vt=s[15];return r[0]=a*A+o*b+l*E+c*W,r[4]=a*R+o*L+l*I+c*nt,r[8]=a*N+o*H+l*D+c*at,r[12]=a*S+o*M+l*V+c*vt,r[1]=h*A+u*b+f*E+p*W,r[5]=h*R+u*L+f*I+p*nt,r[9]=h*N+u*H+f*D+p*at,r[13]=h*S+u*M+f*V+p*vt,r[2]=m*A+_*b+g*E+d*W,r[6]=m*R+_*L+g*I+d*nt,r[10]=m*N+_*H+g*D+d*at,r[14]=m*S+_*M+g*V+d*vt,r[3]=x*A+v*b+y*E+P*W,r[7]=x*R+v*L+y*I+P*nt,r[11]=x*N+v*H+y*D+P*at,r[15]=x*S+v*M+y*V+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],_=t[13],g=t[14],d=t[15],x=u*g*c-_*f*c+_*l*p-o*g*p-u*l*d+o*f*d,v=m*f*c-h*g*c-m*l*p+a*g*p+h*l*d-a*f*d,y=h*_*c-m*u*c+m*o*p-a*_*p-h*o*d+a*u*d,P=m*u*l-h*_*l-m*o*f+a*_*f+h*o*g-a*u*g,A=e*x+i*v+s*y+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=x*R,t[1]=(_*f*r-u*g*r-_*s*p+i*g*p+u*s*d-i*f*d)*R,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*d+i*l*d)*R,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*R,t[4]=v*R,t[5]=(h*g*r-m*f*r+m*s*p-e*g*p-h*s*d+e*f*d)*R,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*R,t[8]=y*R,t[9]=(m*u*r-h*_*r-m*i*p+e*_*p+h*i*d-e*u*d)*R,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*R,t[12]=P*R,t[13]=(h*_*s-m*u*s+m*i*f-e*_*f-h*i*g+e*u*g)*R,t[14]=(m*o*s-a*_*s-m*i*l+e*_*l+a*i*g-e*o*g)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,_=a*h,g=a*u,d=o*u,x=l*c,v=l*h,y=l*u,P=i.x,A=i.y,R=i.z;return s[0]=(1-(_+d))*P,s[1]=(p+y)*P,s[2]=(m-v)*P,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+d))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(m+v)*R,s[9]=(g-x)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),o=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let c=1/r,h=1/a,u=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ri){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,m;if(o===Ri)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ba)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ri){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,m,_;if(o===Ri)m=(a+r)*u,_=-2*u;else if(o===ba)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},er=new F,$n=new ve,kp=new F(0,0,0),Vp=new F(1,1,1),Xi=new F,$o=new F,An=new F,Ru=new ve,Iu=new ts,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Pu=new F,nr=new ts,Si=new ve,Ko=new F,$r=new F,Gp=new F,Wp=new ts,Lu=new F(1,0,0),Du=new F(0,1,0),Uu=new F(0,0,1),Nu={type:"added"},Xp={type:"removed"},ir={type:"childadded",child:null},El={type:"childremoved",child:null},an=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new ui,i=new ts,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ht}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt($r,Ko,this.up):Si.lookAt(Ko,$r,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Si),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new F,wi=new F,Al=new F,Ti=new F,sr=new F,rr=new F,Fu=new F,Cl=new F,Rl=new F,Il=new F,Pl=new Ue,Ll=new Ue,Dl=new Ue,Ps=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),wi.subVectors(i,e),Al.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(wi),l=Kn.dot(Al),c=wi.dot(wi),h=wi.dot(Al),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,i),Dl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Dl,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),wi.subVectors(t,e),Kn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,i),rr.subVectors(r,i),Cl.subVectors(t,i);let l=sr.dot(Cl),c=rr.dot(Cl);if(l<=0&&c<=0)return e.copy(i);Rl.subVectors(t,s);let h=sr.dot(Rl),u=rr.dot(Rl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);Il.subVectors(t,r);let p=sr.dot(Il),m=rr.dot(Il);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(rr,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Fu.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Fu,o);let d=1/(g+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Lp(t,1),e=on(e,0,1),i=on(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ae.fromWorkingColorSpace(rn.copy(this),t),Math.round(on(rn.r*255,0,255))*65536+Math.round(on(rn.g*255,0,255))*256+Math.round(on(rn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=un){ae.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Qo);let i=xl(qi.h,Qo.h,e),s=xl(qi.s,Qo.s,e),r=xl(qi.l,Qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new $t;$t.NAMES=Ff;var qp=0,es=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=yo(),this.name="",this.blending=ur,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Zl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Zl&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ei=class extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new F,ta=new Ct,yn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}};var Ea=class extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=0,kn=new ve,Nl=new an,or=new F,Cn=new Fs,Kr=new Fs,qe=new F,Ye=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?Aa:Ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Cn.min,Kr.min),Cn.expandByPoint(qe),qe.addVectors(Cn.max,Kr.max),Cn.expandByPoint(qe)):(Cn.expandByPoint(Kr.min),Cn.expandByPoint(Kr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),qe.add(or)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new F,l[N]=new F;let c=new F,h=new F,u=new F,f=new Ct,p=new Ct,m=new Ct,_=new F,g=new F;function d(N,S,b){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(L),o[N].add(_),o[S].add(_),o[b].add(_),l[N].add(g),l[S].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let N=0,S=x.length;N<S;++N){let b=x[N],L=b.start,H=b.count;for(let M=L,E=L+H;M<E;M+=3)d(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let v=new F,y=new F,P=new F,A=new F;function R(N){P.fromBufferAttribute(s,N),A.copy(P);let S=o[N];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(A,S);let L=y.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,L)}for(let N=0,S=x.length;N<S;++N){let b=x[N],L=b.start,H=b.count;for(let M=L,E=L+H;M<E;M+=3)R(t.getX(M+0)),R(t.getX(M+1)),R(t.getX(M+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new yn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new ve,Ts=new ro,ea=new vr,zu=new F,na=new F,ia=new F,sa=new F,Fl=new F,ra=new F,Bu=new F,oa=new F,be=class extends an{constructor(t=new Ye,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Fl.fromBufferAttribute(u,t),a?ra.addScaledVector(Fl,h):ra.addScaledVector(Fl.sub(e),h))}e.add(ra)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(ea.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ea,zu)===null||Ts.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Ou),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,P=v;y<P;y+=3){let A=o.getX(y),R=o.getX(y+1),N=o.getX(y+2);s=aa(this,d,t,i,c,h,u,A,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=aa(this,a,t,i,c,h,u,x,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,P=v;y<P;y+=3){let A=y,R=y+1,N=y+2;s=aa(this,d,t,i,c,h,u,A,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=g,v=g+1,y=g+2;s=aa(this,a,t,i,c,h,u,x,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function jp(n,t,e,i,s,r,a,o){let l;if(t.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ki,o),l===null)return null;oa.copy(o),oa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,sa);let h=jp(n,t,e,i,na,ia,sa,Bu);if(h){let u=new F;Ps.getBarycoord(Bu,na,ia,sa,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,o,l,c,u,new Ct)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,o,l,c,u,new Ct)),a&&(h.normal=Ps.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Ps.getNormal(na,ia,sa,f.normal),h.face=f,h.barycoord=u}return h}var Vn=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function m(_,g,d,x,v,y,P,A,R,N,S){let b=y/R,L=P/N,H=y/2,M=P/2,E=A/2,I=R+1,D=N+1,V=0,W=0,nt=new F;for(let at=0;at<D;at++){let vt=at*L-M;for(let Bt=0;Bt<I;Bt++){let ue=Bt*b-H;nt[_]=ue*x,nt[g]=vt*v,nt[d]=E,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[g]=0,nt[d]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Bt/R),u.push(1-at/N),V+=1}}for(let at=0;at<N;at++)for(let vt=0;vt<R;vt++){let Bt=f+vt+I*at,ue=f+vt+I*(at+1),$=f+(vt+1)+I*(at+1),rt=f+(vt+1)+I*at;l.push(Bt,ue,rt),l.push(ue,$,rt),W+=6}o.addGroup(p,W,S),p+=W,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let s in i)t[s]=i[s]}return t}function Zp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Of(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Jp={clone:Mr,merge:hn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ca=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new F,ku=new Ct,Vu=new Ct,Rn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Vu),e.subVectors(Vu,ku)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,lr=1,zc=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(ar,lr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(ar,lr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(ar,lr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ra=class extends Pn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ji});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=hi),new zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ol=new F,Qp=new F,tm=new Ht,Ai=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ol.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tm.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new vr,la=new F,ao=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],m=s[9],_=s[10],g=s[11],d=s[12],x=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,g-p,y-d).normalize(),i[1].setComponents(l+r,f+c,g+p,y+d).normalize(),i[2].setComponents(l+a,f+h,g+m,y+x).normalize(),i[3].setComponents(l-a,f-h,g-m,y-x).normalize(),i[4].setComponents(l-o,f-u,g-_,y-v).normalize(),e===Ri)i[5].setComponents(l+o,f+u,g+_,y+v).normalize();else if(e===ba)i[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function em(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Os=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let x=d*f-a;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-x,0),_.push(0,0,1),g.push(v/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let v=x+c*d,y=x+c*(d+1),P=x+1+c*(d+1),A=x+1+c*d;p.push(v,y,A),p.push(y,P,A)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:vm,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:wm,common:Tm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Am,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Im,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:jm,envmap_vertex:zm,fog_vertex:Bm,fog_pars_vertex:km,fog_fragment:Vm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:Qm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:_0,normal_fragment_begin:y0,normal_fragment_maps:v0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:S0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:I0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:z0,shadowmap_vertex:B0,shadowmask_pars_fragment:k0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:j0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distanceRGBA_vert:c1,distanceRGBA_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:y1,meshmatcap_frag:v1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:E1,meshtoon_vert:A1,meshtoon_frag:C1,points_vert:R1,points_frag:I1,shadow_vert:P1,shadow_frag:L1,sprite_vert:D1,sprite_frag:U1},ot={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ci={basic:{uniforms:hn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:hn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:hn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:hn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:hn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:hn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:hn([ot.points,ot.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:hn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:hn([ot.common,ot.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:hn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:hn([ot.sprite,ot.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:hn([ot.common,ot.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:hn([ot.lights,ot.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ci.physical={uniforms:hn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ca={r:0,b:0,g:0},As=new ui,N1=new ve;function F1(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1,y=m(x);y===null?d(o,l):y&&y.isColor&&(d(y,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Ba)?(h===void 0&&(h=new be(new Vn(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Mr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(v.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(As)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,(u!==y||f!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new be(new Os(2,2),new Hn({name:"BackgroundMaterial",uniforms:Mr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,v){x.getRGB(ca,Of(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:_,addToRenderList:g}}function O1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(b,L,H,M,E){let I=!1,D=u(M,H,L);r!==D&&(r=D,c(r.object)),I=p(b,M,H,E),I&&m(b,M,H,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(b,L,H,M),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,L,H){let M=H.wireframe===!0,E=i[b.id];E===void 0&&(E={},i[b.id]=E);let I=E[L.id];I===void 0&&(I={},E[L.id]=I);let D=I[M];return D===void 0&&(D=f(l()),I[M]=D),D}function f(b){let L=[],H=[],M=[];for(let E=0;E<e;E++)L[E]=0,H[E]=0,M[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:M,object:b,attributes:{},index:null}}function p(b,L,H,M){let E=r.attributes,I=L.attributes,D=0,V=H.getAttributes();for(let W in V)if(V[W].location>=0){let at=E[W],vt=I[W];if(vt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;D++}return r.attributesNum!==D||r.index!==M}function m(b,L,H,M){let E={},I=L.attributes,D=0,V=H.getAttributes();for(let W in V)if(V[W].location>=0){let at=I[W];at===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),E[W]=vt,D++}r.attributes=E,r.attributesNum=D,r.index=M}function _(){let b=r.newAttributes;for(let L=0,H=b.length;L<H;L++)b[L]=0}function g(b){d(b,0)}function d(b,L){let H=r.newAttributes,M=r.enabledAttributes,E=r.attributeDivisors;H[b]=1,M[b]===0&&(n.enableVertexAttribArray(b),M[b]=1),E[b]!==L&&(n.vertexAttribDivisor(b,L),E[b]=L)}function x(){let b=r.newAttributes,L=r.enabledAttributes;for(let H=0,M=L.length;H<M;H++)L[H]!==b[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function v(b,L,H,M,E,I,D){D===!0?n.vertexAttribIPointer(b,L,H,E,I):n.vertexAttribPointer(b,L,H,M,E,I)}function y(b,L,H,M){_();let E=M.attributes,I=H.getAttributes(),D=L.defaultAttributeValues;for(let V in I){let W=I[V];if(W.location>=0){let nt=E[V];if(nt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){let at=nt.normalized,vt=nt.itemSize,Bt=t.get(nt);if(Bt===void 0)continue;let ue=Bt.buffer,$=Bt.type,rt=Bt.bytesPerElement,wt=$===n.INT||$===n.UNSIGNED_INT||nt.gpuType===_h;if(nt.isInterleavedBufferAttribute){let ut=nt.data,Dt=ut.stride,Ot=nt.offset;if(ut.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)d(W.location+Jt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)g(W.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Jt=0;Jt<W.locationSize;Jt++)v(W.location+Jt,vt/W.locationSize,$,at,Dt*rt,(Ot+vt/W.locationSize*Jt)*rt,wt)}else{if(nt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)d(W.location+ut,nt.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let ut=0;ut<W.locationSize;ut++)v(W.location+ut,vt/W.locationSize,$,at,vt*rt,vt/W.locationSize*ut*rt,wt)}}else if(D!==void 0){let at=D[V];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(W.location,at);break;case 3:n.vertexAttrib3fv(W.location,at);break;case 4:n.vertexAttrib4fv(W.location,at);break;default:n.vertexAttrib1fv(W.location,at)}}}}x()}function P(){N();for(let b in i){let L=i[b];for(let H in L){let M=L[H];for(let E in M)h(M[E].object),delete M[E];delete L[H]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let H in L){let M=L[H];for(let E in M)h(M[E].object),delete M[E];delete L[H]}delete i[b.id]}function R(b){for(let L in i){let H=i[L];if(H[b.id]===void 0)continue;let M=H[b.id];for(let E in M)h(M[E].object),delete M[E];delete H[b.id]}}function N(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function z1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function B1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let N=R===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ci&&!N)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function k1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,v=x*4,y=d.clippingState||null;l.value=y,y=h(m,f,v,p);for(let P=0;P!==v;++P)y[P]=e[P];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,y=p;v!==_;++v,y+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function V1(n){let t=new WeakMap;function e(a,o){return o===ic?a.mapping=gr:o===sc&&(a.mapping=xr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ic||o===sc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ns=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hr=4,Hu=[.125,.215,.35,.446,.526,.582],Ls=20,zl=new ns,Gu=new $t,Bl=null,kl=0,Vl=0,Hl=!1,Rs=(1+Math.sqrt(5))/2,cr=1/Rs,Wu=[new F(-Rs,cr,0),new F(Rs,cr,0),new F(-cr,0,Rs),new F(cr,0,Rs),new F(0,Rs,-cr),new F(0,Rs,cr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ia=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,kl,Vl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:_o,format:Qn,colorSpace:Ar,depthBuffer:!1},s=Xu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(r)),this._blurMaterial=G1(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,i,s){let o=new Rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gu),h.toneMapping=$i,h.autoClear=!1;let p=new ei({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new be(new Vn,p),_=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(Gu),_=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let v=this._cubeSize;ha(s,x*v,d>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===gr||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ha(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wu[(s-r-1)%Wu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ls-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let d=[],x=0;for(let R=0;R<Ls;++R){let N=R/_,S=Math.exp(-N*N/2);d.push(S),R===0?x+=S:R<g&&(x+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],P=3*y*(s>v-hr?s-v+hr:0),A=4*(this._cubeSize-y);ha(e,P,A,3*y,2*y),l.setRenderTarget(e),l.render(u,zl)}};function H1(n){let t=[],e=[],i=[],s=n,r=n-hr+1+Hu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-hr?l=Hu[a-n+hr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*p),v=new Float32Array(g*m*p),y=new Float32Array(d*m*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,N=A>2?0:-1,S=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];x.set(S,_*m*A),v.set(f,g*m*A);let b=[A,A,A,A,A,A];y.set(b,d*m*A)}let P=new Ye;P.setAttribute("position",new yn(x,_)),P.setAttribute("uv",new yn(v,g)),P.setAttribute("faceIndex",new yn(y,d)),t.push(P),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xu(n,t,e){let i=new Li(n,t,e);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function G1(n,t,e){let i=new Float32Array(Ls),s=new F(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function qu(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Yu(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function W1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ic||l===sc,h=l===gr||l===xr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ia(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ia(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function X1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function q1(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let _=f.morphAttributes[m];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let _=p[m];for(let g=0,d=_.length;g<d;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let v=0,y=x.length;v<y;v+=3){let P=x[v+0],A=x[v+1],R=x[v+2];f.push(P,A,A,R,R,P)}}else if(m!==void 0){let x=m.array;_=m.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let P=v+0,A=v+1,R=v+2;f.push(P,A,A,R,R,P)}}else return;let g=new(Nf(f)?Aa:Ea)(f,1);g.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Y1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function u(f,p,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function j1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z1(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*P*4*u),R=new Ta(A,y,P,u);R.type=Ci,R.needsUpdate=!0;let N=v*4;for(let b=0;b<u;b++){let L=g[b],H=d[b],M=x[b],E=y*P*4*b;for(let I=0;I<L.count;I++){let D=I*N;p===!0&&(s.fromBufferAttribute(L,I),A[E+D+0]=s.x,A[E+D+1]=s.y,A[E+D+2]=s.z,A[E+D+3]=0),m===!0&&(s.fromBufferAttribute(H,I),A[E+D+4]=s.x,A[E+D+5]=s.y,A[E+D+6]=s.z,A[E+D+7]=0),_===!0&&(s.fromBufferAttribute(M,I),A[E+D+8]=s.x,A[E+D+9]=s.y,A[E+D+10]=s.z,A[E+D+11]=M.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Ct(y,P)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function J1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Pa=class extends Pn{constructor(t,e,i,s,r,a,o,l,c,h=fr){if(h!==fr&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===fr&&(i=Ns),i===void 0&&h===yr&&(i=_r),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bf=new Pn,ju=new Pa(1,1),kf=new Ta,Vf=new Oc,Hf=new Ra,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),Qu=new Float32Array(4);function Cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Va(n,t){let e=Ju[t];e===void 0&&(e=new Int32Array(t),Ju[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function eg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Qu.set(i),n.uniformMatrix2fv(this.addr,!1,Qu),We(e,i)}}function ng(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),We(e,i)}}function ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),We(e,i)}}function sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function fg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ju.compareFunction=Uf,r=ju):r=Bf,e.setTexture2D(t||r,s)}function dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vf,s)}function pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hf,s)}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kf,s)}function gg(n){switch(n){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function xg(n,t){n.uniform1fv(this.addr,t)}function _g(n,t){let e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function yg(n,t){let e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function vg(n,t){let e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function Mg(n,t){let e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bg(n,t){let e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sg(n,t){let e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wg(n,t){n.uniform1iv(this.addr,t)}function Tg(n,t){n.uniform2iv(this.addr,t)}function Eg(n,t){n.uniform3iv(this.addr,t)}function Ag(n,t){n.uniform4iv(this.addr,t)}function Cg(n,t){n.uniform1uiv(this.addr,t)}function Rg(n,t){n.uniform2uiv(this.addr,t)}function Ig(n,t){n.uniform3uiv(this.addr,t)}function Pg(n,t){n.uniform4uiv(this.addr,t)}function Lg(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bf,r[a])}function Dg(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vf,r[a])}function Ug(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hf,r[a])}function Ng(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kf,r[a])}function Fg(n){switch(n){case 5126:return xg;case 35664:return _g;case 35665:return yg;case 35666:return vg;case 35674:return Mg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}var kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function tf(n,t){n.seq.push(t),n.map[t.id]=t}function Og(n,t,e){let i=n.name,s=i.length;for(Gl.lastIndex=0;;){let r=Gl.exec(i),a=Gl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tf(e,c===void 0?new kc(o,n,t):new Vc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Hc(o),tf(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Og(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zg=37297,Bg=0;function kg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nf=new Ht;function Vg(n){ae._getMatrix(nf,ae.workingColorSpace,n);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case ka:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kg(n.getShaderSource(t),a)}else return s}function Hg(n,t){let e=Vg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gg(n,t){let e;switch(t){case pp:e="Linear";break;case mp:e="Reinhard";break;case gp:e="Cineon";break;case xp:e="ACESFilmic";break;case yp:e="AgX";break;case vp:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ua=new F;function Wg(){ae.getLuminanceCoefficients(ua);let n=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function qg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function to(n){return n!==""}function rf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function of(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(jg,Jg)}var Zg=new Map;function Jg(n,t){let e=qt[t];if(e===void 0){let i=Zg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(n){return n.replace($g,Kg)}function Kg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Qg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function tx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ex(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function nx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mf:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function ix(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qg(e),c=tx(e),h=ex(e),u=nx(e),f=ix(e),p=Xg(e),m=qg(r),_=s.createProgram(),g,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(to).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(to).join(`
`),d.length>0&&(d+=`
`)):(g=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),d=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?qt.tonemapping_pars_fragment:"",e.toneMapping!==$i?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=Gc(a),a=rf(a,e),a=of(a,e),o=Gc(o),o=rf(o,e),o=of(o,e),a=af(a),o=af(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=x+g+a,y=x+d+o,P=ef(s,s.VERTEX_SHADER,v),A=ef(s,s.FRAGMENT_SHADER,y);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),M=s.getShaderInfoLog(P).trim(),E=s.getShaderInfoLog(A).trim(),I=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,A);else{let V=sf(s,P,"vertex"),W=sf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+V+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(M===""||E==="")&&(D=!1);D&&(L.diagnostics={runnable:I,programLog:H,vertexShader:{log:M,prefix:g},fragmentShader:{log:E,prefix:d}})}s.deleteShader(P),s.deleteShader(A),N=new pr(s,_),S=Yg(s,_)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,zg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}var rx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xc(t),e.set(t,i)),i}},Xc=class{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}};function ox(n,t,e,i,s,r,a){let o=new oo,l=new Wc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,L,H,M){let E=H.fog,I=M.geometry,D=S.isMeshStandardMaterial?H.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),W=V&&V.mapping===Ba?V.image.height:null,nt=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let at=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,vt=at!==void 0?at.length:0,Bt=0;I.morphAttributes.position!==void 0&&(Bt=1),I.morphAttributes.normal!==void 0&&(Bt=2),I.morphAttributes.color!==void 0&&(Bt=3);let ue,$,rt,wt;if(nt){let xe=ci[nt];ue=xe.vertexShader,$=xe.fragmentShader}else ue=S.vertexShader,$=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);let ut=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Ot=M.isInstancedMesh===!0,Jt=M.isBatchedMesh===!0,Le=!!S.map,re=!!S.matcap,Oe=!!V,k=!!S.aoMap,zn=!!S.lightMap,Qt=!!S.bumpMap,te=!!S.normalMap,It=!!S.displacementMap,Te=!!S.emissiveMap,Rt=!!S.metalnessMap,C=!!S.roughnessMap,w=S.anisotropy>0,X=S.clearcoat>0,K=S.dispersion>0,et=S.iridescence>0,J=S.sheen>0,Tt=S.transmission>0,ft=w&&!!S.anisotropyMap,xt=X&&!!S.clearcoatMap,oe=X&&!!S.clearcoatNormalMap,it=X&&!!S.clearcoatRoughnessMap,_t=et&&!!S.iridescenceMap,Pt=et&&!!S.iridescenceThicknessMap,Ut=J&&!!S.sheenColorMap,yt=J&&!!S.sheenRoughnessMap,ee=!!S.specularMap,Xt=!!S.specularColorMap,Se=!!S.specularIntensityMap,O=Tt&&!!S.transmissionMap,lt=Tt&&!!S.thicknessMap,Z=!!S.gradientMap,Q=!!S.alphaMap,mt=S.alphaTest>0,dt=!!S.alphaHash,kt=!!S.extensions,De=$i;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(De=n.toneMapping);let nn={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:$,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&M._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&M.instanceColor!==null,instancingMorph:Ot&&M.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ar,alphaToCoverage:!!S.alphaToCoverage,map:Le,matcap:re,envMap:Oe,envMapMode:Oe&&V.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:zn,bumpMap:Qt,normalMap:te,displacementMap:f&&It,emissiveMap:Te,normalMapObjectSpace:te&&S.normalMapType===wp,normalMapTangentSpace:te&&S.normalMapType===Df,metalnessMap:Rt,roughnessMap:C,anisotropy:w,anisotropyMap:ft,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:oe,clearcoatRoughnessMap:it,dispersion:K,iridescence:et,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:J,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:ee,specularColorMap:Xt,specularIntensityMap:Se,transmission:Tt,transmissionMap:O,thicknessMap:lt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===ur&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:dt,combine:S.combine,mapUv:Le&&_(S.map.channel),aoMapUv:k&&_(S.aoMap.channel),lightMapUv:zn&&_(S.lightMap.channel),bumpMapUv:Qt&&_(S.bumpMap.channel),normalMapUv:te&&_(S.normalMap.channel),displacementMapUv:It&&_(S.displacementMap.channel),emissiveMapUv:Te&&_(S.emissiveMap.channel),metalnessMapUv:Rt&&_(S.metalnessMap.channel),roughnessMapUv:C&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:xt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(S.sheenRoughnessMap.channel),specularMapUv:ee&&_(S.specularMap.channel),specularColorMapUv:Xt&&_(S.specularColorMap.channel),specularIntensityMapUv:Se&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:lt&&_(S.thicknessMap.channel),alphaMapUv:Q&&_(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!I.attributes.uv&&(Le||Q),fog:!!E,useFog:S.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:M.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Le&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===In,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let b=m[S.type],L;if(b){let H=ci[b];L=Jp.clone(H.uniforms)}else L=S.uniforms;return L}function P(S,b){let L;for(let H=0,M=h.length;H<M;H++){let E=h[H];if(E.cacheKey===b){L=E,++L.usedTimes;break}}return L===void 0&&(L=new sx(n,b,S,r),h.push(L)),L}function A(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:N}}function ax(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,m,_,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=_,d.group=g),t++,d}function o(u,f,p,m,_,g){let d=a(u,f,p,m,_,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,m,_,g){let d=a(u,f,p,m,_,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||lx),i.length>1&&i.sort(f||cf),s.length>1&&s.sort(f||cf)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hf,n.set(i,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function ux(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fx=0;function dx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function px(n){let t=new hx,e=ux(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new ve,a=new ve;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,x=0,v=0,y=0,P=0,A=0,R=0;c.sort(dx);for(let S=0,b=c.length;S<b;S++){let L=c[S],H=L.color,M=L.intensity,E=L.distance,I=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*M,u+=H.g*M,f+=H.b*M;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],M);R++}else if(L.isDirectionalLight){let D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=L.shadow.matrix,x++}i.directional[p]=D,p++}else if(L.isSpotLight){let D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(H).multiplyScalar(M),D.distance=E,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[_]=D;let V=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,V.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=V.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=I,y++}_++}else if(L.isRectAreaLight){let D=t.get(L);D.color.copy(H).multiplyScalar(M),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=D,g++}else if(L.isPointLight){let D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let V=L.shadow,W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=D,m++}else if(L.isHemisphereLight){let D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(M),D.groundColor.copy(L.groundColor).multiplyScalar(M),i.hemi[d]=D,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let N=i.hash;(N.directionalLength!==p||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==d||N.numDirectionalShadows!==x||N.numPointShadows!==v||N.numSpotShadows!==y||N.numSpotMaps!==P||N.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,N.directionalLength=p,N.pointLength=m,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=d,N.numDirectionalShadows=x,N.numPointShadows=v,N.numSpotShadows=y,N.numSpotMaps=P,N.numLightProbes=R,i.version=fx++)}function l(c,h){let u=0,f=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let v=c[d];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function uf(n){let t=new px(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function mx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new uf(n),t.set(s,[o])):r>=a.length?(o=new uf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qc=class extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function _x(n,t,e){let i=new ao,s=new Ct,r=new Ct,a=new Ue,o=new qc({depthPacking:Sp}),l=new Yc,c={},h=e.maxTextureSize,u={[Ki]:_n,[_n]:Ki,[In]:In},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let d=this.type;this.render=function(A,R,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ji),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let M=d!==Ei&&this.type===Ei,E=d===Ei&&this.type!==Ei;for(let I=0,D=A.length;I<D;I++){let V=A[I],W=V.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let nt=W.getFrameExtents();if(s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||M===!0||E===!0){let vt=this.type!==Ei?{minFilter:ti,magFilter:ti}:{};W.map!==null&&W.map.dispose(),W.map=new Li(s.x,s.y,vt),W.map.texture.name=V.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let at=W.getViewportCount();for(let vt=0;vt<at;vt++){let Bt=W.getViewport(vt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),H.viewport(a),W.updateMatrices(V,vt),i=W.getFrustum(),y(R,N,W.camera,V,this.type)}W.isPointLightShadow!==!0&&this.type===Ei&&x(W,N),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,L)};function x(A,R){let N=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Li(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,N,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,N,p,_,null)}function v(A,R,N,S){let b=null,L=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=N.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=b.uuid,M=R.uuid,E=c[H];E===void 0&&(E={},c[H]=E);let I=E[M];I===void 0&&(I=b.clone(),E[M]=I,R.addEventListener("dispose",P)),b=I}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Ei?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=n.properties.get(b);H.light=N}return b}function y(A,R,N,S,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ei)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let M=t.update(A),E=A.material;if(Array.isArray(E)){let I=M.groups;for(let D=0,V=I.length;D<V;D++){let W=I[D],nt=E[W.materialIndex];if(nt&&nt.visible){let at=v(A,nt,S,b);A.onBeforeShadow(n,A,R,N,M,at,W),n.renderBufferDirect(N,null,M,at,A,W),A.onAfterShadow(n,A,R,N,M,at,W)}}}else if(E.visible){let I=v(A,E,S,b);A.onBeforeShadow(n,A,R,N,M,I,null),n.renderBufferDirect(N,null,M,I,A,null),A.onAfterShadow(n,A,R,N,M,I,null)}}let H=A.children;for(let M=0,E=H.length;M<E;M++)y(H[M],R,N,S,b)}function P(A){A.target.removeEventListener("dispose",P);for(let N in c){let S=c[N],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var yx={[Jl]:$l,[Kl]:ec,[Ql]:nc,[mr]:tc,[$l]:Jl,[ec]:Kl,[nc]:Ql,[tc]:mr};function vx(n,t){function e(){let O=!1,lt=new Ue,Z=null,Q=new Ue(0,0,0,0);return{setMask:function(mt){Z!==mt&&!O&&(n.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){O=mt},setClear:function(mt,dt,kt,De,nn){nn===!0&&(mt*=De,dt*=De,kt*=De),lt.set(mt,dt,kt,De),Q.equals(lt)===!1&&(n.clearColor(mt,dt,kt,De),Q.copy(lt))},reset:function(){O=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let O=!1,lt=!1,Z=null,Q=null,mt=null;return{setReversed:function(dt){if(lt!==dt){let kt=t.get("EXT_clip_control");lt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let De=mt;mt=null,this.setClear(De)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(dt){Z!==dt&&!O&&(n.depthMask(dt),Z=dt)},setFunc:function(dt){if(lt&&(dt=yx[dt]),Q!==dt){switch(dt){case Jl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case ec:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=dt}},setLocked:function(dt){O=dt},setClear:function(dt){mt!==dt&&(lt&&(dt=1-dt),n.clearDepth(dt),mt=dt)},reset:function(){O=!1,Z=null,Q=null,mt=null,lt=!1}}}function s(){let O=!1,lt=null,Z=null,Q=null,mt=null,dt=null,kt=null,De=null,nn=null;return{setTest:function(xe){O||(xe?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(xe){lt!==xe&&!O&&(n.stencilMask(xe),lt=xe)},setFunc:function(xe,jn,yi){(Z!==xe||Q!==jn||mt!==yi)&&(n.stencilFunc(xe,jn,yi),Z=xe,Q=jn,mt=yi)},setOp:function(xe,jn,yi){(dt!==xe||kt!==jn||De!==yi)&&(n.stencilOp(xe,jn,yi),dt=xe,kt=jn,De=yi)},setLocked:function(xe){O=xe},setClear:function(xe){nn!==xe&&(n.clearStencil(xe),nn=xe)},reset:function(){O=!1,lt=null,Z=null,Q=null,mt=null,dt=null,kt=null,De=null,nn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,v=null,y=null,P=null,A=null,R=new $t(0,0,0),N=0,S=!1,b=null,L=null,H=null,M=null,E=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=V>=2);let nt=null,at={},vt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),ue=new Ue().fromArray(vt),$=new Ue().fromArray(Bt);function rt(O,lt,Z,Q){let mt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(O,dt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Z;kt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(lt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return dt}let wt={};wt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(mr),Qt(!1),te(fu),ut(n.CULL_FACE),k(Ji);function ut(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Dt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Ot(O,lt){return u[O]!==lt?(n.bindFramebuffer(O,lt),u[O]=lt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Jt(O,lt){let Z=p,Q=!1;if(O){Z=f.get(lt),Z===void 0&&(Z=[],f.set(lt,Z));let mt=O.textures;if(Z.length!==mt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,kt=mt.length;dt<kt;dt++)Z[dt]=n.COLOR_ATTACHMENT0+dt;Z.length=mt.length,Q=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Z)}function Le(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let re={[Is]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};re[$d]=n.MIN,re[Kd]=n.MAX;let Oe={[Qd]:n.ZERO,[tp]:n.ONE,[ep]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[rp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[op]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[hp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function k(O,lt,Z,Q,mt,dt,kt,De,nn,xe){if(O===Ji){_===!0&&(Dt(n.BLEND),_=!1);return}if(_===!1&&(ut(n.BLEND),_=!0),O!==jd){if(O!==g||xe!==S){if((d!==Is||y!==Is)&&(n.blendEquation(n.FUNC_ADD),d=Is,y=Is),xe)switch(O){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,v=null,P=null,A=null,R.set(0,0,0),N=0,g=O,S=xe}return}mt=mt||lt,dt=dt||Z,kt=kt||Q,(lt!==d||mt!==y)&&(n.blendEquationSeparate(re[lt],re[mt]),d=lt,y=mt),(Z!==x||Q!==v||dt!==P||kt!==A)&&(n.blendFuncSeparate(Oe[Z],Oe[Q],Oe[dt],Oe[kt]),x=Z,v=Q,P=dt,A=kt),(De.equals(R)===!1||nn!==N)&&(n.blendColor(De.r,De.g,De.b,nn),R.copy(De),N=nn),g=O,S=!1}function zn(O,lt){O.side===In?Dt(n.CULL_FACE):ut(n.CULL_FACE);let Z=O.side===_n;lt&&(Z=!Z),Qt(Z),O.blending===ur&&O.transparent===!1?k(Ji):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Q=O.stencilWrite;o.setTest(Q),Q&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(O){b!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),b=O)}function te(O){O!==Xd?(ut(n.CULL_FACE),O!==L&&(O===fu?n.cullFace(n.BACK):O===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),L=O}function It(O){O!==H&&(D&&n.lineWidth(O),H=O)}function Te(O,lt,Z){O?(ut(n.POLYGON_OFFSET_FILL),(M!==lt||E!==Z)&&(n.polygonOffset(lt,Z),M=lt,E=Z)):Dt(n.POLYGON_OFFSET_FILL)}function Rt(O){O?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function C(O){O===void 0&&(O=n.TEXTURE0+I-1),nt!==O&&(n.activeTexture(O),nt=O)}function w(O,lt,Z){Z===void 0&&(nt===null?Z=n.TEXTURE0+I-1:Z=nt);let Q=at[Z];Q===void 0&&(Q={type:void 0,texture:void 0},at[Z]=Q),(Q.type!==O||Q.texture!==lt)&&(nt!==Z&&(n.activeTexture(Z),nt=Z),n.bindTexture(O,lt||wt[O]),Q.type=O,Q.texture=lt)}function X(){let O=at[nt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(O){ue.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ue.copy(O))}function yt(O){$.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function ee(O,lt){let Z=c.get(lt);Z===void 0&&(Z=new WeakMap,c.set(lt,Z));let Q=Z.get(O);Q===void 0&&(Q=n.getUniformBlockIndex(lt,O.name),Z.set(O,Q))}function Xt(O,lt){let Q=c.get(lt).get(O);l.get(lt)!==Q&&(n.uniformBlockBinding(lt,Q,O.__bindingPointIndex),l.set(lt,Q))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,at={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,v=null,y=null,P=null,A=null,R=new $t(0,0,0),N=0,S=!1,b=null,L=null,H=null,M=null,E=null,ue.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Dt,bindFramebuffer:Ot,drawBuffers:Jt,useProgram:Le,setBlending:k,setMaterial:zn,setFlipSided:Qt,setCullFace:te,setLineWidth:It,setPolygonOffset:Te,setScissorTest:Rt,activeTexture:C,bindTexture:w,unbindTexture:X,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:_t,texImage3D:Pt,updateUBOMapping:ee,uniformBlockBinding:Xt,texStorage2D:oe,texStorage3D:it,texSubImage2D:J,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ut,viewport:yt,reset:Se}}function ff(n,t,e,i){let s=Mx(i);switch(e){case Ef:return n*t;case Cf:return n*t;case Rf:return n*t*2;case If:return n*t/s.components*s.byteLength;case Mh:return n*t/s.components*s.byteLength;case Pf:return n*t*2/s.components*s.byteLength;case bh:return n*t*2/s.components*s.byteLength;case Af:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case Sh:return n*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(n,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case va:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Lf:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mx(n){switch(n){case Pi:case Sf:return{byteLength:1,components:1};case so:case wf:case _o:return{byteLength:2,components:1};case yh:case vh:return{byteLength:2,components:4};case Ns:case _h:case Ci:return{byteLength:4,components:1};case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function bx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):Sa("canvas")}function _(C,w,X){let K=1,et=Rt(C);if((et.width>X||et.height>X)&&(K=X/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(K*et.width),Tt=Math.floor(K*et.height);u===void 0&&(u=m(J,Tt));let ft=w?m(J,Tt):u;return ft.width=J,ft.height=Tt,ft.getContext("2d").drawImage(C,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Tt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,w,X,K,et=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=w;if(w===n.RED&&(X===n.FLOAT&&(J=n.R32F),X===n.HALF_FLOAT&&(J=n.R16F),X===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.R8UI),X===n.UNSIGNED_SHORT&&(J=n.R16UI),X===n.UNSIGNED_INT&&(J=n.R32UI),X===n.BYTE&&(J=n.R8I),X===n.SHORT&&(J=n.R16I),X===n.INT&&(J=n.R32I)),w===n.RG&&(X===n.FLOAT&&(J=n.RG32F),X===n.HALF_FLOAT&&(J=n.RG16F),X===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RG8UI),X===n.UNSIGNED_SHORT&&(J=n.RG16UI),X===n.UNSIGNED_INT&&(J=n.RG32UI),X===n.BYTE&&(J=n.RG8I),X===n.SHORT&&(J=n.RG16I),X===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGB8UI),X===n.UNSIGNED_SHORT&&(J=n.RGB16UI),X===n.UNSIGNED_INT&&(J=n.RGB32UI),X===n.BYTE&&(J=n.RGB8I),X===n.SHORT&&(J=n.RGB16I),X===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),X===n.UNSIGNED_INT&&(J=n.RGBA32UI),X===n.BYTE&&(J=n.RGBA8I),X===n.SHORT&&(J=n.RGBA16I),X===n.INT&&(J=n.RGBA32I)),w===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let Tt=et?ka:ae.getTransfer(K);X===n.FLOAT&&(J=n.RGBA32F),X===n.HALF_FLOAT&&(J=n.RGBA16F),X===n.UNSIGNED_BYTE&&(J=Tt===ye?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,w){let X;return C?w===null||w===Ns||w===_r?X=n.DEPTH24_STENCIL8:w===Ci?X=n.DEPTH32F_STENCIL8:w===so&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ns||w===_r?X=n.DEPTH_COMPONENT24:w===Ci?X=n.DEPTH_COMPONENT32F:w===so&&(X=n.DEPTH_COMPONENT16),X}function P(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ti&&C.minFilter!==hi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){let w=C.target;w.removeEventListener("dispose",A),N(w),w.isVideoTexture&&h.delete(w)}function R(C){let w=C.target;w.removeEventListener("dispose",R),b(w)}function N(C){let w=i.get(C);if(w.__webglInit===void 0)return;let X=C.source,K=f.get(X);if(K){let et=K[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(C),Object.keys(K).length===0&&f.delete(X)}i.remove(C)}function S(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let X=C.source,K=f.get(X);delete K[w.__cacheKey],a.memory.textures--}function b(C){let w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let et=0;et<w.__webglFramebuffer[K].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[K][et]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=C.textures;for(let K=0,et=X.length;K<et;K++){let J=i.get(X[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(X[K])}i.remove(C)}let L=0;function H(){L=0}function M(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function E(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function I(C,w){let X=i.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,C,w);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function D(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){$(X,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function V(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){$(X,C,w);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function W(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){rt(X,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let nt={[rc]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},at={[ti]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},vt={[Tp]:n.NEVER,[Pp]:n.ALWAYS,[Ep]:n.LESS,[Uf]:n.LEQUAL,[Ap]:n.EQUAL,[Ip]:n.GEQUAL,[Cp]:n.GREATER,[Rp]:n.NOTEQUAL};function Bt(C,w){if(w.type===Ci&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hi||w.magFilter===pl||w.magFilter===Xo||w.magFilter===Us||w.minFilter===hi||w.minFilter===pl||w.minFilter===Xo||w.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==Xo&&w.minFilter!==Us||w.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ue(C,w){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));let K=w.source,et=f.get(K);et===void 0&&(et={},f.set(K,et));let J=E(w);if(J!==C.__cacheKey){et[J]===void 0&&(et[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[J].usedTimes++;let Tt=et[C.__cacheKey];Tt!==void 0&&(et[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(w)),C.__cacheKey=J,C.__webglTexture=et[J].texture}return X}function $(C,w,X){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);let et=ue(C,w),J=w.source;e.bindTexture(K,C.__webglTexture,n.TEXTURE0+X);let Tt=i.get(J);if(J.version!==Tt.__version||et===!0){e.activeTexture(n.TEXTURE0+X);let ft=ae.getPrimaries(ae.workingColorSpace),xt=w.colorSpace===ji?null:ae.getPrimaries(w.colorSpace),oe=w.colorSpace===ji||ft===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let it=_(w.image,!1,s.maxTextureSize);it=Te(w,it);let _t=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Ut=v(w.internalFormat,_t,Pt,w.colorSpace,w.isVideoTexture);Bt(K,w);let yt,ee=w.mipmaps,Xt=w.isVideoTexture!==!0,Se=Tt.__version===void 0||et===!0,O=J.dataReady,lt=P(w,it);if(w.isDepthTexture)Ut=y(w.format===yr,w.type),Se&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ut,it.width,it.height,0,_t,Pt,null));else if(w.isDataTexture)if(ee.length>0){Xt&&Se&&e.texStorage2D(n.TEXTURE_2D,lt,Ut,ee[0].width,ee[0].height);for(let Z=0,Q=ee.length;Z<Q;Z++)yt=ee[Z],Xt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,_t,Pt,yt.data):e.texImage2D(n.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,_t,Pt,yt.data);w.generateMipmaps=!1}else Xt?(Se&&e.texStorage2D(n.TEXTURE_2D,lt,Ut,it.width,it.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,_t,Pt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,it.width,it.height,0,_t,Pt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ut,ee[0].width,ee[0].height,it.depth);for(let Z=0,Q=ee.length;Z<Q;Z++)if(yt=ee[Z],w.format!==Qn)if(_t!==null)if(Xt){if(O)if(w.layerUpdates.size>0){let mt=ff(yt.width,yt.height,w.format,w.type);for(let dt of w.layerUpdates){let kt=yt.data.subarray(dt*mt/yt.data.BYTES_PER_ELEMENT,(dt+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,dt,yt.width,yt.height,1,_t,kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,it.depth,_t,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ut,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,it.depth,_t,Pt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ut,yt.width,yt.height,it.depth,0,_t,Pt,yt.data)}else{Xt&&Se&&e.texStorage2D(n.TEXTURE_2D,lt,Ut,ee[0].width,ee[0].height);for(let Z=0,Q=ee.length;Z<Q;Z++)yt=ee[Z],w.format!==Qn?_t!==null?Xt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,_t,Pt,yt.data):e.texImage2D(n.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,_t,Pt,yt.data)}else if(w.isDataArrayTexture)if(Xt){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ut,it.width,it.height,it.depth),O)if(w.layerUpdates.size>0){let Z=ff(it.width,it.height,w.format,w.type);for(let Q of w.layerUpdates){let mt=it.data.subarray(Q*Z/it.data.BYTES_PER_ELEMENT,(Q+1)*Z/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,_t,Pt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,_t,Pt,it.data);else if(w.isData3DTexture)Xt?(Se&&e.texStorage3D(n.TEXTURE_3D,lt,Ut,it.width,it.height,it.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,_t,Pt,it.data);else if(w.isFramebufferTexture){if(Se)if(Xt)e.texStorage2D(n.TEXTURE_2D,lt,Ut,it.width,it.height);else{let Z=it.width,Q=it.height;for(let mt=0;mt<lt;mt++)e.texImage2D(n.TEXTURE_2D,mt,Ut,Z,Q,0,_t,Pt,null),Z>>=1,Q>>=1}}else if(ee.length>0){if(Xt&&Se){let Z=Rt(ee[0]);e.texStorage2D(n.TEXTURE_2D,lt,Ut,Z.width,Z.height)}for(let Z=0,Q=ee.length;Z<Q;Z++)yt=ee[Z],Xt?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,_t,Pt,yt):e.texImage2D(n.TEXTURE_2D,Z,Ut,_t,Pt,yt);w.generateMipmaps=!1}else if(Xt){if(Se){let Z=Rt(it);e.texStorage2D(n.TEXTURE_2D,lt,Ut,Z.width,Z.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,Ut,_t,Pt,it);g(w)&&d(K),Tt.__version=J.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function rt(C,w,X){if(w.image.length!==6)return;let K=ue(C,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let J=i.get(et);if(et.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+X);let Tt=ae.getPrimaries(ae.workingColorSpace),ft=w.colorSpace===ji?null:ae.getPrimaries(w.colorSpace),xt=w.colorSpace===ji||Tt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let oe=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!oe&&!it?_t[Q]=_(w.image[Q],!0,s.maxCubemapSize):_t[Q]=it?w.image[Q].image:w.image[Q],_t[Q]=Te(w,_t[Q]);let Pt=_t[0],Ut=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),ee=v(w.internalFormat,Ut,yt,w.colorSpace),Xt=w.isVideoTexture!==!0,Se=J.__version===void 0||K===!0,O=et.dataReady,lt=P(w,Pt);Bt(n.TEXTURE_CUBE_MAP,w);let Z;if(oe){Xt&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ee,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){Z=_t[Q].mipmaps;for(let mt=0;mt<Z.length;mt++){let dt=Z[mt];w.format!==Qn?Ut!==null?Xt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Ut,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,ee,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Ut,yt,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,ee,dt.width,dt.height,0,Ut,yt,dt.data)}}}else{if(Z=w.mipmaps,Xt&&Se){Z.length>0&&lt++;let Q=Rt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Xt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Ut,yt,_t[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,_t[Q].width,_t[Q].height,0,Ut,yt,_t[Q].data);for(let mt=0;mt<Z.length;mt++){let kt=Z[mt].image[Q].image;Xt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,kt.width,kt.height,Ut,yt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,ee,kt.width,kt.height,0,Ut,yt,kt.data)}}else{Xt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ut,yt,_t[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Ut,yt,_t[Q]);for(let mt=0;mt<Z.length;mt++){let dt=Z[mt];Xt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Ut,yt,dt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,ee,Ut,yt,dt.image[Q])}}}g(w)&&d(n.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,X,K,et,J){let Tt=r.convert(X.format,X.colorSpace),ft=r.convert(X.type),xt=v(X.internalFormat,Tt,ft,X.colorSpace),oe=i.get(w),it=i.get(X);if(it.__renderTarget=w,!oe.__hasExternalTextures){let _t=Math.max(1,w.width>>J),Pt=Math.max(1,w.height>>J);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,J,xt,_t,Pt,w.depth,0,Tt,ft,null):e.texImage2D(et,J,xt,_t,Pt,0,Tt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,et,it.__webglTexture,0,Qt(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,et,it.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(C,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let K=w.depthTexture,et=K&&K.isDepthTexture?K.type:null,J=y(w.stencilBuffer,et),Tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Qt(w);te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,J,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,C)}else{let K=w.textures;for(let et=0;et<K.length;et++){let J=K[et],Tt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),xt=v(J.internalFormat,Tt,ft,J.colorSpace),oe=Qt(w);X&&te(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,xt,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);let et=K.__webglTexture,J=Qt(w);if(w.depthTexture.format===fr)te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===yr)te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let w=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=K}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,C)}else if(X){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),ut(w.__webglDepthbuffer[K],C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ut(w.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,w,X){let K=i.get(C);w!==void 0&&wt(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ot(C)}function Le(C){let w=C.texture,X=i.get(C),K=i.get(w);C.addEventListener("dispose",R);let et=C.textures,J=C.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,a.memory.textures++),J){X.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ft]=[];for(let xt=0;xt<w.mipmaps.length;xt++)X.__webglFramebuffer[ft][xt]=n.createFramebuffer()}else X.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)X.__webglFramebuffer[ft]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ft=0,xt=et.length;ft<xt;ft++){let oe=i.get(et[ft]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&te(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let xt=et[ft];X.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ft]);let oe=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),_t=v(xt.internalFormat,oe,it,xt.colorSpace,C.isXRRenderTarget===!0),Pt=Qt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,_t,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,X.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)wt(X.__webglFramebuffer[ft][xt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else wt(X.__webglFramebuffer[ft],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,xt=et.length;ft<xt;ft++){let oe=et[ft],it=i.get(oe);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Bt(n.TEXTURE_2D,oe),wt(X.__webglFramebuffer,C,oe,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),g(oe)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),Bt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)wt(X.__webglFramebuffer[xt],C,w,n.COLOR_ATTACHMENT0,ft,xt);else wt(X.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,ft,0);g(w)&&d(ft),e.unbindTexture()}C.depthBuffer&&Ot(C)}function re(C){let w=C.textures;for(let X=0,K=w.length;X<K;X++){let et=w[X];if(g(et)){let J=x(C),Tt=i.get(et).__webglTexture;e.bindTexture(J,Tt),d(J),e.unbindTexture()}}}let Oe=[],k=[];function zn(C){if(C.samples>0){if(te(C)===!1){let w=C.textures,X=C.width,K=C.height,et=n.COLOR_BUFFER_BIT,J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(C),ft=w.length>1;if(ft)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);let oe=i.get(w[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,X,K,0,0,X,K,et,n.NEAREST),l===!0&&(Oe.length=0,k.length=0,Oe.push(n.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(J),k.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);let oe=i.get(w[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,oe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Qt(C){return Math.min(s.maxSamples,C.samples)}function te(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Te(C,w){let X=C.colorSpace,K=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Ar&&X!==ji&&(ae.getTransfer(X)===ye?(K!==Qn||et!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=H,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=zn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=te}function Sx(n,t){function e(i,s=ji){let r,a=ae.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.BYTE;if(i===wf)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===_h)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===_o)return n.HALF_FLOAT;if(i===Ef)return n.ALPHA;if(i===Af)return n.RGB;if(i===Qn)return n.RGBA;if(i===Cf)return n.LUMINANCE;if(i===Rf)return n.LUMINANCE_ALPHA;if(i===fr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===If)return n.RED;if(i===Mh)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===bh)return n.RG_INTEGER;if(i===Sh)return n.RGBA_INTEGER;if(i===ga||i===xa||i===_a||i===ya)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===fc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===va||i===Cc||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===va)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lf||i===Ic||i===Pc||i===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zi=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Hn({vertexShader:Tx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,_=new Zc,g=e.getContextAttributes(),d=null,x=null,v=[],y=[],P=new Ct,A=null,R=new Rn;R.viewport=new Ue;let N=new Rn;N.viewport=new Ue;let S=[R,N],b=new jc,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=v[$];return rt===void 0&&(rt=new eo,v[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=v[$];return rt===void 0&&(rt=new eo,v[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=v[$];return rt===void 0&&(rt=new eo,v[$]=rt),rt.getHandSpace()};function M($){let rt=y.indexOf($.inputSource);if(rt===-1)return;let wt=v[rt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function E(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",I);for(let $=0;$<v.length;$++){let rt=y[$];rt!==null&&(y[$]=null,v[$].disconnect(rt))}L=null,H=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,x=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",E),s.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Li(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,wt=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?yr:fr,wt=g.stencil?_r:Ns);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Li(f.textureWidth,f.textureHeight,{format:Qn,type:Pi,depthTexture:new Pa(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I($){for(let rt=0;rt<$.removed.length;rt++){let wt=$.removed[rt],ut=y.indexOf(wt);ut>=0&&(y[ut]=null,v[ut].disconnect(wt))}for(let rt=0;rt<$.added.length;rt++){let wt=$.added[rt],ut=y.indexOf(wt);if(ut===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=y.length){y.push(wt),ut=Ot;break}else if(y[Ot]===null){y[Ot]=wt,ut=Ot;break}if(ut===-1)break}let Dt=v[ut];Dt&&Dt.connect(wt)}}let D=new F,V=new F;function W($,rt,wt){D.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(wt.matrixWorld);let ut=D.distanceTo(V),Dt=rt.projectionMatrix.elements,Ot=wt.projectionMatrix.elements,Jt=Dt[14]/(Dt[10]-1),Le=Dt[14]/(Dt[10]+1),re=(Dt[9]+1)/Dt[5],Oe=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],zn=(Ot[8]+1)/Ot[0],Qt=Jt*k,te=Jt*zn,It=ut/(-k+zn),Te=It*-k;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Te),$.translateZ(It),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Rt=Jt+It,C=Le+It,w=Qt-Te,X=te+(ut-Te),K=re*Le/C*Rt,et=Oe*Le/C*Rt;$.projectionMatrix.makePerspective(w,X,K,et,Rt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function nt($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,wt=$.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),b.near=N.near=R.near=rt,b.far=N.far=R.far=wt,(L!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,H=b.far),R.layers.mask=$.layers.mask|2,N.layers.mask=$.layers.mask|4,b.layers.mask=R.layers.mask|N.layers.mask;let ut=$.parent,Dt=b.cameras;nt(b,ut);for(let Ot=0;Ot<Dt.length;Ot++)nt(Dt[Ot],ut);Dt.length===2?W(b,R,N):b.projectionMatrix.copy(R.projectionMatrix),at($,b,ut)};function at($,rt,wt){wt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Uc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let vt=null;function Bt($,rt){if(h=rt.getViewerPose(c||a),m=rt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ut=!1;wt.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Ot=0;Ot<wt.length;Ot++){let Jt=wt[Ot],Le=null;if(p!==null)Le=p.getViewport(Jt);else{let Oe=u.getViewSubImage(f,Jt);Le=Oe.viewport,Ot===0&&(t.setRenderTargetTextures(x,Oe.colorTexture,f.ignoreDepthValues?void 0:Oe.depthStencilTexture),t.setRenderTarget(x))}let re=S[Ot];re===void 0&&(re=new Rn,re.layers.enable(Ot),re.viewport=new Ue,S[Ot]=re),re.matrix.fromArray(Jt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Jt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Le.x,Le.y,Le.width,Le.height),Ot===0&&(b.matrix.copy(re.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(re)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,s.renderState)}}for(let wt=0;wt<v.length;wt++){let ut=y[wt],Dt=v[wt];ut!==null&&Dt!==void 0&&Dt.update(ut,rt,c||a)}vt&&vt($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let ue=new zf;ue.setAnimationLoop(Bt),this.setAnimationLoop=function($){vt=$},this.dispose=function(){}}},Cs=new ui,Ax=new ve;function Cx(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Of(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,v):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===_n&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===_n&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),v=x.envMap,y=x.envMapRotation;v&&(g.envMap.value=v,Cs.copy(y),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Cs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let y=v.program;i.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",g));let P=v.program;i.updateUBOMapping(x,P);let A=t.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){let v=u();x.__bindingPointIndex=v;let y=n.createBuffer(),P=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=s[x.id],y=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,R=y.length;A<R;A++){let N=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,b=N.length;S<b;S++){let L=N[S];if(p(L,A,S,P)===!0){let H=L.__offset,M=Array.isArray(L.value)?L.value:[L.value],E=0;for(let I=0;I<M.length;I++){let D=M[I],V=_(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,H+E,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,E),E+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,v,y,P){let A=x.value,R=v+"_"+y;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let N=P[R];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return P[R]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function m(x){let v=x.uniforms,y=0,P=16;for(let R=0,N=v.length;R<N;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,L=S.length;b<L;b++){let H=S[b],M=Array.isArray(H.value)?H.value:[H.value];for(let E=0,I=M.length;E<I;E++){let D=M[E],V=_(D),W=y%P,nt=W%V.boundary,at=W+nt;y+=nt,at!==0&&P-at<V.storage&&(y+=P-at),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=V.storage}}}let A=y%P;return A>0&&(y+=P-A),x.__size=y,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){let v=x.target;v.removeEventListener("dispose",g);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var lo=class{constructor(t={}){let{canvas:e=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=$i,this.toneMappingExposure=1;let y=this,P=!1,A=0,R=0,N=null,S=-1,b=null,L=new Ue,H=new Ue,M=null,E=new $t(0),I=0,D=e.width,V=e.height,W=1,nt=null,at=null,vt=new Ue(0,0,D,V),Bt=new Ue(0,0,D,V),ue=!1,$=new ao,rt=!1,wt=!1,ut=new ve,Dt=new ve,Ot=new F,Jt=new Ue,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Oe(){return N===null?W:1}let k=i;function zn(T,z){return e.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),k===null){let z="webgl2";if(k=zn(z,T),k===null)throw zn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Qt,te,It,Te,Rt,C,w,X,K,et,J,Tt,ft,xt,oe,it,_t,Pt,Ut,yt,ee,Xt,Se,O;function lt(){Qt=new X1(k),Qt.init(),Xt=new Sx(k,Qt),te=new B1(k,Qt,t,Xt),It=new vx(k,Qt),te.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),Te=new j1(k),Rt=new ax,C=new bx(k,Qt,It,Rt,te,Xt,Te),w=new V1(y),X=new W1(y),K=new em(k),Se=new O1(k,K),et=new q1(k,K,Te,Se),J=new J1(k,et,K,Te),Ut=new Z1(k,te,C),it=new k1(Rt),Tt=new ox(y,w,X,Qt,te,Se,it),ft=new Cx(y,Rt),xt=new cx,oe=new mx(Qt),Pt=new F1(y,w,X,It,J,p,l),_t=new _x(y,J,te),O=new Rx(k,Te,te,It),yt=new z1(k,Qt,Te),ee=new Y1(k,Qt,Te),Te.programs=Tt.programs,y.capabilities=te,y.extensions=Qt,y.properties=Rt,y.renderLists=xt,y.shadowMap=_t,y.state=It,y.info=Te}lt();let Z=new Jc(y,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(D,V,!1))},this.getSize=function(T){return T.set(D,V)},this.setSize=function(T,z,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,V=z,e.width=Math.floor(T*W),e.height=Math.floor(z*W),q===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(D*W,V*W).floor()},this.setDrawingBufferSize=function(T,z,q){D=T,V=z,W=q,e.width=Math.floor(T*q),e.height=Math.floor(z*q),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,z,q,Y){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,z,q,Y),It.viewport(L.copy(vt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,z,q,Y){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,z,q,Y),It.scissor(H.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){It.setScissorTest(ue=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(T=!0,z=!0,q=!0){let Y=0;if(T){let B=!1;if(N!==null){let st=N.texture.format;B=st===Sh||st===bh||st===Mh}if(B){let st=N.texture.type,pt=st===Pi||st===Ns||st===so||st===_r||st===yh||st===vh,Mt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Ft=Mt.r,Vt=Mt.g,St=Mt.b;pt?(m[0]=Ft,m[1]=Vt,m[2]=St,m[3]=bt,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=Ft,_[1]=Vt,_[2]=St,_[3]=bt,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xt.dispose(),oe.dispose(),Rt.dispose(),w.dispose(),X.dispose(),J.dispose(),Se.dispose(),O.dispose(),Tt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",su),Z.removeEventListener("sessionend",ru),bs.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Te.autoReset,z=_t.enabled,q=_t.autoUpdate,Y=_t.needsUpdate,B=_t.type;lt(),Te.autoReset=T,_t.enabled=z,_t.autoUpdate=q,_t.needsUpdate=Y,_t.type=B}function dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function kt(T){let z=T.target;z.removeEventListener("dispose",kt),De(z)}function De(T){nn(T),Rt.remove(T)}function nn(T){let z=Rt.get(T).programs;z!==void 0&&(z.forEach(function(q){Tt.releaseProgram(q)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,q,Y,B,st){z===null&&(z=Le);let pt=B.isMesh&&B.matrixWorld.determinant()<0,Mt=Hd(T,z,q,Y,B);It.setMaterial(Y,pt);let bt=q.index,Ft=1;if(Y.wireframe===!0){if(bt=et.getWireframeAttribute(q),bt===void 0)return;Ft=2}let Vt=q.drawRange,St=q.attributes.position,ce=Vt.start*Ft,we=(Vt.start+Vt.count)*Ft;st!==null&&(ce=Math.max(ce,st.start*Ft),we=Math.min(we,(st.start+st.count)*Ft)),bt!==null?(ce=Math.max(ce,0),we=Math.min(we,bt.count)):St!=null&&(ce=Math.max(ce,0),we=Math.min(we,St.count));let Ee=we-ce;if(Ee<0||Ee===1/0)return;Se.setup(B,Y,Mt,q,bt);let gn,fe=yt;if(bt!==null&&(gn=K.get(bt),fe=ee,fe.setIndex(gn)),B.isMesh)Y.wireframe===!0?(It.setLineWidth(Y.wireframeLinewidth*Oe()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(B.isLine){let Et=Y.linewidth;Et===void 0&&(Et=1),It.setLineWidth(Et*Oe()),B.isLineSegments?fe.setMode(k.LINES):B.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else B.isPoints?fe.setMode(k.POINTS):B.isSprite&&fe.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Et=B._multiDrawStarts,vi=B._multiDrawCounts,de=B._multiDrawCount,Zn=bt?K.get(bt).bytesPerElement:1,Zs=Rt.get(Y).currentProgram.getUniforms();for(let En=0;En<de;En++)Zs.setValue(k,"_gl_DrawID",En),fe.render(Et[En]/Zn,vi[En])}else if(B.isInstancedMesh)fe.renderInstances(ce,Ee,B.count);else if(q.isInstancedBufferGeometry){let Et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vi=Math.min(q.instanceCount,Et);fe.renderInstances(ce,Ee,vi)}else fe.render(ce,Ee)};function xe(T,z,q){T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Wo(T,z,q),T.side=Ki,T.needsUpdate=!0,Wo(T,z,q),T.side=In):Wo(T,z,q)}this.compile=function(T,z,q=null){q===null&&(q=T),d=oe.get(q),d.init(z),v.push(d),q.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),T!==q&&T.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Y=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let Mt=st[pt];xe(Mt,q,B),Y.add(Mt)}else xe(st,q,B),Y.add(st)}),v.pop(),d=null,Y},this.compileAsync=function(T,z,q=null){let Y=this.compile(T,z,q);return new Promise(B=>{function st(){if(Y.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&Y.delete(pt)}),Y.size===0){B(T);return}setTimeout(st,10)}Qt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let jn=null;function yi(T){jn&&jn(T)}function su(){bs.stop()}function ru(){bs.start()}let bs=new zf;bs.setAnimationLoop(yi),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(T){jn=T,Z.setAnimationLoop(T),T===null?bs.stop():bs.start()},Z.addEventListener("sessionstart",su),Z.addEventListener("sessionend",ru),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,N),d=oe.get(T,v.length),d.init(z),v.push(d),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,rt=it.init(this.clippingPlanes,wt),g=xt.get(T,x.length),g.init(),x.push(g),Z.enabled===!0&&Z.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&dl(st,z,-1/0,y.sortObjects)}dl(T,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(nt,at),re=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,re&&Pt.addToRenderList(g,T),this.info.render.frame++,rt===!0&&it.beginShadows();let q=d.state.shadowsArray;_t.render(q,T,z),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(d.setupLights(),z.isArrayCamera){let st=z.cameras;if(B.length>0)for(let pt=0,Mt=st.length;pt<Mt;pt++){let bt=st[pt];au(Y,B,T,bt)}re&&Pt.render(T);for(let pt=0,Mt=st.length;pt<Mt;pt++){let bt=st[pt];ou(g,T,bt,bt.viewport)}}else B.length>0&&au(Y,B,T,z),re&&Pt.render(T),ou(g,T,z);N!==null&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),T.isScene===!0&&T.onAfterRender(y,T,z),Se.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(d=v[v.length-1],rt===!0&&it.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function dl(T,z,q,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){Y&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);let pt=J.update(T),Mt=T.material;Mt.visible&&g.push(T,pt,Mt,q,Jt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let pt=J.update(T),Mt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Jt.copy(pt.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(Mt)){let bt=pt.groups;for(let Ft=0,Vt=bt.length;Ft<Vt;Ft++){let St=bt[Ft],ce=Mt[St.materialIndex];ce&&ce.visible&&g.push(T,pt,ce,q,Jt.z,St)}}else Mt.visible&&g.push(T,pt,Mt,q,Jt.z,null)}}let st=T.children;for(let pt=0,Mt=st.length;pt<Mt;pt++)dl(st[pt],z,q,Y)}function ou(T,z,q,Y){let B=T.opaque,st=T.transmissive,pt=T.transparent;d.setupLightsView(q),rt===!0&&it.setGlobalState(y.clippingPlanes,q),Y&&It.viewport(L.copy(Y)),B.length>0&&Go(B,z,q),st.length>0&&Go(st,z,q),pt.length>0&&Go(pt,z,q),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function au(T,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Li(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?_o:Pi,minFilter:Us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let st=d.state.transmissionRenderTarget[Y.id],pt=Y.viewport||L;st.setSize(pt.z,pt.w);let Mt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(E),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),re&&Pt.render(q);let bt=y.toneMapping;y.toneMapping=$i;let Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),rt===!0&&it.setGlobalState(y.clippingPlanes,Y),Go(T,q,Y),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let St=0,ce=z.length;St<ce;St++){let we=z[St],Ee=we.object,gn=we.geometry,fe=we.material,Et=we.group;if(fe.side===In&&Ee.layers.test(Y.layers)){let vi=fe.side;fe.side=_n,fe.needsUpdate=!0,lu(Ee,q,Y,gn,fe,Et),fe.side=vi,fe.needsUpdate=!0,Vt=!0}}Vt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}y.setRenderTarget(Mt),y.setClearColor(E,I),Ft!==void 0&&(Y.viewport=Ft),y.toneMapping=bt}function Go(T,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let B=0,st=T.length;B<st;B++){let pt=T[B],Mt=pt.object,bt=pt.geometry,Ft=Y===null?pt.material:Y,Vt=pt.group;Mt.layers.test(q.layers)&&lu(Mt,z,q,bt,Ft,Vt)}}function lu(T,z,q,Y,B,st){T.onBeforeRender(y,z,q,Y,B,st),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,z,q,Y,T,st),B.transparent===!0&&B.side===In&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,y.renderBufferDirect(q,z,Y,B,T,st),B.side=Ki,B.needsUpdate=!0,y.renderBufferDirect(q,z,Y,B,T,st),B.side=In):y.renderBufferDirect(q,z,Y,B,T,st),T.onAfterRender(y,z,q,Y,B,st)}function Wo(T,z,q){z.isScene!==!0&&(z=Le);let Y=Rt.get(T),B=d.state.lights,st=d.state.shadowsArray,pt=B.state.version,Mt=Tt.getParameters(T,B.state,st,z,q),bt=Tt.getProgramCacheKey(Mt),Ft=Y.programs;Y.environment=T.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(T.isMeshStandardMaterial?X:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",kt),Ft=new Map,Y.programs=Ft);let Vt=Ft.get(bt);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===pt)return hu(T,Mt),Vt}else Mt.uniforms=Tt.getUniforms(T),T.onBeforeCompile(Mt,y),Vt=Tt.acquireProgram(Mt,bt),Ft.set(bt,Vt),Y.uniforms=Mt.uniforms;let St=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=it.uniform),hu(T,Mt),Y.needsLights=Wd(T),Y.lightsStateVersion=pt,Y.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function cu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function hu(T,z){let q=Rt.get(T);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Hd(T,z,q,Y,B){z.isScene!==!0&&(z=Le),C.resetTextureUnits();let st=z.fog,pt=Y.isMeshStandardMaterial?z.environment:null,Mt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ar,bt=(Y.isMeshStandardMaterial?X:w).get(Y.envMap||pt),Ft=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),St=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,Ee=$i;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ee=y.toneMapping);let gn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=gn!==void 0?gn.length:0,Et=Rt.get(Y),vi=d.state.lights;if(rt===!0&&(wt===!0||T!==b)){let Bn=T===b&&Y.id===S;it.setState(Y,T,Bn)}let de=!1;Y.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==vi.state.version||Et.outputColorSpace!==Mt||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==bt||Y.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==it.numPlanes||Et.numIntersection!==it.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==Vt||Et.morphTargets!==St||Et.morphNormals!==ce||Et.morphColors!==we||Et.toneMapping!==Ee||Et.morphTargetsCount!==fe)&&(de=!0):(de=!0,Et.__version=Y.version);let Zn=Et.currentProgram;de===!0&&(Zn=Wo(Y,z,B));let Zs=!1,En=!1,qr=!1,Ae=Zn.getUniforms(),li=Et.uniforms;if(It.useProgram(Zn.program)&&(Zs=!0,En=!0,qr=!0),Y.id!==S&&(S=Y.id,En=!0),Zs||b!==T){It.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),Np(ut),Fp(ut),Ae.setValue(k,"projectionMatrix",ut)):Ae.setValue(k,"projectionMatrix",T.projectionMatrix),Ae.setValue(k,"viewMatrix",T.matrixWorldInverse);let ki=Ae.map.cameraPosition;ki!==void 0&&ki.setValue(k,Ot.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,En=!0,qr=!0)}if(B.isSkinnedMesh){Ae.setOptional(k,B,"bindMatrix"),Ae.setOptional(k,B,"bindMatrixInverse");let Bn=B.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Ae.setValue(k,"boneTexture",Bn.boneTexture,C))}B.isBatchedMesh&&(Ae.setOptional(k,B,"batchingTexture"),Ae.setValue(k,"batchingTexture",B._matricesTexture,C),Ae.setOptional(k,B,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",B._indirectTexture,C),Ae.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",B._colorsTexture,C));let Yr=q.morphAttributes;if((Yr.position!==void 0||Yr.normal!==void 0||Yr.color!==void 0)&&Ut.update(B,q,Zn),(En||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,Ae.setValue(k,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(li.envMap.value=bt,li.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(li.envMapIntensity.value=z.environmentIntensity),En&&(Ae.setValue(k,"toneMappingExposure",y.toneMappingExposure),Et.needsLights&&Gd(li,qr),st&&Y.fog===!0&&ft.refreshFogUniforms(li,st),ft.refreshMaterialUniforms(li,Y,W,V,d.state.transmissionRenderTarget[T.id]),pr.upload(k,cu(Et),li,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(pr.upload(k,cu(Et),li,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(k,"center",B.center),Ae.setValue(k,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(k,"normalMatrix",B.normalMatrix),Ae.setValue(k,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Bn=Y.uniformsGroups;for(let ki=0,Vi=Bn.length;ki<Vi;ki++){let uu=Bn[ki];O.update(uu,Zn),O.bind(uu,Zn)}}return Zn}function Gd(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Wd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,z,q){Rt.get(T.texture).__webglTexture=z,Rt.get(T.depthTexture).__webglTexture=q;let Y=Rt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let q=Rt.get(T);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,q=0){N=T,A=z,R=q;let Y=!0,B=null,st=!1,pt=!1;if(T){let bt=Rt.get(T);if(bt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(bt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(bt.__hasExternalTextures)C.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let St=T.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);let Vt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?B=Vt[z][q]:B=Vt[z],st=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?B=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[q]:B=Vt,L.copy(T.viewport),H.copy(T.scissor),M=T.scissorTest}else L.copy(vt).multiplyScalar(W).floor(),H.copy(Bt).multiplyScalar(W).floor(),M=ue;if(It.bindFramebuffer(k.FRAMEBUFFER,B)&&Y&&It.drawBuffers(T,B),It.viewport(L),It.scissor(H),It.setScissorTest(M),st){let bt=Rt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,q)}else if(pt){let bt=Rt.get(T.texture),Ft=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,q||0,Ft)}S=-1},this.readRenderTargetPixels=function(T,z,q,Y,B,st,pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){It.bindFramebuffer(k.FRAMEBUFFER,Mt);try{let bt=T.texture,Ft=bt.format,Vt=bt.type;if(!te.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-B&&k.readPixels(z,q,Y,B,Xt.convert(Ft),Xt.convert(Vt),st)}finally{let bt=N!==null?Rt.get(N).__webglFramebuffer:null;It.bindFramebuffer(k.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(T,z,q,Y,B,st,pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){let bt=T.texture,Ft=bt.format,Vt=bt.type;if(!te.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-B){It.bindFramebuffer(k.FRAMEBUFFER,Mt);let St=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(z,q,Y,B,Xt.convert(Ft),Xt.convert(Vt),0);let ce=N!==null?Rt.get(N).__webglFramebuffer:null;It.bindFramebuffer(k.FRAMEBUFFER,ce);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Up(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(St),k.deleteSync(we),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,q=0){T.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-q),B=Math.floor(T.image.width*Y),st=Math.floor(T.image.height*Y),pt=z!==null?z.x:0,Mt=z!==null?z.y:0;C.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,pt,Mt,B,st),It.unbindTexture()},this.copyTextureToTexture=function(T,z,q=null,Y=null,B=0){T.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],z=arguments[2],B=arguments[3]||0,q=null);let st,pt,Mt,bt,Ft,Vt,St,ce,we,Ee=T.isCompressedTexture?T.mipmaps[B]:T.image;q!==null?(st=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,bt=q.min.x,Ft=q.min.y,Vt=q.isBox3?q.min.z:0):(st=Ee.width,pt=Ee.height,Mt=Ee.depth||1,bt=0,Ft=0,Vt=0),Y!==null?(St=Y.x,ce=Y.y,we=Y.z):(St=0,ce=0,we=0);let gn=Xt.convert(z.format),fe=Xt.convert(z.type),Et;z.isData3DTexture?(C.setTexture3D(z,0),Et=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Et=k.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let vi=k.getParameter(k.UNPACK_ROW_LENGTH),de=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=k.getParameter(k.UNPACK_SKIP_PIXELS),Zs=k.getParameter(k.UNPACK_SKIP_ROWS),En=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ee.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,bt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ft),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Vt);let qr=T.isDataArrayTexture||T.isData3DTexture,Ae=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let li=Rt.get(T),Yr=Rt.get(z),Bn=Rt.get(li.__renderTarget),ki=Rt.get(Yr.__renderTarget);It.bindFramebuffer(k.READ_FRAMEBUFFER,Bn.__webglFramebuffer),It.bindFramebuffer(k.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Vi=0;Vi<Mt;Vi++)qr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,B,Vt+Vi),T.isDepthTexture?(Ae&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(z).__webglTexture,B,we+Vi),k.blitFramebuffer(bt,Ft,st,pt,St,ce,st,pt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ae?k.copyTexSubImage3D(Et,B,St,ce,we+Vi,bt,Ft,st,pt):k.copyTexSubImage2D(Et,B,St,ce,we+Vi,bt,Ft,st,pt);It.bindFramebuffer(k.READ_FRAMEBUFFER,null),It.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ae?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Et,B,St,ce,we,st,pt,Mt,gn,fe,Ee.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,B,St,ce,we,st,pt,Mt,gn,Ee.data):k.texSubImage3D(Et,B,St,ce,we,st,pt,Mt,gn,fe,Ee):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,B,St,ce,st,pt,gn,fe,Ee.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,B,St,ce,Ee.width,Ee.height,gn,Ee.data):k.texSubImage2D(k.TEXTURE_2D,B,St,ce,st,pt,gn,fe,Ee);k.pixelStorei(k.UNPACK_ROW_LENGTH,vi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Zs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,En),B===0&&z.generateMipmaps&&k.generateMipmap(Et),It.unbindTexture()},this.copyTextureToTexture3D=function(T,z,q=null,Y=null,B=0){return T.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],z=arguments[3],B=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,q,Y,B)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){A=0,R=0,N=null,It.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var co=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ho=class extends es{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},df=new ve,$c=new ro,fa=new vr,da=new F,La=class extends an{constructor(t=new Ye,e=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;df.copy(s).invert(),$c.copy(t.ray).applyMatrix4(df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,_=p;m<_;m++){let g=c.getX(m);da.fromBufferAttribute(u,g),pf(da,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,_=p;m<_;m++)da.fromBufferAttribute(u,m),pf(da,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pf(n,t,e,i,s,r,a){let o=$c.distanceSqToPoint(n);if(o<e){let l=new F;$c.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var uo=class extends Pn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],a=[],o=new F,l=new ve;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(on(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(on(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Da=class extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kc=class extends Da{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var pa=new F,Wl=new Th,Xl=new Th,ql=new Th,is=class extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pa.subVectors(s[0],s[1]).add(s[0]),c=pa);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Wl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),Xl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),ql.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ql.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Ix(n,t){let e=1-n;return e*e*t}function Px(n,t){return 2*(1-n)*n*t}function Lx(n,t){return n*n*t}function no(n,t,e,i){return Ix(n,t)+Px(n,e)+Lx(n,i)}function Dx(n,t){let e=1-n;return e*e*e*t}function Ux(n,t){let e=1-n;return 3*e*e*n*t}function Nx(n,t){return 3*(1-n)*n*n*t}function Fx(n,t){return n*n*n*t}function io(n,t,e,i,s){return Dx(n,t)+Ux(n,e)+Nx(n,i)+Fx(n,s)}var Qc=class extends Gn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends Gn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y),io(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends Gn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Gn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends Gn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Gn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y),no(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mf(o,l.x,c.x,h.x,u.x),mf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},sh=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:is,CubicBezierCurve:Qc,CubicBezierCurve3:th,EllipseCurve:Da,LineCurve:eh,LineCurve3:br,QuadraticBezierCurve:nh,QuadraticBezierCurve3:Sr,SplineCurve:ih}),Ua=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new sh[s.type]().fromJSON(s))}return this}};var Na=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,_=[],g=i/2,d=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function x(){let y=new F,P=new F,A=0,R=(e-t)/i;for(let N=0;N<=r;N++){let S=[],b=N/r,L=b*(e-t)+t;for(let H=0;H<=s;H++){let M=H/s,E=M*l+o,I=Math.sin(E),D=Math.cos(E);P.x=L*I,P.y=-b*i+g,P.z=L*D,u.push(P.x,P.y,P.z),y.set(I,R,D).normalize(),f.push(y.x,y.y,y.z),p.push(M,1-b),S.push(m++)}_.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let b=_[S][N],L=_[S+1][N],H=_[S+1][N+1],M=_[S][N+1];(t>0||S!==0)&&(h.push(b,L,M),A+=3),(e>0||S!==r-1)&&(h.push(L,H,M),A+=3)}c.addGroup(d,A,0),d+=A}function v(y){let P=m,A=new Ct,R=new F,N=0,S=y===!0?t:e,b=y===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let L=m;for(let H=0;H<=s;H++){let E=H/s*l+o,I=Math.cos(E),D=Math.sin(E);R.x=S*D,R.y=g*b,R.z=S*I,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=I*.5+.5,A.y=D*.5*b+.5,p.push(A.x,A.y),m++}for(let H=0;H<s;H++){let M=P+H,E=L+H;y===!0?h.push(E,E+1,M):h.push(E+1,E,M),N+=3}c.addGroup(d,N,y===!0?1:2),d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class n extends ss{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fa=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new F,m=new Ct;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let d=0;d<i;d++){let x=d+g,v=x,y=x+i+1,P=x+i+2,A=x+1;o.push(v,y,A),o.push(y,P,A)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wr=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){let x=[],v=d/i,y=0;d===0&&a===0?y=.5/e:d===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+y,1-v),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let v=h[d][x+1],y=h[d][x],P=h[d+1][x],A=h[d+1][x+1];(d!==0||a>0)&&p.push(v,y,A),(d!==i-1||l<Math.PI)&&p.push(y,P,A)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let _=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let _=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(_,g,x),a.push(g,d,x)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var po=class n extends Ye{constructor(t=new Sr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Ct,h=new F,u=[],f=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),d()}function g(v){h=t.getPointAt(v/e,h);let y=a.normals[v],P=a.binormals[v];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,N=Math.sin(R),S=-Math.cos(R);l.x=S*y.x+N*P.x,l.y=S*y.y+N*P.y,l.z=S*y.z+N*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let P=(s+1)*(v-1)+(y-1),A=(s+1)*v+(y-1),R=(s+1)*v+y,N=(s+1)*(v-1)+y;m.push(P,A,N),m.push(A,R,N)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new sh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ni=class extends es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ma(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ox(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends Er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:r=t,o=2*e-i;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:a=t,l=2*i-e;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-p)*g+(1.5+p)*_+.5*m,y=p*g-p*_;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+x*a[c+P]+v*a[l+P]+y*a[u+P];return r}},oh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ah=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ox(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Dc;var zs=class extends ii{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ma;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ii{};lh.prototype.ValueTypeName="color";var ch=class extends ii{};ch.prototype.ValueTypeName="number";var hh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ts.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends ii{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ii{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ma;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ii{};uh.prototype.ValueTypeName="vector";var fh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},zx=new fh,dh=class{constructor(t){this.manager=t!==void 0?t:zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},mo=class extends za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yl=new ve,gf=new F,xf=new F,ph=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mh=class extends ph{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eh="\\[\\]\\.:\\/",Bx=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",kx="[^"+Eh.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Hx=/(WCOD+)?/.source.replace("WCOD",kx),Gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Xx=new RegExp("^"+Vx+Hx+Gx+Wx+"$"),qx=["material","materials","bones","map"],gh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(t){let e=Xx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=gh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var _f=new ve,xo=class{constructor(t,e,i=0,s=1/0){this.ray=new ro(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,i=[]){return xh(t,this,i,e),i.sort(yf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)xh(t[s],this,i,e);return i.sort(yf),i}};function yf(n,t){return n.distance-t.distance}function xh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)xh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var vo=new F;function Wn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(t),vo[i]=0,vo.normalize();let c=.5*a/(a+o),h=1-vo.angleTo(n)/l;return Math.sign(vo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ha=class extends Vn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,c=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,m=new F,_=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[d+0]=Wn(m,l,"z","y",r,i),f[d+1]=1-Wn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[d+0]=1-Wn(m,l,"z","y",r,i),f[d+1]=1-Wn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[d+0]=1-Wn(m,l,"x","z",r,t),f[d+1]=Wn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[d+0]=1-Wn(m,l,"x","z",r,t),f[d+1]=1-Wn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[d+0]=1-Wn(m,l,"x","y",r,t),f[d+1]=1-Wn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[d+0]=Wn(m,l,"x","y",r,t),f[d+1]=1-Wn(m,l,"y","x",r,e);break}}};function Wf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ye,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][f]);let m=Gf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Gf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new yn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nt=n=>document.getElementById(n),Zt=Nt("world"),Wt=Nt("view"),se=new co,ne=new ns(-18.7,18.7,12.1,-12.1,.1,130),Fo=new lo({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Fo.setPixelRatio(1);Zt.prepend(Fo.domElement);ne.position.set(4,23,65);ne.lookAt(0,9.8,0);se.add(new mo(16774884,11904409,2.1));var ja=new go(16773079,2.05);ja.position.set(-12,24,14);se.add(ja);var Un={},Ao={},tt=3155509,Yt=12880476,j=16773074,Ke=2647639;function gt(n,t,e,i){let s=new Zi;return n.add(s),s.position.set(t,e,i),s}function G(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=Ao[c]??=l?new Ha(s,r,a,1,l):new Vn(s,r,a),u=Un[o]??=new ni({color:o,roughness:.58}),f=new be(h,u);return n.add(f),f.position.set(t,e,i),f}function Oo(n,t,e){G(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)G(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Re=[],jx=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],Zx=[3744546,2104868,8275244,5518379];function Jx(n,t){let e=gs[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=gt(se,r,a,1.48),l=gt(o,0,0,0),c=gs[t].look??t,h=e?6496412:jx[c%7],u=16775149,f=e?4661333:Zx[c%4],p=gs[Re.length],m=[],_=[];for(let v of[-1,1]){let y=gt(l,v*.17,.6,0);m.push(y),G(y,0,-.23,0,.3,.48,.36,e?14101828:3360605),G(y,0,-.49,.04,.32,.2,.46,e?14101828:tt);let P=gt(l,v*.41,1.12,0);_.push(P),G(P,0,-.18,0,.22,.46,.32,h,.09),G(P,0,-.46,.04,.23,.24,.27,u,.1)}if(G(l,0,.88,0,.69,.68,.46,h,.1),G(l,0,1.04,.245,.15,.18,.05,e?16766036:j),G(l,0,1.57,0,.91,.78,.77,u,.18),G(l,0,1.93,-.03,1,.35,.87,f,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Re.length%2===0:c%4===2)&&G(l,0,2.18,-.14,.45,.39,.45,f,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Re.length%2===1:c%4===3))for(let v of[-1,1])G(l,v*.43,1.53,0,.2,.84,.66,f,.1);G(l,-.27,1.81,.34,.44,.2,.18,f,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&G(l,0,1.51,-.33,1,.88,.32,f,.15);let g=gt(l,0,0,0);if(g.name="expression",e)for(let v of[-1,1])G(l,v*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=v*.34;e&&(G(l,0,.61,0,.9,.23,.65,7808153),G(l,.5,1.93,-.23,.35,.7,.36,f),G(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&$x(l);let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=n,d.textContent=n,Zt.append(d);let x={root:o,body:l,legs:m,arms:_,tag:d,name:n,x:r,y:a,i:t,hero:e};x.styleIndex=c,ed(x,""),Re.push(x),d.onclick=()=>tl(x)}function ed(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,u,f)=>{let p=new be(Ao.moonSphere,Un[f]??=new ni({color:f}));p.position.set(o,l,c),p.scale.set(h,u,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,tt),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,j),a(r*.172,1.695,.392,.086,.016,tt)}for(let r of[-1,1])G(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=tt,h=0,u=.402)=>{let f=G(e,r,a,u,o,l,.022,c,.009);f.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,tt,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,tt,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,j,0,.422),t==="smirk"&&i(a,1.66,.179,.046,tt,r*.41,.427),o&&i(a,1.68,.12,.027,tt,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,tt,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,j,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,tt,.12),i(.136,1.438,.12,.04,tt,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function $x(n){let o=(u,f,p,m,_,g,d,x)=>{let v=new be(Ao.moonSphere??=new wr(1,24,16),Un[x]??=new ni({color:x}));return v.position.set(f,p,m),v.scale.set(_,g,d),u.add(v),v};for(let u of n.children.slice(4))u.name!=="expression"&&(u.visible=!1);for(let u of[-1,1]){let f=n.children[u<0?0:2],p=n.children[u<0?1:3];f.children[0].visible=!1,f.children[1].visible=!1,o(f,0,-.17,0,.104,.25,.104,16771033);let m=gt(f,0,0,0);m.name="moonBoot",o(f,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(f,0,-.174,0,.12,.03,.12,j).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(_=>_.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,j),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=gt(n,0,.76,0);l.name="moonSkirt";for(let u=0;u<16;u++){let f=gt(l,0,0,0);f.rotation.y=u*Math.PI/8,o(f,0,-.15,.315,.11,.235,.067,u%2?3299504:2111881).rotation.x=-.58,o(f,0,-.31,.421,.096,.026,.056,3299504)}let c=gt(n,0,0,0);c.name="moonBow";for(let u of[-1,1])o(c,u*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=u*.46,o(c,u*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=u*.31,o(c,u*.108,.939,.226,.058,.15,.037,12851784).rotation.z=u*.48,o(c,u*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=u*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=gt(n,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let u of[-1,1]){o(h,u*.426,2.167,-.067,.205,.205,.21,16763442),o(h,u*.45,2.183,.087,.147,.147,.073,16775925),o(h,u*.45,2.183,.122,.12,.12,.065,12851784),o(h,u*.425,2.23,.183,.036,.036,.016,j);let f=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new is(f.map(([_,g,d])=>new F(_*u,g,d+p*.074)));h.add(new be(new po(m,32,p?.022:.083,10,!1),Un[p?j:16763442]))}o(h,u*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=u*.17,o(n,u*.45,1.366,.173,.043,.084,.044,16763442),o(h,u*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-u*.56,o(h,u*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=u*.54,o(h,u*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=u*.32,o(n,u*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var Gh=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],Wh=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],ht=(...n)=>G(se,...n),nd=[],Gs=7830629,ge=8465213;ne.far=220;ne.position.set(0,91,120);ne.lookAt(0,1,0);Object.assign(ne,{left:-34,right:34,top:16,bottom:-18});ne.updateProjectionMatrix();ne.updateMatrixWorld();function fs(n,t,e){let i=new F(n,t,e).project(ne);return[(i.x+1)*50,(1-i.y)*50]}function Nn(n,t,e,i){let[s,r]=fs(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function jt(n,t,e,i){nd.push([n,t,e/2,i/2])}ht(0,-.5,4,68,1,56,Yt);for(let n=0;n<48;n++)ht(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var Za=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),Xa=Za>=19||Za<6;ht(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){ht(n,2.45,-21.65,4.8,4.3,.15,Xa?3422538:Za>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;ht(n+t*.67,.35+e/2,-21.52,.62,e,.1,Xa?1646647:8625052),Xa&&ht(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}ht(n,2.4,-21.3,.09,4.35,.12,j)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])ht(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){jt(n,t,e,i),ht(n,.4,t,e,.8,i,8675661),ht(n,.85,t,e+.15,.12,i+.15,j);for(let s=-4;s<=4;s+=2)ht(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,Gs,.19)}for(let[n,t,e]of Wh){if(n==="plant"){Oo(se,t,e),jt(t,e,1.6,1);continue}if(n==="sofa"){jt(t,e,7,1.5),ht(t,.45,e,7,.85,1.5,Gs,.18),ht(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])ht(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(jt(t,e,i,r),ht(t,s/2,e,i-.4,s,r-.4,9856843),ht(t,s,e,i,.19,r,n==="game"?4354916:j,.1),n==="bar"){ht(t,.6,e+1.04,i-.6,.78,.09,ge);for(let a of[-2.5,2.5])ht(t+a,1.6,e,.85,1,.7,tt)}if(n==="desk")for(let a of[-1,1])ht(t+a,1.6,e-.3,1.1,.83,.15,tt),ht(t+a,1.6,e-.2,.94,.66,.05,7377561),ht(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&ht(t,1.36,e,.08,.5,r,j),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])ht(t+a,.44,e+o*1.9,1,.85,1,Gs,.13),jt(t+a,e+o*1.9,1,1)}for(let[n,t,e]of Gh){let i=add(Zt,"span",n,"zone");Nn(i,t,.15,e+2.2)}for(let[n,t,e]of Wh){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])ht(t+i,1.36,e+.42,.33,.36,.33,i===0?ge:14996933,.08);for(let i of[-2.5,2.5])ht(t+i,1.78,e+.38,.65,.1,.08,13545340),ht(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;ht(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])ht(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])ht(t+i,1.15,e,.49,.54,1.42,5594951,.13),ht(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?ge:j,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])ht(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?ge:j,.04);ht(t+.87,1.29,e-.41,.21,.21,.21,j,.1)}}for(let n of[-27,-11,8,27])ht(n,3.22,-21,.13,2.9,.13,tt),ht(n,1.88,-21,.98,.58,.98,12422231,.14),ht(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])ht(n,.072,t,2.65,.01,1.15,14010285,0);function ol(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new be(Wf(i),s)),i.forEach(r=>r.dispose())})}ol(se);function Kx(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new uo(n);r.colorSpace=un;let a=new be(new Os(68,56),new ni({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,se.add(a)}Kx();function Co(n,t,e,i,s,r,a,o){let l=new be(new Vn(i,s,r),new ei({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),se.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;Co(n,2,t,.11,2.52,e,13035496,.32),ht(n,3.24,t,.13,.13,e,tt);for(let i of[-.5,0,.5])ht(n,2,t+e*i,.12,2.52,.1,tt)}for(let n of[18,23,28])ht(n,1.9,-8,.11,2.25,.12,tt);ht(23,3,-8,10,.12,.1,tt);Co(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){ht(n,.61,t,1.25,1.2,1.25,9132352,.23),jt(n,t,1.45,1.45);for(let e=-3;e<=3;e++)ht(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){ht(n,1.45,-20,5.7,2.9,.7,5780774),jt(n,-20,5.7,.7);for(let t=0;t<3;t++){ht(n,t*.87+.24,-19.55,5.7,.13,.68,Yt);for(let e=0;e<16;e++)e%6!==0&&ht(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[j,ge,Gs,9661772][(e+t)%4])}}for(let n of[8,14])ht(n,.52,5,1.8,.96,1.7,ge,.19),ht(n,1,4.38,1.8,1.45,.46,ge,.19),jt(n,5,1.8,1.8);ht(0,1.35,14,7.7,2.65,.4,6702385);jt(0,14,7.7,.4);for(let n=-18;n<=18;n++)ht(n*.2,1.35,14.23,.11,2.64,.09,9857868);ht(0,.69,17,8.2,1.3,2.42,14997695,.11);var Qx=add(Zt,"span","ODD.","mark");Nn(Qx,0,1.9,14.4);for(let n of[-1,1])ht(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)ht(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);ht(-23,1.35,11,1.16,.66,.81,13533501,.24);ht(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])ht(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),ht(-22.38+n*.14,1.54,11.31,.12,.03,.02,tt);var t_=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},id=[];for(let n=-27.5;n<30;n+=5){let t=Co(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new ve().makeShear(0,0,0,0,.29,0)),id.push(t);for(let e of[-2,0,2])Co(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new ve().makeShear(0,0,0,0,.29,0))}function sd(){let n=t_(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;ja.color.set([16770238,16774367,16759425,16762249,12176127][t]),ja.intensity=[1.87,1.95,2.1,1.33,1.03][t],Un[Xa?3422538:Za>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),id.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}sd();setInterval(sd,6e4);var Dr=gt(se,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;G(Dr,t,0,0,4.55,1,.4,j,.12),G(Dr,t,-.28,.22,4.48,.14,.06,ge);for(let e=-2;e<=2;e++)G(Dr,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var pi=0,e_=Array.from({length:4},()=>Co(-23,2,-18,.14,.18,.14,16777215,.55));function n_(n){pi+=n,Dr.position.x=-39+pi%42*3.8,Dr.visible=Dr.position.x<35,e_.forEach((t,e)=>{let i=(pi*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var rd=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));ht(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of rd)ht(n,.48,t,3.4,.8,5,7820096,.16),ht(n,.98,t,3.28,.43,4.9,16642520,.18),ht(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),ht(n,1.27,t-1.5,2.55,.32,1.05,j,.15),ht(n,1.24,t+.8,3.42,.25,3,6522493,.12),ht(n,1.39,t+1.8,3.43,.09,.25,j),jt(n,t,3.4,5);ht(19,.05,24.5,19,.07,8.4,ge);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)ht(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){ht(n,1.29,22,1.7,2.48,1.2,tt,.14),jt(n,22,1.7,1.2);for(let t of[.78,1.85])ht(n,t,22.63,1,.9,.14,12953461,.4),ht(n,t,22.73,.56,.54,.13,tt,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])Oo(se,n,t),jt(n,t,1.6,1.5);for(let n of[-5,5])ht(n,.56,25,7,1.08,1.85,Yt),ht(n,1.14,25,7.2,.16,2,j),jt(n,25,7.2,2);var od=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of od)Nn(add(Zt,"span",n,"zone"),t,.15,28.2);Gh.push(...od);var He=null,Mn=null,Ja=n=>Math.round(n/68),Sn=gt(se,0,0,0),U=(...n)=>G(Sn,...n),ct=14918461,le=12142661,ai=3573386,Xh=9940601,i_=5023929,kr=[...Zt.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),zo=[],_i=[],Pe=Math.PI*2;function Gt(n,t,e,i=.3,s){let r=add(Zt,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),kr.push({node:r,x:t,z:e,y:i,zone:Ja(t)})}function Qe(n,t,e,i,s){let r=e.clone().sub(t);G(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new F(0,1,0),r.normalize())}function ze(n,t,e=3){U(n,e*.45,t,.57,e,.57,8409142),U(n,e,t,2.55,2.2,2.48,5339221,.4),U(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),jt(n,t,1.8,1.8)}function s_(n,t,e,i){U(n,.075,t,e+.8,.18,i+.8,j),U(n,.18,t,e,.13,i,i_),jt(n,t,e,i)}function Ys(n,t,e,i,s=.55){zo.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;U(t,-.5,3,68,1,56,n<0?11452039:Xh),U(t,.03,0,68,.09,5.4,15521453),U(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)U(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])ze(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])ze(t-n*29,e);for(let e of[-24,-10,10,24])U(t+e,1.6,-2.8,.16,3.2,.16,tt),U(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),U(t+e,3.86,-2.8,.89,.17,.89,tt)}Gt("\u2190 Fun Park",-30,1,4.8,()=>Je(-1));Gt("Zoo \u2192",30,1,4.8,()=>Je(1));Gt("Office \u2192",-38,1,4.8,()=>Je(0));Gt("\u2190 Office",38,1,4.8,()=>Je(0));var zt=(...n)=>new F(...n),Ui=gt(se,-84,12,-5);for(let n of[-1,1])Qe(Sn,zt(-84+n*6,0,-7),zt(-84,12,-6),.56,ai),Qe(Ui,zt(0,0,-.6),zt(n*5,-9,-.6),.24,ct),G(Ui,n*5.85,-8.85,0,2.4,1.67,2.8,ge).rotation.z=n*.56,G(Ui,n*6.7,-7.25,0,.18,2.2,.19,Yt),G(Ui,n*6.7+.67,-6.5,0,1.38,.83,.11,le);G(Ui,0,-9.64,0,11,1.42,3,8864563);G(Ui,0,-9.24,1.51,11,.22,.12,ct);for(let n=-2;n<=2;n++)G(Ui,n*2,-9.77,1.55,.64,.64,.12,tt,.22),Ys("ship",gt(Ui,n*2,-8.91,.7),-84+n*2,1.5,.1);_i.push(n=>Ui.rotation.z=.89*Math.sin(n*.89));jt(-84,-6,23,7);Gt("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])ze(n,-17,2.2);var $a=n=>zt(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=$a(n*Pe/100),e=$a((n+1)*Pe/100);Qe(Sn,t,e,.45,le),n%5===0&&(Qe(Sn,zt(t.x,0,t.z),t,.32,ai),jt(t.x,t.z,.65,.65))}jt(-52,-8,22,11);U(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=gt(se,0,0,0);G(t,0,.65,0,1.82,.96,1.88,n%2?ct:le),G(t,0,1.12,-.63,1.82,.67,.34,j),_i.push(e=>{let i=1.6+e*.48-n*.265,s=$a(i);t.position.copy(s),t.lookAt($a(i+.03))}),(n%2===0||n===3)&&Ys("coaster",t,-51+n*2,1.5,1.27)}Gt("Roller coaster",-51,2);for(let n of[-58,-52,-46])ze(n,-9,2),ze(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){U(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)U(t+e+i,.97,-21,.42,.42,.45,[j,le,ct][(n+i+3)%3])}}U(-83,.01,16,23,.16,19,14267273);s_(-83,16,18,13);for(let n of[-88,-83,-78])U(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=gt(se,0,0,0);for(let e of[-1,1])G(t,e*.91,0,0,.53,.05,.12,13102830);_i.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),Ys("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])U(n,1.62,25,.19,3.2,.19,j),U(n,3.19,25,4,.45,3.6,le),U(n,3.56,25,2.6,.37,2.2,j),U(n,3.9,25,1.35,.34,1.2,le),U(n+2,.36,25,1.7,.45,3.6,j),U(n+2,.9,23.61,1.7,.32,1.75,ai).rotation.x=.74,U(n+2,.63,25.5,1.55,.12,2.3,ai),jt(n+1,25,3,3);Gt("Swimming Pool",-84,23);U(-53,.17,15,20,.34,14,7572625);jt(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])U(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?le:j);for(let n=0;n<5;n++){let t=gt(se,0,0,0),e=[le,ai,ct,ge,Ke][n];G(t,0,.24,0,3.48,.53,2.64,tt,.24),G(t,0,.66,0,3.12,.69,2.38,e,.28),G(t,0,1,-.8,1.73,.87,.38,j),G(t,0,1.16,.75,1,.18,.39,tt),_i.push(i=>{let s=i*.48+n*Pe/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),Ys("cars",t,-60+n*3,6,1)}Gt("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])ze(n,24);for(let n of[46,56,68,78,90]){ze(n,-19,3.4),ze(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){U(n,.71,t,5,1.2,1.14,9526072),U(n,1.45,t-.61,5,.92,.25,8474935),jt(n,t,5,1.2);for(let e of[-1.4,1.4])zo.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){jt(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);U(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])U(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])ze(n+r*e*.42,t-4,3),Oo(Sn,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;U(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),U(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])ze(n,t,2.35);for(let n=0;n<9;n++)U(84,.28,13+n,3,.32,.94,Yt);for(let n of[82.5,85.5])U(n,1,17,.16,.15,9,j);function qh(n,t,e,i){jt(n,t,5,3),U(n,.62,t,5,1.25,2.8,Yt);for(let s of[-2,2])U(n+s,2,t,.18,3,.18,j);for(let s=-3;s<=3;s++)U(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:j).rotation.x=.18;for(let s=-2;s<=2;s++)U(n+s*.66,1.6,t,.52,.69,.48,s%2?ct:j);Gt(e,n,t+1.6)}qh(54,14,"Pet caf\xE9",ai);qh(-62,26,"Popcorn",le);qh(-42,20,"Gelato",ai);U(-51,.32,-.7,10,.62,1.65,Yt);for(let n of[-1,1])U(-92+n*.74,.68,10,.11,1.3,.14,j);for(let n=0;n<16;n++)U(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function qn(n,t,e,i,s){let r=gt(se,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let u=(...x)=>G(r,...x),f=[],p=e==="zebra",m=e==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let v of[-1,1])u(x*.54,h,v*.78,.2,1.5,.06,tt).rotation.z=x*.1;u(0,h,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let v of[-1,1]){let y=gt(r,x*.97,h,v*.48);f.push([y,x*v]),G(y,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let _=a?h+4:h+1;if(a){u(1.04,h+2,0,.91,4,.93,i);for(let x=0;x<5;x++)u(1.04,h+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])u(x*.78,h,.8,.52,.68,.08,9851682)}u(1.32,_,0,1.73,1.54,1.68,i,.16),u(2.1,_-.32,.14,.8,.68,1.19,c?i:j);for(let x of[-1,1])u(1.69,_+.16,x*.851,.21,.24,.07,tt),u(1.02,_+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&u(1.4,_+1,x*.4,.16,.65,.17,8799526);let g;c?g=u(2.4,_-1.12,0,.49,2.33,.65,i,.14):u(2.54,_-.18,0,.16,.23,.34,tt);let d=u(-1.69,h+.45,0,.32,1.72,.33,i);d.rotation.z=.65,_i.push(x=>{let v=x*.21+n,y=Math.cos(v),P=Math.abs(y);if(r.position.x=n+Math.sin(v)*1.68,r.position.z=t+.7*Math.cos(v),r.position.y=.18+P*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(v),1.68*y),l){let A=x*.027,R=Math.cos(A);r.position.set(96*Math.sin(A),.14,1.07*Math.sin(6*A)),r.position.y=ps(r.position.x,r.position.z)+.06,r.rotation.y=R>0?0:Math.PI,P=Math.abs(R)}d.rotation.x=.62*Math.sin(x*3+n),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[A,R]of f)A.rotation.z=R*P*.29*Math.sin(x*3+n)})}qn(49,-10,"giraffe",14984774,.65);qn(55,-10,"giraffe",16039012,.48);qn(76,-11,"elephant",8885395,.74);qn(82,-9,"zebra",j,.57);qn(0,0,"dog",12287046,.155);qn(55,19,"cat",15575632,.15);qn(59,17,"rabbit",j,.108);for(let n=0;n<7;n++){let t=gt(se,0,.18,0),e=n<3,i=e?15044227:j,s=e?1.4:.41;if(G(t,0,s*.46,0,.78,.4,.47,i),G(t,.28,s*.71,0,.14,s*.6,.16,i),G(t,.29,s,0,.34,.31,.34,i),G(t,.54,s,0,.25,.12,.21,e?tt:ct),e)for(let r of[-1,1])G(t,r*.14,.29,0,.05,.58,.05,le);_i.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}qn(57,-13,"zebra",j,.41);qn(78,-8,"elephant",10398381,.39);qn(51,20,"rabbit",13152412,.14);qn(58,20,"cat",6840664,.16);qn(51,-8,"giraffe",16039522,.36);Gt("Giraffes",52,-5);Gt("Savanna",78,-5);Gt("Flamingo pond",84,23);function r_(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function ds(n){return 45+r_(n)}function Bi(n){return ds(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=ds(t);U(t,.095,e,.51,.16,12.5,4751237),U(t,.187,e-.45,.52,.025,8.5,4224638),U(t,.21,e-6.34,.52,.44,.46,12424808),U(t,.095,e-7.65,.52,.17,2.28,14928545),U(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])U(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;U(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&jt(n,Bi(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=Bi(n);U(n,.18,(t+29)/2,2.4,.12,t-29,14599067),U(n,.37,t+1,4.3,.49,3.36,Yt);for(let e of[-1.75,1.75])U(n+e,.93,t+2.35,.33,1.47,.33,tt),U(n+e,1.69,t+2.35,.38,.19,.38,j)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=Bi(n)-.48;U(n,1.55,t,.16,3,.16,tt),U(n,3.07,t,.64,.79,.64,16766871,.16),U(n,3.53,t,.9,.19,.9,tt),jt(n,t,.2,.2)}for(let n=0;n<5;n++){let t=gt(se,0,0,0);G(t,0,.51,0,7.4,.72,1.92,9519404),G(t,0,.9,0,7.55,.14,1.97,ct);for(let e of[-1,1])G(t,e*4,.89,0,1.44,.45,1.6,Yt).rotation.z=.41*e,G(t,e*2.4,1.84,-.66,.12,2,.12,j);G(t,0,2.99,-.68,5.75,.2,1.45,n?le:ai);for(let e of[-1,1])G(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;_i.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=ds(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((ds(s+.1)-ds(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])Ys("boat",gt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,Bi([-76,-34,0,73,116][n])-1.7,.21)}Gt("Chao Phraya",0,39);Gt("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function o_(n,t,e){let i=e?19:19.35;if(U(n,.56,t,6.5,1.12,4.4,14010805),jt(n,t,6.5,4.4),e){U(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,u=(o-3.5)*.56,f=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=U(n+u*Math.cos(h)+f*Math.sin(h),r,t+f*Math.cos(h)-u*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&U(m.position.x,r-.29,m.position.z,.69,.08,.68,j,0)}}U(n,18.68,t,4.52,.46,4.49,13226956),U(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}o_(19,71,!0);Gt("King Power Mahanakhon",19,74,1.5);U(0,-.6,51,204,1.18,48,9611126);U(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&ze(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&ze(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;U(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)U(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)U(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),U(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,j);Gt("ICONSIAM",-14,71);for(let n of[-35,-33]){Qe(Sn,zt(n,.2,34),zt(n,.2,56),.75,Yt),Qe(Sn,zt(n,0,54),zt(-34,15,54),.47,j);for(let t=0;t<8;t++)Qe(Sn,zt(-34,15-t*.5,54),zt(n,.55,35+2*t),.092,ct)}Gt("Rama VIII Bridge",-34,56);function Uh(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=U(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,U(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])U(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}U(n,i+1.25*e,t,.21*e,3*e,.21*e,ct)}U(0,.28,68,22,.66,9,j);Uh(0,67,1.12);for(let n of[-1,1])Uh(n*5.7,68,.6),Uh(n*9,68,.38);Gt("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);U(136,-.55,25,68,1.1,100,11241584);U(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)U(136,.085,n,3.8,.05,.52,j);for(let n=103;n<170;n+=2){for(let t of[-1,1])U(n,.11,t*3.84,2,.21,.35,n%4===1?le:j),U(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&U(n,.07,0,2,.04,.12,16761684)}function al(n,t,e){U(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])U(n,t+i*.5,e,.43,.13,.4,ct);U(n,t-.76,e,.11,.45,.11,ct)}function wn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),u=c.width,f=c.height;h.fillStyle=o,h.fillRect(0,0,u,f),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,u-12,f-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((_,g)=>{h.font="bold "+Math.min(f/a.length*.77,u*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(_,u/2,f*(g+.54)/a.length,u*.92)});let p=new uo(c);p.colorSpace=un;let m=new be(new Os(s,r),new ei({map:p,side:In}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var a_=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of a_.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];U(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),jt(a,-16,9,10);for(let u=6.4;u<o-.6;u+=3.25){for(let f of[-2.7,0,2.7])if(U(a+f,u,-12.91,2.18,2.4,.22,4470838),U(a+f,u,-12.75,1.9,2,.1,n+f>3?16763508:4677736),U(a+f,u,-12.61,.11,2.2,.15,j),f&&n%2===0)for(let p of[-1,1])U(a+f+p*.95,u,-12.57,.43,2.22,.22,l);U(a,u-1.19,-12.48,9,.22,1.5,j);for(let f=-4;f<=4;f++)U(a+f,u-.7,-11.8,.08,.96,.1,tt);U(a,u-.24,-11.8,8.6,.09,.1,tt)}U(a,o,-17,9.05,.38,8.6,j);for(let u of[-3,-1,1,3]){U(a+u,2,-12.85,1.91,3.9,.43,u===1?tt:16757585),U(a+u,3.76,-11.4,2.04,.25,2.7,u===1||u===-3?l:j).rotation.x=.26;for(let f=0;f<3;f++)U(a+u,.65+f*.62,-12.52,1.89,.12,.3,Yt)}for(let u of[-4,4])U(a+u,2,-10.32,.36,4,.41,j);wn(se,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;U(c,h,-10.56,1.65,6,.42,l),wn(se,c,h,-9.26,1.7,6,[...i],s,r);for(let u of[-3,3])al(a+u,3,-9.7)}for(let n of[106,125,147,167])if(U(n,3.4,-6,.23,6.8,.25,tt),U(n,6.75,-5,.22,.17,2.3,tt),U(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>zt(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);Qe(Sn,i(e/8),i((e+1)/8),.055,tt)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;jt(t,e,3.8,1.6),U(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])U(t+i*1.37,.42,e+.73,.83,.83,.24,tt,.32),U(t+i*1.37,.42,e+.88,.46,.46,.08,j,.17),U(t+i*1.74,2,e,.09,2.8,.09,tt);U(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),U(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)U(t+i*.61,1.61,e,.53,.36,.74,j,.12),U(t+i*.61,1.84,e,.42,.18,.5,i%2?ct:le,.08);wn(se,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){U(n,1,t,3,.25,2,12698555),U(n,.5,t,.22,1,.22,tt);for(let e of[-1,1])U(n+e*2,.44,t,.88,.84,.85,12922920),U(n+e*.7,1.23,t,.65,.24,.62,j,.1);jt(n,t,4.8,2)}for(let n of[108,122,150,164]){ze(n,21,3),ze(n,8,2);for(let t of[-1,1])U(n+t*3.4,2,14,.25,4,.25,Yt);for(let t=-3;t<=3;t++)U(n+t,4,14,1,.4,4,t%2?j:le);U(n,.7,15,7,1.4,2,Yt),jt(n,14,7,4);for(let t=-3;t<=3;t++)U(n+t*.8,1.64,15,.67,.56,.71,[le,ct,Xh][t+3>>1]||j,.2)}for(let n of[129,143])U(n,4,18,.94,8,1,le),U(n,.6,18,1.8,1.2,1.8,j),jt(n,18,1.5,1.5);for(let n=0;n<3;n++){U(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),U(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,ct);for(let t of[-1,1])U(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}wn(se,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)Qe(Sn,zt(n,5.7+Math.cos(n*.21),24),zt(n+4,5.7+Math.cos((n+4)*.21),24),.065,tt);for(let n=108;n<=164;n+=4)al(n,5+Math.cos(n*.21),24);var Rr=new Map;function l_(n,t){let e=n+":"+t;if(Rr.has(e))return Rr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new Ua,h=f=>zt(f[0],0,f[1]),u=h(l[0]);for(let f=1;f<l.length-1;f++){let p=h(l[f-1]),m=h(l[f]),_=h(l[f+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(_)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(_,g/m.distanceTo(_));c.add(new br(u,d)),c.add(new Sr(d,m,x)),u=x}return c.add(new br(u,h(l.at(-1)))),c.getLength(),Rr.size>8&&Rr.delete(Rr.keys().next().value),Rr.set(e,c),c}function ad(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=l_(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,u=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let f=ps(o.x+h,o.z+u),p=ps(o.x-h,o.z-u);n.position.set(o.x,Math.max(ps(o.x,o.z),(f+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(f-p,4),"YXZ")}var Ga=14477284,c_=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,u,f){let p=new be(new ss(h,h,u,16),Un[f]??=new ni({color:f}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=gt(se,0,0,0),e=gt(t,0,0,0),i=[c_,1472088,12398904][n],s=(...o)=>G(t,...o),r=(o,l,c=.09,h=Ga)=>Qe(t,zt(...o),zt(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,Ga),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,Ga),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[le,j,ct][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,tt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,ct);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,tt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,Ga);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;G(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,ct)}for(let o=0;o<3;o++)G(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[le,j,ct][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),wn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),_i.push(o=>{ad(t,o,n),e.scale.z=tn.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),Ys("tuk",gt(t,-1.48,1.59,.42),115+n*20,5,.04)}Gt("Tuk-tuk",136,4);var So=gt(se,0,0,0);{let n=gt(So,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(f,p,m,_,g,d,x,v,y=.12)=>G(f,p,m,_,g,d,x,v,y);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=gt(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,tt),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let f of[-1,1]){r(a,.56,.58,1.71*f,1.17,1.22,.23,j,.11),r(a,.74,.57,1.85*f,.63,.83,.12,tt),r(a,.89,.79,1.93*f,.21,.23,.06,16777215),r(a,.4,1.29,1.69*f,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,f,.44,.27,.4,Ke),r(a,-.62,-.3,f*1.73,.61,.29,.12,16749925);for(let _=0;_<4;_++)r(a,.67+_*.67,-.91,f*1.47,.33,.43,.25,j,.05);let p=gt(n,-.7,-.47,f*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let _=-1;_<=1;_++)r(p,1.48,-3.12,_*.4,.52,.44,.31,i);let m=gt(n,1.94,.14,f*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let _=0;_<2;_++)r(m,1.46,-.8,.31*_-.15,.34,.33,.22,i);for(let _=0;_<3;_++)r(n,-1.72+_*.84,.81,f*1.56,.49,.59,.1,e)}for(let f=0;f<3;f++)r(a,-1.25+f*.77,1.57,0,.76,.79,.6,f===1?ct:s).rotation.z=.78;let c=gt(n,-2,.16,0);for(let f=0;f<6;f++){let p=2.4-f*.37,m=-.46*f+.088*f*f;r(c,-f*.88,m,0,1.2,p,p,t),r(c,-f*.88,m+p*.5,0,.71,.71,.54,f%2?s:ct).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,ct),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let f of[-1,1])r(n,-.74,1.46,f*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,f*1.78,.56,.56,.15,ct).rotation.z=.785,Ys("dino",gt(n,-.69+f*.91,1.57,f*.42),136+f*2,0,0);Gt("Dino Express",136,0);let h=kr.at(-1),u=[];for(let f=0;f<3;f++){let p=gt(se,0,0,0),m=new ei({color:[16762419,16729723,5764863][f]});for(let _=0;_<24;_++){let g=r(p,0,0,0,.145,.44,.15,j,0);g.material=m,g.rotation.z=_*Pe/24}u.push(p)}_i.push(f=>{ad(So,f*.54+23,4);let p=f*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((v,y)=>{let P=y?1:-1;v.rotation.z=P*.38*m,v.position.y=-.47+.46*Math.max(0,P*Math.cos(p)),l[y].rotation.z=-P*.27*m});let{x:_,y:g,z:d}=So.position;h.x=_,h.y=g-.73,h.z=d+1.1,window.positionRide?.(h);let x=tn.filter(v=>v.kind==="dino"&&v.owner?.action==="dino");u.forEach((v,y)=>{if(v.visible=x.length>0,!v.visible)return;let P=(f/1.95+y/3)%1;x[y%x.length].ride.g.getWorldPosition(v.position),v.position.y+=3.4+Math.min(1,P*4)*2.85,v.position.x+=(y-1)*2.38*Math.min(1,P*4);let R=Math.max(0,(P-.25)/.75);v.scale.setScalar(1-R*R),v.children.forEach((N,S)=>{N.visible=R>0||S===0;let b=(S%2?2.55:1.65)*Math.sqrt(R);N.position.set(-Math.sin(N.rotation.z)*b,Math.cos(N.rotation.z)*b-1.55*R*R,0)})})})}function ld(n){let t=Zt.getBoundingClientRect(),e=new xo;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},ne),e.intersectObject(So,!0).length>0}var Bo=[-34,34,102],Pr=(n,t)=>Math.max(0,1-(n/t)**2);function ps(n,t){if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*Pr(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*Pr(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*Pr(n+169.5,5.5);for(let e of[-102,...Bo])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*Pr(n-e,5.5);return .09}function ms(n,t,e,i,s){let r=(o,l,c)=>e?zt(n+c,l,t+o):zt(n+o,l,t+c),a=o=>e?.14+1.95*Pr(o,i):.17+.97*Pr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);U(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let u of[.18,1])Qe(Sn,r(o,a(o)+u,h),r(o+.5,a(o+.5)+u,h),u===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(U(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),U(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,ct))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);U(c.x,c.y+1.1,c.z,.28,2.3,.28,s),U(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),U(c.x,c.y+2.83,c.z,.81,.16,.81,s),U(c.x,c.y+3,c.z,.24,.21,.24,ct)}}for(let n of Bo){U(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])U(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);U(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(U(i,.205,e,.74,.045,.63,7574618,.17),U(i,.29,e,.32,.13,.32,t%8?j:16755637,.06))}ms(n,0,!1,5.5,n===102?ge:n>0?2712146:8930865),ms(n,31.5,!1,5.5,7491898)}ms(135,45,!0,12,10628134);U(136,.013,31.5,67,.065,5,15451793);U(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)U(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){jt(n,e,5.5,3),U(n,.72,e,5.4,1.44,2.6,Yt);for(let i of[-1,1])U(n+i*2.42,2,e,.18,4,.18,tt);for(let i=-3;i<=3;i++){U(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:j).rotation.x=.17,U(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:j);for(let s of[-1,1])U(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,j][(n+i+s)%4],.14)}al(n-2,2.52,e+1.45),e===60&&wn(se,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){ze(n+4,72,2.5),ze(n+3,55,2.4),U(n,1,68,4,.22,2,j),U(n,.52,68,.3,1,.3,tt),jt(n,68,4,2);for(let t of[-1,1])U(n+t*1.1,.43,69.6,1,.8,1,le),zo.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>zt(i,5.8+Math.cos(i*.31),66);Qe(Sn,e(t),e(t+5),.063,tt),al(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=ds(t)+Math.sin(n*2.7)*3.6;U(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)U(t+.29*Math.cos(i*Pe/5),.41,e+.28*Math.sin(i*Pe/5),.34,.26,.32,n%2?15762294:15974228,.1);U(t,.67,e,.15,.38,.15,16773289),U(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;U(e,.7,35,4,.48,1.3,Yt),U(e,1.26,34.46,4,.84,.17,9195831),jt(e,35,4,1.4)}for(let n of[127,143]){ze(n,70,3);for(let t=0;t<5;t++)Oo(Sn,n+1.2*t-2.4,72)}wn(se,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])U(135+n*4.5,2.4,62,.19,4.8,.19,le);Gt("Night Market \u2193",135,27,.45,()=>Je(4));Gt("\u2191 Chinatown",135,53,.5,()=>Je(3));U(-136,-.52,25,68,1,100,13284249);U(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[ge,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;jt(e,i,r,8),U(e,a/2,i,r,a,8,s);for(let o of[-1,1])U(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),U(e+o*r*.31,.53,i+4.5,r*.29,.73,1,j),U(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:ct),U(e+o*r*.31,2.93,i+4.57,.87,.91,.72,j,.2),U(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,ct);U(e,2,i+4.1,2.35,4,.28,tt),U(e,2,i+4.3,.12,4,.1,ct);for(let o=-4;o<=4;o++)U(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:j).rotation.x=.2;U(e,a,i,r+.38,.29,8.35,n===8?ct:j);for(let o=-3;o<=3;o++)U(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)U(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,Gs,.14);U(e+o*1.36,2.17,i+4.33,.15,4.34,.15,j)}if(n===8)for(let o=-2;o<=2;o++)U(e+o*.85,a+.84,i,1,.66,1,ct).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=wn(se,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}Gt(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),kr.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])ze(n,6),U(n,.54,9,5,.95,1.19,Yt),jt(n,9,5,1.2),zo.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)U(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;U(-102,.04,2,5,.13,49,4685699);ms(-102,0,!1,5.5,ge);Gt("Shopping \u2190",-98,0,4,()=>Je(5));Gt("Fun Park \u2192",-106,0,4,()=>Je(-1));U(-136,.02,45,68,.08,30,Xh);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&ze(n,35,2.6);jt(-136,39,20,1);U(-136,2.8,39,20,5.6,1,Yt);U(-136,2.9,39.6,19,5,.3,j);for(let n=-6;n<=6;n++)U(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[ge,ct,ai][(n+6)%3]).rotation.z=Math.sin(n)*.23;Gt("Appreciation Wall",-136,40,5.3,()=>window.club.wall());Gt("Wall \u2193",-136,26,.3,()=>Ze(-136,-23,58));Gt("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var Xf=-169.5;function h_(){function i(a,o,l,c){U(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])U(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){U(a,1.26,o,.18,2.52,.18,tt),U(a,2.64,o,.64,.87,.64,16768390,.09),U(a,3.14,o,.89,.17,.89,ge),U(a,3.3,o,.28,.22,.28,ct)}function r(a,o,l,c){U(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])U(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)U(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){U(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;U(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){U(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){U(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let u=-3;u<=3;u++)U(l+h*6+u,.69,-35+.5*Math.sin(u),.76,.38,.78,[16767382,16752261,j][(u+3)%3],.11)}for(let h=-2;h<=2;h++)U(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else U(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let u=l+h*3.3;c||U(u,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(ze(u,-41,2.6+.64*Math.sin(u)),ze(u,-30,2.35+.5*Math.cos(u))),!c&&h%3===0&&(U(u,.22,-34,1.2,.12,1,8431210,.12),U(u,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)U(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...Bo,-102])r(a,-33,22,5.65),ms(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),ms(-102,31.5,!1,5.5,ge),r(Xf,17,122,5.4),ms(Xf,25.5,!1,5.5,3495003),U(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])U(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)U(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;U(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])U(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])U(a,.073,13,3.6,.08,26,15255965),U(a,.08,28.5,3.6,.08,7,15255965);U(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=U(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])U(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){U(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])U(a+o*1.7,.16,21.5,.17,.23,6,ct)}for(let a of[-308,-222])U(a,.09,30,4,.12,7,15255965);Gt("\u2190 Playground",-162,25.5,2.6,()=>Ze(-186,-12,57)),Gt("Riverwalk \u2192",-114,31.5,2.6,()=>Ze(-80,-18,74)),Gt("\u2190 Shops",-92,31.5,2.6,()=>Ze(-128,-14,72)),Gt("Shopping \u2192",-181,25.5,2.6,()=>Je(5))}h_();var gi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{ms(13.5,46.5,!0,13.5,11938336),Gt("Little Japan \u2193",13.5,34,1,()=>Je(12)),Gt("Office \u2191",13.5,60,.6,()=>Je(0)),U(13.5,.036,69,5.6,.12,18,14005900);for(let[n,[,,t,e]]of Object.entries(gi))n!=="bullet"&&jt(t,e-3,22,10)}var vn=gt(se,0,0,0),Di=[],Nh=[],wo=[],cd=[],Fh=!1,Oh=!1,qf=0,hd,Ka=0;function u_(){if(Fh)return;Fh=!0;let n=gt(vn,0,0,0),t=(...M)=>G(n,...M),e=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new ei({color:16760423}),c=(M,E,I)=>{t(M,E,I,.76,1.12,.76,e,.22).material=l;for(let D of[-1,1])t(M,E+D*.55,I,.66,.12,.66,tt)},h=(M,E,I,D,V,W,nt="#882922")=>wn(n,M,E,I,D,V,[W],nt,"#fff2c4"),u=(M,E,I,D)=>Qe(n,zt(...M),zt(...E),I,D);function f(M,E,I,D,V,W,nt,at=24,vt=V){let Bt="jp"+[V,W,at,vt],ue=new be(Ao[Bt]??=new ss(vt,V,W,at),Un[nt]??=new ni({color:nt}));return M.add(ue),ue.position.set(E,I,D),ue}let p=(...M)=>f(n,...M);t(0,-.6,109.5,116,1.18,69,9479800);for(let M of[-1,1]){t(M*60,-.25,109.5,4,.33,69,4226700),t(M*64,-.44,109.5,4,.85,69,5535574),t(M*17.5,.04,109,7,.12,68,14861973);for(let E=0;E<28;E++)t(60*M+Math.sin(E),.03,76+E*2.41,1.36,.06,.16,9948609)}for(let M of[78,98,118,138]){t(0,.07,M,110,.11,5.2,14139043);for(let E=-54;E<=54;E+=2)t(E,.135,M,1.93,.035,4.6,15191978,0);for(let E of[-50,-14,14,50])t(E,1.64,M-2,.15,3.2,.15,tt),c(E,3.47,M-2),t(E,4.09,M-2,1.02,.17,1.02,i)}function m(M,E,I=5){t(M,I*.46,E,.6,I,.6,s);for(let D=0;D<9;D++){let V=M+2.15*Math.cos(D*2.4),W=E+1.85*Math.sin(D*2.4),nt=I+Math.sin(D*4);u([M,I*.52,E],[V,nt,W],.24,s),t(V,nt,W,2.86,1.98,2.71,[16756671,15499931,16766933][D%3],.5),t(V,.21,W,.35,.046,.24,16760528)}t(M,I+1.74,E,3.83,2.1,3.6,16759242,.46)}for(let M of[-1,1]){for(let E of[86,106,126])m(48*M,E);for(let E of[85,106,129])m(13*M,E,4)}function _(M,E,I,D){for(let V=0;V<5;V++)t(M,E+V*.43,I,D-V*1.2,.5,7-V*1.28,V===0?s:i);for(let V of[-1,1])for(let W=0;W<3;W++)t(M+V*(D/2+W*.44-.7),E+.39+W*.19,I,1.2,.4,6.8,i)}function g(M,E,I,D){t(M,.28,E,21,.47,8,s),t(M,2.9,E-2.85,20,5.7,1,Yt);for(let V=-4;V<=4;V++){t(M+V*2.15,3,E-2.2,1.9,4.4,.19,r).material=l;for(let W of[2,3,4])t(M+V*2.15,W,E-2,2.1,.1,.18,s);t(M+V*2.15,5,E+3,2.08,1.7,.24,D)}for(let V of[-1,1])t(M+9.67*V,3,E+2,.55,6,.55,s),c(M+8.6*V,4,E+3.4);_(M,6,E,21),M!==0&&h(M,6.6,E+3.73,10,2,I,D===i?"#253450":"#9d2926")}for(let M=0;M<11;M++)p(-25,M*1.13+.51,68,10.8-M*.84,1.3,M>6?r:5601697,12,10-M*.84);for(let M=0;M<10;M++)t(-36+M*2.5,1.3,80,3,2+Math.sin(M),3,4549972,.6);function d(M,E,I,D){for(let V of[-1,1])t(M+V*I*.38,D/2,E,.68,D,.68,e),t(M+V*I*.38,.69,E,.92,1.35,.92,tt),c(M+V*I*.3,D-1.83,E);t(M,D-1,E,I,.45,.54,e),t(M,D,E,I+1,.59,.81,e),t(M,D+.4,E,I+1.7,.36,1,tt)}d(15,80,15,5.7),h(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,tt);let x=gt(vn,23,9.4,80);for(let M=0;M<21;M++){let E=M/21,I=gt(x,M*.25,0,0);G(I,0,0,0,.265,3.5,.05,16777215,0),Math.abs(M-10)<=4&&G(I,0,0,.04,.26,2.09*Math.sqrt(1-((M-10)/4.25)**2),.05,12320813,0),Di.push(D=>{I.position.z=.43*E*Math.sin(7*E-D*3),I.position.y=.23*E*Math.cos(7*E-D*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",e),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function v(M,E,I,D,V){f(M,E,I,D,V*.61,V*.77,r,18,V),f(M,E,I+V*.28,D,V,.14,e),f(M,E,I+V*.41,D,V*.91,.085,14653500);for(let W of[-1,1])f(M,E+W*V*.36,I+V*.5,D,V*.24,.115,j),f(M,E+W*V*.36,I+V*.57,D,V*.12,.112,ct);G(M,E,I+V*.72,D-V*.52,V*.6,V*.81,.14,Ke).rotation.z=.35}v(n,-35,9.68,86,3.65);for(let M of[-1,1])u([-34+M*.6,11,86],[-31+M*.65,15,86],.2,Yt);function y(M,E,I,D){for(let V=0;V<D;V++){let W=G(vn,0,0,0,.53,.58,.51,r,.21);Di.push(nt=>{let at=(V/D+nt*.41)%1;W.position.set(M+Math.sin(V*4)*D*.28+Math.sin(nt+V)*.52,E+at*3,I+Math.cos(V)),W.scale.setScalar(.12+Math.sin(at*Math.PI)*.92)})}}y(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,Yt);for(let M=-2;M<=2;M++)p(-35+M*3.6,.78,90,.76,1.56,e),v(n,-35+M*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,tt);let P=[16749394,14430794,16763968,16750198,Ke,10014266,8365158];for(let M=0;M<14;M++){let E=gt(vn,0,2.12,0);f(E,0,0,0,.79,.19,P[(M+3)%7]),G(E,0,.25,0,1,.38,.61,r,.16),G(E,0,.51,0,1.22,.23,.71,P[M%7]),Nh.push(E),Di.push(I=>{let D=(I*.06+M/14)%1;E.position.x=-35+9.6*(1-4*Math.abs(D-.5)),E.position.z=112+(D>.5?-.81:.81)})}for(let M=0;M<4;M++)t(0,.19+M*.29,87,18-M,.45,10-M,10789015);g(0,85,"\u958B\u904B\u795E\u793E",e),d(0,90,16,4.6),_(0,8,84,11),h(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let M of[-1,1])t(M*9,1.24,91,1.2,2.5,1.2,A()),c(M*9,2.83,91),t(M*9,3.6,91,2,.42,2,i);function A(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let M=0;M<23;M++){let E=M*Pe/23;t(35+9*Math.sin(E),.47,89+6*Math.cos(E),2.7,1.52+.6*Math.sin(5*E),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),y(35,1.6,89,20);for(let M=0;M<5;M++)t(33+M,2,82,1.4,4.6,3,6842205),t(33+M,2.2,83.7,.96,4.2,.63,10152156);_(43,4,84,6),t(43,2,84,6,4,5,s),h(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let M=-6;M<=6;M++){let E=1.5-M*M*.033;t(M,E,105,.98,.3,3,Yt);for(let I of[-1,1])t(M,E+.67,105+1.4*I,1.08,.23,.21,e)}for(let M=-2;M<=2;M++)t(M*3,.23,111,2.96,.13,5,M%2?r:15237746);for(let M of[-1,1])t(M*9,.6,111,3,.4,1,Yt),t(M*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),_(35,6,104,22);for(let M of[-1,1])t(35+M*10,3,104,.6,6,.6,e);for(let M=-5;M<=5;M++)c(35+M*1.82,4.93,106);h(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let M=0;M<4;M++){let E=gt(vn,35+(M-1.5)*4,2.2,111);cd.push(E),f(E,0,0,0,1.44,1.97,e),f(E,0,1,0,1.49,.18,r);for(let I=0;I<12;I++)G(E,1.39*Math.cos(I*Pe/12),1.1,1.39*Math.sin(I*Pe/12),.14,.13,.14,tt)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,j,40),p(35,.74,129,7.53,.15,14791793,40);for(let M of[-1,1]){for(let E=0;E<3;E++)t(35+M*(9+E),1+E*.55,129,1,1+E,11,i);h(35+M*9,4,126,2,5,"\u52DD","#9b2924")}for(let M=0;M<5;M++){let E=-43+M*4;t(E,2,129,3.6,4,2,P[M]),t(E,2.8,130,3.2,2,.16,i);for(let I=-1;I<=1;I++)p(E+I,2.6+.52*Math.cos(I+M),130.1,.47,.83,P[(I+M+4)%7],8);t(E,1.18,130.21,1.45,.38,.47,r),t(E,.46,130,1.88,.51,.25,tt)}h(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let M of[-1,1])t(M*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let R=new is([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([M,E])=>zt(M,0,E)),!0);for(let M=0;M<240;M++){let E=R.getPointAt(M/240),I=R.getPointAt((M+1)/240),D=I.clone().sub(E).normalize(),V=E.z<83?4.8:Math.max(.47,4.8-Math.max(0,E.z-83)*.14);t(E.x,V,E.z,1.61,.31,3.52,tt,0).rotation.y=Math.atan2(-D.z,D.x),M%5===0&&V>1&&Math.abs(E.x-13.5)>3&&t(E.x,V/2,E.z,.58,V,.76,i);for(let W of[-1,1])t(E.x+W*D.z,V+.2,E.z-W*D.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-D.z,D.x)}for(let M=0;M<4;M++){let E=gt(vn,0,0,0);wo.push(E),G(E,0,.73,0,6.48,1.19,3.24,16055292,.34),G(E,0,.61,1.62,6.42,.3,.07,1857431),G(E,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let I of[-1,1])G(E,I*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!M)for(let I=0;I<6;I++)G(E,3.5+I*.57,1.21-I*.122,0,.87,2.1-I*.28,3.2-.32*I,I===1?i:16252927,.24)}hd=M=>wo.forEach((E,I)=>{let D=(1+M+(1.5-I)*6.68/R.getLength())%1,V=R.getPointAt(D),W=R.getTangentAt(D);E.position.set(V.x,Math.max(.47,4.8-Math.max(0,V.z-83)*.14)+.28,V.z),E.rotation.y=Math.atan2(-W.z,W.x)});let N=wo.slice(0,3).map(M=>{let E=M.clone();vn.add(E),G(E,0,1.43,0,6.42,.21,3.21,2521750);for(let I=-2;I<=2;I++)G(E,I*1.17,1.55,0,.84,.12,1.95,2705250);return E}),S=new is([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([M,E])=>zt(M,0,E)),!0),b=M=>Math.max(.47,4.8-Math.max(0,M-83)*.14),L=S.getLength();for(let M=0;M<216;M++){let E=S.getPointAt(M/216),I=S.getTangentAt(M/216),D=b(E.z);t(E.x,D,E.z,L/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-I.z,I.x);for(let V of[-1,1])t(E.x+V*I.z,D+.18,E.z-V*I.x,L/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-I.z,I.x);M%6===0&&D>1&&Math.abs(E.x-13.5)>3&&t(E.x,D/2,E.z,.52,D,.7,i)}Di.push(()=>N.forEach((M,E)=>{let I=(1-pn()%46e3/46e3+E*6.68/L)%1,D=S.getPointAt(I),V=S.getTangentAt(I);M.position.set(D.x,b(D.z)+.28,D.z),M.rotation.y=Math.atan2(V.z,-V.x)}));for(let M of[-1,1]){let E=M*7.8;p(E,.17,107.5,3.25,.34,3771029,24);for(let I=0;I<9;I++)t(E+3.17*Math.sin(I*Pe/9),.37,107.5+3.1*Math.cos(I*Pe/9),1.24,.51,1.25,8886151,.22);for(let I=0;I<3;I++){let D=gt(vn,0,0,0);G(D,0,0,0,1.06,.24,.48,r,.1),G(D,.18,.12,0,.43,.13,.41,I===2?ct:e),G(D,-.61,0,0,.36,.14,.63,e,.06);let V=G(vn,0,0,0,.18,.14,.18,ct);Di.push(W=>{let nt=(pn()-Math.max(0,...(On.picnic.room?.seats||[]).map(Bt=>Bt.feed||0)))/1e3,at=W*.8+I*2.1,vt=nt<5?1.9-1.3*Math.sin(nt*Math.PI/5):1.9;D.position.set(E+Math.sin(at)*vt,.48,107.5+Math.cos(at)*vt),D.rotation.y=at,V.visible=nt<4,V.position.set(E+I*.42-.45,.64+Math.max(0,2-nt*3),107.4)})}t(M*5,.47,111,2.3,.62,1.57,Yt);for(let I=-1;I<=1;I++)p(M*5+I*.62,.92,111,.3,.37,[8558436,r,15238040][I+1])}let H=[];for(let M=0;M<100;M++)H.push(G(vn,0,0,0,.32,.14,.22,M%2?16746421:16769007));Di.push(M=>{let E=pn()<Ka;H.forEach((I,D)=>{if(I.visible=D<(E?zr==="Low"?40:100:14),!I.visible)return;let V=(D*.341+M*.24)%1;I.position.set(-12+(D*7.24+V*(E?16:5))%24,9*(1-V),104+D%10),I.rotation.z=7*V+D}),l.color.setHex(Oh?16757051:16768926)});for(let[M,E]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let I=-4;I<=4;I++)if(Math.abs(I)>2){let D=M+I*2.09;t(D,4.42,E+3.9,.84,1.59,.85,e,.28),t(D,4.42,E+4.36,.19,1.1,.07,r);for(let V of[-1,1])t(D,4.42+V*.77,E+3.9,.72,.15,.74,tt)}for(let I=-9;I<=9;I++)t(M+I,6.26,E+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let M=-3;M<=3;M++)t(-35+M,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let M=-1;M<=1;M++)p(-35+3*M,8.94,126,1.52,1.7,P[M+2],12,1.65),p(-35+3*M,10.13,126,1.64,1,r,12,.92),p(-35+3*M,9.69,126,1.72,.2,i);for(let M of[-1,1]){t(35+M*6,3.5,123,.16,7,.16,s),t(35+M*6,6,123,3.32,2.2,.12,r),p(35+M*6,6,123.12,.77,.18,e).rotation.x=Math.PI/2;for(let E=0;E<5;E++)t(35+M*10,2.15,125+E*2,1.1,.3,1.35,E%2?e:r);for(let E=0;E<3;E++){let I=35+M*(4+E*1.1);t(I,1.26,83,.81,2.5+Math.sin(E*5),.88,Ke)}for(let E of[93,113,133])for(let I of[13,22,48]){t(I*M,.44,E,2,.8,1.61,5604949,.3);for(let D=-1;D<=1;D++)t(I*M+D*.61,1,E+.3*Math.sin(D),.58,.52,.61,D?16759980:r,.18)}}for(let M=0;M<4;M++){let E=new be(Ao.jpRipple??=new Tr(1,.046,4,24),Un[r]);vn.add(E),E.rotation.x=Math.PI/2,E.position.set(30+M*3,.61,87+M%2*4),Di.push(I=>E.scale.setScalar(.45+1.28*((I*.46+M*.34)%1)))}for(let M of[30,40]){let E=gt(vn,M,8,110);for(let I=0;I<18;I++){let D=I*Pe/18;G(E,Math.sin(D)*3,Math.cos(D)*3,0,.2,.62,.22,[ct,r,16736377][I%3]).rotation.z=-D}Di.push(I=>{let D=On.taiko.room?.seats.find(V=>V.beats>=8)?.until;E.visible=!!D&&pn()<D,E.visible&&(E.scale.setScalar(je?1:.14+(I+M*.015)%1),E.rotation.z=I*.3)})}ol(n)}ol(Sn);function js(){for(let n of kr)window.positionRide?.(n)||Nn(n.node,n.x,n.y,n.z)}function Je(n){if(window.changeZone?.(n),n===12)return mn<.95?Ze(0,-64,33,!0):Ze(0,-62,Math.max(104,mn*51),!0);if(n>=6)return Ze(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return Ze(-136,-3.8,Math.max(83,mn*33),!document.body.classList.contains("mobileWorld"));if(n===4)return Ze(135,-30,68);Ze(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function ud(){for(let n of _i)n(window.parkTime?.()??pi);for(let n of tn)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new F);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}js();var Tn=[],Vr=(n,t)=>n+","+t,Hr=new Map,ls=n=>n[Math.floor(Math.random()*n.length)],ln=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=55.5?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(n-13.5)<=1.5||t>=76.5&&Math.abs(n)<=55.5;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>Bi(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,ds(n)+7.5))||t<76.5&&[...Bo,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||nd.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};Tn.push(r),Hr.set(Vr(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};Tn.push(e),Hr.set(Vr(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};Tn.push(s),Hr.set(Vr(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};Tn.push(t),Hr.set(Vr(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};Tn.push(t),Hr.set(Vr(t.x,t.z),t)}for(let n of Tn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>Hr.get(Vr(n.x+t,n.z+e))).filter(Boolean);function f_(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}function Yh(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let u=Math.abs(h.x)>32,f=Math.abs(h.z)<=1.5,p=h.z>28&&(Math.abs(h.z-Bi(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=f_(h)||Math.abs(h.x+135.75)<1&&h.z>0||Math.abs(h.z-31.5)<=1.5||Math.abs(h.z+25.5)<=1.5||h.x<-145&&Math.abs(h.z-25.5)<=1.5||f||p||u&&Math.abs(Math.abs(h.x)-68)<2,_=i.get(c)+(m?1:u?1.7:1.24);f&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(_+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(_+=.41),h.station&&h!==t&&(_+=2),!(_>=(i.get(h)??1/0))&&(i.set(h,_),e.set(h,c),s.push({c:h,f:_+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var d_=Gh.map(([n,t,e])=>({title:n,cells:Tn.filter(i=>ln(i,{x:t,z:e})<6)})),tn=[];function Ur(n,t,e,i,s,r=.65,a=0){let o=Tn.filter(c=>!c.station).sort((c,h)=>ln(c,{x:i,z:s})-ln(h,{x:i,z:s}))[0];if(!o||ln(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,tn.push(l)}for(let n of rd)Ur(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])Ur(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of Wh){if(n==="sofa")for(let i of[-2,0,2])Ur(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])Ur(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;ht(s,.36,e+1.55,.96,.7,.92,Gs,.12),Ur(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])ht(n,.4,26.8,1,.8,.9,Gs),Ur(n,26.8,"sit",n,27,.57,Math.PI);for(let n of zo){let t=Tn.filter(i=>!i.station&&Ja(i.x)===Ja(n.x)).sort((i,s)=>ln(i,n)-ln(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};tn.push(e),t.station=e}ud();function jh(n,t){n.seat=t,t.owner=n}function Fi(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function ll(n){n.manual&&!He&&Oi(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?ls(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var p_=()=>Re.filter(n=>n.next||n.path.length).length;function m_(n){if(p_()>=7){n.wait=2+Math.random()*6;return}let t=tn.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=ls(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=ls([0,1,2,3,5,4,6]),a=s?ls(Tn.filter(o=>fd(o,r))):i?i.gate:ls(ls(d_).cells);if(a){if(n.path=Yh(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&jh(n,i),n.goal=a}}function Ro(n,t){let e=n.root.position,i=n.phase+pi*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?So:s.ride.g.parent).rotation.y);let u=n.body,f=s?.ride?1:Math.min(1,t*4),p=n.next?(u.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=ps(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new F(s.x,s.height,s.z),f),u.rotation.x+=((a?1.24*Math.cos(pi*.54+n.i):o?-Math.PI/2:0)-u.rotation.x)*f,u.rotation.y+=Math.atan2(Math.sin(n.angle-u.rotation.y),Math.cos(n.angle-u.rotation.y))*f,u.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=u.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let _=0;_<2;_++){let g=_?1:-1;n.legs[_].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[_].rotation.x=a?i*2+_*Math.PI:c&&_?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[_].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&Nn(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function g_(n,t){let e=n.root.position;if(He===n){n.seat?.ride&&Ro(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new F(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),ln(e,n.cell)<.05&&(n.leaving=!1,Fi(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?Md(n):m_(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=Yh(n.cell,n.goal),n.path.length||(Fi(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=ln(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:ll(n)))}}Ro(n,t)}var gs=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),ks=tn.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function fd(n,t){return n.station||n.owner||Bo.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=ks.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[ks[n],ks[t]]=[ks[t],ks[n]]}for(let[n,t]of gs.entries())dd(n,t);function dd(n,t){let e=Tn.filter(o=>fd(o,[0,3,2,4,1,5,2,6][n%8])),i=ls(e);if(!i)return;for(let o=0;o<26;o++){let l=ls(e);if(Re.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+ks.length?ks[n-8]:null;s&&(i=s.gate),Jx(t.name||"",n);let r=Re.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(Zt,"span","","activity"),s&&(jh(r,s),ll(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,Ro(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(Zt,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>v_(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var cn=matchMedia("(prefers-reduced-motion: reduce)").matches,ko=!0,Ch=0;function Ne(n){n_(n),window.rideLens?.(n),window.animateZone?.(n),n&&Wr(n),window.japanTick?.(n),ud();for(let t of Re){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?Ro(t,n):n&&!t.play&&!t.parked&&g_(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t),window.jpPose?.(t);let{x:e,y:i,z:s}=t.root.position,[r,a]=fs(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Nn(t.hit,e,i,s),Nn(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:2.58*t.body.scale.x+t.body.position.y),s))}He?(us.visible=!0,us.position.copy(He.root.position),us.position.y+=.12):us.visible=!1,Zt.route&&Zt.route(),md(),Fo.render(se,ne),window.newYearFrame?.(n)}function pd(n){requestAnimationFrame(pd),!(!ko||cn||document.hidden||n-Ch<(window.frameMS||50))&&(Ne(Math.min(.12,(n-Ch)/1e3)),Ch=n)}new IntersectionObserver(([n])=>ko=n.isIntersecting).observe(Wt);Fo.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var x_=new Na(.63,18),__=new ei({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of Re){let t=new be(x_,__);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var us=new be(new Fa(.89,1.19,36),new ei({color:16764967,side:In,depthTest:!1,transparent:!0,opacity:.95}));us.rotation.x=-Math.PI/2;us.renderOrder=100;se.add(us);Zt.classList.add("labels");var Qa=0;function md(){if(!Zt.classList.contains("labels")||performance.now()-Qa<110)return;Qa=performance.now();let n=Zt.clientWidth,t=Zt.clientHeight,e=[],i=Re.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),u=1/0;for(let f of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),_=Math.max(1,Math.min(t-l-1,a-l+f*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(_+l-a)*1.4;g>=u||(e.some(d=>m<d.r+1&&m+o>d.l-1&&_<d.b+1&&_+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-n*.008&&d.x<m+o+n*.008&&d.y+n*.008>_&&d.y+n*.008<_+l)&&(g+=80),g<u&&(c=m,h=_,u=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}Ne(0);requestAnimationFrame(pd);var Ln=Nt("stage"),ys=Nt("dept");if(!gs.some(n=>n.name))for(let n of["find","names","dept"])Nt(n).hidden=!0;var Me=0,Ce=-1,ie=1,mn=2,Fn=null,cs=!0,Io=0,Rh=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n)),gd={left:-342,right:170,top:26,bottom:-86.8};function Zh(){let{left:n,right:t,top:e,bottom:i}=gd;return 68/Math.min(t-n,(e-i)*mn)}function Yn(n=!0){ie=Math.max(Zh(),ie);let t=68/ie,e=t/mn,{left:i,right:s,top:r,bottom:a}=gd;Me=Math.max(i+t/2,Math.min(s-t/2,Me)),Ce=Math.max(a+e/2,Math.min(r-e/2,Ce)),window.loadZones?.(Me,t),Object.assign(ne,{left:Me-t/2,right:Me+t/2,top:Ce+e/2,bottom:Ce-e/2}),ne.updateProjectionMatrix(),js(),Qa=-200,Zt.style.setProperty("--unit",Wt.clientWidth/t+"px"),Zt.classList.toggle("far",t>108);let o=Math.abs(Me)<59&&Ce<-44?12:Me<-170?Ce<-15?Me<-274?10:8:Me<-274?7:Me<-209?9:11:Me<-102&&Ce<-21?6:Ce<-19?Me>102?4:2:Me>102?3:Me<-102?5:Ja(Me);for(let l of document.querySelectorAll("[data-zone]"))l.setAttribute("aria-pressed",t<150&&+l.dataset.zone===o);n&&Ne(0)}function en(){window.unhookRide?.(),Io++,Fn=null}function Ze(n,t,e,i=!1){en();let s=Io,r=performance.now(),a=Me,o=Ce,l=ie,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,mn*39)));function h(u){if(s!==Io)return;let f=Math.min(1,(u-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=cn?1:f*f*(3-2*f);Me=a+(n-a)*p,Ce=o+(t-o)*p,ie=l+(c-l)*p,Yn(),p<1&&requestAnimationFrame(h)}h(r)}function xd(){en(),ie=Zh(),Yn()}function Ms(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-Nt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((s,r)=>s+Ln.querySelector(r).offsetHeight,4),t=Wt.clientWidth,e=document.fullscreenElement||Ln.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;Wt.style.height=Math.max(170,e)+"px",e=Wt.clientHeight,mn=t/e;let i=Math.min(window.detailRatio||1.55,1900/t,1100/e);Fo.setSize(Math.round(t*i),Math.round(e*i),!1),Zt.style.width||(Zt.style.width=Zt.style.height="100%",ie=Math.max(1,68/(35*mn))),typeof window.reframeJapan=="function"&&window.reframeJapan(),Yn()}new ResizeObserver(Ms).observe(Wt);new ResizeObserver(Ms).observe(Nt("arcade"));window.addEventListener("resize",Ms);Ms();function cl(n,t=Wt.clientWidth/2,e=Wt.clientHeight/2){en();let i=ie;ie=Math.min(5,Math.max(Zh(),n));let s=68/i-68/ie;Me+=s*(t/Wt.clientWidth-.5),Ce-=s*(e/Wt.clientHeight-.5)/mn,Yn()}Wt.addEventListener("wheel",n=>{n.preventDefault();let t=Wt.getBoundingClientRect();cl(ie*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});Nt("fit").onclick=xd;Nt("plus").onclick=()=>cl(ie*1.35);Nt("minus").onclick=()=>cl(ie/1.35);Nt("names").onclick=()=>Nt("names").setAttribute("aria-pressed",Zt.classList.toggle("labels"));Nt("names").addEventListener("click",()=>{Qa=-200;for(let n of Re)n.tag.style.transform="";md()});function _d(){Nt("pause").textContent=cn?"Play":"Pause"}_d();Nt("pause").onclick=()=>{cn=!cn,_d()};Nt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Ln.requestFullscreen?await Ln.requestFullscreen():(Ln.classList.toggle("expanded"),Nt("full").textContent=Ln.classList.contains("expanded")?"Exit":"Fullscreen"),Ms()};document.onfullscreenchange=()=>{Ms(),Nt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var Ni=new Map,fi=!1;Wt.onpointerdown=n=>{if(n.target.closest(".jpRow,.jpTitle,.boutique,.rideStrip")){fi=!1;return}if(n.target.closest("#findMeNow,#quitRide")){fi=!1;return}fi=Ni.size>0,fi&&(Mn=null),Ni.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};Wt.onpointermove=n=>{let t=Ni.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!fi&&Math.hypot(e,i)<4)return;if(fi=!0,Mn&&Ni.size===1){en();let r=Zt.getBoundingClientRect();Vs.hidden=!1,Vs.style.left=n.clientX-r.left+"px",Vs.style.top=n.clientY-r.top+"px",Vs.textContent=Mn.name;return}let s=[...Ni.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=Wt.getBoundingClientRect();cl(ie*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else en(),Me-=e*68/ie/Wt.clientWidth,Ce+=i*68/ie/Wt.clientWidth,Yn();Ni.set(n.pointerId,n)};Wt.onpointerup=Wt.onpointercancel=n=>Ni.delete(n.pointerId);Wt.addEventListener("click",n=>{fi&&n.detail&&n.stopPropagation()},!0);function yd(n){let t=n.root.position;bd(n),Ze(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===Kt()&&(n.wave=performance.now()+3200)}function tl(n){window.club.profile(n)}function vd(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of Re.filter(i=>i.name&&(!ys.value||i.profile.department===ys.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),yd(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}ys.append(new Option("All departments",""));for(let n of hubData.departments)ys.append(new Option(n,n));ys.onchange=()=>ys.value?vd():xd();Nt("find").onclick=vd;var Ws=Ln.querySelector(".caption span"),Vo="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",zh;function Oi(n){clearTimeout(zh),Ws.textContent=n,zh=setTimeout(()=>Ws.textContent=He?He.name+" \xB7 Select a destination":Vo,7500)}Ws.textContent=Vo;function Md(n){let t=n.manual,e=t.ride,i=tn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:ln(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>ln(t,s)-ln(t,r));for(let s of[...i.map(r=>r.gate),...Tn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>ln(t,r)-ln(t,a)).slice(0,24)]){let r=cn?[s]:Yh(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&Oi("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&Oi("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&jh(n,s.station),n.path=r,n.goal=s,r.length||ll(n);return}}n.manual=null,n.wait=5,Oi("No clear route. Choose another spot.")}function hl(n,t){if(!n||n!==Kt())return;let e=Zt.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=fs(0,0,0)[1],a=fs(0,0,1)[1];if(t.dest){ri(),$e("jump","",t.dest);return}let o={x:ne.left+i*(ne.right-ne.left),z:(s*100-r)/(a-r)};if(t.walk){cn&&Nt("pause").click(),ri(),$e("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>Bi(l)&&c<ds(l)+6&&(n.manual.ride="boat");let h=tn.filter(m=>m.ride?.g).map(m=>{let[_,g]=fs(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(_/100-i,(g/100-s)/mn)*68/ie}}).sort((m,_)=>m.d-_.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(n.manual.ride=h.s.kind,n.manual.preferred=h.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=tn.filter(m=>m.kind==="boat").sort((m,_)=>Math.abs(m.x-l)-Math.abs(_.x-l))[0]);let u=n.manual.ride,f=n.manual.preferred;if(n.manual=null,ri(),u)return Xn(u,f?tn.filter(m=>m.kind===u&&m.ride?.g).indexOf(f):void 0);en();let p=n.pendingDrop={x:l,z:c};$e("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function y_(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&Fi(n),n===Kt()&&(He=null,en(),Gr=n,cs&&(Fn=n)),cn&&(n.next&&(n.next.owner=null,n.next=null),Fi(n),n.action="idle",n.leaving=!1,Md(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),ll(n)),Ro(n,1),Fn&&Wr(1),Ne(0)),Ws.textContent===Vo&&Oi(n.name+" \xB7 "+(e?zi[e]:"Destination selected")+(cn?"":" \xB7 On the way")),Ne(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(He=null,Wt.classList.remove("choosing"),Ws.textContent=Vo)});var Vs=add(Zt,"span","","destination"),Yf=0,qa=null;function ri(){He=null,us.visible=!1,Wt.classList.remove("choosing"),Ws.textContent=Vo,Ne(0)}function v_(n){if(dialog.open)return;if(n!==Kt()){ri(),tl(n);return}let t=performance.now();if(qa===n&&t-Yf<570){qa=null,ri(),tl(n);return}qa=n,Yf=t,bd(n),window.focusPlayerGame?.(n)}function bd(n){n===Kt()&&(en(),clearTimeout(zh),He=n,Wt.classList.add("choosing"),Ws.textContent=n.name+" \xB7 Select a destination or press Esc",Ne(0))}Wt.addEventListener("pointerdown",n=>{Mn=Ni.size===1?Re.find(t=>t===Kt()&&(t.hit===n.target||t.tag===n.target)):null,Ni.size>1&&(Vs.hidden=!0)});Wt.addEventListener("pointerup",n=>{if(Vs.hidden=!0,Mn&&fi){if(ld(n)){Mn=null,Xn("dino");return}let t=M_(n);if(t!=null){Mn=null,Xn("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(Mn,e.dataset.play),Mn=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(zi).find(r=>i.textContent.startsWith(zi[r]));s?Sd(Mn,s):hl(Mn,n)}Mn=null});Wt.addEventListener("click",n=>{if(!n.target.closest("button")&&!fi){if(window.pickSushi?.(n))return;ld(n)?Xn("dino"):Z_(n)}});Wt.addEventListener("pointercancel",()=>{Mn=null,Vs.hidden=!0,Jh()});var Bh=tn.filter(n=>n.kind==="boat"),Po=Bh.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(Zt,"span","Board \u2193","boardHere");return e.hidden=!0,e});function Jh(){for(let n of Po)n.hidden=!0}function M_(n){let t=1/0,e;for(let i=0;i<Po.length;i++){let s=Po[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,Wt.clientWidth*3.8*ie/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!Mn||!fi){Jh();return}for(let n=0;n<Po.length;n++){let t=Bh[2*n],e=Bh[2*n+1],i=Po[n];i.hidden=!1,Nn(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};Wt.addEventListener("pointermove",()=>window.drawLanding());Wt.addEventListener("pointerup",Jh);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>Je(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&ri()});Wt.addEventListener("dblclick",n=>{let t=Re.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(ri(),tl(t))});var zi={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Sd(n,t){n===Kt()&&ul(t)}function ul(n){Xn(n)}for(let n of kr){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(zi).find(i=>zi[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(Zt,"button",zi[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>ul(t),t==="boat"&&(n.x=0,n.z=Bi(0))}js();var Gr=null,el=[["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Little Japan",0,118.5],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[n,[t]]of el.entries())Nt("go").add(new Option(t,n));Nt("go").onchange=n=>{if(!el[+n.target.value])return;let[,t,e]=el[+n.target.value];if(n.target.selectedIndex=0,He=Kt(),!He)return Oi("Use your personal link to move");typeof t=="string"?Sd(He,t):hl(He,{dest:{x:t,z:e}})};Nt("follow").onclick=n=>{cs=!cs,Fn=cs?He||Gr:null,n.target.textContent=cs?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",cs),Fn&&(Io++,Wr(1),Ne(0))};function Wr(n){if(!Fn)return;let t=Fn.root.position,e=Math.min(1,n*6);Me+=(t.x-Me)*e,Ce+=(-.6*t.z+.8*t.y-Ce)*e,ie+=(Math.max(ie,1)-ie)*e,Yn(!1)}var Lr=document.createElementNS("http://www.w3.org/2000/svg","svg");Lr.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';Zt.append(Lr);Zt.route=()=>{let n=Gr;if(Lr.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=fs(e.x,e.y||ps(e.x,e.z)+.1,e.z);return[i*Zt.clientWidth/100,s*Zt.clientHeight/100]});Lr.firstChild.setAttribute("points",t.join(" ")),Lr.lastChild.setAttribute("cx",t.at(-1)[0]),Lr.lastChild.setAttribute("cy",t.at(-1)[1])};function b_(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,x,v,y,P,A,R=.03){return G(h,g,d,x,v,y,P,A,R)},_=function(g,d){let x=g.material.clone();return x.emissive.setHex(d),x.emissiveIntensity=.9,g.material=x,s.push(v=>x.emissiveIntensity=.8+.4*Math.cos(4*v)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let u=-.6-a,f=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,f,.26,.32,i,.09),m(0,u+(-.48-u)/2,-.17,g,-.48-u,.103,r===9?ct:tt),m(0,u+.03,-.17,g+.038,.06,.14,ct),m(0,u+d/2,.34,f+.032,d,.43,r===7?tt:i),m(0,u+d+.075,.32,f,.17,.44,i,.08),m(0,(u+d-.48)/2,.075,f,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)_(m(x*.12,u+.28,.41,.107,.129,.13,r===9?ct:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=u+g;if(m(0,u+g/2,.13,f,g,p,r===17?o[4]:r===18?j:tt,.05),m(0,d+(-.34-d)/2,.11,f,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?tt:ct)}if(r===14||r===13)for(let x=0;x<2;x++)_(m(0,d+x*.15,.13,f+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,d+.045+x*.053,.13,f+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,f,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,tt),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:tt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:tt),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,tt)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let v of[-1,1])m(x*.18,u+.108,.12+v*.245,.13,.216,.216,ct,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:j);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Re;var Lt=window.club;function S_(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function wd(n,t,e){if(S_(n),n.getObjectByName("moonSkirt")){let f=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!f.includes(0)&&!f.includes(7),n.getObjectByName("moonSkirt").visible=!f.includes(1)&&!f.includes(7),n.getObjectByName("moonPony").visible=!f.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!f.includes(2);for(let _ of["moonShaft","moonTrim"])m.getObjectByName(_).visible=!f.includes(2)&&!f.includes(1)&&!f.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=f=>{let p=gt(f,0,0,0);return p.name="garment",p},s=i(n),r=(...f)=>G(s,...f),a=[],o=n.children.slice(0,4),l=f=>{for(let p of[-1,1]){let m=gt(s,p*.32,1.1,-.39);for(let _=0;_<6;_++)G(m,p*(.27+_*.14),.04+_*.115,0,.2,1.14-_*.075,.14,_%2?f:16771766).rotation.z=-p*.48;a.push(_=>m.rotation.y=p*(.24+Math.sin(_*4)*.45))}};function c(f){r(0,2.16,0,1.13,.24,.93,f);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,f);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(f,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?ct:f)}function u(f){r(0,.69,-.53,1.2,1.5,.12,f).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,ct)}for(let f of Object.values(t)){if(!f)continue;let[p,m]=(f.base||f.id).slice(1).split("-").map(Number),_=parseInt(f.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,_);for(let d of[-1,1])G(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,_);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?tt:j).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,ge),r(0,1.13,.36,.12,.11,.06,ct).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,ct)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,_),[3,9,10,11].includes(m)&&h(_,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,ct),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,j),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,j).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&u(m===7?ge:_),m<2&&c(ct),[1,3,9,10].includes(m)&&h(_,.62),m===2&&(r(0,2.11,0,1.47,.23,1,tt),r(0,2.29,0,.84,.33,.72,tt),r(.19,1.58,.45,.28,.25,.1,tt)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,_);if(m===4){r(0,2,0,1.15,.5,1.1,Ke);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,ct).rotation.x=.6;r(0,1.78,.55,1,.23,.33,Ke)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,j),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:tt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(j),r(0,2.48,0,.86,.08,.65,ct)),m===9&&r(0,1.59,.47,1,.2,.1,ct),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,ct);r(0,.53,0,1,.84,.78,ct)}}}else if(p===2)b_(n,i,m,_,a);else if(p===1)if(p===1&&(m===4||m===6))h(_,m===4?.56:.29);else for(let d of[0,2]){let x=i(o[d]),v=p===1&&m>=3?.41:.337;p===1?(G(x,0,m===2?-.1:-.22,0,v,m===2?.29:.51,.41,_),m===5&&G(x,0,-.39,.03,.46,.19,.48,_),m===1&&G(x,0,-.25,.225,.26,.04,.02,j)):(G(x,0,-.49,.06,.36,.23,.51,_),G(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?j:tt),m===1&&G(x,0,-.65,-.1,.16,.21,.13,_),m===3&&G(x,0,-.31,0,.37,.46,.42,_),m>=2&&G(x,0,-.43,.23,.33,.085,.21,m===6?ct:j))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,_).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,tt),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,_,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,ct).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,_),m===4&&r(.13,1.39,.47,.34,.22,.09,_)}else if(p===4||p===5){if(f.slot==="head"&&(m===6?c(ct):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,_),r(0,2.27,0,1,.38,.86,_),r(0,2.2,0,1.03,.11,.91,ge))),f.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),f.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,_);if(f.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,ct),f.slot==="hand"){let d=i(o[3]);if(G(d,.22,-.52,.25,.54,.57,.18,_),p===4&&m===5&&(G(d,.45,.18,0,.06,1.86,.06,Yt),G(d,.45,1.2,0,1.79,.22,1.38,_)),p===5&&(G(d,.22,-.52,.355,.38,.34,.05,tt),m===0&&G(d,.22,-.79,.55,.8,.08,.61,_),m===3&&G(d,.22,-.52,.43,.28,.28,.2,w_),m===4))for(let x of[-1,1])G(d,.22+x*.31,-.52,.34,.15,.42,.13,le)}f.slot==="back"&&(p===4?l(_):r(0,.87,-.47,.83,1,.5,_))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,_,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,_,.11);m===4&&r(0,1.26,.36,.66,.35,.24,_),m===5&&r(0,2.36,0,.22,.74,.9,_)}else if(p===8){if(m===0&&l(ct),m===1&&c(10939130),m===4&&u(ge),m===2||m===5){let d=gt(s,1,.48,0);for(let x=0;x<5;x++)G(d,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?ct:j,.11);G(d,0,.1,.21,.07,.07,.04,tt),a.push(x=>d.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&u(5787053);for(let d=0;d<9;d++){let x=r(0,0,0,.093,.1,.1,ct);a.push(v=>x.position.set(Math.sin(v+d)*.89,(v+d*.32)%2.7,.65*Math.cos(v+d)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,le),r(0,2.71,0,.27,.28,.26,ct),r(.81,1.6,0,.036,2.3,.036,j),r(.81,2.78,0,.62,.77,.6,ge,.25)),a}var w_=12240334,Nr=new lo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Td(){let n=new co,t=new go(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new mo(16774115,12362390,2.15)),n}function Ed(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return wd(e,t,Lt.born(Lt.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=Td(),r=Ed(t,e);s.add(r),r.rotation.y=-.43;let a=new ns(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),Nr.setSize(i*2,i*2,!1),Nr.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(Nr.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let f=function(p){!a.isConnected||!dialog.open||(l.forEach((m,_)=>{let g=cn||Math.sin(p*46e-5+_*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=cn?0:.3+.31*Math.sin(p*.002+_)}),Nr.setSize(960,486,!1),Nr.render(s,c),a.getContext("2d").drawImage(Nr.domElement,0,0),!cn&&dialog.open&&setTimeout(()=>f(performance.now()),230))},s=Td(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new ns(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:ai,Birthday:10832744,Garden:Ke}[e.theme]||ge;G(s,0,-.18,0,24,.36,18,12817768),G(s,0,3,-3.6,22,7,.2,h),wn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){G(s,p,3.5,-2.9,.85,1.09,.85,le,.3);for(let m of[-1,1])G(s,p,3.5+m*.54,-2.9,.45,.16,.45,ct)}G(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){G(s,p,1,0,.89,.09,1.14,j,.04);for(let m=-1;m<=1;m++)G(s,p+m*.22,1.13,0,.2,.2,.57,[Ke,le,ct,Yt][(p+3)%4]),p<0&&G(s,p+m*.22,1.15,.3,.032,.04,.8,Yt)}o.forEach((p,m)=>{let _=Ed(p,Lt.wardrobe(Lt.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;_.position.set(g,_.userData.lift,d),_.rotation.y=-g*.18,s.add(_),l.push(_),G(s,g,.3,d,.96,.6,.87,tt)});let u=add(r,"div","","names");for(let p of o)btn(u,p.name,()=>Lt.profile(p));f(0)}};window.greet=(n,t)=>{yd(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};Nt("reset").onclick=()=>{ri(),Je(0)};window.dressTick=n=>{if(n.hero){let i=n.body.getObjectByName("moonPony");i&&(i.rotation.z=.014*Math.sin(pi*3))}let t=n.action!=="idle"&&!!n.seat,e=t?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*e*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(e*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(t||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(i=>i(pi)),n.envelope&&(n.envelope.hidden=n.hit.hidden,Nn(n.envelope,n.root.position.x+1.4,n.root.position.y+e*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===He),Nn(n.bubble,n.root.position.x,n.root.position.y+e*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Lt.all("person").reverse()){let t=Re.find(e=>Lt.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:gs.length,scale:1};gs.push(e),dd(gs.length-1,e),t=Re.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.hit.setAttribute("aria-label",t.name),[...ys.options].some(e=>e.value===n.data.department)||ys.add(new Option(n.data.department,n.data.department))}for(let n of Re){let t=Lt.uid(n),e=Lt.wardrobe(t),i=Lt.born(t),s=JSON.stringify([e,i]);ed(n,Lt.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=wd(n.body,e,i),n.lookKey=s),t===Lt.current()&&Lt.unread()?(n.envelope??=add(Zt,"button","","letter"),n.envelope.textContent="\u2709 "+Lt.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Lt.one("profile",t)?.status;r?(n.bubble??=add(Zt,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}Ne(0)};window.updateCast();window.startClub();function T_(n){let c=(d,x,v,y,P,A,R)=>G(n,d,x,v,y,P,A,R,0),h=(d,x,v,y,P,A=.022)=>c(d,A-.04,x,v,.08,y,P);function u(d,x,v=4,y=5603152){h(d+.38,x+.4,2.75,2.35,6849873,.076),c(d,v*.43,x,.52,v*.86,.56,Yt),c(d,v*.77,x,2.85,1.75,2.65,y),c(d-.42,v*.77+1.19,x-.16,1.95,.85,1.86,y===3563083?5603152:9154130),c(d+.98,v*.77+.76,x+.55,1.2,.69,1.33,y)}function f(d,x,v,y=!1,P=12801097){c(d,.24,x,y?1.24:v,.42,y?v:1.24,12155220),c(d,.58,x,y?1.12:v-.15,.42,y?v-.15:1.12,3563083);for(let A=.5;A<v;A+=.85){let R=A-v/2;c(d+(y?0:R),.88+.12*Math.cos(A*5),x+(y?R:0),.52,.38,.5,Math.floor(A)%3?P:_e)}}function p(d,x){for(let v of[-1,1])c(d+v*1.4,.38,x,.32,.72,1.36,tt);for(let v of[-1,0,1])c(d,.81,x+v*.43,4.25,.18,.37,Yt);c(d,1.29,x-.58,4.25,.75,.24,10051903)}function m(d,x,v=_e){c(d,1.67,x,.21,3.28,.21,tt),c(d,.27,x,.6,.52,.6,tt),c(d,3.28,x,.76,1.04,.76,v),c(d,3.91,x,1,.22,1,tt),c(d,4.14,x,.4,.26,.4,ct)}function _(d,x,v){c(d,1,x,6,2,3.45,v),c(d,2.04,x,6.42,.2,3.88,16769452);for(let y of[-1,1])c(d+y*2.67,3.1,x,.24,2.7,.25,Yt);for(let y=-3;y<=3;y++)c(d+y*.94,4.69,x,.94,.26,4.43,y%2?v:j).rotation.x=.16,c(d+y*.94,4.06,x+2.12,.94,.59,.28,y%2?v:j),c(d+y*.65,2.37,x+.83,.42,.53,.43,[12801097,Ke,_e][(y+3)%3]);for(let y of[-1,1])Oo(n,d+y*3.6,x+1)}function g(d,x,v){for(let y of[-1,1])c(d+y*v/2,3.25,x,.2,6.5,.2,Yt);for(let y=0;y<v;y++){let P=6.52-1.53*Math.sin(Math.PI*y/v);c(d+y-v/2,P,x,1.1,.1,.1,tt).rotation.z=-.22*Math.cos(Math.PI*y/v),y%2&&c(d+y-v/2,P-.38,x,.48,.69,.48,[12801097,_e,j,2714224][(y>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let x=-340+d*3.92;u(x,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&u(x+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let x of[-14,9]){h(d,x,11.8,14,16769452,.048),h(d,x,11.22,13.42,x<0?14067582:14858630,.066),h(d,x+8,4,4.3,14925458,.075);for(let v of[-1,1])f(d+4.17*v,x+7.53,2.9,!1,d===-190?15567513:12801097)}for(let x=0;x<6;x++)h(d-5+x*2,-2.55,1.88,3.8,15980716,.088);f(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){f(d,x-1,2.8,!0,16102565);continue}u(d,x,x===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])_(d,-31,d===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let x=-272+d*4.65;u(x,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&u(x,-17,3.1)}for(let d of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)u(d,x,4+Math.sin(x),3563083);for(let d=0;d<7;d++)u(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let x=-242+d*28;_(x,14,d===1?2714224:12801097),f(x,18,9),m(x-d*4,18);for(let v=0;v<4;v++)c(-242+d*(5+v*3.85),2.5,9.35,.31,5,.31,Yt);for(let v=0;v<14;v++)c(-242+d*(4.2+v),5.2,9.35,.99,.28,2.4,v%2?2714224:j).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[d,x]of[[-329,12],[-306,10],[-285,10]]){for(let v of[-1,1]){let y=d+v*(x-1.15);for(let A of[-17,-11,-5,1])A===1||A===-11?f(y,A,3.5,!0,16028009):u(y,A,3.4+Math.sin(A),A<0?3563083:5603152);for(let A=0;A<3;A++)c(d+v*(4.9+A*1.35),.48,18,1.13,.38,2.32,A%2?j:2714224);let P=d+v*6.32;c(P,1.65,17,.14,3.1,.14,Yt);for(let A=-2;A<=2;A++)c(P+A*.79,3.15-.16*Math.abs(A),17,.79,.34,3.14,A%2?j:d===-306?2714224:12801097);m(d+v*3.1,18.9)}for(let v=-8;v<=8;v++)c(d+v*.93,11.56,-16.4,.9,.47,.53,v%2?j:2714224),c(d+v*.93,.61,5,.8,.22,.35,j);for(let v=0;v<12;v++)h(d+(v%2?-1:1)*(3+v%5),7+v*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])f(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let v=-1;v<=1;v++)c(d+v*.99,1+x*.5,35,.74,x+.66*Math.cos(d+v),.74,v?7827900:7527133).rotation.z=-v*.26}for(let d of[-1,1])for(let x=d<0?3:0;x<7;x++){let v=-308+d*(26+2*Math.sin(x)),y=47+x*4;c(v,.48,y,2.35,.87,2.42,3622258),c(v,1.03,y,1.66,.25,1.72,x%2?8772318:12753919),c(v,1.71,y,1,1.3,1,5852815)}}var Fe={},ke=5369838,xs=7819746,bn=14238835,_e=16763986,fn=2236472,Dn=[bn,_e,ke,xs,8439894,16744773],E_=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of E_)Fe[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Ih=new Map;function mi(n,t,e,i,s,r,a=1){let o=e+"-"+a;Ih.has(o)||Ih.set(o,new ni({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:In}));let l=new be(t,Ih.get(o));return n.add(l),l.position.set(i,s,r),l}function Xs(n,t,e,i,s,r,a,o=24){return mi(n,new ss(s,s,r,o),a,t,e,i)}function Xe(n,t,e,i,s,r,a=1){return mi(n,new wr(s,16,12),r,t,e,i,a)}function si(n,t,e,i,s,r,a){return mi(n,new Tr(s,r,7,44),a,t,e,i)}function kh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new Ye;a.setAttribute("position",new pe(r,3));let o=new La(a,new ho({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function A_(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=gt(se,i,0,s),l=gt(t,i,0,s),c=(...x)=>G(l,...x),h=(...x)=>Xs(l,...x),u=(...x)=>Xe(l,...x),f=(...x)=>si(l,...x);function p(x){n.anim.push(x)}function m(x,v,y,P,A,R){return mi(o,new Vn(P,A,R),9760511,x,v,y,.135)}function _(x,v,y,P){for(let A=-y;A<=y;A++)c(A*.85,x,v,.29,.29,.27,A%2?P:j)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,tt),c(0,.76,0,6,.08,26,ge),c(0,4,-11,12,8,.6,fn),wn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,ct),c(x*5,4,-10,1.2,8,.32,ge);for(let y=-8;y<=10;y+=3)u(x*4.4,.92,y,.19,_e);let v=mi(o,new fo(2.17,9,16),16769952,x*2,5,-2,.13);p(y=>{v.position.z=-7+14*(At(y%8/3)-At((y%8-5)/3)),v.rotation.z=x*.35+.24*Math.sin(y)}),c(x*4.4,8,-2,.75,.78,1,tt),c(x*4.4,7.6,-2,.68,.16,.85,_e)}c(0,8,-10,9,.18,.23,tt);for(let x of[-1,1]){let v=x*3.9;c(v,1.45,11,.88,1.45,.79,tt),c(v,2.54,11,1,1,.9,j),c(v,3,11,1.13,.42,1,tt),c(v,2.48,10.46,1,.67,.36,tt);let y=Xe(o,v,2.91,10.25,.45,16776429);p(P=>y.visible=n.running&&!je&&P%8>4&&P%8<4.18)}}else if(e==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,ge),c(-1.24,1.57,x*3,.4,1.66,2.22,fn);else if(e==="mystery")L_(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,ge);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,ct);c(0,3.7,-1.7,5,6,1,ct),c(0,3.75,-1.2,4.36,5,.8,ge),c(0,1.32,0,5,1,3.5,ge);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,ct),u(x*2.35,2.88,1.63,.51,_e),c(x*4,4,-3,2,8,.4,ge);for(let x=-2;x<=2;x++){let v=7+Math.abs(x%2)*.44;c(x,v,-1.72,.82,1,.5,_e).rotation.z=.78,u(x,v+.72,-1.72,.21,le)}mi(o,new fo(3,10,12),_e,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,tt);for(let v=-7;v<=7;v++)for(let y=-2;y<=2;y++){let P=G(o,v*2,.49,y*2,1.92,.1,1.92,bn);p(A=>P.material=Un[Dn[(Math.floor(A*2)+v+10+y+n.theme*2)%6]]||P.material)}for(let v of Dn)c(0,.16,0,.1,.1,.1,v);let x=gt(o,0,6.4,-2);Xe(x,0,0,0,1.45,11586797);for(let v=0;v<48;v++){let y=v*Pe/12,P=Math.floor(v/12)*.58-.9;G(x,1.46*Math.cos(y)*Math.cos(P),1.45*Math.sin(P),1.46*Math.sin(y)*Math.cos(P),.39,.39,.39,Dn[v%6])}p(v=>x.rotation.y=v);for(let v of[-1,1]){c(v*15,2,-4,2.2,4,2,tt);for(let y of[1.1,2.8])f(v*15,y,-2.98,.61,.14,j)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,bn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,_e);c(0,8,-3,11,.8,1,bn),_(8,3.52,5,ct),m(0,4,3.31,10,6,.1),n.hook=gt(o,0,6.5,0),n.wire=G(o,0,7,0,.13,1,.13,j);for(let x of[-1,1])G(n.hook,x*.53,-.52,0,.19,1.27,.28,j).rotation.z=x*.55;c(4,.5,4,2.2,1,2,tt)}else if(e==="cake"){for(let x=0;x<3;x++){let v=5.66-x*1.62;h(0,1+x*1.63,0,v,1.87,16029596),h(0,1.89+x*1.63,0,v+.1,.34,j);for(let y=0;y<12;y++)u(v*.94*Math.cos(y*Pe/12),2.15+x*1.63,v*.94*Math.sin(y*Pe/12),.26,le)}n.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,Dn[x+2]),n.flames.push(Xe(o,x,6.98,0,.31,_e))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,fn);for(let x=0;x<12;x++){let v=(x%4-1.5)*2.78,y=(Math.floor(x/4)-1)*3,P=G(o,v,.81,y,2.61,.86,2.79,j);n.keys.push(P);let A=wn(P,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");A.rotation.x=-1.57}}else if(e==="cannon"){for(let v of[-1,1]){let y=h(-2,1.45,2+v*1.25,1.4,.4,ct);y.rotation.x=1.57}let x=h(-2,2.63,2,1.51,5,fn);x.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,le).rotation.z=-.58;for(let v=0;v<3;v++)h(3,.23+v*.09,-2,2.5-v*.68,.14,v%2?j:le)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?le:ai),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:fn),f(0,1.64,0,5.22,.43,e==="sumo"?ct:ke).rotation.x=1.57,f(0,1.7,0,3.55,.08,j).rotation.x=1.57,e==="bounce")for(let x of[-1,1])h(x*4.8,1.63,-3,1.4,2.54,bn)}else e==="space"?(C_(n,o,l),o.scale.x=l.scale.x=1.48):R_(n,o,l);let g=e==="cake"?s-4:e==="ufo"?s+10:e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;Gt(n.title,i,g,.45,()=>Xn(e));let d=kr.at(-1).node;d.dataset.play=e,d.classList.add("playSign"),n.label=d}function C_(n,t,e){let i=G(t,0,-.28,0,69,.55,48,1052204);i.material=new Hn({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,Xe(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=si(t,0,.25,0,25+o*.77,.12,o===0?ke:xs);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=mi(t,new Tr(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;G(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,G(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,ke).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,u]of n.planets){let f=gt(t,o,l,c);Xe(f,0,0,0,h,u);for(let p=0;p<3;p++)si(f,0,0,0,h*(1.26+p*.11),.084,p===1?j:ke).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)Xe(f,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,j,.54);n.anim.push(p=>{f.position.y=l+.35*Math.sin(p*.53+o),f.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=gt(t,-19,2.5,8),Xe(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=si(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=kh(n.hole,260,[8,7,2],12503807,.12),a=kh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=gt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...u)=>G(l,...u);if(o===0&&(c(0,0,0,1.55,.16,1.5,tt),c(0,.8,-.67,1.52,1.57,.18,xs),c(0,-.45,0,.2,1,.2,j),c(0,-1,0,1.58,.16,.35,j)),o===1&&(c(0,0,0,1.82,.12,1.32,j),c(0,.72,-.6,1.79,1.36,.13,fn),c(0,.71,-.51,1.59,1.14,.04,ke)),o===2&&(Xs(l,0,0,0,.56,1.08,j),si(l,.58,0,0,.37,.083,j),Xs(l,0,.55,0,.45,.04,Yt)),o===3)for(let u=0;u<3;u++)c(u*.5,0,0,1,.05,1.48,j).rotation.z=u*.47;o===4&&(Xe(l,0,0,0,.98,j),c(0,0,.56,1.68,1.05,.88,fn,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,bn),c(0,.42,0,2.26,.56,.62,bn)),o===6&&Xe(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(u=>{let{fly:f,until:p}=l.userData;if(f?.play?.id==="space"&&u<p&&n.running){let m=f.root.position;l.position.lerp(zt((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=u;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(u*.63+o),l.rotation.set(.22*u,.42*Math.sin(u),u*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var nl=!1;function Xr(){if(nl)return;nl=!0;let n=gt(se,0,0,0);G(n,-256,-.7,26,172,1,104,1974848),G(n,-256,-.13,-12,172,.24,64,15325642),G(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)G(n,-340+t*4,.05,25,2,.04,.17,j);for(let t of[20,30])G(n,-256,.06,t,172,.12,.51,_e);T_(n),G(n,-136,-.11,58,68,.29,34,5324871),G(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)G(n,t,.135,42,3.76,.05,.33,ct);for(let t of Object.values(Fe))A_(t,n);ol(n),Gt("ADVENTURE WORLD",-307,22,.4),Gt("COSMIC WORLD",-265,29,.4),Gt("Fashion Plaza \u2193",-158,28,.6,()=>Je(6)),Gt("Shopping \u2191",-164,38,.6,()=>Je(5)),Gt("Zero Gravity \u2193",-230,28,.6,()=>Je(8)),Gt("Adventure \u2191",-245,32,.6,()=>Je(7)),js()}var Ad=["racer","spiral","raft"];function Wa(n,t,e,i,s=1){return mi(n,new po(t,144,e,10,t.closed),i,0,0,0,s)}function R_(n,t,e){let i=(...a)=>G(e,...a),s=(...a)=>Xs(e,...a),r=(a,o=!1)=>new is(a.map(l=>zt(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),Wa(e,n.track,.48,fn),Wa(e,n.track,.26,le);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=zt(-l.z,0,l.x).normalize();if(Qe(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,_e),a%4===0&&Qe(e,o,zt(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=si(e,...o.clone().add(zt(0,1.87,0)).toArray(),3.35,.28,a%2?bn:ke);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Pe/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,Yt),Xe(e,l,3.7,c,1.44,a%2?Ke:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,Ke);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,fn),i(a*17,4.44,18,2,.44,2,_e);i(0,.48,17,37,1,6,Yt),wn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=gt(t,0,0,0);G(l,0,.62,0,4,.65,3.21,o%2?bn:le,.22),G(l,0,1.19,-1.34,4,1.25,.39,fn,.12);for(let c of[-1.85,1.85])G(l,c,1.18,0,.32,1.14,3.15,_e);return l.bar=G(l,0,2.4,1,3.74,.19,.2,tt),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])si(e,0,.43,0,o,.14,o>13?xs:ke).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Pe/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,fn),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,ke)}n.ship=gt(t,0,10,0),Xs(n.ship,0,0,0,16,.8,7896508,64),Xe(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])si(n.ship,0,.6,0,o,.23,ke).rotation.x=1.57;for(let o=0;o<24;o++)Xe(n.ship,14*Math.cos(o*Pe/24),.6,14*Math.sin(o*Pe/24),.5,o%2?_e:xs);for(let o=0;o<8;o++){let l=o*Pe/8,c=G(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,fn);c.rotation.y=-l,G(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,ke).rotation.y=-l}n.ray=mi(t,new ss(5,10,1,32),ke,0,5,0,.2);for(let o=0;o<3;o++)si(e,-25,5,-6+o,5,.35,o%2?xs:ke);kh(t,260,[46,19,36],ke,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,fn);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,Yt);for(let c=0;c<6;c++){let h=c*Pe/6;Qe(e,zt(l,6,16),zt(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,Ke)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=G(t,-8,3,4.6,1.95,.18,.16,j);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,u=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],f=r(u);Wa(o?t:e,f,o?1.95:a?1.43:3.3,o?ke:Dn[c],o?.26:1),Wa(e,f,.63,6016741);for(let p=0;p<9;p++){let m=Xe(t,0,0,0,.19,j);n.anim.push(_=>{m.position.copy(f.getPointAt((p/9+_*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return f}),n.float=si(t,4,.75,15,a?1.3:3.36,.64,_e),n.float.rotation.x=1.57}}function I_(n){let t=n.t;if(n.cars){let e=t<11?.24*At(t/11):.24+.76*At((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=zt(0,1,0),l=zt().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=zt(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new ve().makeBasis(l,zt().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(At(t)-At(t-33))})}if(n.ship){let e=At((t-5)/3)-At((t-12)/3),i=At(t/4)-At((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=At(t/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*At((e-.86)/.14)}}function P_(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,u=0,f=.25,p=0;if(n.cars){let m=n.cars[r>>1],_=zt(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=At(i)-At(i-34);a=_.x,l=.99+(_.y-.99)*g,o=_.z+3*(1-g),p=1.42*g,f=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,_=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=_*Math.sin(m+i*.35*g)+n.ship.position.x,o=_*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),u=g*.45*Math.sin(i+m),h=i*g,f=g*1.91,!s.alien){s.alien=gt(s.props,0,3.65,0);for(let d of[-1,1])G(s.alien,.34*d,.33,0,.1,.72,.1,Ke),Xe(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",_=n.id==="raft",g=r*Pe/6,d=At(i/(6+(m?r*.12:_?0:r*.6))),x=n.paths[m?r:0].getPointAt(d),v=_?3.64:m?1.44:.72,y=At((i-(m||_?6.5:8))/1);a=x.x+(_?2.08*Math.cos(g):0),o=x.z+(_?2.08*Math.sin(g):0),l=x.y+v,!m&&!_&&(a+=(r-1.5)*2.4*(1-At(d*6))),!m&&!_&&(a+=(r-1.5)*2.4*At((d-.8)*5)),_&&d>.86&&(l-=2.5*At((d-.86)/.14)),l=.55+(l-.55)*(1-y)*1,o-=y*25,p=1.3*(1-y),f=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(vs(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,u,f,p]}var Vh=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function L_(n,t,e){G(e,0,.1,0,17,.28,15,fn),G(e,0,2,0,15,3.6,9,bn),G(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])G(e,i*7.2,6,s,.5,11,.54,_e);mi(t,new Vn(14,7,.12),ke,0,7,4,.1),wn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),G(e,5,1.8,4.5,3,2.3,.35,tt),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=Dn[i%6],o=gt(t,s,4.25,r);n.boxes.push(o),i%2?Xe(o,0,0,0,.77,a):(G(o,0,0,0,1.44,1.24,1.4,a),G(o,0,0,0,.23,1.36,1.44,_e),G(o,0,.52,0,1.57,.28,1.56,j))}n.grip=gt(t,0,9,0),Xs(n.grip,0,0,0,.6,.55,_e);for(let i of[-1,1])G(n.grip,i*.68,-.64,0,.22,1.46,.28,j).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=Xe(t,i,3.28,4.54,.18,ke);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function D_(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=At((t-2.6)/1.5),a=At((t-4.8)/1.1),o=At(t/1.35)-At((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*At((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,vs(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==Kt())return;let e=Lt.uid(n),i=Lt.member()&&e===Lt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+Vh[t]:"Mystery Collection");let s=async r=>{if(i)try{await Lt.save("magic",{id:r})}catch(a){Lt.toast(a.message);return}else n.previewMagic=r;dialog.close(),Ne(0)};for(let r of i?Lt.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])he(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+Vh[r],()=>s(r)).className="chip";he(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),Ne(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Lt.one("magic",Lt.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(pi*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(Dn[n.oldMaterials.length%6]))});let e=n.charm=gt(n.body,0,0,0),i=(...r)=>G(e,...r),s=(...r)=>Xe(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?Ke:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,tt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,bn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,_e).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,ke))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?j:_e).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,_e);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,j);if(t===11&&(Xs(e,0,2.77,0,.77,.18,xs),s(0,2.85,0,.39,ke)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Pe/14),2.64,.69*Math.cos(r*Pe/14),t===14?.28:.105,t===13?10984703:Dn[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?Ke:bn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,tt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,_e)}if(t===17&&(i(.69,2.3,0,.035,3,.035,j),s(.69,3.85,0,.84,bn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?_e:xs)};var me=null,je=matchMedia("(prefers-reduced-motion: reduce)").matches,hs,Fr=!1,zr=innerWidth<750?"Medium":"High",bo=0,Ve=Nt("arcade"),Hh=n=>Math.max(0,Math.min(1,n)),At=n=>Hh(n)**2*(3-2*Hh(n)),Lo=n=>n.x+n.w>ne.left&&n.x-n.w<ne.right&&-.6*(n.z+n.d)-1<ne.top&&-.6*(n.z-n.d)+8>ne.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&Xr()};function qs(n=440,t=.12){if(!Uo||!Fr||!hs||document.hidden||!ko)return;let e=hs.createOscillator(),i=hs.createGain(),s=hs.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*Uo,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(hs.destination),e.start(),e.stop(s+t)}function Cd(){Fr=!Fr,Fr?(hs??=new AudioContext,hs.resume(),qs()):hs?.suspend()}function he(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function U_(n){zr=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],Ms()}Nt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),V_(content);for(let n of["High","Medium","Low"])he(content,n,()=>{U_(n),dialog.close()},"chip").className="chip";he(content,"Sound \xB7 "+(Fr?"On":"Off"),()=>{Cd(),dialog.close()}).className="chip",he(content,"Reduce motion \xB7 "+(je?"On":"Off"),()=>{je=!je,dialog.close()}).className="chip"};function Do(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function $h(n){if(!n.play)return;let t=n.play,e=Fe[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=Tn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Do(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,ps(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,dn===e&&(dn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),me===e&&xi()}function N_(n,t,e=!1){Xr();let i=Fe[t];if(n.play?.id===t){i.selected=n,Br(t);return}if(!e){Oi("Wait for the next round or free a place");return}$h(n),Fi(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Do(n);let s=n.play={id:t,phase:"Entering",transition:0,props:gt(n.root,0,0,0),from:n.root.position.clone(),velocity:new F,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=Xe(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,si(s.props,0,.85,0,1.27,.19,i.players.length?le:fn).rotation.x=1.57}if(t==="cannon"){s.chute=gt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;G(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,Dn[r+3]||le).rotation.z=-a}for(let r of[-1,1])Qe(s.chute,zt(r*2,.85,0),zt(r*.48,-3,0),.057,j)}t==="fans"&&(s.heart=add(Zt,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(He=null,qa=null,Wt.classList.remove("choosing"),en(),Br(t,!Lo(i)),i.running&&Ho(i),qs(530),Oi(n.name+" \xB7 "+i.title),Ne(0))}window.joinPlay=(n,t)=>{n===Kt()&&Xn(t)};function Rd(n,t){if(!(n>-102||!nl))return Object.values(Fe).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=Rd(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=Zt.getBoundingClientRect(),e=ne.left+(n.clientX-t.left)/t.width*(ne.right-ne.left),i=(-.8-ne.top+(n.clientY-t.top)/t.height*(ne.top-ne.bottom))/.6,s=Rd(e,i);s&&Xn(s.id)};var F_=Nt("go").onchange;for(let n of Object.values(Fe))Nt("go").add(new Option(n.title,"play-"+n.id));Nt("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return F_(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,Xn(t)};var O_=()=>Re.filter(n=>Lt.born(Lt.uid(n))).map(n=>n.name).join(" & "),To=[];function vs(n,t,e,i,s,r){if(!je)for(let a=0;a<s/(zr==="High"?1:zr==="Medium"?2:4)&&To.length<90;a++){let o=G(n.root,t,e,i,.18,.27,.1,r??Dn[a%6],0);To.push({m:o,s:n,v:zt(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function z_(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=At((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(At(t)-At(t-1))+At(t-1)-3.25*At(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?vs(n,4,2,4,18):Oi("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(bo+=n,B_(n),!!nl){for(let t of Object.values(Fe)){if(!Lo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;Dd(t);for(let i of t.anim)i(t.players.length?t.t:je?0:bo);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Un[j];if(t.flames&&(t.lastCheck==null||bo-t.lastCheck>10)&&(t.lastBirthday=O_(),t.lastCheck=bo,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&z_(t),me===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&qs([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),k_(t,e)}for(let t=To.length-1;t>=0;t--){let e=To[t];if((e.life-=n)<=0||!Lo(e.s)){e.m.removeFromParent(),To.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=Fe[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let S=At((e.transition+=t)*2.8);a.copy(e.from),a.z+=S*2,a.y+=Math.sin(S*Math.PI),e.size=1-S,S>=1&&$h(n);return}if(e.heart&&!Lo(i)&&(e.heart.hidden=!0),!Lo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,u=0,f=0,p=0,m=0,_=0,g=0,d=0,x=.15,v=0,{sin:y,cos:P,abs:A,PI:R}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[u,f,p,m,_,g,x,d]=P_(i,n,e.slot);break;case"mystery":u=(e.slot-2.5)*2.38,p=6.1,f=.22,x=i.running?1.1:.32;break;case"run":{let S=o-8*(i.running?e.order:s);if(f=.82,p=-7,u=c*3.12,p+=Math.floor(s/2)*3.2,S>=0&&S<8){let L=At(S/.48)-At((S-7.52)/.48);u=u*(1-L)+.24*y(S*5),p=p*(1-L)+L*(-7+14*(At(S/3)-At((S-5)/3)));let H=S>3&&S<5;_=R*2*At((S-3)/1.6)+R*At((S-4.7)/.45)-R*At((S-7.5)/.5),g=H?.21*y(S*4):.09*y(S*6),d=H?.18:.57*y(S*9),x=H?1.28:.22,f+=.1*A(y(S*9))}let b=At((o-(i.room?.count||h)*8)/1.3)-At((o-(i.room?.count||h)*8-3)/1.4);u=u*1.28*(1-b)+(s%4-1.5)*2*b,p=p*1.18*(1-b)+(7-Math.floor(s/4)*3)*b,m=b*.6*y((o-h*8)*2),x+=b;break}case"fans":p=s*3-9,f=1.14,_=1.2,d=1.35,x=1.3,v=.42*y(8*l),e.heart.hidden=y(l*2)<.1,Nn(e.heart,i.x,5+y(l*2),i.z+p);break;case"king":f=1.8,d=1.32,p=.45,x=.6,v=.52*y(o*4);break;case"disco":u=(s%5-(Math.min(h,5)-1)/2)*5,f=.55+.52*A(y(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*y(l*4),_=e.mode===0?y(l*3):.35,x=1.7+y(l*3),d=.6*y(l*5),e.mode===1&&(u+=y(l*3)),e.mode===2&&(v=y(l*4));break;case"claw":u=s*2-3,f=1.4,n===i.holding&&(u=i.hook.position.x,f=i.hook.position.y-3,p=i.hook.position.z,g=.13*y(o*6));break;case"cake":{let S=(o*.48+s)%4,b=1-P(S*R/2);f=2+1.63*b+A(y(S*R))*.56,u=(4.8-b*1.63)*y(l),p=(4.8-b*1.63)*P(l),d=.3*y(o*6),x=1;break}case"keys":{let S=o*1.75+s*2,b=Math.floor(S)%12,L=S%1,H=i.keys[b],M=i.keys[(b+1)%12];u=H.position.x+(M.position.x-H.position.x)*At(L),p=H.position.z+(M.position.z-H.position.z)*At(L),f=1.04+2.24*y(L*R),L<.24&&(H.position.y=.62,H.material=Un[Dn[b%6]]||Un[bn],e.key!==b&&(me===i&&i.running&&qs(260*2**(b/12)),e.key=b)),x=1;break}case"cannon":{let S=Hh((o-5*(i.running?e.order:s))/5);u=-2+5*At(S),f=2.7+9*y(S*R)-2.2*S,p=2-4*S,g=S<.5?-2*R*At(S*2):.12*y(o*5),e.chute.visible=S>.5&&S<.99,x=2.3,i.running&&S>0&&S<.58&&t&&vs(i,u,f,p,2,Dn[Math.floor(o*12)%6]),S===0&&s&&(u=-4+2*(s%4),p=5+Math.floor(s/4)*2,f=.3,x=.25),S===1&&(u=3-s*.94,p=-3,x=.2);break}case"bounce":{let S=i.running?l*.65%1:0,b=y(S*R);u=c*(2+2.8*(1-P(l*.65*R))/2),p=s>1?1.8:-2.6,f=1.72+(A(u)-2)*.46+6*b,m=R*2*At((S-.17)/.64),x=2*b;break}case"sumo":{let S=o%3;u=c*(h===1?2:1.21+2*A(P(o*R/3))),f=1.72,_=-c*1.47,g=h<2?0:-c*1.39*(At((S-1.5)*3)-At((S-2.1)*2)),x=1.35,h>1&&S>1.46&&S<1.55&&i.running&&t&&vs(i,0,3,0,4,_e);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let S=l*.39+s*2.31;if(u=((s+3)%6-2.5)*7+3*y(S),p=((Math.floor(s/6)+2)%5-2)*5+2*P(S),f=5+2.6*y(S),g=.54*y(l)+l*.38,m=.33*P(l),x=1.24,_=.48*y(S),(e.mode===1||e.mode===2)&&(u=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,f=.45+(e.mode===1?5*A(y(l*.89)):0),d=.28*y(l*4)),e.mode===3&&(x=1.5+y(l*4),d=.8*P(l*4),g=l*1.64,m=.44*y(l*2)),e.mode===4&&i.running){let b=(o-(i.changed||0)+s)%7,L=18*(1-At(b/4));u=-19+L*P(b*3),p=8+L*.35*y(b*3),f=3+L*.46*y(b*3)+L*.36,g=b*4,e.size=1-At(b-3),b>4&&(e.size=At(b-4),u=19-20*At((b-4)/3),p=8,f=3+6*y((b-4)*R/3))}if(e.mode===5){let[b,L,H,M]=i.planets[s%3];u=b+(M+3)*P(l),p=H+(M+3)*y(l),f=L+1+2*y(l),g=l}if((e.mode===2||!i.running)&&(u=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,f=.6,g=m=_=0),u*=1.48,e.origin){let b=At((o-i.changed)/1.1);u=u*b+(e.origin.x-i.x)*(1-b),f=f*b+e.origin.y*(1-b),p=p*b+(e.origin.z-i.z)*(1-b),b===1&&(e.origin=null)}if(i.running||(e.drift=null),!je&&i.running&&t){let b=zt(u,f,p);e.drift??=b.clone();let L=Math.min(t,.05);e.velocity.addScaledVector(b.sub(e.drift),L*92).multiplyScalar(Math.exp(-14*L)),e.drift.addScaledVector(e.velocity,L),e.mode!==4?(u=e.drift.x,f=e.drift.y,p=e.drift.z):e.drift.set(u,f,p)}else e.drift&&!je&&e.mode!==4&&(u=e.drift.x,f=e.drift.y,p=e.drift.z);break}}let N=cn||je?1:At((e.transition+=t)*2);e.phase=N<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+u,f,i.z+p),N<1&&(a.lerp(e.from,1-N),a.y+=y(R*N)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(je?0:m,_,je?0:g);for(let S=0;S<2;S++){let b=S?-1:1;n.legs[S].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Ad.includes(i.id)?-1:b),n.arms[S].rotation.x=-x+b*d*.36,n.arms[S].rotation.z=b*(.16+v)}};var Mo=[];function B_(n){if(n){for(let t=Mo.length-1;t>=0;t--){let e=Mo[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),Mo.splice(t,1))}if(!(je||zr==="Low"||Mo.length>45))for(let t of Re){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&Fe.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?Dn[Math.floor(bo*7)%6]:e===9?_e:ke,a=G(se,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,Mo.push(a)}}}}}var Uo=.65,dn=null;function Br(n,t=!1){Xr();let e=Fe[n];me!==e&&(dn=null),me=e,Ve.hidden=!1,e.running&&t?Ho(e):t&&(document.body.classList.contains("mobileWorld")?Ze(e.x,2-e.z*.6,23):Kh(e)),xi()}function Kh(n){Ze(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,mn*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=Fe[n.play.id];t.selected=n,Br(t.id)}};window.changeZone=n=>{dn=null,me=null,Ve.hidden=!0,n>=5&&n!==12&&Xr()};window.unhookRide=()=>dn=null;function Ho(n){en(),n.view==="Overview"?Kh(n):dn=n}window.rideLens=n=>{if(!dn?.selected?.play||!n)return;let t=dn.selected.root.position,e=je?1:1-Math.exp(-n*5);Me+=(t.x-Me)*e,Ce+=(-.6*t.z+.8*t.y+1-Ce)*e,ie+=(68/Math.max(dn.view==="Rider View"?11:19,mn*(dn.view==="Rider View"?8:13))-ie)*e,Yn(!1)};function k_(n,t){let e=n.t;if(n.id==="mystery"&&D_(n),(n.ship||n.cars||n.paths)&&I_(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],me===n&&xi()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])vs(n,s*3,2,8,25,_e);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],me===n&&xi())}me===n&&n.running&&t<.4&&e>=.4&&qs(330,.18),me===n&&Ad.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&qs(360+e*115)}}var Id=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),il=localStorage.getItem("odd.layout")||"Auto Detect";function V_(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=Uo*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>Uo=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])he(n,(e===il?"\u2713 ":"")+e,()=>{il=e,localStorage.setItem("odd.layout",e),dialog.close(),Qh()}).className="chip"}function Qh(){let n=il==="Mobile Mode"||il==="Auto Detect"&&Id.matches;document.body.classList.toggle("mobileWorld",n),n&&!me&&(ie=68/23),Ms()}function H_(n){let t=Re.find(i=>Lt.uid(i)===Lt.current());if(!t)return Nt("mine").click();let e=t.root.position;en(),Gr=t,Ze(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(Io++,Fn=t,ie=68/18,Wr(1),Ne(0))}function G_(){openPanel(),add(content,"h2","Explore"),he(content,"Reset to Office",()=>{dialog.close(),Nt("reset").click(),Nt("office").scrollIntoView()}).className="chip";for(let n of Ln.querySelectorAll(".districts button"))he(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&Nt("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[n,[t,,e,i]]of Object.entries(gi))he(content,t,()=>{dialog.close(),Nt("office").scrollIntoView(),Ze(e,1-i*.6,27,!0)}).className="chip";for(let[n,t,e]of el.filter(([,i])=>typeof i=="number").slice(-9))he(content,n,()=>{dialog.close();let i=Kt();i?hl(i,{dest:{x:t,z:e}}):Ze(t,-e*.6,52)}).className="chip";he(content,"Shops",eu).className="chip",add(content,"h3","Play together");for(let n of Object.keys(zi))he(content,zi[n],()=>{dialog.close(),ul(n)}).className="chip";for(let n of Object.values(Fe))he(content,n.title,()=>{dialog.close(),Nt("office").scrollIntoView(),Xn(n.id)}).className="chip"}var Pd=add(Ln,"div","","worldDock"),tu=add(Ln,"div","","worldQuick");Ln.prepend(tu);for(let[n,t]of[["World",G_],["Profile",()=>Nt("mine").click()],["Backpack",()=>Lt.backpack()],["Chat",()=>Nt("mail").click()],["Feed",()=>Nt("feedBtn").click()]])he(Pd,n,t);function W_(){en(),ri(),ie=68/23,Yn()}for(let[n,t]of[["Reset",W_],["Shops",eu],["Follow Me",()=>H_(!0)],["Find",()=>Nt("find").click()],["Options",()=>Nt("settings").click()]])he(tu,n,t);Id.onchange=Qh;Qh();for(let n of[Ve,Pd,tu]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var On=Object.fromEntries(Object.entries(zi).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:tn.filter(e=>e.kind===n&&e.ride?.g).length}])),oi=()=>Lt.current(),sl=n=>Re.find(t=>Lt.uid(t)===n),Kt=()=>Lt.member()?sl(oi()):null,rl=document.createElement("div");rl.id="invites";Ln.before(rl);var Ld=0,jf=-1,Zf,Jf="",$f=!1,pn=()=>Date.now()+Ld;function Dd(n){let t=n.room,e=n.running;n.running=!!t?.start&&pn()>=t.start&&(!t.end||pn()<t.end),n.t=n.running?(pn()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=sl(t.owner)),n.id==="cake"&&(n.blown=0,vs(n,0,6,0,40)),n.id==="fans"&&vs(n,0,4,1,21),me===n&&!n.classic&&(n.saved=[Me,Ce,68/ie],Ho(n),qs(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,dn===n&&(dn=null))}function X_(n){if(n.now<jf)return;jf=n.now,Ld=n.now-Date.now(),window.jpSync?.(n);let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of Re){let s=Lt.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&$h(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),Fi(i),i.sharedSeat=null,Do(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?Kf(i,a):(a.from&&Kf(i,{ride:a.from}),y_(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(Fe),...Object.values(On)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=sl(o.uid);if(l)if(a.push(l),i.classic){let c=tn.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),Fi(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Do(l)):c&&l.sharedSeat!==c&&(Fi(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(He===l&&(He=null,Wt.classList.remove("choosing")),N_(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(Kt())?Kt():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Dd(i)}J_(),n.win&&Zf!==n.win.round&&(Zf=n.win.round,$f&&n.now-n.win.stamp<15e3&&Lt.sync().then(()=>{Kt()&&Lt.toast("Mystery Collection \xB7 "+Vh[n.win.pick])})),$f=!0,rl.replaceChildren();for(let i of n.invites){let s=add(rl,"div",(sl(i.from)?.name||"A colleague")+" invited you to join "+(Fe[i.game]||On[i.game]).title+"! ");he(s,"JOIN",async()=>{await $e("accept",i.id)&&Ud(i.game)}),he(s,"DECLINE",()=>$e("decline",i.id))}let e=JSON.stringify([oi(),n.rooms]);(e!==Jf||n.moves[oi()]?.stamp===n.now)&&(Jf=e,xi(),Ne(0))}function Ud(n){Fe[n]?Br(n,!0):ul(n)}async function $e(n,t="",e={},i=""){let s=oi();try{let r=await Lt.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==oi()?void 0:(X_(r),n==="invite"&&Lt.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&ri(),["start","accept","join","play","move"].includes(n)&&cn&&Nt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?me&&(Ve.dataset.connection="offline"):Lt.toast(r.message)}}window.pullWorld=n=>$e(n&&Lt.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Lt.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function q_(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of Re)if(i!==Kt()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=he(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),$e("invite",n.id,{},Lt.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function xi(){let n=me;if(!n||Ve.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===oi()),i=!!e&&t.seats[0]===e,s=(o,l)=>he(Ve,o,l);function r(o,l,c,h){let u=add(Ve,"select");u.setAttribute("aria-label",o),l.forEach((f,p)=>u.add(new Option(f,p))),u.value=c,u.onchange=()=>h(+u.value)}Ve.replaceChildren(),n.status=add(Ve,"strong"),Nd(n);let a=Kt()?.liveRoom;if(!Lt.member())add(Ve,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>Ud(a)):s("Play",()=>Xn(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=Rh((n.col||0)+l,2),n.row=Rh((n.row||0)+c,1),n.hookX=Rh((n.hookX||0)+l,4),Ne(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>$e("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(Ve,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>q_(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>$e("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,xi(),Ne(0)}),s("Alien "+(e.alien?"\u2713":""),()=>$e("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>$e("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=Kt(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,Ne(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(Kt()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],Ho(n)})}s(Fr?"Mute":"Sound",()=>{Cd(),xi()}),s("\xD7",()=>{me=null,dn=null,Ve.hidden=!0})}function Nd(n){let t=n.room,e=Math.ceil((t?.start-pn())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{me&&Nd(me);for(let n of Object.values(On))n.room?.start&&!n.running&&pn()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>pn()/1e3;function eu(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>he(content,n,()=>Lt.storeView(t)).className="chip")}Nt("shops").onclick=eu;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Ln.contains(dialog)&&document.body.append(dialog)});function Y_(){let n=Kt();if(!n)return Nt("mine").click();en(),Gr=n,Fn=n,cs=!0;let t=n.root.position;Me=t.x,Ce=-.6*t.z+.8*t.y+1.35,ie=68/(document.body.classList.contains("mobileWorld")?16:26),Nt("follow").textContent="Follow \u2713",Nt("follow").setAttribute("aria-pressed","true"),Yn(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var j_=he(Wt,"Find me",Y_);j_.id="findMeNow";var No=he(Wt,"Leave \xB7 \u96E2\u958B",()=>{let n=Kt()?.liveRoom;n&&$e("leave",n)});No.id="quitRide";No.hidden=!0;var Ir,Ph=!1;function Z_(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if(Ir&&t.t-Ir.t<440&&Math.hypot(t.x-Ir.x,t.y-Ir.y)<19){Ir=null;let e=Kt();e&&hl(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else Ir=t}function J_(){let n=Kt()?.liveRoom;No.hidden=!n||!!gi[n],js(),n?gi[n]?(Ve.hidden=!0,me=null,dn=null):me&&me.id!==n&&(Fe[n]?Br(n):(me=On[n],Ve.hidden=!1,xi())):me?.mine&&(me.mine=!1,me=null,Ve.hidden=!0,dn=null),n&&me&&(me.mine=!0)}async function Xn(n,t){let e=Kt(),i=Fe[n]||On[n];if(!e)return Fe[n]?Br(n,!0):(me=i,Ve.hidden=!1,xi()),Lt.toast("Open your personal link to play");if(!Ph&&!(e.liveRoom&&e.liveRoom!==n&&!confirm("Leave your current activity?"))){Ph=!0;try{if(ri(),en(),Fe[n]&&Xr(),n==="tuk"&&t==null&&(t=tn.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-Me,s.z+Ce/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await $e("play",n,{slot:t}))return;me=i,i.mine=!0,Ve.hidden=!0,js(),i.classic?(Fn=e,ie=68/(document.body.classList.contains("mobileWorld")?21:44),Wr(1),Yn()):(Kh(i),i.running&&Ho(i)),Ne(0)}finally{Ph=!1}}}var Fd={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,Bi(0)-2],tuk:[136,6]};function Kf(n,t){let e=Fe[t.ride],i=Fd[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&Xr(),n.next&&(n.next.owner=null),Fi(n),n.cell.owner=null;let r=Tn.filter(o=>!o.owner&&!o.station).sort((o,l)=>ln(o,s)-ln(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Do(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,ps(a.x,a.z),a.z),n===Kt()){if(en(),He=null,Gr=n,t.jump&&n.pendingDrop&&ln(n.pendingDrop,t)<.01){Ne(0);return}Me=a.x,Ce=1.4-a.z*.6,ie=68/(document.body.classList.contains("mobileWorld")?22:46),Yn(!1),Ne(0)}}var $_={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let r=n.strip=add(Zt,"div","","rideStrip");r.dataset.facility=t,r.append(n.node),n.startBtn=he(r,$_[t]||"Start Ride",()=>Xn(t)),n.startBtn.className="rideStart",n.more=he(r,"\xB7\xB7\xB7",()=>{me=Fe[t]||On[t],Ve.hidden=!Ve.hidden,xi()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=Kt()?.liveRoom===t;n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(No,n.more),No.hidden=!1));let s=On[t]||Fe[t];if(s){let r=s.players.length+"/"+s.cap;n.count!==r&&(n.count=r,n.node.title=s.title+" \xB7 "+r,n.node.dataset.seats=r)}if(Nn(e,n.x,n.y,n.z),i){let[r,a]=fs(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};js();{let c=function(h){if(!s||!r||o&&je)return;o=je,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let u=Math.min(76,r*.32,s*.125);for(let f=0;f<2;f++){let p=o?.68:a+(f?1.94:.38),m=Math.floor(p/3.1),_=p%3.1;if(_>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+f)),d=s*(f?1-g:g),x=r*(.39+.065*Math.cos(m*3+f)),v=l[(m*3+f)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,_<.42){let R=_/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,x+(1-R)*r*.54),i.lineTo(d,x+(1-R)*r*.54+12),i.stroke();continue}let y=(_-.42)/2.06,P=u*(1-(1-y)**3),A=zr==="Low"?18:32;for(let R=0;R<A;R++){let N=R*Math.PI*2/A+m*.56,S=R%2?1:.68,b=Math.cos(N)*S,L=Math.sin(N)*S,H=d+P*b,M=x+P*L+y*y*u*.62;i.globalAlpha=Math.min(1,(1-y)*1.65),i.strokeStyle=R%3?v:"#fff3bc",i.lineWidth=R%2?2.5:1.7,i.beginPath(),i.moveTo(H,M),i.lineTo(H-b*P*.22,M-L*P*.22-y*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(H-1,M-1,2.6,2.6),R%4===0&&y>.18&&(i.globalAlpha*=.6+.4*Math.sin(R+y*19),i.fillRect(H-4,M,9,1.5),i.fillRect(H,M-4,1.5,9))}i.globalAlpha=1}},n=add(Wt,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Od={},zd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],K_=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],_s={},Qf="",Or=!0,Eo="Auto",Lh=!1,fl=add(Wt,"div","","jpTitle");add(fl,"strong","LITTLE JAPAN");add(fl,"span","The Land of Surprises");var Q_=he(fl,"Auto",()=>{Eo={Auto:"Day",Day:"Night",Night:"Auto"}[Eo],Q_.textContent=Eo,Ne(0)}),Dh=add(Wt,"div","","jpTimer");function nu(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let n=Lt.all("japan").filter(e=>e.author===oi());add(content,"p",n.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");zd.forEach((e,i)=>add(t,"div",(n.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+e))}window.japanShelf=nu;function Bd(n,t){if(openPanel(),add(content,"small",n==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),n==="fortune"){let[e,i,s]=K_[t];add(content,"div",e,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",zd[t]),he(content,"Japan Collection",nu).className="chip";he(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=n=>{_s=n,Ka=(n.storm||0)+12e3;for(let t of["fortune","japanWin"]){let e=n[t];e&&e.at>n.now-7e3&&Qf!==e.at&&!dialog.open&&(Qf=e.at,Bd(t,e.pick),t==="japanWin"&&Lt.sync())}};function ty(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,e)=>{let i=he(content,"",()=>{dialog.close(),kd("ramen",e)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,h,u,f){r.fillStyle=f,r.beginPath(),r.ellipse(l,c,h,u,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][e]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][e]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=e;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,e===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][e])})}async function kd(n,t){let e=Kt();if(!e)return Lt.toast("Use your personal link to play.");if(!Lh){if(n==="taiko"&&iu(),n==="fortune"&&_s.fortune?.day===new Date(pn()+252e5).toISOString().slice(0,10))return Bd(n,_s.fortune.pick);if(n==="ramen"&&t==null)return ty();if(e.liveRoom!==n){Lh=!0;try{if(e.liveRoom&&(!confirm("Leave your current activity?")||!await $e("leave",e.liveRoom)))return;if(await $e("play",n,{item:t,turn:n==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=gi[n];me=null,Ve.hidden=!0,n==="bullet"?(en(),Fn=e,cs=!0,ie=68/Math.max(30,mn*20),Wr(1),Yn()):Ze(i,1.6-s*.6,Math.max(30,mn*20),!0)}}finally{Lh=!1}}}}var ey=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],di,rs=0,td=0,Hs;function iu(){!Or||!window.AudioContext||(di??=new AudioContext,Hs||(Hs=di.createGain(),Hs.connect(di.destination)),di.resume().catch(()=>{}))}function Ya(n,t,e,i=!1,s=di.currentTime){let r=di.createOscillator(),a=di.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(n,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(e,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(Hs),r.start(s),r.stop(s+t+.01)}function Vd(){if(!di)return;let n=Or&&!cn&&!document.hidden&&ko&&Kt()?.liveRoom==="taiko"&&ne.left<46&&ne.right>24&&ne.bottom<-53&&ne.top>-74,t=di.currentTime;if(Hs.gain.setTargetAtTime(n?Uo:0,t,.018),!n){rs=0,td=0;return}rs<t-.1&&(rs=t+.02);let e=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;rs<t+.12;){let i=td++%16,s=e[i];s&&Ya(s,.29,.12,!1,rs),i%2===0&&(Ya(i%4?138:196,.24,.17,!0,rs),Ya(i<8?196:261.63,.4,.07,!1,rs)),rs+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&Hs&&(Hs.gain.value=0)});function as(n,t){Kt()?.liveRoom===n&&(n==="taiko"&&Or&&(iu(),di&&Ya(217,.38,.62,!0)),$e("interact",n,{item:t}))}window.addEventListener("keydown",n=>{n.code==="Space"&&!n.repeat&&!dialog.open&&!n.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(Kt()?.liveRoom)&&(n.preventDefault(),as(Kt().liveRoom))});for(let[n,[t,e,i,s,r]]of Object.entries(gi)){On[n]={id:n,title:t,classic:!0,players:[],cap:r},Fd[n]=[i,s+5];for(let f=0;f<r;f++)tn.push({kind:n,ride:{g:gt(vn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(Zt,"div","","jpRow");a.dataset.jp=n;let o=add(a,"span"),l=he(a,e,()=>kd(n)),c=add(a,"div","","jpTools");l.className="jpStart";let h=he(a,"EXIT",()=>$e("leave",n));h.className="jpExit";let u=(f,p)=>he(c,f,p);if(n==="picnic"&&(u("Feed koi",()=>as(n,1)),u("Tea break",()=>as(n,2)),u("SAKURA STORM!",()=>as(n))),n==="taiko"){u("BEAT \u2022 Space",()=>as(n));let f=u("\u266B Music on",()=>{Or=!Or,iu(),Vd(),f.textContent=Or?"\u266B Music on":"Music off"})}n==="dohyo"&&u("PUSH!",()=>as(n)),n==="sushi"&&ey.forEach((f,p)=>u(f,()=>as(n,p))),n==="capsule"&&(he(a,"Collection",nu).className="jpShelf"),Od[n]={row:a,caption:o,start:l,tools:c,exit:h,x:i,z:s}}function ny(n){Vd();let t=ne.bottom<-35&&ne.left<60&&ne.right>-60;(t||Object.keys(gi).includes(Kt()?.liveRoom))&&u_(),vn.visible=t,fl.hidden=!t||Ce>-42||!!gi[Kt()?.liveRoom],Oh=Eo==="Night"||Eo==="Auto"&&((new Date(pn()).getUTCHours()+7)%24>=18||(new Date(pn()).getUTCHours()+7)%24<6),Wt.classList.toggle("jpNight",Oh&&t&&Ce<-42);let e=pn(),i=Kt(),s=_s.forms?.[oi()];if(Dh.hidden=!(s?.end>e),Dh.hidden||(Dh.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-e)/1e3)+"s"),!Fh)return;if(t){je||(qf+=n);for(let a of Di)a(qf)}let r=On.bullet.room;(t||r)&&hd(r?Math.max(0,Math.min(1,(e-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Od)){let{row:l,start:c,tools:h,caption:u,exit:f,x:p,z:m}=o,_=On[a],g=_.room,d=g?.seats.find(N=>N.uid===oi()),x=!!d,v=p,y=m+1;if(a==="bullet"&&x&&e>g.depart){let N=wo[Math.floor(d.slot/2)];v=N.position.x,y=N.position.z+5}let[P,A]=fs(v,0,y),R=!t||P<0||P>100||A<0||A>105;if(l.hidden=!x&&(R||68/ie>158),x&&R&&(P=100,A=18),!l.hidden){let N=Wt.clientHeight<430&&!x;N&&Ce<-58&&Ce>-66&&68/ie>=98&&(A=30+(m-91)*1.21),l.style.left="clamp(103px,"+P+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+A+"%,calc(100% - "+(x&&a==="sushi"?225:x&&a==="picnic"?202:x?160:N?66:Wt.clientWidth<700?156:105)+"px))",c.hidden=x,f.hidden=!x,h.hidden=!x||R,l.classList.toggle("jpActive",x);let S=_.players.length+"/"+_.cap;x&&(e<d.at?S="Arriving":a==="dohyo"?S=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":e<g.bell?Math.ceil((g.bell-e)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?S=(d.beats||0)+"/8 "+(Math.floor(e/420)%2?"\u25CF":"\u25CB"):a==="picnic"?S=Ka-12e3>Math.max(d.feed||0,d.tea||0)&&e<Ka?"Petal shower":e-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":e-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(S=e<g.depart?"Leaving in "+Math.ceil((g.depart-e)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((e-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-e)/1e3))+"s"));let b=_.title+" \xB7 "+S;u.textContent!==b&&(u.textContent=b)}if(g)for(let N of g.seats){let S=tn.find(I=>I.kind===a&&I.owner&&Lt.uid(I.owner)===N.uid)?.ride.g;if(!S)continue;let b=N.slot,L=(b-(_.cap-1)*.5)*3.6,H=0,M=.18;if(a==="ramen"&&(H=-1,M=.91),a==="sushi"&&(H=-1,M=.74),(a==="onsen"||a==="picnic")&&(L=(b%3-1)*4,H=Math.floor(b/3)*3-2,M=a==="onsen"?-.24:.35),a==="taiko"&&(L=(b-1.5)*4,H=-2,M=1,cd[b].rotation.z=e-N.beat<200?.13:0),a==="dohyo"&&(L=(b?1:-1)*2+(g.score||0)*1.58,H=-2,M=.88),a==="bullet"){let D=wo[Math.floor(b/2)].localToWorld(zt(b%2?1.5:-1.5,.84,0));L=D.x-p,H=D.z-m,M=D.y,oi()===N.uid&&e>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,Fn=i)}let E=Math.max(0,Math.min(1,1+(e-N.at)/1800));S.position.set(p+L*E,.1+(M-.1)*E,m+5+(H-5)*E)}}}window.japanTick=ny;var iy=new wr(1,16,12);function os(n,t,e,i,s,r,a,o){let l=new be(iy,Un[o]??=new ni({color:o}));return l.position.set(t,e,i),l.scale.set(s,r,a),n.add(l),l}function sy(n,t){let e=gt(n.root,0,0,0),i=(...o)=>os(e,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(G(e,o*.15,1.16,.36,.1,.62,.09,j).rotation.z=-o*.54);let a=gt(e,0,.02,.07);for(let o of n.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,tt),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,Ke)),t===1)for(let o of[-1,1])G(e,o*.18,1.74,.49,.2,.043,.06,tt).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,tt),i(0,.52,0,.85,.18,.681,2963803),G(e,0,.43,.652,.41,.53,.081,2963803)),t===3&&(G(e,0,2.18,0,.68,.18,.53,j,.08),i(0,.79,0,.592,.14,.49,1519180)),e}function ry(n,t){let e=gt(n.root,0,0,0);if(t==="ramen"){os(e,0,0,0,.66,.36,.63,j),os(e,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])G(e,.3+i*.092,.64,0,.05,1.26,.05,Yt).rotation.z=-.39}if(t==="picnic"&&(os(e,0,0,0,.32,.28,.32,j),os(e,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])G(e,i*.54,1.27,.64,.12,.12,1.34,Yt);if(t==="fortune"&&(G(e,0,1.1,.74,.52,.74,.52,Yt),G(e,0,1.64,.74,.12,.76,.13,j)),t==="capsule")for(let i of[-1,1])os(e,0,0,0,.63,.36,.63,i<0?j:15880039);if(t==="sushi"){G(e,0,0,0,.94,.36,.52,j),G(e,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])os(e,i*.31,0,0,.112,.084,.04,16007730),os(e,i*.19,-.11,.05,.047,.13,.05,6413050)}return e}window.jpPose=n=>{let t=pn(),e=Lt.uid(n),i=gi[n.liveRoom]?n.liveRoom:"",s=On[i]?.room,r=s?.seats.find(u=>u.uid===e),a=_s.forms?.[e],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!n.play&&!n.seat?a.flavour:-1;l!==n.jpKind&&(n.jpSuit&&(n.jpSuit.removeFromParent(),n.jpSuit=null,n.body.visible=!0),n.jpKind=l,l>=0&&(n.jpSuit=sy(n,l),n.body.visible=!1)),n.jpID!==i&&(n.jpProp?.removeFromParent(),n.jpID=i,n.jpProp=i?ry(n,i):null,!i&&n.jpMarked&&(n.icon.textContent="",n.jpMarked=!1));let c="",h=je?0:pi;if(n.jpSuit){let u=n.jpSuit,f=n.next?1:.24,p=[5,11,6,2][l],m=Math.sin(h*p);u.scale.setScalar((n.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),u.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:n.body.rotation.y,u.rotation.z=m*.14*f,u.position.y=Math.abs(m)*.19*f,l===1&&(c=Math.sin(h*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&n.next&&(c="\u{1F4A5}",u.position.x=.052*Math.sin(h*18)),l===3&&(u.position.y+=.19*Math.sin(h*2),c="\u2668")}if(r){let u=n.jpProp;if(u.visible=o>=0,o<0)n.legs[0].rotation.x=Math.sin(o*11)*.61,n.legs[1].rotation.x=-n.legs[0].rotation.x;else if(i==="ramen")u.position.set(0,1.43+.36*Math.sin(o*6),.83),u.rotation.x=.42*Math.sin(o*6),o<4&&(n.body.scale.x*=1+Math.max(0,o-1)*.14),n.arms[0].rotation.x=n.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")n.body.rotation.x=.55*Math.abs(Math.sin(o*2)),u.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")u.position.set(0,1.14+Math.max(0,2-o*2),.9),u.rotation.y=o*5,u.children.forEach((f,p)=>f.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let f=(t-r.bite)/1e3;if(u.visible=f<1,u.visible&&(u.position.set(0,1.34+.47*f,.86),n.arms[0].rotation.x=-1.45),f<3&&r.food===5)u.visible=!0,u.children.forEach((p,m)=>p.visible=m>1),u.position.set(0,1.59,.56);else for(let[p,m]of u.children.entries())m.visible=p<2;f<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",n.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(n.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let f=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)u.children[p].rotation.x=f*1.44-1,n.arms[p].rotation.x=-1.65+f;c=r.beats>=8?"\u{1F386}\u2728":f?"\u266B":""}else i==="dohyo"&&n.jpSuit?(n.jpSuit.rotation.z=s.winner&&s.winner!==e?1.32:t-r.push<240?.3:0,c=s.winner===e?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(n.body.rotation.z=.08*Math.sin(o*1.6+r.slot),u.visible=t-r.tea<4900&&r.tea>(r.feed||0),u.position.set(.4,1.23+.25*Math.sin(o*4),.71),(u.visible||t-r.feed<5e3)&&(n.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=u.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}e===oi()&&_s.fortune?.pick===0&&t-_s.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||n.jpMarked)&&(n.icon.textContent=c,n.jpMarked=!!c,c&&Nn(n.icon,n.root.position.x+1.45,n.root.position.y+3.2,n.root.position.z))};window.pickSushi=n=>{if(Kt()?.liveRoom!=="sushi")return!1;let t=Zt.getBoundingClientRect(),e=new xo;e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},ne);let i=e.intersectObjects(Nh,!0)[0];return i?(as("sushi",Nh.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{cn&&!document.hidden&&ko&&(Object.keys(_s.forms||{}).length||Re.some(n=>n.jpSuit||n.jpID))&&Ne(0)},700);window.reframeJapan=()=>{let n=Kt()?.liveRoom,t=gi[n];!t||n==="bullet"&&Fn||(en(),Me=t[2],Ce=1.6-t[3]*.6,ie=68/Math.max(30,mn*20))};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
