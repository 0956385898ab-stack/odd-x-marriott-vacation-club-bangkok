(()=>{var hd=0,Gh=1,ud=2;var $u=1,fd=2,xi=3,Xi=0,fn=1,Tn=2,Gi=0,Ks=1,Wh=2,Xh=3,qh=4,dd=5,ms=100,pd=101,md=102,gd=103,xd=104,_d=200,yd=201,vd=202,Md=203,Pl=204,Ll=205,bd=206,Sd=207,wd=208,Ed=209,Td=210,Ad=211,Cd=212,Rd=213,Id=214,Dl=0,Ul=1,Nl=2,nr=3,Fl=4,Ol=5,Bl=6,zl=7,ju=0,Pd=1,Ld=2,Wi=0,Dd=1,Ud=2,Nd=3,Fd=4,Od=5,Bd=6,zd=7;var Ku=300,ir=301,sr=302,kl=303,Vl=304,Ta=306,Hl=1e3,_s=1001,Gl=1002,Zn=1003,kd=1004;var Po=1005;var ii=1006,ja=1007;var ys=1008;var bi=1009,Qu=1010,tf=1011,qr=1012,eh=1013,vs=1014,yi=1015,oo=1016,nh=1017,ih=1018,rr=1020,ef=35902,nf=1021,sf=1022,Yn=1023,rf=1024,of=1025,Qs=1026,or=1027,af=1028,sh=1029,lf=1030,rh=1031;var oh=1033,na=33776,ia=33777,sa=33778,ra=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,$l=37496,jl=37808,Kl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,oa=36492,uc=36494,fc=36495,cf=36283,dc=36284,pc=36285,mc=36286;var aa=2300,gc=2301,Ka=2302,Yh=2400,Zh=2401,Jh=2402;var Vd=3200,Hd=3201;var hf=0,Gd=1,Vi="",rn="srgb",dr="srgb-linear",Aa="linear",pe="srgb";var Os=7680;var $h=519,Wd=512,Xd=513,qd=514,uf=515,Yd=516,Zd=517,Jd=518,$d=519,jh=35044;var Kh="300 es",vi=2e3,la=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,xc=180/Math.PI;function ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function jd(n,t){return(n%t+t)%t}function tl(n,t,e){return(1-e)*n+e*t}function Fr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=s[0],g=s[3],f=s[6],x=s[1],_=s[4],y=s[7],C=s[2],E=s[5],A=s[8];return r[0]=a*v+o*x+l*C,r[3]=a*g+o*_+l*E,r[6]=a*f+o*y+l*A,r[1]=c*v+h*x+u*C,r[4]=c*g+h*_+u*E,r[7]=c*f+h*y+u*A,r[2]=d*v+p*x+m*C,r[5]=d*g+p*_+m*E,r[8]=d*f+p*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new kt;function ff(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=ca("canvas");return n.style.display="block",n}var Qh={};function Vr(n){n in Qh||(Qh[n]=!0,console.warn(n))}function Qd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function tp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ep(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=tr(n.r),n.g=tr(n.g),n.b=tr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Vi?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tu=[.64,.33,.3,.6,.15,.06],eu=[.2126,.7152,.0722],nu=[.3127,.329],iu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[dr]:{primaries:tu,whitePoint:nu,transfer:Aa,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:tu,whitePoint:nu,transfer:pe,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Bs,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=ca("canvas")),Bs.width=t.width,Bs.height=t.height;let i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,An=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_s,s=_s,r=ii,a=ys,o=Yn,l=bi,c=n.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ao(),this.name="",this.source=new ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ku;An.DEFAULT_ANISOTROPY=1;var De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(p+1)/2,C=(f+1)/2,E=(h+d)/4,A=(u+v)/4,P=(m+g)/4;return _>y&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=A/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=P/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*v,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,f*x);g=Math.sin(g*E)/C,o=Math.sin(o*E)/C}let y=o*x;if(l=l*g+d*y,c=c*g+p*y,h=h*g+m*y,u=u*g+v*y,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new L,ru=new Yi,Ms=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Do.subVectors(this.max,Or),zs.subVectors(t.a,Or),ks.subVectors(t.b,Or),Vs.subVectors(t.c,Or),Ni.subVectors(ks,zs),Fi.subVectors(Vs,ks),ls.subVectors(zs,Vs);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ls.z,ls.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ls.z,0,-ls.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ls.y,ls.x,0];return!sl(e,zs,ks,Vs,Do)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,zs,ks,Vs,Do))?!1:(Uo.crossVectors(Ni,Fi),e=[Uo.x,Uo.y,Uo.z],sl(e,zs,ks,Vs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new L,new L,new L,new L,new L,new L,new L,new L],Wn=new L,Lo=new Ms,zs=new L,ks=new L,Vs=new L,Ni=new L,Fi=new L,ls=new L,Or=new L,Do=new L,Uo=new L,cs=new L;function sl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sp=new Ms,Br=new L,rl=new L,ar=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(rl)),this.expandByPoint(Br.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new L,ol=new L,No=new L,Oi=new L,al=new L,Fo=new L,ll=new L,Yr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Oi.dot(this.direction),l=-Oi.dot(No),c=Oi.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(No,d),p}intersectSphere(t,e){di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){al.subVectors(e,t),Fo.subVectors(i,t),ll.crossVectors(al,Fo);let a=this.direction.dot(ll),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);let l=o*this.direction.dot(Fo.crossVectors(Oi,Fo));if(l<0)return null;let c=o*this.direction.dot(al.cross(Oi));if(c<0||l+c>a)return null;let h=-o*Oi.dot(ll);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,v,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,v,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Bi.crossVectors(i,Sn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Bi.crossVectors(i,Sn)),Bi.normalize(),Oo.crossVectors(Sn,Bi),s[0]=Bi.x,s[4]=Oo.x,s[8]=Sn.x,s[1]=Bi.y,s[5]=Oo.y,s[9]=Sn.y,s[2]=Bi.z,s[6]=Oo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],x=i[3],_=i[7],y=i[11],C=i[15],E=s[0],A=s[4],P=s[8],b=s[12],M=s[1],I=s[5],B=s[9],U=s[13],G=s[2],K=s[6],Y=s[10],it=s[14],X=s[3],lt=s[7],mt=s[11],Tt=s[15];return r[0]=a*E+o*M+l*G+c*X,r[4]=a*A+o*I+l*K+c*lt,r[8]=a*P+o*B+l*Y+c*mt,r[12]=a*b+o*U+l*it+c*Tt,r[1]=h*E+u*M+d*G+p*X,r[5]=h*A+u*I+d*K+p*lt,r[9]=h*P+u*B+d*Y+p*mt,r[13]=h*b+u*U+d*it+p*Tt,r[2]=m*E+v*M+g*G+f*X,r[6]=m*A+v*I+g*K+f*lt,r[10]=m*P+v*B+g*Y+f*mt,r[14]=m*b+v*U+g*it+f*Tt,r[3]=x*E+_*M+y*G+C*X,r[7]=x*A+_*I+y*K+C*lt,r[11]=x*P+_*B+y*Y+C*mt,r[15]=x*b+_*U+y*it+C*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],x=u*g*c-v*d*c+v*l*p-o*g*p-u*l*f+o*d*f,_=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,y=h*v*c-m*u*c+m*o*p-a*v*p-h*o*f+a*u*f,C=m*u*l-h*v*l-m*o*d+a*v*d+h*o*g-a*u*g,E=e*x+i*_+s*y+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=x*A,t[1]=(v*d*r-u*g*r-v*s*p+i*g*p+u*s*f-i*d*f)*A,t[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*f+i*l*f)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*A,t[4]=_*A,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*f-e*l*f)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*A,t[8]=y*A,t[9]=(m*u*r-h*v*r-m*i*p+e*v*p+h*i*f-e*u*f)*A,t[10]=(a*v*r-m*o*r+m*i*c-e*v*c-a*i*f+e*o*f)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*A,t[12]=C*A,t[13]=(h*v*s-m*u*s+m*i*d-e*v*d-h*i*g+e*u*g)*A,t[14]=(m*o*s-a*v*s-m*i*l+e*v*l+a*i*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,v=a*h,g=a*u,f=o*u,x=l*c,_=l*h,y=l*u,C=i.x,E=i.y,A=i.z;return s[0]=(1-(v+f))*C,s[1]=(p+y)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(d+f))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(m+_)*A,s[9]=(g-x)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,h=1/a,u=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=vi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,m;if(o===vi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===la)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h,m,v;if(o===vi)m=(a+r)*u,v=-2*u;else if(o===la)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new L,Xn=new me,rp=new L(0,0,0),op=new L(1,1,1),Bi=new L,Oo=new L,Sn=new L,ou=new me,au=new Yi,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,lu=new L,Gs=new Yi,pi=new me,Bo=new L,zr=new L,lp=new L,cp=new Yi,cu=new L(1,0,0),hu=new L(0,1,0),uu=new L(0,0,1),fu={type:"added"},hp={type:"removed"},Ws={type:"childadded",child:null},cl={type:"childremoved",child:null},en=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new si,i=new Yi,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bo.copy(t):Bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(zr,Bo,this.up):pi.lookAt(Bo,zr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(pi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new L,mi=new L,hl=new L,gi=new L,Xs=new L,qs=new L,du=new L,ul=new L,fl=new L,dl=new L,pl=new De,ml=new De,gl=new De,gs=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),mi.subVectors(i,e),hl.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(mi),l=qn.dot(hl),c=mi.dot(mi),h=mi.dot(hl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),mi.subVectors(t,e),qn.cross(mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),qs.subVectors(r,i),ul.subVectors(t,i);let l=Xs.dot(ul),c=qs.dot(ul);if(l<=0&&c<=0)return e.copy(i);fl.subVectors(t,s);let h=Xs.dot(fl),u=qs.dot(fl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Xs,a);dl.subVectors(t,r);let p=Xs.dot(dl),m=qs.dot(dl);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(qs,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(du,o);let f=1/(g+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=jd(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xl(a,r,t+1/3),this.g=xl(a,r,t),this.b=xl(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return se.fromWorkingColorSpace(Qe.copy(this),t),Math.round(tn(Qe.r*255,0,255))*65536+Math.round(tn(Qe.g*255,0,255))*256+Math.round(tn(Qe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=rn){se.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(zo);let i=tl(zi.h,zo.h,e),s=tl(zi.s,zo.s,e),r=tl(zi.l,zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new $t;$t.NAMES=df;var up=0,Zi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ao(),this.name="",this.blending=Ks,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new L,ko=new Ct,dn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jh&&(t.usage=this.usage),t}};var fa=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},fp=0,Dn=new me,_l=new en,Ys=new L,wn=new Ms,kr=new Ms,Xe=new L,qe=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(wn.min,kr.min),wn.expandByPoint(Xe),Xe.addVectors(wn.max,kr.max),wn.expandByPoint(Xe)):(wn.expandByPoint(kr.min),wn.expandByPoint(kr.max))}wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),Xe.add(Ys)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new Ct,p=new Ct,m=new Ct,v=new L,g=new L;function f(P,b,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(v),o[b].add(v),o[M].add(v),l[P].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,b=x.length;P<b;++P){let M=x[P],I=M.start,B=M.count;for(let U=I,G=I+B;U<G;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new L,y=new L,C=new L,E=new L;function A(P){C.fromBufferAttribute(s,P),E.copy(C);let b=o[P];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(E,b);let I=y.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,b=x.length;P<b;++P){let M=x[P],I=M.start,B=M.count;for(let U=I,G=I+B;U<G;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new dn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new me,hs=new Yr,Vo=new ar,mu=new L,Ho=new L,Go=new L,Wo=new L,yl=new L,Xo=new L,gu=new L,qo=new L,Ae=class extends en{constructor(t=new qe,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(yl.fromBufferAttribute(u,t),a?Xo.addScaledVector(yl,h):Xo.addScaledVector(yl.sub(e),h))}e.add(Xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Vo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Vo,mu)===null||hs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,C=_;y<C;y+=3){let E=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);s=Yo(this,f,t,i,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Yo(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,C=_;y<C;y+=3){let E=y,A=y+1,P=y+2;s=Yo(this,f,t,i,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let x=g,_=g+1,y=g+2;s=Yo(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dp(n,t,e,i,s,r,a,o){let l;if(t.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;qo.copy(o),qo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:n}}function Yo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ho),n.getVertexPosition(l,Go),n.getVertexPosition(c,Wo);let h=dp(n,t,e,i,Ho,Go,Wo,gu);if(h){let u=new L;gs.getBarycoord(gu,Ho,Go,Wo,u),s&&(h.uv=gs.getInterpolatedAttribute(s,o,l,c,u,new Ct)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,l,c,u,new Ct)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};gs.getNormal(Ho,Go,Wo,d.normal),h.face=d,h.barycoord=u}return h}var Un=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(v,g,f,x,_,y,C,E,A,P,b){let M=y/A,I=C/P,B=y/2,U=C/2,G=E/2,K=A+1,Y=P+1,it=0,X=0,lt=new L;for(let mt=0;mt<Y;mt++){let Tt=mt*I-U;for(let qt=0;qt<K;qt++){let _e=qt*M-B;lt[v]=_e*x,lt[g]=Tt*_,lt[f]=G,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[f]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(qt/A),u.push(1-mt/P),it+=1}}for(let mt=0;mt<P;mt++)for(let Tt=0;Tt<A;Tt++){let qt=d+Tt+K*mt,_e=d+Tt+K*(mt+1),J=d+(Tt+1)+K*(mt+1),st=d+(Tt+1)+K*mt;l.push(qt,_e,st),l.push(_e,J,st),X+=6}o.addGroup(p,X,b),p+=X,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function pp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var mp={clone:lr,merge:sn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new L,xu=new Ct,_u=new Ct,En=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,Mc=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new En(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new En(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new En(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new En(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new En(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ma=class extends An{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Gi});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=ii),new Mc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},vl=new L,_p=new L,yp=new kt,_i=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vl.subVectors(i,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yp.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new ar,Zo=new L,Jr=class{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],f=s[12],x=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,g-p,y-f).normalize(),i[1].setComponents(l+r,d+c,g+p,y+f).normalize(),i[2].setComponents(l+a,d+h,g+m,y+x).normalize(),i[3].setComponents(l-a,d-h,g-m,y-x).normalize(),i[4].setComponents(l-o,d-u,g-v,y-_).normalize(),e===vi)i[5].setComponents(l+o,d+u,g+v,y+_).normalize();else if(e===la)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bs=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){let x=f*d-a;for(let _=0;_<c;_++){let y=_*u-r;m.push(y,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let _=x+c*f,y=x+c*(f+1),C=x+1+c*(f+1),E=x+1+c*f;p.push(_,y,E),p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Mp,alphahash_pars_fragment:bp,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Ep,alphatest_pars_fragment:Tp,aomap_fragment:Ap,aomap_pars_fragment:Cp,batching_pars_vertex:Rp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:zp,color_fragment:kp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:jp,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Cm,map_particle_fragment:Rm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:Bm,normal_fragment_maps:zm,normal_pars_fragment:km,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:$m,project_vertex:jm,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:y0,background_vert:v0,background_frag:M0,backgroundCube_vert:b0,backgroundCube_frag:S0,cube_vert:w0,cube_frag:E0,depth_vert:T0,depth_frag:A0,distanceRGBA_vert:C0,distanceRGBA_frag:R0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:B0,meshmatcap_frag:z0,meshnormal_vert:k0,meshnormal_frag:V0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:Z0,points_frag:J0,shadow_vert:$0,shadow_frag:j0,sprite_vert:K0,sprite_frag:Q0},rt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ni={basic:{uniforms:sn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:sn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:sn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:sn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:sn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:sn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:sn([rt.points,rt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:sn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:sn([rt.common,rt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:sn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:sn([rt.sprite,rt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:sn([rt.common,rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:sn([rt.lights,rt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Jo={r:0,b:0,g:0},fs=new si,tg=new me;function eg(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=m(x);y===null?f(o,l):y&&y.isColor&&(f(y,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===Ta)?(h===void 0&&(h=new Ae(new Un(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:lr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fs.copy(_.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(fs)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new bs(2,2),new Nn({name:"BackgroundMaterial",uniforms:lr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(Jo,pf(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:v,addToRenderList:g}}function ng(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,I,B,U,G){let K=!1,Y=u(U,B,I);r!==Y&&(r=Y,c(r.object)),K=p(M,U,B,G),K&&m(M,U,B,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(M,I,B,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,B){let U=B.wireframe===!0,G=i[M.id];G===void 0&&(G={},i[M.id]=G);let K=G[I.id];K===void 0&&(K={},G[I.id]=K);let Y=K[U];return Y===void 0&&(Y=d(l()),K[U]=Y),Y}function d(M){let I=[],B=[],U=[];for(let G=0;G<e;G++)I[G]=0,B[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,I,B,U){let G=r.attributes,K=I.attributes,Y=0,it=B.getAttributes();for(let X in it)if(it[X].location>=0){let mt=G[X],Tt=K[X];if(Tt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),mt===void 0||mt.attribute!==Tt||Tt&&mt.data!==Tt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function m(M,I,B,U){let G={},K=I.attributes,Y=0,it=B.getAttributes();for(let X in it)if(it[X].location>=0){let mt=K[X];mt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let Tt={};Tt.attribute=mt,mt&&mt.data&&(Tt.data=mt.data),G[X]=Tt,Y++}r.attributes=G,r.attributesNum=Y,r.index=U}function v(){let M=r.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function g(M){f(M,0)}function f(M,I){let B=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;B[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),G[M]!==I&&(n.vertexAttribDivisor(M,I),G[M]=I)}function x(){let M=r.newAttributes,I=r.enabledAttributes;for(let B=0,U=I.length;B<U;B++)I[B]!==M[B]&&(n.disableVertexAttribArray(B),I[B]=0)}function _(M,I,B,U,G,K,Y){Y===!0?n.vertexAttribIPointer(M,I,B,G,K):n.vertexAttribPointer(M,I,B,U,G,K)}function y(M,I,B,U){v();let G=U.attributes,K=B.getAttributes(),Y=I.defaultAttributeValues;for(let it in K){let X=K[it];if(X.location>=0){let lt=G[it];if(lt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let mt=lt.normalized,Tt=lt.itemSize,qt=t.get(lt);if(qt===void 0)continue;let _e=qt.buffer,J=qt.type,st=qt.bytesPerElement,bt=J===n.INT||J===n.UNSIGNED_INT||lt.gpuType===eh;if(lt.isInterleavedBufferAttribute){let ct=lt.data,Lt=ct.stride,Ot=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let Yt=0;Yt<X.locationSize;Yt++)f(X.location+Yt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Yt=0;Yt<X.locationSize;Yt++)_(X.location+Yt,Tt/X.locationSize,J,mt,Lt*st,(Ot+Tt/X.locationSize*Yt)*st,bt)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)f(X.location+ct,lt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ct=0;ct<X.locationSize;ct++)_(X.location+ct,Tt/X.locationSize,J,mt,Tt*st,Tt/X.locationSize*ct*st,bt)}}else if(Y!==void 0){let mt=Y[it];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(X.location,mt);break;case 3:n.vertexAttrib3fv(X.location,mt);break;case 4:n.vertexAttrib4fv(X.location,mt);break;default:n.vertexAttrib1fv(X.location,mt)}}}}x()}function C(){P();for(let M in i){let I=i[M];for(let B in I){let U=I[B];for(let G in U)h(U[G].object),delete U[G];delete I[B]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let B in I){let U=I[B];for(let G in U)h(U[G].object),delete U[G];delete I[B]}delete i[M.id]}function A(M){for(let I in i){let B=i[I];if(B[M.id]===void 0)continue;let U=B[M.id];for(let G in U)h(U[G].object),delete U[G];delete B[M.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function ig(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Yn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==bi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function rg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new _i,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,y=f.clippingState||null;l.value=y,y=h(m,d,_,p);for(let C=0;C!==_;++C)y[C]=e[C];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,y=p;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function og(n){let t=new WeakMap;function e(a,o){return o===kl?a.mapping=ir:o===Vl&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===kl||o===Vl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new bc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ji=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},js=4,yu=[.125,.215,.35,.446,.526,.582],xs=20,Ml=new Ji,vu=new $t,bl=null,Sl=0,wl=0,El=!1,ps=(1+Math.sqrt(5))/2,$s=1/ps,Mu=[new L(-ps,$s,0),new L(ps,$s,0),new L(-$s,0,ps),new L($s,0,ps),new L(0,ps,-$s),new L(0,ps,$s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Sl,wl),this._renderer.xr.enabled=El,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:oo,format:Yn,colorSpace:dr,depthBuffer:!1},s=bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,s){let o=new En(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vu),h.toneMapping=Wi,h.autoClear=!1;let p=new ri({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Ae(new Un,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(vu),v=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let _=this._cubeSize;$o(s,x*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mu[(s-r-1)%Mu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let f=[],x=0;for(let A=0;A<xs;++A){let P=A/v,b=Math.exp(-P*P/2);f.push(b),A===0?x+=b:A<g&&(x+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let y=this._sizeLods[s],C=3*y*(s>_-js?s-_+js:0),E=4*(this._cubeSize-y);$o(e,C,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Ml)}};function ag(n){let t=[],e=[],i=[],s=n,r=n-js+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-js?l=yu[a-n+js-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,f=1,x=new Float32Array(v*m*p),_=new Float32Array(g*m*p),y=new Float32Array(f*m*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,P=E>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(b,v*m*E),_.set(d,g*m*E);let M=[E,E,E,E,E,E];y.set(M,f*m*E)}let C=new qe;C.setAttribute("position",new dn(x,v)),C.setAttribute("uv",new dn(_,g)),C.setAttribute("faceIndex",new dn(y,f)),t.push(C),s>js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bu(n,t,e){let i=new Si(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function lg(n,t,e){let i=new Float32Array(xs),s=new L(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Su(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function wu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function cg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===kl||l===Vl,h=l===ir||l===sr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function hg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ug(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let v=p[m];for(let g=0,f=v.length;g<f;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,m=u.attributes.position,v=0;if(p!==null){let x=p.array;v=p.version;for(let _=0,y=x.length;_<y;_+=3){let C=x[_+0],E=x[_+1],A=x[_+2];d.push(C,E,E,A,A,C)}}else if(m!==void 0){let x=m.array;v=m.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let C=_+0,E=_+1,A=_+2;d.push(C,E,E,A,A,C)}}else return;let g=new(ff(d)?da:fa)(d,1);g.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function fg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*a,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function u(d,p,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,m);let f=0;for(let x=0;x<m;x++)f+=p[x]*v[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pg(n,t,e){let i=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*C*4*u),A=new ua(E,y,C,u);A.type=yi,A.needsUpdate=!0;let P=_*4;for(let M=0;M<u;M++){let I=g[M],B=f[M],U=x[M],G=y*C*4*M;for(let K=0;K<I.count;K++){let Y=K*P;p===!0&&(s.fromBufferAttribute(I,K),E[G+Y+0]=s.x,E[G+Y+1]=s.y,E[G+Y+2]=s.z,E[G+Y+3]=0),m===!0&&(s.fromBufferAttribute(B,K),E[G+Y+4]=s.x,E[G+Y+5]=s.y,E[G+Y+6]=s.z,E[G+Y+7]=0),v===!0&&(s.fromBufferAttribute(U,K),E[G+Y+8]=s.x,E[G+Y+9]=s.y,E[G+Y+10]=s.z,E[G+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Ct(y,C)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function mg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var xa=class extends An{constructor(t,e,i,s,r,a,o,l,c,h=Qs){if(h!==Qs&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Qs&&(i=vs),i===void 0&&h===or&&(i=rr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gf=new An,Eu=new xa(1,1),xf=new ua,_f=new vc,yf=new ma,Tu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Iu=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ca(n,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),He(e,i)}}function Mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Ru.set(i),n.uniformMatrix3fv(this.addr,!1,Ru),He(e,i)}}function bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),He(e,i)}}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=uf,r=Eu):r=gf,e.setTexture2D(t||r,s)}function Lg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_f,s)}function Dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||yf,s)}function Ug(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xf,s)}function Ng(n){switch(n){case 5126:return gg;case 35664:return xg;case 35665:return _g;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Fg(n,t){n.uniform1fv(this.addr,t)}function Og(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bg(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function zg(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function kg(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vg(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hg(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gg(n,t){n.uniform1iv(this.addr,t)}function Wg(n,t){n.uniform2iv(this.addr,t)}function Xg(n,t){n.uniform3iv(this.addr,t)}function qg(n,t){n.uniform4iv(this.addr,t)}function Yg(n,t){n.uniform1uiv(this.addr,t)}function Zg(n,t){n.uniform2uiv(this.addr,t)}function Jg(n,t){n.uniform3uiv(this.addr,t)}function $g(n,t){n.uniform4uiv(this.addr,t)}function jg(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||gf,r[a])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_f,r[a])}function Qg(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yf,r[a])}function t1(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xf,r[a])}function e1(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t1}}var Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e1(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function Pu(n,t){n.seq.push(t),n.map[t.id]=t}function n1(n,t,e){let i=n.name,s=i.length;for(Tl.lastIndex=0;;){let r=Tl.exec(i),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pu(e,c===void 0?new Sc(o,n,t):new wc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ec(o),Pu(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);n1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Lu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i1=37297,s1=0;function r1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Du=new kt;function o1(n){se._getMatrix(Du,se.workingColorSpace,n);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r1(n.getShaderSource(t),a)}else return s}function a1(n,t){let e=o1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l1(n,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case Fd:e="ACESFilmic";break;case Bd:e="AgX";break;case zd:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new L;function c1(){se.getLuminanceCoefficients(jo);let n=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function u1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Hr(n){return n!==""}function Nu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(n){return n.replace(d1,m1)}var p1=new Map;function m1(n,t){let e=Gt[t];if(e===void 0){let i=p1.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tc(e)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(g1,x1)}function x1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function _1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function y1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function M1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function b1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function S1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_1(e),c=y1(e),h=v1(e),u=M1(e),d=b1(e),p=h1(e),m=u1(r),v=s.createProgram(),g,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),f.length>0&&(f+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),f=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Tc(a),a=Nu(a,e),a=Fu(a,e),o=Tc(o),o=Nu(o,e),o=Fu(o,e),a=Ou(a),o=Ou(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+g+a,y=x+f+o,C=Lu(s,s.VERTEX_SHADER,_),E=Lu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(E).trim(),K=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,E);else{let it=Uu(s,C,"vertex"),X=Uu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+it+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||G==="")&&(Y=!1);Y&&(I.diagnostics={runnable:K,programLog:B,vertexShader:{log:U,prefix:g},fragmentShader:{log:G,prefix:f}})}s.deleteShader(C),s.deleteShader(E),P=new er(s,v),b=f1(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,i1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var w1=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cc(t),e.set(t,i)),i}},Cc=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function E1(n,t,e,i,s,r,a){let o=new Zr,l=new Ac,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,B,U){let G=B.fog,K=U.geometry,Y=b.isMeshStandardMaterial?B.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),X=it&&it.mapping===Ta?it.image.height:null,lt=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=mt!==void 0?mt.length:0,qt=0;K.morphAttributes.position!==void 0&&(qt=1),K.morphAttributes.normal!==void 0&&(qt=2),K.morphAttributes.color!==void 0&&(qt=3);let _e,J,st,bt;if(lt){let ue=ni[lt];_e=ue.vertexShader,J=ue.fragmentShader}else _e=b.vertexShader,J=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),bt=l.getFragmentShaderID(b);let ct=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,Yt=U.isBatchedMesh===!0,Re=!!b.map,ne=!!b.matcap,Ue=!!it,O=!!b.aoMap,Pn=!!b.lightMap,Kt=!!b.bumpMap,Qt=!!b.normalMap,It=!!b.displacementMap,be=!!b.emissiveMap,Rt=!!b.metalnessMap,T=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,$=b.dispersion>0,Q=b.iridescence>0,Z=b.sheen>0,St=b.transmission>0,ht=S&&!!b.anisotropyMap,gt=z&&!!b.clearcoatMap,ie=z&&!!b.clearcoatNormalMap,et=z&&!!b.clearcoatRoughnessMap,xt=Q&&!!b.iridescenceMap,Pt=Q&&!!b.iridescenceThicknessMap,Dt=Z&&!!b.sheenColorMap,_t=Z&&!!b.sheenRoughnessMap,te=!!b.specularMap,Ht=!!b.specularColorMap,ye=!!b.specularIntensityMap,D=St&&!!b.transmissionMap,ot=St&&!!b.thicknessMap,W=!!b.gradientMap,j=!!b.alphaMap,dt=b.alphaTest>0,ut=!!b.alphaHash,Bt=!!b.extensions,Le=Wi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Le=n.toneMapping);let je={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:J,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:dr,alphaToCoverage:!!b.alphaToCoverage,map:Re,matcap:ne,envMap:Ue,envMapMode:Ue&&it.mapping,envMapCubeUVHeight:X,aoMap:O,lightMap:Pn,bumpMap:Kt,normalMap:Qt,displacementMap:d&&It,emissiveMap:be,normalMapObjectSpace:Qt&&b.normalMapType===Gd,normalMapTangentSpace:Qt&&b.normalMapType===hf,metalnessMap:Rt,roughnessMap:T,anisotropy:S,anisotropyMap:ht,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:ie,clearcoatRoughnessMap:et,dispersion:$,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:te,specularColorMap:Ht,specularIntensityMap:ye,transmission:St,transmissionMap:D,thicknessMap:ot,gradientMap:W,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:ut,combine:b.combine,mapUv:Re&&v(b.map.channel),aoMapUv:O&&v(b.aoMap.channel),lightMapUv:Pn&&v(b.lightMap.channel),bumpMapUv:Kt&&v(b.bumpMap.channel),normalMapUv:Qt&&v(b.normalMap.channel),displacementMapUv:It&&v(b.displacementMap.channel),emissiveMapUv:be&&v(b.emissiveMap.channel),metalnessMapUv:Rt&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:ht&&v(b.anisotropyMap.channel),clearcoatMapUv:gt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(b.sheenRoughnessMap.channel),specularMapUv:te&&v(b.specularMap.channel),specularColorMapUv:Ht&&v(b.specularColorMap.channel),specularIntensityMapUv:ye&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:ot&&v(b.thicknessMap.channel),alphaMapUv:j&&v(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Qt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(Re||j),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:qt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Re&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:be&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=m[b.type],I;if(M){let B=ni[M];I=mp.clone(B.uniforms)}else I=b.uniforms;return I}function C(b,M){let I;for(let B=0,U=h.length;B<U;B++){let G=h[B];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new S1(n,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function T1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function A1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,m,v,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=g),t++,f}function o(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||A1),i.length>1&&i.sort(d||zu),s.length>1&&s.sort(d||zu)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function C1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ku,n.set(i,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function R1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function I1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var P1=0;function L1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function D1(n){let t=new R1,e=I1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new me,a=new me;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,x=0,_=0,y=0,C=0,E=0,A=0;c.sort(L1);for(let b=0,M=c.length;b<M;b++){let I=c[b],B=I.color,U=I.intensity,G=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*U,u+=B.g*U,d+=B.b*U;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(I.sh.coefficients[Y],U);A++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,X=e.get(I);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=I.shadow.matrix,x++}i.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(B).multiplyScalar(U),Y.distance=G,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[v]=Y;let it=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,it.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[v]=it.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=K,y++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(B).multiplyScalar(U),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=Y,g++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let it=I.shadow,X=e.get(I);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,X.shadowCameraNear=it.camera.near,X.shadowCameraFar=it.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=I.shadow.matrix,_++}i.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(U),Y.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[f]=Y,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,P.directionalLength=p,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,i.version=P1++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let _=c[f];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Vu(n){let t=new D1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function U1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vu(n),t.set(s,[o])):r>=a.length?(o=new Vu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rc=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function O1(n,t,e){let i=new Jr,s=new Ct,r=new Ct,a=new De,o=new Rc({depthPacking:Hd}),l=new Ic,c={},h=e.maxTextureSize,u={[Xi]:fn,[fn]:Xi,[Tn]:Tn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let f=this.type;this.render=function(E,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Gi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=f!==xi&&this.type===xi,G=f===xi&&this.type!==xi;for(let K=0,Y=E.length;K<Y;K++){let it=E[K],X=it.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let lt=X.getFrameExtents();if(s.multiply(lt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,X.mapSize.y=r.y)),X.map===null||U===!0||G===!0){let Tt=this.type!==xi?{minFilter:Zn,magFilter:Zn}:{};X.map!==null&&X.map.dispose(),X.map=new Si(s.x,s.y,Tt),X.map.texture.name=it.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let mt=X.getViewportCount();for(let Tt=0;Tt<mt;Tt++){let qt=X.getViewport(Tt);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),B.viewport(a),X.updateMatrices(it,Tt),i=X.getFrustum(),y(A,P,X.camera,it,this.type)}X.isPointLightShadow!==!0&&this.type===xi&&x(X,P),X.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,I)};function x(E,A){let P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,P,p,v,null)}function _(E,A,P,b){let M=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=M.uuid,U=A.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let K=G[U];K===void 0&&(K=M.clone(),G[U]=K,A.addEventListener("dispose",C)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,b===xi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=P}return M}function y(E,A,P,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===xi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let U=t.update(E),G=E.material;if(Array.isArray(G)){let K=U.groups;for(let Y=0,it=K.length;Y<it;Y++){let X=K[Y],lt=G[X.materialIndex];if(lt&&lt.visible){let mt=_(E,lt,b,M);E.onBeforeShadow(n,E,A,P,U,mt,X),n.renderBufferDirect(P,null,U,mt,E,X),E.onAfterShadow(n,E,A,P,U,mt,X)}}}else if(G.visible){let K=_(E,G,b,M);E.onBeforeShadow(n,E,A,P,U,K,null),n.renderBufferDirect(P,null,U,K,E,null),E.onAfterShadow(n,E,A,P,U,K,null)}}let B=E.children;for(let U=0,G=B.length;U<G;U++)y(B[U],A,P,b,M)}function C(E){E.target.removeEventListener("dispose",C);for(let P in c){let b=c[P],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var B1={[Dl]:Ul,[Nl]:Bl,[Fl]:zl,[nr]:Ol,[Ul]:Dl,[Bl]:Nl,[zl]:Fl,[Ol]:nr};function z1(n,t){function e(){let D=!1,ot=new De,W=null,j=new De(0,0,0,0);return{setMask:function(dt){W!==dt&&!D&&(n.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ut,Bt,Le,je){je===!0&&(dt*=Le,ut*=Le,Bt*=Le),ot.set(dt,ut,Bt,Le),j.equals(ot)===!1&&(n.clearColor(dt,ut,Bt,Le),j.copy(ot))},reset:function(){D=!1,W=null,j.set(-1,0,0,0)}}}function i(){let D=!1,ot=!1,W=null,j=null,dt=null;return{setReversed:function(ut){if(ot!==ut){let Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Le=dt;dt=null,this.setClear(Le)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?ct(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(ut){W!==ut&&!D&&(n.depthMask(ut),W=ut)},setFunc:function(ut){if(ot&&(ut=B1[ut]),j!==ut){switch(ut){case Dl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ut}},setLocked:function(ut){D=ut},setClear:function(ut){dt!==ut&&(ot&&(ut=1-ut),n.clearDepth(ut),dt=ut)},reset:function(){D=!1,W=null,j=null,dt=null,ot=!1}}}function s(){let D=!1,ot=null,W=null,j=null,dt=null,ut=null,Bt=null,Le=null,je=null;return{setTest:function(ue){D||(ue?ct(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(ue){ot!==ue&&!D&&(n.stencilMask(ue),ot=ue)},setFunc:function(ue,Hn,hi){(W!==ue||j!==Hn||dt!==hi)&&(n.stencilFunc(ue,Hn,hi),W=ue,j=Hn,dt=hi)},setOp:function(ue,Hn,hi){(ut!==ue||Bt!==Hn||Le!==hi)&&(n.stencilOp(ue,Hn,hi),ut=ue,Bt=Hn,Le=hi)},setLocked:function(ue){D=ue},setClear:function(ue){je!==ue&&(n.clearStencil(ue),je=ue)},reset:function(){D=!1,ot=null,W=null,j=null,dt=null,ut=null,Bt=null,Le=null,je=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,x=null,_=null,y=null,C=null,E=null,A=new $t(0,0,0),P=0,b=!1,M=null,I=null,B=null,U=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,it=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=it>=2);let lt=null,mt={},Tt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),_e=new De().fromArray(Tt),J=new De().fromArray(qt);function st(D,ot,W,j){let dt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<W;Bt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ot+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ut}let bt={};bt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(nr),Kt(!1),Qt(Gh),ct(n.CULL_FACE),O(Gi);function ct(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Lt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ot(D,ot){return u[D]!==ot?(n.bindFramebuffer(D,ot),u[D]=ot,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Yt(D,ot){let W=p,j=!1;if(D){W=d.get(ot),W===void 0&&(W=[],d.set(ot,W));let dt=D.textures;if(W.length!==dt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Bt=dt.length;ut<Bt;ut++)W[ut]=n.COLOR_ATTACHMENT0+ut;W.length=dt.length,j=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,j=!0);j&&n.drawBuffers(W)}function Re(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let ne={[ms]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};ne[gd]=n.MIN,ne[xd]=n.MAX;let Ue={[_d]:n.ZERO,[yd]:n.ONE,[vd]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Rd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,ot,W,j,dt,ut,Bt,Le,je,ue){if(D===Gi){v===!0&&(Lt(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),D!==dd){if(D!==g||ue!==b){if((f!==ms||y!==ms)&&(n.blendEquation(n.FUNC_ADD),f=ms,y=ms),ue)switch(D){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,_=null,C=null,E=null,A.set(0,0,0),P=0,g=D,b=ue}return}dt=dt||ot,ut=ut||W,Bt=Bt||j,(ot!==f||dt!==y)&&(n.blendEquationSeparate(ne[ot],ne[dt]),f=ot,y=dt),(W!==x||j!==_||ut!==C||Bt!==E)&&(n.blendFuncSeparate(Ue[W],Ue[j],Ue[ut],Ue[Bt]),x=W,_=j,C=ut,E=Bt),(Le.equals(A)===!1||je!==P)&&(n.blendColor(Le.r,Le.g,Le.b,je),A.copy(Le),P=je),g=D,b=!1}function Pn(D,ot){D.side===Tn?Lt(n.CULL_FACE):ct(n.CULL_FACE);let W=D.side===fn;ot&&(W=!W),Kt(W),D.blending===Ks&&D.transparent===!1?O(Gi):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let j=D.stencilWrite;o.setTest(j),j&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Qt(D){D!==hd?(ct(n.CULL_FACE),D!==I&&(D===Gh?n.cullFace(n.BACK):D===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),I=D}function It(D){D!==B&&(Y&&n.lineWidth(D),B=D)}function be(D,ot,W){D?(ct(n.POLYGON_OFFSET_FILL),(U!==ot||G!==W)&&(n.polygonOffset(ot,W),U=ot,G=W)):Lt(n.POLYGON_OFFSET_FILL)}function Rt(D){D?ct(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+K-1),lt!==D&&(n.activeTexture(D),lt=D)}function S(D,ot,W){W===void 0&&(lt===null?W=n.TEXTURE0+K-1:W=lt);let j=mt[W];j===void 0&&(j={type:void 0,texture:void 0},mt[W]=j),(j.type!==D||j.texture!==ot)&&(lt!==W&&(n.activeTexture(W),lt=W),n.bindTexture(D,ot||bt[D]),j.type=D,j.texture=ot)}function z(){let D=mt[lt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){_e.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),_e.copy(D))}function _t(D){J.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),J.copy(D))}function te(D,ot){let W=c.get(ot);W===void 0&&(W=new WeakMap,c.set(ot,W));let j=W.get(D);j===void 0&&(j=n.getUniformBlockIndex(ot,D.name),W.set(D,j))}function Ht(D,ot){let j=c.get(ot).get(D);l.get(ot)!==j&&(n.uniformBlockBinding(ot,j,D.__bindingPointIndex),l.set(ot,j))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,mt={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,x=null,_=null,y=null,C=null,E=null,A=new $t(0,0,0),P=0,b=!1,M=null,I=null,B=null,U=null,G=null,_e.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Ot,drawBuffers:Yt,useProgram:Re,setBlending:O,setMaterial:Pn,setFlipSided:Kt,setCullFace:Qt,setLineWidth:It,setPolygonOffset:be,setScissorTest:Rt,activeTexture:T,bindTexture:S,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Pt,updateUBOMapping:te,uniformBlockBinding:Ht,texStorage2D:ie,texStorage3D:et,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Dt,viewport:_t,reset:ye}}function Hu(n,t,e,i){let s=k1(i);switch(e){case nf:return n*t;case rf:return n*t;case of:return n*t*2;case af:return n*t/s.components*s.byteLength;case sh:return n*t/s.components*s.byteLength;case lf:return n*t*2/s.components*s.byteLength;case rh:return n*t*2/s.components*s.byteLength;case sf:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case oh:return n*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oa:case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cf:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k1(n){switch(n){case bi:case Qu:return{byteLength:1,components:1};case qr:case tf:case oo:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case vs:case eh:case yi:return{byteLength:4,components:1};case ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function V1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return p?new OffscreenCanvas(T,S):ca("canvas")}function v(T,S,z){let $=1,Q=Rt(T);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Z=Math.floor($*Q.width),St=Math.floor($*Q.height);u===void 0&&(u=m(Z,St));let ht=S?m(Z,St):u;return ht.width=Z,ht.height=St,ht.getContext("2d").drawImage(T,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+St+")."),ht}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function g(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,S,z,$,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=S;if(S===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),S===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){let St=Q?Aa:se.getTransfer($);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=St===pe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(T,S){let z;return T?S===null||S===vs||S===rr?z=n.DEPTH24_STENCIL8:S===yi?z=n.DEPTH32F_STENCIL8:S===qr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vs||S===rr?z=n.DEPTH_COMPONENT24:S===yi?z=n.DEPTH_COMPONENT32F:S===qr&&(z=n.DEPTH_COMPONENT16),z}function C(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Zn&&T.minFilter!==ii?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function E(T){let S=T.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&h.delete(S)}function A(T){let S=T.target;S.removeEventListener("dispose",A),M(S)}function P(T){let S=i.get(T);if(S.__webglInit===void 0)return;let z=T.source,$=d.get(z);if($){let Q=$[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys($).length===0&&d.delete(z)}i.remove(T)}function b(T){let S=i.get(T);n.deleteTexture(S.__webglTexture);let z=T.source,$=d.get(z);delete $[S.__cacheKey],a.memory.textures--}function M(T){let S=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Q=0;Q<S.__webglFramebuffer[$].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[$][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)n.deleteFramebuffer(S.__webglFramebuffer[$]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=T.textures;for(let $=0,Q=z.length;$<Q;$++){let Z=i.get(z[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(z[$])}i.remove(T)}let I=0;function B(){I=0}function U(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function G(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function K(T,S){let z=i.get(T);if(T.isVideoTexture&&It(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,T,S);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Y(T,S){let z=i.get(T);if(T.version>0&&z.__version!==T.version){J(z,T,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function it(T,S){let z=i.get(T);if(T.version>0&&z.__version!==T.version){J(z,T,S);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function X(T,S){let z=i.get(T);if(T.version>0&&z.__version!==T.version){st(z,T,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let lt={[Hl]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},mt={[Zn]:n.NEAREST,[kd]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},Tt={[Wd]:n.NEVER,[$d]:n.ALWAYS,[Xd]:n.LESS,[uf]:n.LEQUAL,[qd]:n.EQUAL,[Jd]:n.GEQUAL,[Yd]:n.GREATER,[Zd]:n.NOTEQUAL};function qt(T,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ii||S.magFilter===ja||S.magFilter===Po||S.magFilter===ys||S.minFilter===ii||S.minFilter===ja||S.minFilter===Po||S.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,lt[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,lt[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,lt[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,mt[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zn||S.minFilter!==Po&&S.minFilter!==ys||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function _e(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let Z=G(S);if(Z!==T.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[Z].usedTimes++;let St=Q[T.__cacheKey];St!==void 0&&(Q[T.__cacheKey].usedTimes--,St.usedTimes===0&&b(S)),T.__cacheKey=Z,T.__webglTexture=Q[Z].texture}return z}function J(T,S,z){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);let Q=_e(T,S),Z=S.source;e.bindTexture($,T.__webglTexture,n.TEXTURE0+z);let St=i.get(Z);if(Z.version!==St.__version||Q===!0){e.activeTexture(n.TEXTURE0+z);let ht=se.getPrimaries(se.workingColorSpace),gt=S.colorSpace===Vi?null:se.getPrimaries(S.colorSpace),ie=S.colorSpace===Vi||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let et=v(S.image,!1,s.maxTextureSize);et=be(S,et);let xt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),Dt=_(S.internalFormat,xt,Pt,S.colorSpace,S.isVideoTexture);qt($,S);let _t,te=S.mipmaps,Ht=S.isVideoTexture!==!0,ye=St.__version===void 0||Q===!0,D=Z.dataReady,ot=C(S,et);if(S.isDepthTexture)Dt=y(S.format===or,S.type),ye&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Dt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Dt,et.width,et.height,0,xt,Pt,null));else if(S.isDataTexture)if(te.length>0){Ht&&ye&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,te[0].width,te[0].height);for(let W=0,j=te.length;W<j;W++)_t=te[W],Ht?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,_t.width,_t.height,xt,Pt,_t.data):e.texImage2D(n.TEXTURE_2D,W,Dt,_t.width,_t.height,0,xt,Pt,_t.data);S.generateMipmaps=!1}else Ht?(ye&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,et.width,et.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,xt,Pt,et.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,et.width,et.height,0,xt,Pt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,te[0].width,te[0].height,et.depth);for(let W=0,j=te.length;W<j;W++)if(_t=te[W],S.format!==Yn)if(xt!==null)if(Ht){if(D)if(S.layerUpdates.size>0){let dt=Hu(_t.width,_t.height,S.format,S.type);for(let ut of S.layerUpdates){let Bt=_t.data.subarray(ut*dt/_t.data.BYTES_PER_ELEMENT,(ut+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ut,_t.width,_t.height,1,xt,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,et.depth,xt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Dt,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,et.depth,xt,Pt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Dt,_t.width,_t.height,et.depth,0,xt,Pt,_t.data)}else{Ht&&ye&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,te[0].width,te[0].height);for(let W=0,j=te.length;W<j;W++)_t=te[W],S.format!==Yn?xt!==null?Ht?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,_t.width,_t.height,xt,Pt,_t.data):e.texImage2D(n.TEXTURE_2D,W,Dt,_t.width,_t.height,0,xt,Pt,_t.data)}else if(S.isDataArrayTexture)if(Ht){if(ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,et.width,et.height,et.depth),D)if(S.layerUpdates.size>0){let W=Hu(et.width,et.height,S.format,S.type);for(let j of S.layerUpdates){let dt=et.data.subarray(j*W/et.data.BYTES_PER_ELEMENT,(j+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,xt,Pt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(S.isData3DTexture)Ht?(ye&&e.texStorage3D(n.TEXTURE_3D,ot,Dt,et.width,et.height,et.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(S.isFramebufferTexture){if(ye)if(Ht)e.texStorage2D(n.TEXTURE_2D,ot,Dt,et.width,et.height);else{let W=et.width,j=et.height;for(let dt=0;dt<ot;dt++)e.texImage2D(n.TEXTURE_2D,dt,Dt,W,j,0,xt,Pt,null),W>>=1,j>>=1}}else if(te.length>0){if(Ht&&ye){let W=Rt(te[0]);e.texStorage2D(n.TEXTURE_2D,ot,Dt,W.width,W.height)}for(let W=0,j=te.length;W<j;W++)_t=te[W],Ht?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,xt,Pt,_t):e.texImage2D(n.TEXTURE_2D,W,Dt,xt,Pt,_t);S.generateMipmaps=!1}else if(Ht){if(ye){let W=Rt(et);e.texStorage2D(n.TEXTURE_2D,ot,Dt,W.width,W.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Pt,et)}else e.texImage2D(n.TEXTURE_2D,0,Dt,xt,Pt,et);g(S)&&f($),St.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function st(T,S,z){if(S.image.length!==6)return;let $=_e(T,S),Q=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let Z=i.get(Q);if(Q.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+z);let St=se.getPrimaries(se.workingColorSpace),ht=S.colorSpace===Vi?null:se.getPrimaries(S.colorSpace),gt=S.colorSpace===Vi||St===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ie=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let j=0;j<6;j++)!ie&&!et?xt[j]=v(S.image[j],!0,s.maxCubemapSize):xt[j]=et?S.image[j].image:S.image[j],xt[j]=be(S,xt[j]);let Pt=xt[0],Dt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),te=_(S.internalFormat,Dt,_t,S.colorSpace),Ht=S.isVideoTexture!==!0,ye=Z.__version===void 0||$===!0,D=Q.dataReady,ot=C(S,Pt);qt(n.TEXTURE_CUBE_MAP,S);let W;if(ie){Ht&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,te,Pt.width,Pt.height);for(let j=0;j<6;j++){W=xt[j].mipmaps;for(let dt=0;dt<W.length;dt++){let ut=W[dt];S.format!==Yn?Dt!==null?Ht?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,te,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Dt,_t,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,te,ut.width,ut.height,0,Dt,_t,ut.data)}}}else{if(W=S.mipmaps,Ht&&ye){W.length>0&&ot++;let j=Rt(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,te,j.width,j.height)}for(let j=0;j<6;j++)if(et){Ht?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xt[j].width,xt[j].height,Dt,_t,xt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,te,xt[j].width,xt[j].height,0,Dt,_t,xt[j].data);for(let dt=0;dt<W.length;dt++){let Bt=W[dt].image[j].image;Ht?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Bt.width,Bt.height,Dt,_t,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,te,Bt.width,Bt.height,0,Dt,_t,Bt.data)}}else{Ht?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Dt,_t,xt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,te,Dt,_t,xt[j]);for(let dt=0;dt<W.length;dt++){let ut=W[dt];Ht?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Dt,_t,ut.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,te,Dt,_t,ut.image[j])}}}g(S)&&f(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function bt(T,S,z,$,Q,Z){let St=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),gt=_(z.internalFormat,St,ht,z.colorSpace),ie=i.get(S),et=i.get(z);if(et.__renderTarget=S,!ie.__hasExternalTextures){let xt=Math.max(1,S.width>>Z),Pt=Math.max(1,S.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,gt,xt,Pt,S.depth,0,St,ht,null):e.texImage2D(Q,Z,gt,xt,Pt,0,St,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Q,et.__webglTexture,0,Kt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Q,et.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(T,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){let $=S.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=y(S.stencilBuffer,Q),St=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Kt(S);Qt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Z,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,T)}else{let $=S.textures;for(let Q=0;Q<$.length;Q++){let Z=$[Q],St=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),gt=_(Z.internalFormat,St,ht,Z.colorSpace),ie=Kt(S);z&&Qt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,gt,S.width,S.height):Qt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,gt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,gt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let Q=$.__webglTexture,Z=Kt(S);if(S.depthTexture.format===Qs)Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===or)Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ot(T){let S=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=$}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Lt(S.__webglFramebuffer,T)}else if(z){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=n.createRenderbuffer(),ct(S.__webglDepthbuffer[$],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ct(S.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(T,S,z){let $=i.get(T);S!==void 0&&bt($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ot(T)}function Re(T){let S=T.texture,z=i.get(T),$=i.get(S);T.addEventListener("dispose",A);let Q=T.textures,Z=T.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let gt=0;gt<S.mipmaps.length;gt++)z.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else z.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)z.__webglFramebuffer[ht]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(St)for(let ht=0,gt=Q.length;ht<gt;ht++){let ie=i.get(Q[ht]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Qt(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let gt=Q[ht];z.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);let ie=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),xt=_(gt.internalFormat,ie,et,gt.colorSpace,T.isXRRenderTarget===!0),Pt=Kt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,xt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),qt(n.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)bt(z.__webglFramebuffer[ht][gt],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else bt(z.__webglFramebuffer[ht],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,gt=Q.length;ht<gt;ht++){let ie=Q[ht],et=i.get(ie);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),qt(n.TEXTURE_2D,ie),bt(z.__webglFramebuffer,T,ie,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),g(ie)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),qt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)bt(z.__webglFramebuffer[gt],T,S,n.COLOR_ATTACHMENT0,ht,gt);else bt(z.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,ht,0);g(S)&&f(ht),e.unbindTexture()}T.depthBuffer&&Ot(T)}function ne(T){let S=T.textures;for(let z=0,$=S.length;z<$;z++){let Q=S[z];if(g(Q)){let Z=x(T),St=i.get(Q).__webglTexture;e.bindTexture(Z,St),f(Z),e.unbindTexture()}}}let Ue=[],O=[];function Pn(T){if(T.samples>0){if(Qt(T)===!1){let S=T.textures,z=T.width,$=T.height,Q=n.COLOR_BUFFER_BIT,Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(T),ht=S.length>1;if(ht)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let ie=i.get(S[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,Q,n.NEAREST),l===!0&&(Ue.length=0,O.length=0,Ue.push(n.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ue.push(Z),O.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let ie=i.get(S[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Kt(T){return Math.min(s.maxSamples,T.samples)}function Qt(T){let S=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(T){let S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function be(T,S){let z=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==dr&&z!==Vi&&(se.getTransfer(z)===pe?($!==Yn||Q!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=X,this.rebindTextures=Yt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Pn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Qt}function H1(n,t){function e(i,s=Vi){let r,a=se.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qu)return n.BYTE;if(i===tf)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===sf)return n.RGB;if(i===Yn)return n.RGBA;if(i===rf)return n.LUMINANCE;if(i===of)return n.LUMINANCE_ALPHA;if(i===Qs)return n.DEPTH_COMPONENT;if(i===or)return n.DEPTH_STENCIL;if(i===af)return n.RED;if(i===sh)return n.RED_INTEGER;if(i===lf)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Jl||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===Jl)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===uc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oa)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cf||i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Hi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},G1={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Nn({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new Lc,g=e.getContextAttributes(),f=null,x=null,_=[],y=[],C=new Ct,E=null,A=new En;A.viewport=new De;let P=new En;P.viewport=new De;let b=[A,P],M=new Pc,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=_[J];return st===void 0&&(st=new Gr,_[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=_[J];return st===void 0&&(st=new Gr,_[J]=st),st.getGripSpace()},this.getHand=function(J){let st=_[J];return st===void 0&&(st=new Gr,_[J]=st),st.getHandSpace()};function U(J){let st=y.indexOf(J.inputSource);if(st===-1)return;let bt=_[st];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||a),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let J=0;J<_.length;J++){let st=y[J];st!==null&&(y[J]=null,_[J].disconnect(st))}I=null,B=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,x=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Si(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,bt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?or:Qs,bt=g.stencil?rr:vs);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Si(d.textureWidth,d.textureHeight,{format:Yn,type:bi,depthTexture:new xa(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(J){for(let st=0;st<J.removed.length;st++){let bt=J.removed[st],ct=y.indexOf(bt);ct>=0&&(y[ct]=null,_[ct].disconnect(bt))}for(let st=0;st<J.added.length;st++){let bt=J.added[st],ct=y.indexOf(bt);if(ct===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=y.length){y.push(bt),ct=Ot;break}else if(y[Ot]===null){y[Ot]=bt,ct=Ot;break}if(ct===-1)break}let Lt=_[ct];Lt&&Lt.connect(bt)}}let Y=new L,it=new L;function X(J,st,bt){Y.setFromMatrixPosition(st.matrixWorld),it.setFromMatrixPosition(bt.matrixWorld);let ct=Y.distanceTo(it),Lt=st.projectionMatrix.elements,Ot=bt.projectionMatrix.elements,Yt=Lt[14]/(Lt[10]-1),Re=Lt[14]/(Lt[10]+1),ne=(Lt[9]+1)/Lt[5],Ue=(Lt[9]-1)/Lt[5],O=(Lt[8]-1)/Lt[0],Pn=(Ot[8]+1)/Ot[0],Kt=Yt*O,Qt=Yt*Pn,It=ct/(-O+Pn),be=It*-O;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(be),J.translateZ(It),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Lt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Rt=Yt+It,T=Re+It,S=Kt-be,z=Qt+(ct-be),$=ne*Re/T*Rt,Q=Ue*Re/T*Rt;J.projectionMatrix.makePerspective(S,z,$,Q,Rt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function lt(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,bt=J.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),M.near=P.near=A.near=st,M.far=P.far=A.far=bt,(I!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,B=M.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let ct=J.parent,Lt=M.cameras;lt(M,ct);for(let Ot=0;Ot<Lt.length;Ot++)lt(Lt[Ot],ct);Lt.length===2?X(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),mt(J,M,ct)};function mt(J,st,bt){bt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=xc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Tt=null;function qt(J,st){if(h=st.getViewerPose(c||a),m=st,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ct=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ot=0;Ot<bt.length;Ot++){let Yt=bt[Ot],Re=null;if(p!==null)Re=p.getViewport(Yt);else{let Ue=u.getViewSubImage(d,Yt);Re=Ue.viewport,Ot===0&&(t.setRenderTargetTextures(x,Ue.colorTexture,d.ignoreDepthValues?void 0:Ue.depthStencilTexture),t.setRenderTarget(x))}let ne=b[Ot];ne===void 0&&(ne=new En,ne.layers.enable(Ot),ne.viewport=new De,b[Ot]=ne),ne.matrix.fromArray(Yt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Yt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Re.x,Re.y,Re.width,Re.height),Ot===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(ne)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ot=u.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let bt=0;bt<_.length;bt++){let ct=y[bt],Lt=_[bt];ct!==null&&Lt!==void 0&&Lt.update(ct,st,c||a)}Tt&&Tt(J,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let _e=new mf;_e.setAnimationLoop(qt),this.setAnimationLoop=function(J){Tt=J},this.dispose=function(){}}},ds=new si,q1=new me;function Y1(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,pf(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,x,_):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===fn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===fn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=t.get(f),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=_*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let x=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",g));let C=_.program;i.updateUBOMapping(x,C);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),C=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],y=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=P.length;b<M;b++){let I=P[b];if(p(I,E,b,C)===!0){let B=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],G=0;for(let K=0;K<U.length;K++){let Y=U[K],it=v(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,B+G,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,G),G+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,_,y,C){let E=x.value,A=_+"_"+y;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let P=C[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(x){let _=x.uniforms,y=0,C=16;for(let A=0,P=_.length;A<P;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,I=b.length;M<I;M++){let B=b[M],U=Array.isArray(B.value)?B.value:[B.value];for(let G=0,K=U.length;G<K;G++){let Y=U[G],it=v(Y),X=y%C,lt=X%it.boundary,mt=X+lt;y+=lt,mt!==0&&C-mt<it.storage&&(y+=C-mt),B.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=it.storage}}}let E=y%C;return E>0&&(y+=C-E),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var $r=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Wi,this.toneMappingExposure=1;let y=this,C=!1,E=0,A=0,P=null,b=-1,M=null,I=new De,B=new De,U=null,G=new $t(0),K=0,Y=e.width,it=e.height,X=1,lt=null,mt=null,Tt=new De(0,0,Y,it),qt=new De(0,0,Y,it),_e=!1,J=new Jr,st=!1,bt=!1,ct=new me,Lt=new me,Ot=new L,Yt=new De,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Ue(){return P===null?X:1}let O=i;function Pn(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){let N="webgl2";if(O=Pn(N,w),O===null)throw Pn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,Qt,It,be,Rt,T,S,z,$,Q,Z,St,ht,gt,ie,et,xt,Pt,Dt,_t,te,Ht,ye,D;function ot(){Kt=new hg(O),Kt.init(),Ht=new H1(O,Kt),Qt=new sg(O,Kt,t,Ht),It=new z1(O,Kt),Qt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),be=new dg(O),Rt=new T1,T=new V1(O,Kt,It,Rt,Qt,Ht,be),S=new og(y),z=new cg(y),$=new vp(O),ye=new ng(O,$),Q=new ug(O,$,be,ye),Z=new mg(O,Q,$,be),Dt=new pg(O,Qt,T),et=new rg(Rt),St=new E1(y,S,z,Kt,Qt,ye,et),ht=new Y1(y,Rt),gt=new C1,ie=new U1(Kt),Pt=new eg(y,S,z,It,Z,p,l),xt=new O1(y,Z,Qt),D=new Z1(O,be,Qt,It),_t=new ig(O,Kt,be),te=new fg(O,Kt,be),be.programs=St.programs,y.capabilities=Qt,y.extensions=Kt,y.properties=Rt,y.renderLists=gt,y.shadowMap=xt,y.state=It,y.info=be}ot();let W=new Dc(y,O);this.xr=W,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(Y,it,!1))},this.getSize=function(w){return w.set(Y,it)},this.setSize=function(w,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,it=N,e.width=Math.floor(w*X),e.height=Math.floor(N*X),k===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*X,it*X).floor()},this.setDrawingBufferSize=function(w,N,k){Y=w,it=N,X=k,e.width=Math.floor(w*k),e.height=Math.floor(N*k),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,N,k,V){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,N,k,V),It.viewport(I.copy(Tt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(qt)},this.setScissor=function(w,N,k,V){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,N,k,V),It.scissor(B.copy(qt).multiplyScalar(X).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){It.setScissorTest(_e=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,N=!0,k=!0){let V=0;if(w){let F=!1;if(P!==null){let nt=P.texture.format;F=nt===oh||nt===rh||nt===sh}if(F){let nt=P.texture.type,ft=nt===bi||nt===vs||nt===qr||nt===rr||nt===nh||nt===ih,yt=Pt.getClearColor(),vt=Pt.getClearAlpha(),Ut=yt.r,zt=yt.g,Mt=yt.b;ft?(m[0]=Ut,m[1]=zt,m[2]=Mt,m[3]=vt,O.clearBufferuiv(O.COLOR,0,m)):(v[0]=Ut,v[1]=zt,v[2]=Mt,v[3]=vt,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT),k&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),ie.dispose(),Rt.dispose(),S.dispose(),z.dispose(),Z.dispose(),ye.dispose(),D.dispose(),St.dispose(),W.dispose(),W.removeEventListener("sessionstart",Nh),W.removeEventListener("sessionend",Fh),as.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=be.autoReset,N=xt.enabled,k=xt.autoUpdate,V=xt.needsUpdate,F=xt.type;ot(),be.autoReset=w,xt.enabled=N,xt.autoUpdate=k,xt.needsUpdate=V,xt.type=F}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let N=w.target;N.removeEventListener("dispose",Bt),Le(N)}function Le(w){je(w),Rt.remove(w)}function je(w){let N=Rt.get(w).programs;N!==void 0&&(N.forEach(function(k){St.releaseProgram(k)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,k,V,F,nt){N===null&&(N=Re);let ft=F.isMesh&&F.matrixWorld.determinant()<0,yt=ad(w,N,k,V,F);It.setMaterial(V,ft);let vt=k.index,Ut=1;if(V.wireframe===!0){if(vt=Q.getWireframeAttribute(k),vt===void 0)return;Ut=2}let zt=k.drawRange,Mt=k.attributes.position,oe=zt.start*Ut,ve=(zt.start+zt.count)*Ut;nt!==null&&(oe=Math.max(oe,nt.start*Ut),ve=Math.min(ve,(nt.start+nt.count)*Ut)),vt!==null?(oe=Math.max(oe,0),ve=Math.min(ve,vt.count)):Mt!=null&&(oe=Math.max(oe,0),ve=Math.min(ve,Mt.count));let Se=ve-oe;if(Se<0||Se===1/0)return;ye.setup(F,V,yt,k,vt);let hn,ae=_t;if(vt!==null&&(hn=$.get(vt),ae=te,ae.setIndex(hn)),F.isMesh)V.wireframe===!0?(It.setLineWidth(V.wireframeLinewidth*Ue()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(F.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),It.setLineWidth(wt*Ue()),F.isLineSegments?ae.setMode(O.LINES):F.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else F.isPoints?ae.setMode(O.POINTS):F.isSprite&&ae.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ae.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let wt=F._multiDrawStarts,ui=F._multiDrawCounts,le=F._multiDrawCount,Gn=vt?$.get(vt).bytesPerElement:1,Fs=Rt.get(V).currentProgram.getUniforms();for(let bn=0;bn<le;bn++)Fs.setValue(O,"_gl_DrawID",bn),ae.render(wt[bn]/Gn,ui[bn])}else if(F.isInstancedMesh)ae.renderInstances(oe,Se,F.count);else if(k.isInstancedBufferGeometry){let wt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ui=Math.min(k.instanceCount,wt);ae.renderInstances(oe,Se,ui)}else ae.render(oe,Se)};function ue(w,N,k){w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,Io(w,N,k),w.side=Xi,w.needsUpdate=!0,Io(w,N,k),w.side=Tn):Io(w,N,k)}this.compile=function(w,N,k=null){k===null&&(k=w),f=ie.get(k),f.init(N),_.push(f),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let nt=F.material;if(nt)if(Array.isArray(nt))for(let ft=0;ft<nt.length;ft++){let yt=nt[ft];ue(yt,k,F),V.add(yt)}else ue(nt,k,F),V.add(nt)}),_.pop(),f=null,V},this.compileAsync=function(w,N,k=null){let V=this.compile(w,N,k);return new Promise(F=>{function nt(){if(V.forEach(function(ft){Rt.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){F(w);return}setTimeout(nt,10)}Kt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Hn=null;function hi(w){Hn&&Hn(w)}function Nh(){as.stop()}function Fh(){as.start()}let as=new mf;as.setAnimationLoop(hi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(w){Hn=w,W.setAnimationLoop(w),w===null?as.stop():as.start()},W.addEventListener("sessionstart",Nh),W.addEventListener("sessionend",Fh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,P),f=ie.get(w,_.length),f.init(N),_.push(f),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(Lt),bt=this.localClippingEnabled,st=et.init(this.clippingPlanes,bt),g=gt.get(w,x.length),g.init(),x.push(g),W.enabled===!0&&W.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&$a(nt,N,-1/0,y.sortObjects)}$a(w,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(lt,mt),ne=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ne&&Pt.addToRenderList(g,w),this.info.render.frame++,st===!0&&et.beginShadows();let k=f.state.shadowsArray;xt.render(k,w,N),st===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,F=g.transmissive;if(f.setupLights(),N.isArrayCamera){let nt=N.cameras;if(F.length>0)for(let ft=0,yt=nt.length;ft<yt;ft++){let vt=nt[ft];Bh(V,F,w,vt)}ne&&Pt.render(w);for(let ft=0,yt=nt.length;ft<yt;ft++){let vt=nt[ft];Oh(g,w,vt,vt.viewport)}}else F.length>0&&Bh(V,F,w,N),ne&&Pt.render(w),Oh(g,w,N);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,N),ye.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],st===!0&&et.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function $a(w,N,k,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){V&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Lt);let ft=Z.update(w),yt=w.material;yt.visible&&g.push(w,ft,yt,k,Yt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let ft=Z.update(w),yt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Yt.copy(ft.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(Lt)),Array.isArray(yt)){let vt=ft.groups;for(let Ut=0,zt=vt.length;Ut<zt;Ut++){let Mt=vt[Ut],oe=yt[Mt.materialIndex];oe&&oe.visible&&g.push(w,ft,oe,k,Yt.z,Mt)}}else yt.visible&&g.push(w,ft,yt,k,Yt.z,null)}}let nt=w.children;for(let ft=0,yt=nt.length;ft<yt;ft++)$a(nt[ft],N,k,V)}function Oh(w,N,k,V){let F=w.opaque,nt=w.transmissive,ft=w.transparent;f.setupLightsView(k),st===!0&&et.setGlobalState(y.clippingPlanes,k),V&&It.viewport(I.copy(V)),F.length>0&&Ro(F,N,k),nt.length>0&&Ro(nt,N,k),ft.length>0&&Ro(ft,N,k),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Bh(w,N,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Si(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?oo:bi,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let nt=f.state.transmissionRenderTarget[V.id],ft=V.viewport||I;nt.setSize(ft.z,ft.w);let yt=y.getRenderTarget();y.setRenderTarget(nt),y.getClearColor(G),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Pt.render(k);let vt=y.toneMapping;y.toneMapping=Wi;let Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),st===!0&&et.setGlobalState(y.clippingPlanes,V),Ro(w,k,V),T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Mt=0,oe=N.length;Mt<oe;Mt++){let ve=N[Mt],Se=ve.object,hn=ve.geometry,ae=ve.material,wt=ve.group;if(ae.side===Tn&&Se.layers.test(V.layers)){let ui=ae.side;ae.side=fn,ae.needsUpdate=!0,zh(Se,k,V,hn,ae,wt),ae.side=ui,ae.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt))}y.setRenderTarget(yt),y.setClearColor(G,K),Ut!==void 0&&(V.viewport=Ut),y.toneMapping=vt}function Ro(w,N,k){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,nt=w.length;F<nt;F++){let ft=w[F],yt=ft.object,vt=ft.geometry,Ut=V===null?ft.material:V,zt=ft.group;yt.layers.test(k.layers)&&zh(yt,N,k,vt,Ut,zt)}}function zh(w,N,k,V,F,nt){w.onBeforeRender(y,N,k,V,F,nt),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,N,k,V,w,nt),F.transparent===!0&&F.side===Tn&&F.forceSinglePass===!1?(F.side=fn,F.needsUpdate=!0,y.renderBufferDirect(k,N,V,F,w,nt),F.side=Xi,F.needsUpdate=!0,y.renderBufferDirect(k,N,V,F,w,nt),F.side=Tn):y.renderBufferDirect(k,N,V,F,w,nt),w.onAfterRender(y,N,k,V,F,nt)}function Io(w,N,k){N.isScene!==!0&&(N=Re);let V=Rt.get(w),F=f.state.lights,nt=f.state.shadowsArray,ft=F.state.version,yt=St.getParameters(w,F.state,nt,N,k),vt=St.getProgramCacheKey(yt),Ut=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Bt),Ut=new Map,V.programs=Ut);let zt=Ut.get(vt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===ft)return Vh(w,yt),zt}else yt.uniforms=St.getUniforms(w),w.onBeforeCompile(yt,y),zt=St.acquireProgram(yt,vt),Ut.set(vt,zt),V.uniforms=yt.uniforms;let Mt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=et.uniform),Vh(w,yt),V.needsLights=cd(w),V.lightsStateVersion=ft,V.needsLights&&(Mt.ambientLightColor.value=F.state.ambient,Mt.lightProbe.value=F.state.probe,Mt.directionalLights.value=F.state.directional,Mt.directionalLightShadows.value=F.state.directionalShadow,Mt.spotLights.value=F.state.spot,Mt.spotLightShadows.value=F.state.spotShadow,Mt.rectAreaLights.value=F.state.rectArea,Mt.ltc_1.value=F.state.rectAreaLTC1,Mt.ltc_2.value=F.state.rectAreaLTC2,Mt.pointLights.value=F.state.point,Mt.pointLightShadows.value=F.state.pointShadow,Mt.hemisphereLights.value=F.state.hemi,Mt.directionalShadowMap.value=F.state.directionalShadowMap,Mt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Mt.spotShadowMap.value=F.state.spotShadowMap,Mt.spotLightMatrix.value=F.state.spotLightMatrix,Mt.spotLightMap.value=F.state.spotLightMap,Mt.pointShadowMap.value=F.state.pointShadowMap,Mt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function kh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=er.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Vh(w,N){let k=Rt.get(w);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function ad(w,N,k,V,F){N.isScene!==!0&&(N=Re),T.resetTextureUnits();let nt=N.fog,ft=V.isMeshStandardMaterial?N.environment:null,yt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:dr,vt=(V.isMeshStandardMaterial?z:S).get(V.envMap||ft),Ut=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,zt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!k.morphAttributes.position,oe=!!k.morphAttributes.normal,ve=!!k.morphAttributes.color,Se=Wi;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=y.toneMapping);let hn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=hn!==void 0?hn.length:0,wt=Rt.get(V),ui=f.state.lights;if(st===!0&&(bt===!0||w!==M)){let Ln=w===M&&V.id===b;et.setState(V,w,Ln)}let le=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ui.state.version||wt.outputColorSpace!==yt||F.isBatchedMesh&&wt.batching===!1||!F.isBatchedMesh&&wt.batching===!0||F.isBatchedMesh&&wt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&wt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&wt.instancing===!1||!F.isInstancedMesh&&wt.instancing===!0||F.isSkinnedMesh&&wt.skinning===!1||!F.isSkinnedMesh&&wt.skinning===!0||F.isInstancedMesh&&wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&wt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&wt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&wt.instancingMorph===!1&&F.morphTexture!==null||wt.envMap!==vt||V.fog===!0&&wt.fog!==nt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==zt||wt.morphTargets!==Mt||wt.morphNormals!==oe||wt.morphColors!==ve||wt.toneMapping!==Se||wt.morphTargetsCount!==ae)&&(le=!0):(le=!0,wt.__version=V.version);let Gn=wt.currentProgram;le===!0&&(Gn=Io(V,N,F));let Fs=!1,bn=!1,Ur=!1,we=Gn.getUniforms(),ei=wt.uniforms;if(It.useProgram(Gn.program)&&(Fs=!0,bn=!0,Ur=!0),V.id!==b&&(b=V.id,bn=!0),Fs||M!==w){It.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),tp(ct),ep(ct),we.setValue(O,"projectionMatrix",ct)):we.setValue(O,"projectionMatrix",w.projectionMatrix),we.setValue(O,"viewMatrix",w.matrixWorldInverse);let Di=we.map.cameraPosition;Di!==void 0&&Di.setValue(O,Ot.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,bn=!0,Ur=!0)}if(F.isSkinnedMesh){we.setOptional(O,F,"bindMatrix"),we.setOptional(O,F,"bindMatrixInverse");let Ln=F.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),we.setValue(O,"boneTexture",Ln.boneTexture,T))}F.isBatchedMesh&&(we.setOptional(O,F,"batchingTexture"),we.setValue(O,"batchingTexture",F._matricesTexture,T),we.setOptional(O,F,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",F._indirectTexture,T),we.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",F._colorsTexture,T));let Nr=k.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0)&&Dt.update(F,k,Gn),(bn||wt.receiveShadow!==F.receiveShadow)&&(wt.receiveShadow=F.receiveShadow,we.setValue(O,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ei.envMap.value=vt,ei.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ei.envMapIntensity.value=N.environmentIntensity),bn&&(we.setValue(O,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&ld(ei,Ur),nt&&V.fog===!0&&ht.refreshFogUniforms(ei,nt),ht.refreshMaterialUniforms(ei,V,X,it,f.state.transmissionRenderTarget[w.id]),er.upload(O,kh(wt),ei,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(er.upload(O,kh(wt),ei,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(O,"center",F.center),we.setValue(O,"modelViewMatrix",F.modelViewMatrix),we.setValue(O,"normalMatrix",F.normalMatrix),we.setValue(O,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ln=V.uniformsGroups;for(let Di=0,Ui=Ln.length;Di<Ui;Di++){let Hh=Ln[Di];D.update(Hh,Gn),D.bind(Hh,Gn)}}return Gn}function ld(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function cd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,k){Rt.get(w.texture).__webglTexture=N,Rt.get(w.depthTexture).__webglTexture=k;let V=Rt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let k=Rt.get(w);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,k=0){P=w,E=N,A=k;let V=!0,F=null,nt=!1,ft=!1;if(w){let vt=Rt.get(w);if(vt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(vt.__hasExternalTextures)T.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(vt.__boundDepthTexture!==Mt){if(Mt!==null&&Rt.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let zt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?F=zt[N][k]:F=zt[N],nt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?F=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?F=zt[k]:F=zt,I.copy(w.viewport),B.copy(w.scissor),U=w.scissorTest}else I.copy(Tt).multiplyScalar(X).floor(),B.copy(qt).multiplyScalar(X).floor(),U=_e;if(It.bindFramebuffer(O.FRAMEBUFFER,F)&&V&&It.drawBuffers(w,F),It.viewport(I),It.scissor(B),It.setScissorTest(U),nt){let vt=Rt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,k)}else if(ft){let vt=Rt.get(w.texture),Ut=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,k||0,Ut)}b=-1},this.readRenderTargetPixels=function(w,N,k,V,F,nt,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){It.bindFramebuffer(O.FRAMEBUFFER,yt);try{let vt=w.texture,Ut=vt.format,zt=vt.type;if(!Qt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&k>=0&&k<=w.height-F&&O.readPixels(N,k,V,F,Ht.convert(Ut),Ht.convert(zt),nt)}finally{let vt=P!==null?Rt.get(P).__webglFramebuffer:null;It.bindFramebuffer(O.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,N,k,V,F,nt,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){let vt=w.texture,Ut=vt.format,zt=vt.type;if(!Qt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&k>=0&&k<=w.height-F){It.bindFramebuffer(O.FRAMEBUFFER,yt);let Mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Mt),O.bufferData(O.PIXEL_PACK_BUFFER,nt.byteLength,O.STREAM_READ),O.readPixels(N,k,V,F,Ht.convert(Ut),Ht.convert(zt),0);let oe=P!==null?Rt.get(P).__webglFramebuffer:null;It.bindFramebuffer(O.FRAMEBUFFER,oe);let ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qd(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,nt),O.deleteBuffer(Mt),O.deleteSync(ve),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,k=0){w.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-k),F=Math.floor(w.image.width*V),nt=Math.floor(w.image.height*V),ft=N!==null?N.x:0,yt=N!==null?N.y:0;T.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,ft,yt,F,nt),It.unbindTexture()},this.copyTextureToTexture=function(w,N,k=null,V=null,F=0){w.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,k=null);let nt,ft,yt,vt,Ut,zt,Mt,oe,ve,Se=w.isCompressedTexture?w.mipmaps[F]:w.image;k!==null?(nt=k.max.x-k.min.x,ft=k.max.y-k.min.y,yt=k.isBox3?k.max.z-k.min.z:1,vt=k.min.x,Ut=k.min.y,zt=k.isBox3?k.min.z:0):(nt=Se.width,ft=Se.height,yt=Se.depth||1,vt=0,Ut=0,zt=0),V!==null?(Mt=V.x,oe=V.y,ve=V.z):(Mt=0,oe=0,ve=0);let hn=Ht.convert(N.format),ae=Ht.convert(N.type),wt;N.isData3DTexture?(T.setTexture3D(N,0),wt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),wt=O.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ui=O.getParameter(O.UNPACK_ROW_LENGTH),le=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=O.getParameter(O.UNPACK_SKIP_PIXELS),Fs=O.getParameter(O.UNPACK_SKIP_ROWS),bn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);let Ur=w.isDataArrayTexture||w.isData3DTexture,we=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ei=Rt.get(w),Nr=Rt.get(N),Ln=Rt.get(ei.__renderTarget),Di=Rt.get(Nr.__renderTarget);It.bindFramebuffer(O.READ_FRAMEBUFFER,Ln.__webglFramebuffer),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<yt;Ui++)Ur&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,F,zt+Ui),w.isDepthTexture?(we&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,F,ve+Ui),O.blitFramebuffer(vt,Ut,nt,ft,Mt,oe,nt,ft,O.DEPTH_BUFFER_BIT,O.NEAREST)):we?O.copyTexSubImage3D(wt,F,Mt,oe,ve+Ui,vt,Ut,nt,ft):O.copyTexSubImage2D(wt,F,Mt,oe,ve+Ui,vt,Ut,nt,ft);It.bindFramebuffer(O.READ_FRAMEBUFFER,null),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(wt,F,Mt,oe,ve,nt,ft,yt,hn,ae,Se.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,F,Mt,oe,ve,nt,ft,yt,hn,Se.data):O.texSubImage3D(wt,F,Mt,oe,ve,nt,ft,yt,hn,ae,Se):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Mt,oe,nt,ft,hn,ae,Se.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Mt,oe,Se.width,Se.height,hn,Se.data):O.texSubImage2D(O.TEXTURE_2D,F,Mt,oe,nt,ft,hn,ae,Se);O.pixelStorei(O.UNPACK_ROW_LENGTH,ui),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,bn),F===0&&N.generateMipmaps&&O.generateMipmap(wt),It.unbindTexture()},this.copyTextureToTexture3D=function(w,N,k=null,V=null,F=0){return w.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,k,V,F)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,It.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var jr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Kr=class extends Zi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new me,Uc=new Yr,Ko=new ar,Qo=new L,_a=class extends en{constructor(t=new qe,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;Gu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){let g=c.getX(m);Qo.fromBufferAttribute(u,g),Wu(Qo,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p;m<v;m++)Qo.fromBufferAttribute(u,m),Wu(Qo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wu(n,t,e,i,s,r,a){let o=Uc.distanceSqToPoint(n);if(o<e){let l=new L;Uc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends An{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],a=[],o=new L,l=new me;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(tn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(tn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ya=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ta=new L,Al=new lh,Cl=new lh,Rl=new lh,cr=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Al.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),Cl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),Rl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Rl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Al.calc(l),Cl.calc(l),Rl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function J1(n,t){let e=1-n;return e*e*t}function $1(n,t){return 2*(1-n)*n*t}function j1(n,t){return n*n*t}function Wr(n,t,e,i){return J1(n,t)+$1(n,e)+j1(n,i)}function K1(n,t){let e=1-n;return e*e*e*t}function Q1(n,t){let e=1-n;return 3*e*e*n*t}function tx(n,t){return 3*(1-n)*n*n*t}function ex(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return K1(n,t)+Q1(n,e)+tx(n,i)+ex(n,s)}var Fc=class extends Fn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends Fn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends Fn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Fn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Fn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Xu(o,l.x,c.x,h.x,u.x),Xu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:cr,CubicBezierCurve:Fc,CubicBezierCurve3:Oc,EllipseCurve:ya,LineCurve:Bc,LineCurve3:hr,QuadraticBezierCurve:zc,QuadraticBezierCurve3:ur,SplineCurve:kc}),va=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}};var Ma=class n extends qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ss=class n extends qe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,v=[],g=i/2,f=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(p,2));function x(){let y=new L,C=new L,E=0,A=(e-t)/i;for(let P=0;P<=r;P++){let b=[],M=P/r,I=M*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,G=U*l+o,K=Math.sin(G),Y=Math.cos(G);C.x=I*K,C.y=-M*i+g,C.z=I*Y,u.push(C.x,C.y,C.z),y.set(K,A,Y).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-M),b.push(m++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=v[b][P],I=v[b+1][P],B=v[b+1][P+1],U=v[b][P+1];(t>0||b!==0)&&(h.push(M,I,U),E+=3),(e>0||b!==r-1)&&(h.push(I,B,U),E+=3)}c.addGroup(f,E,0),f+=E}function _(y){let C=m,E=new Ct,A=new L,P=0,b=y===!0?t:e,M=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),m++;let I=m;for(let B=0;B<=s;B++){let G=B/s*l+o,K=Math.cos(G),Y=Math.sin(G);A.x=b*Y,A.y=g*M,A.z=b*K,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=K*.5+.5,E.y=Y*.5*M+.5,p.push(E.x,E.y),m++}for(let B=0;B<s;B++){let U=C+B,G=I+B;y===!0?h.push(G,G+1,U):h.push(G+1,G,U),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class n extends Ss{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ba=class n extends qe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new L,m=new Ct;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let f=r+g/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){let g=v*(i+1);for(let f=0;f<i;f++){let x=f+g,_=x,y=x+i+1,C=x+i+2,E=x+1;o.push(_,y,E),o.push(y,C,E)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var eo=class n extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){let x=[],_=f/i,y=0;f===0&&a===0?y=.5/e:f===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(E+y,1-_),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let _=h[f][x+1],y=h[f][x],C=h[f+1][x],E=h[f+1][x+1];(f!==0||a>0)&&p.push(_,y,E),(f!==i-1||l<Math.PI)&&p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class n extends qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let v=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(v,g,x),a.push(g,f,x)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var io=class n extends qe{constructor(t=new ur(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Ct,h=new L,u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(p,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),x(),f()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],C=a.binormals[_];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,P=Math.sin(A),b=-Math.cos(A);l.x=b*y.x+P*C.x,l.y=b*y.y+P*C.y,l.z=b*y.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let C=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),A=(s+1)*_+y,P=(s+1)*(_-1)+y;m.push(C,E,P),m.push(E,A,P)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Vc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var wi=class extends Zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ea(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,o=2*e-i;break;case Jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:a=t,l=2*i-e;break;case Jh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,f=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-p)*g+(1.5+p)*v+.5*m,y=p*g-p*v;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+x*a[c+C]+_*a[l+C]+y*a[u+C];return r}},Gc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=gc;var ws=class extends Jn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=aa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Jn{};Xc.prototype.ValueTypeName="color";var qc=class extends Jn{};qc.prototype.ValueTypeName="number";var Yc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends Jn{InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Jn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=aa;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Jn{};Zc.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},ix=new Jc,$c=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Il=new me,qu=new L,Yu=new L,jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kc=class extends jc{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ch="\\[\\]\\.:\\/",sx=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",rx="[^"+ch.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",hh),ax=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),hx=new RegExp("^"+ox+ax+lx+cx+"$"),ux=["material","materials","bones","map"],Qc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Qc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var Zu=new me,Ea=class{constructor(t,e,i=0,s=1/0){this.ray=new Yr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return th(t,this,i,e),i.sort(Ju),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,i,e);return i.sort(Ju),i}};function Ju(n,t){return n.distance-t.distance}function th(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)th(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var lo=new L;function On(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(t),lo[i]=0,lo.normalize();let c=.5*a/(a+o),h=1-lo.angleTo(n)/l;return Math.sign(lo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ra=class extends Un{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,m=new L,v=.5/s;for(let g=0,f=0;g<h.length;g+=3,f+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[f+0]=On(m,l,"z","y",r,i),d[f+1]=1-On(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[f+0]=1-On(m,l,"z","y",r,i),d[f+1]=1-On(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[f+0]=1-On(m,l,"x","z",r,t),d[f+1]=On(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[f+0]=1-On(m,l,"x","z",r,t),d[f+1]=1-On(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[f+0]=1-On(m,l,"x","y",r,t),d[f+1]=1-On(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[f+0]=On(m,l,"x","y",r,t),d[f+1]=1-On(m,l,"y","x",r,e);break}}};function Mf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new qe,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=vf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][d]);let m=vf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function vf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new dn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nt=n=>document.getElementById(n),Jt=Nt("world"),Zt=Nt("view"),ee=new jr,Me=new Ji(-18.7,18.7,12.1,-12.1,.1,130),So=new $r({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});So.setPixelRatio(1);Jt.prepend(So.domElement);Me.position.set(4,23,65);Me.lookAt(0,9.8,0);ee.add(new so(16774884,11904409,2.1));var Ua=new ro(16773079,2.05);Ua.position.set(-12,24,14);ee.add(Ua);var ai={},vh={},tt=3155509,jt=12880476,q=16773074,_n=2647639;function At(n,t,e,i){let s=new Hi;return n.add(s),s.position.set(t,e,i),s}function H(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=vh[c]??=l?new Ra(s,r,a,1,l):new Un(s,r,a),u=ai[o]??=new wi({color:o,roughness:.58}),d=new Ae(h,u);return n.add(d),d.position.set(t,e,i),d}function Cr(n,t,e){H(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)H(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Ce=[],dx=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],px=[3744546,2104868,8275244,5518379];function mx(n,t){let e=ns[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=At(ee,r,a,1.48),l=At(o,0,0,0),c=ns[t].look??t,h=e?6496412:dx[c%7],u=16775149,d=e?4661333:px[c%4],p=ns[Ce.length],m=[],v=[];for(let _ of[-1,1]){let y=At(l,_*.17,.6,0);m.push(y),H(y,0,-.23,0,.3,.48,.36,e?14101828:3360605),H(y,0,-.49,.04,.32,.2,.46,e?14101828:tt);let C=At(l,_*.41,1.12,0);v.push(C),H(C,0,-.18,0,.22,.46,.32,h,.09),H(C,0,-.46,.04,.23,.24,.27,u,.1)}if(H(l,0,.88,0,.69,.68,.46,h,.1),H(l,0,1.04,.245,.15,.18,.05,e?16766036:q),H(l,0,1.57,0,.91,.78,.77,u,.18),H(l,0,1.93,-.03,1,.35,.87,d,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Ce.length%2===0:c%4===2)&&H(l,0,2.18,-.14,.45,.39,.45,d,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Ce.length%2===1:c%4===3))for(let _ of[-1,1])H(l,_*.43,1.53,0,.2,.84,.66,d,.1);H(l,-.27,1.81,.34,.44,.2,.18,d,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&H(l,0,1.51,-.33,1,.88,.32,d,.15);let g=At(l,0,0,0);if(g.name="expression",e)for(let _ of[-1,1])H(l,_*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=_*.34;e&&(H(l,0,.61,0,.9,.23,.65,7808153),H(l,.5,1.93,-.23,.35,.7,.36,d),H(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&gx(l);let f=document.createElement("button");f.className=p.manager?"tag manager":"tag",f.title=n,f.textContent=n,Jt.append(f);let x={root:o,body:l,legs:m,arms:v,tag:f,name:n,x:r,y:a,i:t,hero:e};x.styleIndex=c,Rf(x,""),Ce.push(x),f.onclick=()=>za(x)}function Rf(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,u,d)=>{let p=new Ae(vh.moonSphere,ai[d]??=new wi({color:d}));p.position.set(o,l,c),p.scale.set(h,u,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,tt),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,q),a(r*.172,1.695,.392,.086,.016,tt)}for(let r of[-1,1])H(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=tt,h=0,u=.402)=>{let d=H(e,r,a,u,o,l,.022,c,.009);d.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,tt,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,tt,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,q,0,.422),t==="smirk"&&i(a,1.66,.179,.046,tt,r*.41,.427),o&&i(a,1.68,.12,.027,tt,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,tt,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,q,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,tt,.12),i(.136,1.438,.12,.04,tt,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function gx(n){let o=(u,d,p,m,v,g,f,x)=>{let _=new Ae(vh.moonSphere??=new eo(1,24,16),ai[x]??=new wi({color:x}));return _.position.set(d,p,m),_.scale.set(v,g,f),u.add(_),_};for(let u of n.children.slice(4))u.name!=="expression"&&(u.visible=!1);for(let u of[-1,1]){let d=n.children[u<0?0:2],p=n.children[u<0?1:3];d.children[0].visible=!1,d.children[1].visible=!1,o(d,0,-.17,0,.104,.25,.104,16771033);let m=At(d,0,0,0);m.name="moonBoot",o(d,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(d,0,-.174,0,.12,.03,.12,q).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(v=>v.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,q),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=At(n,0,.76,0);l.name="moonSkirt";for(let u=0;u<16;u++){let d=At(l,0,0,0);d.rotation.y=u*Math.PI/8,o(d,0,-.15,.315,.11,.235,.067,u%2?3299504:2111881).rotation.x=-.58,o(d,0,-.31,.421,.096,.026,.056,3299504)}let c=At(n,0,0,0);c.name="moonBow";for(let u of[-1,1])o(c,u*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=u*.46,o(c,u*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=u*.31,o(c,u*.108,.939,.226,.058,.15,.037,12851784).rotation.z=u*.48,o(c,u*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=u*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=At(n,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let u of[-1,1]){o(h,u*.426,2.167,-.067,.205,.205,.21,16763442),o(h,u*.45,2.183,.087,.147,.147,.073,16775925),o(h,u*.45,2.183,.122,.12,.12,.065,12851784),o(h,u*.425,2.23,.183,.036,.036,.016,q);let d=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new cr(d.map(([v,g,f])=>new L(v*u,g,f+p*.074)));h.add(new Ae(new io(m,32,p?.022:.083,10,!1),ai[p?q:16763442]))}o(h,u*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=u*.17,o(n,u*.45,1.366,.173,.043,.084,.044,16763442),o(h,u*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-u*.56,o(h,u*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=u*.54,o(h,u*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=u*.32,o(n,u*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var Mh=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],bh=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],at=(...n)=>H(ee,...n),If=[],Is=7830629,he=8465213;Me.far=220;Me.position.set(0,91,120);Me.lookAt(0,1,0);Object.assign(Me,{left:-34,right:34,top:16,bottom:-18});Me.updateProjectionMatrix();Me.updateMatrixWorld();function Rs(n,t,e){let i=new L(n,t,e).project(Me);return[(i.x+1)*50,(1-i.y)*50]}function Bn(n,t,e,i){let[s,r]=Rs(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function Wt(n,t,e,i){If.push([n,t,e/2,i/2])}at(0,-.5,4,68,1,56,jt);for(let n=0;n<48;n++)at(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var Na=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),La=Na>=19||Na<6;at(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){at(n,2.45,-21.65,4.8,4.3,.15,La?3422538:Na>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;at(n+t*.67,.35+e/2,-21.52,.62,e,.1,La?1646647:8625052),La&&at(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}at(n,2.4,-21.3,.09,4.35,.12,q)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])at(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){Wt(n,t,e,i),at(n,.4,t,e,.8,i,8675661),at(n,.85,t,e+.15,.12,i+.15,q);for(let s=-4;s<=4;s+=2)at(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,Is,.19)}for(let[n,t,e]of bh){if(n==="plant"){Cr(ee,t,e),Wt(t,e,1.6,1);continue}if(n==="sofa"){Wt(t,e,7,1.5),at(t,.45,e,7,.85,1.5,Is,.18),at(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])at(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(Wt(t,e,i,r),at(t,s/2,e,i-.4,s,r-.4,9856843),at(t,s,e,i,.19,r,n==="game"?4354916:q,.1),n==="bar"){at(t,.6,e+1.04,i-.6,.78,.09,he);for(let a of[-2.5,2.5])at(t+a,1.6,e,.85,1,.7,tt)}if(n==="desk")for(let a of[-1,1])at(t+a,1.6,e-.3,1.1,.83,.15,tt),at(t+a,1.6,e-.2,.94,.66,.05,7377561),at(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&at(t,1.36,e,.08,.5,r,q),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])at(t+a,.44,e+o*1.9,1,.85,1,Is,.13),Wt(t+a,e+o*1.9,1,1)}for(let[n,t,e]of Mh){let i=add(Jt,"span",n,"zone");Bn(i,t,.15,e+2.2)}for(let[n,t,e]of bh){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])at(t+i,1.36,e+.42,.33,.36,.33,i===0?he:14996933,.08);for(let i of[-2.5,2.5])at(t+i,1.78,e+.38,.65,.1,.08,13545340),at(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;at(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])at(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])at(t+i,1.15,e,.49,.54,1.42,5594951,.13),at(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?he:q,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])at(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?he:q,.04);at(t+.87,1.29,e-.41,.21,.21,.21,q,.1)}}for(let n of[-27,-11,8,27])at(n,3.22,-21,.13,2.9,.13,tt),at(n,1.88,-21,.98,.58,.98,12422231,.14),at(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])at(n,.072,t,2.65,.01,1.15,14010285,0);function Sh(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new Ae(Mf(i),s)),i.forEach(r=>r.dispose())})}Sh(ee);function xx(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new Qr(n);r.colorSpace=rn;let a=new Ae(new bs(68,56),new wi({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,ee.add(a)}xx();function mo(n,t,e,i,s,r,a,o){let l=new Ae(new Un(i,s,r),new ri({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),ee.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;mo(n,2,t,.11,2.52,e,13035496,.32),at(n,3.24,t,.13,.13,e,tt);for(let i of[-.5,0,.5])at(n,2,t+e*i,.12,2.52,.1,tt)}for(let n of[18,23,28])at(n,1.9,-8,.11,2.25,.12,tt);at(23,3,-8,10,.12,.1,tt);mo(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){at(n,.61,t,1.25,1.2,1.25,9132352,.23),Wt(n,t,1.45,1.45);for(let e=-3;e<=3;e++)at(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){at(n,1.45,-20,5.7,2.9,.7,5780774),Wt(n,-20,5.7,.7);for(let t=0;t<3;t++){at(n,t*.87+.24,-19.55,5.7,.13,.68,jt);for(let e=0;e<16;e++)e%6!==0&&at(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[q,he,Is,9661772][(e+t)%4])}}for(let n of[8,14])at(n,.52,5,1.8,.96,1.7,he,.19),at(n,1,4.38,1.8,1.45,.46,he,.19),Wt(n,5,1.8,1.8);at(0,1.35,14,7.7,2.65,.4,6702385);Wt(0,14,7.7,.4);for(let n=-18;n<=18;n++)at(n*.2,1.35,14.23,.11,2.64,.09,9857868);at(0,.69,17,8.2,1.3,2.42,14997695,.11);var _x=add(Jt,"span","ODD.","mark");Bn(_x,0,1.9,14.4);for(let n of[-1,1])at(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)at(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);at(-23,1.35,11,1.16,.66,.81,13533501,.24);at(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])at(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),at(-22.38+n*.14,1.54,11.31,.12,.03,.02,tt);var yx=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},Pf=[];for(let n=-27.5;n<30;n+=5){let t=mo(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new me().makeShear(0,0,0,0,.29,0)),Pf.push(t);for(let e of[-2,0,2])mo(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new me().makeShear(0,0,0,0,.29,0))}function Lf(){let n=yx(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;Ua.color.set([16770238,16774367,16759425,16762249,12176127][t]),Ua.intensity=[1.87,1.95,2.1,1.33,1.03][t],ai[La?3422538:Na>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),Pf.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}Lf();setInterval(Lf,6e4);var yr=At(ee,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;H(yr,t,0,0,4.55,1,.4,q,.12),H(yr,t,-.28,.22,4.48,.14,.06,he);for(let e=-2;e<=2;e++)H(yr,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var Ai=0,vx=Array.from({length:4},()=>mo(-23,2,-18,.14,.18,.14,16777215,.55));function Mx(n){Ai+=n,yr.position.x=-39+Ai%42*3.8,yr.visible=yr.position.x<35,vx.forEach((t,e)=>{let i=(Ai*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var Df=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));at(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of Df)at(n,.48,t,3.4,.8,5,7820096,.16),at(n,.98,t,3.28,.43,4.9,16642520,.18),at(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),at(n,1.27,t-1.5,2.55,.32,1.05,q,.15),at(n,1.24,t+.8,3.42,.25,3,6522493,.12),at(n,1.39,t+1.8,3.43,.09,.25,q),Wt(n,t,3.4,5);at(19,.05,24.5,19,.07,8.4,he);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)at(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){at(n,1.29,22,1.7,2.48,1.2,tt,.14),Wt(n,22,1.7,1.2);for(let t of[.78,1.85])at(n,t,22.63,1,.9,.14,12953461,.4),at(n,t,22.73,.56,.54,.13,tt,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])Cr(ee,n,t),Wt(n,t,1.6,1.5);for(let n of[-5,5])at(n,.56,25,7,1.08,1.85,jt),at(n,1.14,25,7.2,.16,2,q),Wt(n,25,7.2,2);var Uf=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of Uf)Bn(add(Jt,"span",n,"zone"),t,.15,28.2);Mh.push(...Uf);var ze=null,pn=null,Fa=n=>Math.round(n/68),We=At(ee,0,0,0),R=(...n)=>H(We,...n),pt=14918461,re=12142661,Kn=3573386,wh=9940601,bx=5023929,Rr=[...Jt.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),wo=[],Qn=[],Ze=Math.PI*2;function Vt(n,t,e,i=.3,s){let r=add(Jt,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),Rr.push({node:r,x:t,z:e,y:i,zone:Fa(t)})}function $e(n,t,e,i,s){let r=e.clone().sub(t);H(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new L(0,1,0),r.normalize())}function Pe(n,t,e=3){R(n,e*.45,t,.57,e,.57,8409142),R(n,e,t,2.55,2.2,2.48,5339221,.4),R(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),Wt(n,t,1.8,1.8)}function Sx(n,t,e,i){R(n,.075,t,e+.8,.18,i+.8,q),R(n,.18,t,e,.13,i,bx),Wt(n,t,e,i)}function Us(n,t,e,i,s=.55){wo.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;R(t,-.5,3,68,1,56,n<0?11452039:wh),R(t,.03,0,68,.09,5.4,15521453),R(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)R(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])Pe(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])Pe(t-n*29,e);for(let e of[-24,-10,10,24])R(t+e,1.6,-2.8,.16,3.2,.16,tt),R(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),R(t+e,3.86,-2.8,.89,.17,.89,tt)}Vt("\u2190 Fun Park",-30,1,4.8,()=>Je(-1));Vt("Zoo \u2192",30,1,4.8,()=>Je(1));Vt("Office \u2192",-38,1,4.8,()=>Je(0));Vt("\u2190 Office",38,1,4.8,()=>Je(0));var Xt=(...n)=>new L(...n),Ei=At(ee,-84,12,-5);for(let n of[-1,1])$e(We,Xt(-84+n*6,0,-7),Xt(-84,12,-6),.56,Kn),$e(Ei,Xt(0,0,-.6),Xt(n*5,-9,-.6),.24,pt),H(Ei,n*5.85,-8.85,0,2.4,1.67,2.8,he).rotation.z=n*.56,H(Ei,n*6.7,-7.25,0,.18,2.2,.19,jt),H(Ei,n*6.7+.67,-6.5,0,1.38,.83,.11,re);H(Ei,0,-9.64,0,11,1.42,3,8864563);H(Ei,0,-9.24,1.51,11,.22,.12,pt);for(let n=-2;n<=2;n++)H(Ei,n*2,-9.77,1.55,.64,.64,.12,tt,.22),Us("ship",At(Ei,n*2,-8.91,.7),-84+n*2,1.5,.1);Qn.push(n=>Ei.rotation.z=.89*Math.sin(n*.89));Wt(-84,-6,23,7);Vt("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])Pe(n,-17,2.2);var Oa=n=>Xt(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=Oa(n*Ze/100),e=Oa((n+1)*Ze/100);$e(We,t,e,.45,re),n%5===0&&($e(We,Xt(t.x,0,t.z),t,.32,Kn),Wt(t.x,t.z,.65,.65))}Wt(-52,-8,22,11);R(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=At(ee,0,0,0);H(t,0,.65,0,1.82,.96,1.88,n%2?pt:re),H(t,0,1.12,-.63,1.82,.67,.34,q),Qn.push(e=>{let i=1.6+e*.48-n*.265,s=Oa(i);t.position.copy(s),t.lookAt(Oa(i+.03))}),(n%2===0||n===3)&&Us("coaster",t,-51+n*2,1.5,1.27)}Vt("Roller coaster",-51,2);for(let n of[-58,-52,-46])Pe(n,-9,2),Pe(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){R(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)R(t+e+i,.97,-21,.42,.42,.45,[q,re,pt][(n+i+3)%3])}}R(-83,.01,16,23,.16,19,14267273);Sx(-83,16,18,13);for(let n of[-88,-83,-78])R(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=At(ee,0,0,0);for(let e of[-1,1])H(t,e*.91,0,0,.53,.05,.12,13102830);Qn.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),Us("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])R(n,1.62,25,.19,3.2,.19,q),R(n,3.19,25,4,.45,3.6,re),R(n,3.56,25,2.6,.37,2.2,q),R(n,3.9,25,1.35,.34,1.2,re),R(n+2,.36,25,1.7,.45,3.6,q),R(n+2,.9,23.61,1.7,.32,1.75,Kn).rotation.x=.74,R(n+2,.63,25.5,1.55,.12,2.3,Kn),Wt(n+1,25,3,3);Vt("Swimming Pool",-84,23);R(-53,.17,15,20,.34,14,7572625);Wt(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])R(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?re:q);for(let n=0;n<5;n++){let t=At(ee,0,0,0),e=[re,Kn,pt,he,_n][n];H(t,0,.24,0,3.48,.53,2.64,tt,.24),H(t,0,.66,0,3.12,.69,2.38,e,.28),H(t,0,1,-.8,1.73,.87,.38,q),H(t,0,1.16,.75,1,.18,.39,tt),Qn.push(i=>{let s=i*.48+n*Ze/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),Us("cars",t,-60+n*3,6,1)}Vt("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])Pe(n,24);for(let n of[46,56,68,78,90]){Pe(n,-19,3.4),Pe(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){R(n,.71,t,5,1.2,1.14,9526072),R(n,1.45,t-.61,5,.92,.25,8474935),Wt(n,t,5,1.2);for(let e of[-1.4,1.4])wo.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){Wt(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);R(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])R(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])Pe(n+r*e*.42,t-4,3),Cr(We,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;R(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),R(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])Pe(n,t,2.35);for(let n=0;n<9;n++)R(84,.28,13+n,3,.32,.94,jt);for(let n of[82.5,85.5])R(n,1,17,.16,.15,9,q);function Eh(n,t,e,i){Wt(n,t,5,3),R(n,.62,t,5,1.25,2.8,jt);for(let s of[-2,2])R(n+s,2,t,.18,3,.18,q);for(let s=-3;s<=3;s++)R(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:q).rotation.x=.18;for(let s=-2;s<=2;s++)R(n+s*.66,1.6,t,.52,.69,.48,s%2?pt:q);Vt(e,n,t+1.6)}Eh(54,14,"Pet caf\xE9",Kn);Eh(-62,26,"Popcorn",re);Eh(-42,20,"Gelato",Kn);R(-51,.32,-.7,10,.62,1.65,jt);for(let n of[-1,1])R(-92+n*.74,.68,10,.11,1.3,.14,q);for(let n=0;n<16;n++)R(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function Vn(n,t,e,i,s){let r=At(ee,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let u=(...x)=>H(r,...x),d=[],p=e==="zebra",m=e==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let _ of[-1,1])u(x*.54,h,_*.78,.2,1.5,.06,tt).rotation.z=x*.1;u(0,h,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let _ of[-1,1]){let y=At(r,x*.97,h,_*.48);d.push([y,x*_]),H(y,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let v=a?h+4:h+1;if(a){u(1.04,h+2,0,.91,4,.93,i);for(let x=0;x<5;x++)u(1.04,h+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])u(x*.78,h,.8,.52,.68,.08,9851682)}u(1.32,v,0,1.73,1.54,1.68,i,.16),u(2.1,v-.32,.14,.8,.68,1.19,c?i:q);for(let x of[-1,1])u(1.69,v+.16,x*.851,.21,.24,.07,tt),u(1.02,v+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&u(1.4,v+1,x*.4,.16,.65,.17,8799526);let g;c?g=u(2.4,v-1.12,0,.49,2.33,.65,i,.14):u(2.54,v-.18,0,.16,.23,.34,tt);let f=u(-1.69,h+.45,0,.32,1.72,.33,i);f.rotation.z=.65,Qn.push(x=>{let _=x*.21+n,y=Math.cos(_),C=Math.abs(y);if(r.position.x=n+Math.sin(_)*1.68,r.position.z=t+.7*Math.cos(_),r.position.y=.18+C*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(_),1.68*y),l){let E=x*.027,A=Math.cos(E);r.position.set(96*Math.sin(E),.14,1.07*Math.sin(6*E)),r.position.y=ts(r.position.x,r.position.z)+.06,r.rotation.y=A>0?0:Math.PI,C=Math.abs(A)}f.rotation.x=.62*Math.sin(x*3+n),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[E,A]of d)E.rotation.z=A*C*.29*Math.sin(x*3+n)})}Vn(49,-10,"giraffe",14984774,.65);Vn(55,-10,"giraffe",16039012,.48);Vn(76,-11,"elephant",8885395,.74);Vn(82,-9,"zebra",q,.57);Vn(0,0,"dog",12287046,.155);Vn(55,19,"cat",15575632,.15);Vn(59,17,"rabbit",q,.108);for(let n=0;n<7;n++){let t=At(ee,0,.18,0),e=n<3,i=e?15044227:q,s=e?1.4:.41;if(H(t,0,s*.46,0,.78,.4,.47,i),H(t,.28,s*.71,0,.14,s*.6,.16,i),H(t,.29,s,0,.34,.31,.34,i),H(t,.54,s,0,.25,.12,.21,e?tt:pt),e)for(let r of[-1,1])H(t,r*.14,.29,0,.05,.58,.05,re);Qn.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}Vn(57,-13,"zebra",q,.41);Vn(78,-8,"elephant",10398381,.39);Vn(51,20,"rabbit",13152412,.14);Vn(58,20,"cat",6840664,.16);Vn(51,-8,"giraffe",16039522,.36);Vt("Giraffes",52,-5);Vt("Savanna",78,-5);Vt("Flamingo pond",84,23);function wx(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function Qi(n){return 45+wx(n)}function Li(n){return Qi(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=Qi(t);R(t,.095,e,.51,.16,12.5,4751237),R(t,.187,e-.45,.52,.025,8.5,4224638),R(t,.21,e-6.34,.52,.44,.46,12424808),R(t,.095,e-7.65,.52,.17,2.28,14928545),R(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])R(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;R(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&Wt(n,Li(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=Li(n);R(n,.18,(t+29)/2,2.4,.12,t-29,14599067),R(n,.37,t+1,4.3,.49,3.36,jt);for(let e of[-1.75,1.75])R(n+e,.93,t+2.35,.33,1.47,.33,tt),R(n+e,1.69,t+2.35,.38,.19,.38,q)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=Li(n)-.48;R(n,1.55,t,.16,3,.16,tt),R(n,3.07,t,.64,.79,.64,16766871,.16),R(n,3.53,t,.9,.19,.9,tt),Wt(n,t,.2,.2)}for(let n=0;n<5;n++){let t=At(ee,0,0,0);H(t,0,.51,0,7.4,.72,1.92,9519404),H(t,0,.9,0,7.55,.14,1.97,pt);for(let e of[-1,1])H(t,e*4,.89,0,1.44,.45,1.6,jt).rotation.z=.41*e,H(t,e*2.4,1.84,-.66,.12,2,.12,q);H(t,0,2.99,-.68,5.75,.2,1.45,n?re:Kn);for(let e of[-1,1])H(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;Qn.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=Qi(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((Qi(s+.1)-Qi(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])Us("boat",At(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,Li([-76,-34,0,73,116][n])-1.7,.21)}Vt("Chao Phraya",0,39);Vt("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function Ex(n,t,e){let i=e?19:19.35;if(R(n,.56,t,6.5,1.12,4.4,14010805),Wt(n,t,6.5,4.4),e){R(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,u=(o-3.5)*.56,d=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=R(n+u*Math.cos(h)+d*Math.sin(h),r,t+d*Math.cos(h)-u*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&R(m.position.x,r-.29,m.position.z,.69,.08,.68,q,0)}}R(n,18.68,t,4.52,.46,4.49,13226956),R(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}Ex(19,71,!0);Vt("King Power Mahanakhon",19,74,1.5);R(0,-.6,51,204,1.18,48,9611126);R(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&Pe(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&Pe(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;R(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)R(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)R(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),R(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,q);Vt("ICONSIAM",-14,71);for(let n of[-35,-33]){$e(We,Xt(n,.2,34),Xt(n,.2,56),.75,jt),$e(We,Xt(n,0,54),Xt(-34,15,54),.47,q);for(let t=0;t<8;t++)$e(We,Xt(-34,15-t*.5,54),Xt(n,.55,35+2*t),.092,pt)}Vt("Rama VIII Bridge",-34,56);function ph(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=R(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,R(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])R(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}R(n,i+1.25*e,t,.21*e,3*e,.21*e,pt)}R(0,.28,68,22,.66,9,q);ph(0,67,1.12);for(let n of[-1,1])ph(n*5.7,68,.6),ph(n*9,68,.38);Vt("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);R(136,-.55,25,68,1.1,100,11241584);R(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)R(136,.085,n,3.8,.05,.52,q);for(let n=103;n<170;n+=2){for(let t of[-1,1])R(n,.11,t*3.84,2,.21,.35,n%4===1?re:q),R(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&R(n,.07,0,2,.04,.12,16761684)}function wr(n,t,e){R(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])R(n,t+i*.5,e,.43,.13,.4,pt);R(n,t-.76,e,.11,.45,.11,pt)}function vn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),u=c.width,d=c.height;h.fillStyle=o,h.fillRect(0,0,u,d),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,u-12,d-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((v,g)=>{h.font="bold "+Math.min(d/a.length*.77,u*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(v,u/2,d*(g+.54)/a.length,u*.92)});let p=new Qr(c);p.colorSpace=rn;let m=new Ae(new bs(s,r),new ri({map:p,side:Tn}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var Tx=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of Tx.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];R(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),Wt(a,-16,9,10);for(let u=6.4;u<o-.6;u+=3.25){for(let d of[-2.7,0,2.7])if(R(a+d,u,-12.91,2.18,2.4,.22,4470838),R(a+d,u,-12.75,1.9,2,.1,n+d>3?16763508:4677736),R(a+d,u,-12.61,.11,2.2,.15,q),d&&n%2===0)for(let p of[-1,1])R(a+d+p*.95,u,-12.57,.43,2.22,.22,l);R(a,u-1.19,-12.48,9,.22,1.5,q);for(let d=-4;d<=4;d++)R(a+d,u-.7,-11.8,.08,.96,.1,tt);R(a,u-.24,-11.8,8.6,.09,.1,tt)}R(a,o,-17,9.05,.38,8.6,q);for(let u of[-3,-1,1,3]){R(a+u,2,-12.85,1.91,3.9,.43,u===1?tt:16757585),R(a+u,3.76,-11.4,2.04,.25,2.7,u===1||u===-3?l:q).rotation.x=.26;for(let d=0;d<3;d++)R(a+u,.65+d*.62,-12.52,1.89,.12,.3,jt)}for(let u of[-4,4])R(a+u,2,-10.32,.36,4,.41,q);vn(ee,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;R(c,h,-10.56,1.65,6,.42,l),vn(ee,c,h,-9.26,1.7,6,[...i],s,r);for(let u of[-3,3])wr(a+u,3,-9.7)}for(let n of[106,125,147,167])if(R(n,3.4,-6,.23,6.8,.25,tt),R(n,6.75,-5,.22,.17,2.3,tt),R(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>Xt(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);$e(We,i(e/8),i((e+1)/8),.055,tt)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;Wt(t,e,3.8,1.6),R(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])R(t+i*1.37,.42,e+.73,.83,.83,.24,tt,.32),R(t+i*1.37,.42,e+.88,.46,.46,.08,q,.17),R(t+i*1.74,2,e,.09,2.8,.09,tt);R(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),R(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)R(t+i*.61,1.61,e,.53,.36,.74,q,.12),R(t+i*.61,1.84,e,.42,.18,.5,i%2?pt:re,.08);vn(ee,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){R(n,1,t,3,.25,2,12698555),R(n,.5,t,.22,1,.22,tt);for(let e of[-1,1])R(n+e*2,.44,t,.88,.84,.85,12922920),R(n+e*.7,1.23,t,.65,.24,.62,q,.1);Wt(n,t,4.8,2)}for(let n of[108,122,150,164]){Pe(n,21,3),Pe(n,8,2);for(let t of[-1,1])R(n+t*3.4,2,14,.25,4,.25,jt);for(let t=-3;t<=3;t++)R(n+t,4,14,1,.4,4,t%2?q:re);R(n,.7,15,7,1.4,2,jt),Wt(n,14,7,4);for(let t=-3;t<=3;t++)R(n+t*.8,1.64,15,.67,.56,.71,[re,pt,wh][t+3>>1]||q,.2)}for(let n of[129,143])R(n,4,18,.94,8,1,re),R(n,.6,18,1.8,1.2,1.8,q),Wt(n,18,1.5,1.5);for(let n=0;n<3;n++){R(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),R(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,pt);for(let t of[-1,1])R(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}vn(ee,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)$e(We,Xt(n,5.7+Math.cos(n*.21),24),Xt(n+4,5.7+Math.cos((n+4)*.21),24),.065,tt);for(let n=108;n<=164;n+=4)wr(n,5+Math.cos(n*.21),24);var mr=new Map;function Ax(n,t){let e=n+":"+t;if(mr.has(e))return mr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new va,h=d=>Xt(d[0],0,d[1]),u=h(l[0]);for(let d=1;d<l.length-1;d++){let p=h(l[d-1]),m=h(l[d]),v=h(l[d+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(v)*.42),f=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(v,g/m.distanceTo(v));c.add(new hr(u,f)),c.add(new ur(f,m,x)),u=x}return c.add(new hr(u,h(l.at(-1)))),c.getLength(),mr.size>8&&mr.delete(mr.keys().next().value),mr.set(e,c),c}function Nf(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=Ax(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,u=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let d=ts(o.x+h,o.z+u),p=ts(o.x-h,o.z-u);n.position.set(o.x,Math.max(ts(o.x,o.z),(d+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(d-p,4),"YXZ")}var Ia=14477284,Cx=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,u,d){let p=new Ae(new Ss(h,h,u,16),ai[d]??=new wi({color:d}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=At(ee,0,0,0),e=At(t,0,0,0),i=[Cx,1472088,12398904][n],s=(...o)=>H(t,...o),r=(o,l,c=.09,h=Ia)=>$e(t,Xt(...o),Xt(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,Ia),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,Ia),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[re,q,pt][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,tt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,pt);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,tt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,Ia);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;H(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,pt)}for(let o=0;o<3;o++)H(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[re,q,pt][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),vn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),Qn.push(o=>{Nf(t,o,n),e.scale.z=ln.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),Us("tuk",At(t,-1.48,1.59,.42),115+n*20,5,.04)}Vt("Tuk-tuk",136,4);var uo=At(ee,0,0,0);{let n=At(uo,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(d,p,m,v,g,f,x,_,y=.12)=>H(d,p,m,v,g,f,x,_,y);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=At(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,tt),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let d of[-1,1]){r(a,.56,.58,1.71*d,1.17,1.22,.23,q,.11),r(a,.74,.57,1.85*d,.63,.83,.12,tt),r(a,.89,.79,1.93*d,.21,.23,.06,16777215),r(a,.4,1.29,1.69*d,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,d,.44,.27,.4,_n),r(a,-.62,-.3,d*1.73,.61,.29,.12,16749925);for(let v=0;v<4;v++)r(a,.67+v*.67,-.91,d*1.47,.33,.43,.25,q,.05);let p=At(n,-.7,-.47,d*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let v=-1;v<=1;v++)r(p,1.48,-3.12,v*.4,.52,.44,.31,i);let m=At(n,1.94,.14,d*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let v=0;v<2;v++)r(m,1.46,-.8,.31*v-.15,.34,.33,.22,i);for(let v=0;v<3;v++)r(n,-1.72+v*.84,.81,d*1.56,.49,.59,.1,e)}for(let d=0;d<3;d++)r(a,-1.25+d*.77,1.57,0,.76,.79,.6,d===1?pt:s).rotation.z=.78;let c=At(n,-2,.16,0);for(let d=0;d<6;d++){let p=2.4-d*.37,m=-.46*d+.088*d*d;r(c,-d*.88,m,0,1.2,p,p,t),r(c,-d*.88,m+p*.5,0,.71,.71,.54,d%2?s:pt).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,pt),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let d of[-1,1])r(n,-.74,1.46,d*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,d*1.78,.56,.56,.15,pt).rotation.z=.785,Us("dino",At(n,-.69+d*.91,1.57,d*.42),136+d*2,0,0);Vt("Dino Express",136,0);let h=Rr.at(-1),u=[];for(let d=0;d<3;d++){let p=At(ee,0,0,0),m=new ri({color:[16762419,16729723,5764863][d]});for(let v=0;v<24;v++){let g=r(p,0,0,0,.145,.44,.15,q,0);g.material=m,g.rotation.z=v*Ze/24}u.push(p)}Qn.push(d=>{Nf(uo,d*.54+23,4);let p=d*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((_,y)=>{let C=y?1:-1;_.rotation.z=C*.38*m,_.position.y=-.47+.46*Math.max(0,C*Math.cos(p)),l[y].rotation.z=-C*.27*m});let{x:v,y:g,z:f}=uo.position;h.x=v,h.y=g-.73,h.z=f+1.1,window.positionRide?.(h);let x=ln.filter(_=>_.kind==="dino"&&_.owner?.action==="dino");u.forEach((_,y)=>{if(_.visible=x.length>0,!_.visible)return;let C=(d/1.95+y/3)%1;x[y%x.length].ride.g.getWorldPosition(_.position),_.position.y+=3.4+Math.min(1,C*4)*2.85,_.position.x+=(y-1)*2.38*Math.min(1,C*4);let A=Math.max(0,(C-.25)/.75);_.scale.setScalar(1-A*A),_.children.forEach((P,b)=>{P.visible=A>0||b===0;let M=(b%2?2.55:1.65)*Math.sqrt(A);P.position.set(-Math.sin(P.rotation.z)*M,Math.cos(P.rotation.z)*M-1.55*A*A,0)})})})}function Ff(n){let t=Jt.getBoundingClientRect(),e=new Ea;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},Me),e.intersectObject(uo,!0).length>0}var Eo=[-34,34,102],xr=(n,t)=>Math.max(0,1-(n/t)**2);function ts(n,t){if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*xr(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*xr(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*xr(n+169.5,5.5);for(let e of[-102,...Eo])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*xr(n-e,5.5);return .09}function es(n,t,e,i,s){let r=(o,l,c)=>e?Xt(n+c,l,t+o):Xt(n+o,l,t+c),a=o=>e?.14+1.95*xr(o,i):.17+.97*xr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);R(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let u of[.18,1])$e(We,r(o,a(o)+u,h),r(o+.5,a(o+.5)+u,h),u===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(R(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),R(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,pt))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);R(c.x,c.y+1.1,c.z,.28,2.3,.28,s),R(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),R(c.x,c.y+2.83,c.z,.81,.16,.81,s),R(c.x,c.y+3,c.z,.24,.21,.24,pt)}}for(let n of Eo){R(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])R(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);R(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(R(i,.205,e,.74,.045,.63,7574618,.17),R(i,.29,e,.32,.13,.32,t%8?q:16755637,.06))}es(n,0,!1,5.5,n===102?he:n>0?2712146:8930865),es(n,31.5,!1,5.5,7491898)}es(135,45,!0,12,10628134);R(136,.013,31.5,67,.065,5,15451793);R(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)R(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){Wt(n,e,5.5,3),R(n,.72,e,5.4,1.44,2.6,jt);for(let i of[-1,1])R(n+i*2.42,2,e,.18,4,.18,tt);for(let i=-3;i<=3;i++){R(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:q).rotation.x=.17,R(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:q);for(let s of[-1,1])R(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,q][(n+i+s)%4],.14)}wr(n-2,2.52,e+1.45),e===60&&vn(ee,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){Pe(n+4,72,2.5),Pe(n+3,55,2.4),R(n,1,68,4,.22,2,q),R(n,.52,68,.3,1,.3,tt),Wt(n,68,4,2);for(let t of[-1,1])R(n+t*1.1,.43,69.6,1,.8,1,re),wo.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>Xt(i,5.8+Math.cos(i*.31),66);$e(We,e(t),e(t+5),.063,tt),wr(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=Qi(t)+Math.sin(n*2.7)*3.6;R(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)R(t+.29*Math.cos(i*Ze/5),.41,e+.28*Math.sin(i*Ze/5),.34,.26,.32,n%2?15762294:15974228,.1);R(t,.67,e,.15,.38,.15,16773289),R(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;R(e,.7,35,4,.48,1.3,jt),R(e,1.26,34.46,4,.84,.17,9195831),Wt(e,35,4,1.4)}for(let n of[127,143]){Pe(n,70,3);for(let t=0;t<5;t++)Cr(We,n+1.2*t-2.4,72)}vn(ee,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])R(135+n*4.5,2.4,62,.19,4.8,.19,re);Vt("Night Market \u2193",135,27,.45,()=>Je(4));Vt("\u2191 Chinatown",135,53,.5,()=>Je(3));R(-136,-.52,25,68,1,100,13284249);R(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[he,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;Wt(e,i,r,8),R(e,a/2,i,r,a,8,s);for(let o of[-1,1])R(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),R(e+o*r*.31,.53,i+4.5,r*.29,.73,1,q),R(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:pt),R(e+o*r*.31,2.93,i+4.57,.87,.91,.72,q,.2),R(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,pt);R(e,2,i+4.1,2.35,4,.28,tt),R(e,2,i+4.3,.12,4,.1,pt);for(let o=-4;o<=4;o++)R(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:q).rotation.x=.2;R(e,a,i,r+.38,.29,8.35,n===8?pt:q);for(let o=-3;o<=3;o++)R(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)R(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,Is,.14);R(e+o*1.36,2.17,i+4.33,.15,4.34,.15,q)}if(n===8)for(let o=-2;o<=2;o++)R(e+o*.85,a+.84,i,1,.66,1,pt).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=vn(ee,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}Vt(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),Rr.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])Pe(n,6),R(n,.54,9,5,.95,1.19,jt),Wt(n,9,5,1.2),wo.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)R(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;R(-102,.04,2,5,.13,49,4685699);es(-102,0,!1,5.5,he);Vt("Shopping \u2190",-98,0,4,()=>Je(5));Vt("Fun Park \u2192",-106,0,4,()=>Je(-1));R(-136,.02,45,68,.08,30,wh);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&Pe(n,35,2.6);Wt(-136,39,20,1);R(-136,2.8,39,20,5.6,1,jt);R(-136,2.9,39.6,19,5,.3,q);for(let n=-6;n<=6;n++)R(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[he,pt,Kn][(n+6)%3]).rotation.z=Math.sin(n)*.23;Vt("Appreciation Wall",-136,40,5.3,()=>window.club.wall());Vt("Wall \u2193",-136,26,.3,()=>mn(-136,-23,58));Vt("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var bf=-169.5;function Rx(){function i(a,o,l,c){R(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])R(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){R(a,1.26,o,.18,2.52,.18,tt),R(a,2.64,o,.64,.87,.64,16768390,.09),R(a,3.14,o,.89,.17,.89,he),R(a,3.3,o,.28,.22,.28,pt)}function r(a,o,l,c){R(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])R(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)R(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){R(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;R(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){R(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){R(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let u=-3;u<=3;u++)R(l+h*6+u,.69,-35+.5*Math.sin(u),.76,.38,.78,[16767382,16752261,q][(u+3)%3],.11)}for(let h=-2;h<=2;h++)R(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else R(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let u=l+h*3.3;c||R(u,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(Pe(u,-41,2.6+.64*Math.sin(u)),Pe(u,-30,2.35+.5*Math.cos(u))),!c&&h%3===0&&(R(u,.22,-34,1.2,.12,1,8431210,.12),R(u,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)R(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...Eo,-102])r(a,-33,22,5.65),es(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),es(-102,31.5,!1,5.5,he),r(bf,17,122,5.4),es(bf,25.5,!1,5.5,3495003),R(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])R(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)R(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;R(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])R(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])R(a,.073,13,3.6,.08,26,15255965),R(a,.08,28.5,3.6,.08,7,15255965);R(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=R(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])R(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){R(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])R(a+o*1.7,.16,21.5,.17,.23,6,pt)}for(let a of[-308,-222])R(a,.09,30,4,.12,7,15255965);Vt("\u2190 Playground",-162,25.5,2.6,()=>mn(-186,-12,57)),Vt("Riverwalk \u2192",-114,31.5,2.6,()=>mn(-80,-18,74)),Vt("\u2190 Shops",-92,31.5,2.6,()=>mn(-128,-14,72)),Vt("Shopping \u2192",-181,25.5,2.6,()=>Je(5))}Rx();{let l=function(c,h,u,d,p,m){c(0,-.6,98,76,1.18,46,8885871),c(0,.01,96,70,.1,39,13287857);for(let _=0;_<35;_++)c(-34+_*2,.06,96,1.94,.06,39,14274497,0);c(0,.093,104,75,.085,6.2,3490132);for(let _=-36;_<37;_+=4)Math.abs(_)>4&&c(_,.15,104,2,.03,.13,16773847,0);for(let _ of r){c(0,.17,104+_*3.12,75,.18,.22,16773847),c(_*36,.045,96,.7,.25,40,3490132);for(let y=-3;y<=3;y++)c(y*.72,.16,104+_*1.46,.43,.04,2.67,16773847,0)}function v(_,y,C){h(_,y,1.1,1.1),c(_,.27,y,2.2,.47,2.2,8544332),c(_,.53,y,2,.13,2,_n),c(_,C*.49,y,.48,C,.48,6504247);for(let E=0;E<7;E++){let A=E*2.4,P=E===6?0:1.41,b=_+P*Math.cos(A),M=y+P*Math.sin(A),I=C+(E===6?1.48:.49*Math.sin(E*4));d([_,C*.52,y],[b,I,M],.21,7424310),c(b,I,M,2.17,1.56,2.04,[16757438,15696797,16765902][E%3],.42),c(_+2.1*Math.cos(A),.158,y+2*Math.sin(A),.22,.045,.15,16760010)}}for(let _ of r){for(let y of[80,90,99,111,117])v(34*_,y,3.9);for(let y of[84,96,113])v(8.5*_,y,3.3);for(let y of[66,70])v(13.5+_*4,y,3.2)}let g=92;c(0,.21,g,13,.23,12,10392713),c(0,.36,g,11.8,.17,11.3,15260612);let f=[[.4,5.1],[3.3,3.54],[6.3,2.37],[9.7,1.8],[11.4,1.53],[14.3,1.15],[17,.83],[19.6,.57],[21.8,.42]];for(let _=1;_<f.length;_++){let[y,C]=f[_-1],[E,A]=f[_],P=_===5||_===7?16773847:15222305;for(let b of r)for(let M of r){d([b*C,y,g+M*C],[b*A,E,g+M*A],_<4?.47:.28,P);for(let I of[0,1]){let B=(U,G,K)=>I?[b*G,K,g+U*G]:[U*G,K,g+b*G];d(B(M,C,y),B(0,A,E),.15,P),_>1&&d(B(0,C,y),B(M,A,E),.13,P),M===1&&d(B(-1,A,E),B(1,A,E),.2,P)}}}for(let _ of r)for(let y of r)h(_*5,g+y*5,1,1);for(let[_,y]of[[10,5.65],[20,2.61]]){c(0,_,g,y,1.21,y,3490132);for(let C of r)c(0,_+C*.69,g,y+.35,.29,y+.35,C<0?15222305:16773847);for(let C=-3;C<=3;C++)for(let E of r)c(C*y/7,_,g+E*y*.505,y*.117,.77,.09,16764778),c(E*y*.505,_,g+C*y/7,.09,.77,y*.117,16764778)}for(let _=0;_<8;_++)c(0,22+_*.79,g,.73-.065*_,.81,.73-.065*_,_%2?15222305:16773847);c(0,28.16,g,.42,.48,.42,16757548),u(We,0,2.37,97.8,6.9,1.08,["\u6771\u4EAC  TOKYO"],"#ad271b","#fff4cd");for(let _ of r)c(_*3.31,1.25,97.8,.19,2.5,.21,tt);function x(_,y,C){let[E,A,P,b,M]=[["\u3089\u30FC\u3081\u3093","RAMEN","#a52e1f","#ffe4a9",8],["\u55AB\u8336 \u82B1","KISSA","#28564e","#ffdf94",6],["\u9BA8 \u9280\u5EA7","SUSHI","#16273c","#ffefd7",7],["\u672C\u5C4B","BOOKS","#ae4930","#fff2d7",9],["\u62B9\u8336","MATCHA","#53623c","#ffefc8",5],["\u548C\u83D3\u5B50","WAGASHI","#9e435e","#fff3cb",5.5],["\u5C45\u9152\u5C4B","IZAKAYA","#7d261c","#ffdfa6",6],["\u30EC\u30B3\u30FC\u30C9","RECORDS","#2c365c","#ffdb6b",5]][C],I=parseInt(P.slice(1),16),B=[12288609,15458757,6252659,14790273][C%4];h(_,y,10,6),c(_,M/2,y,10,M,6,B),c(_,2,y+3.07,9.55,3.75,.14,4666157);for(let U=-4;U<=4;U++)c(_+U,1.76,y+3.18,.83,2.95,.1,U===0?4404010:U%3?16764288:16770726),c(_+U,1.04,y+3.3,.9,.11,.14,jt),M>=7&&c(_+U,5.95,y+3.05,.7,1.01,.1,U%3?3490132:16764272),c(_+U,3.58,y+3.76,.995,.2,1.41,U%2&&C%2?16773847:I).rotation.x=.22,c(_+U,3.11,y+4.39,.95,.58,.13,U%2&&C%2?16773847:I);for(let U of r)c(_+U*4.81,2,y+3.17,.28,4,.27,5387050),C%2===0?p(_+U*3.92,2.23,y+3.91):m(We,_+U*4,y+3.9);for(let U=0;U<3;U++)c(_,M+.21+U*.33,y,10.65-U*.42,.38,7-U*1.29,3490132);u(We,_,4.51,y+3.29,7.7,1.48,[E+"  "+A],P,b),M>=7&&u(We,_+4,6.47,y+3.59,1.25,4.11,[...E],P,b)}for(let _=0;_<4;_++){let y=[-27,-15,15,27][_];x(y,89,_),x(y,112,_+4)}for(let _ of r){for(let y of[12,22,31])c(_*y,2,100,.16,4,.16,tt),c(_*y,4,100,.85,1.04,.85,16768142),c(_*y,4.65,100,1.1,.26,1.1,3490132),h(_*y,100,.2,.2);for(let y of[15,26]){c(_*y,.69,97,3.76,.27,1.02,jt),c(_*y,1.11,96.52,3.76,.65,.19,jt);for(let C of r)c(_*y+C*1.48,.36,97,.21,.61,.88,tt);h(_*y,97,3.76,1)}}},s=(c,h,u,d)=>$e(We,Xt(...c),Xt(...h),u,d),r=[-1,1];es(13.5,46.5,!0,13.5,11938336),Vt("Tokyo \u2193",13.5,34,1,()=>Je(12)),Vt("Office \u2191",13.5,60,.6,()=>Je(0)),R(13.5,.036,69,6,.12,18,13287857);for(let c=61;c<77;c+=2)R(13.5,.12,c,5.6,.09,1.9,15062455);R(7,.123,101.6,18,.06,4,15124640),R(0,.124,107,4,.07,12,15124640);for(let c of r){R(c*2.26,.158,107,.19,.08,12,jt);for(let h of[101,105,109])R(c*2.26,1.12,h,.16,2.17,.16,12269605),wr(c*2.26,2.23,h)}for(let c of r){R(51*c,-.5,110,26,.71,70,4422274),R(38*c,.02,109,.45,.5,68,11244406),R(61*c,-.03,110,6,.63,70,8164967);for(let h=0;h<24;h++){let u=77+h*2.8;R(c*(48+6*Math.sin(h*4)),0,u,1.62+.78*Math.sin(h),.04,.15,8960949),h%2===0&&Pe(c*59,u,3+h%3),h%4===1&&R(c*38,.6,u,.7,1.52,.73,jt)}}R(0,-.56,86.25,76,1.08,22.5,9218681),R(13.5,.04,88.5,5.7,.1,27,13287857);for(let c of[-34,-22,-10,2,24,34])R(c,2.3,83,1.12,4.6,2.46,10262411),R(c,4.33,83,3.22,.69,2.71,13287857),Wt(c,83,1.12,2.5);R(0,4.9,83,76,.62,3.35,3490132);for(let c of r)R(0,5.32,83+c,76,.23,.16,tt);let a=At(ee,0,5.51,83);for(let c=-1;c<=1;c++){let h=c*10.3;H(a,h,1.18,0,10,2.56,2.66,15065815,.19),H(a,h,.6,0,10.035,.37,2.71,5086580),H(a,h,2.56,0,7.53,.32,1.98,11449265);for(let u=-4;u<=4;u++)H(a,h+u,1.59,1.35,.79,1.02,.09,u%4?3560295:16767887);for(let u of r)H(a,h+4.99*u,1.58,0,.1,1.15,2.23,tt)}Qn.push(c=>a.position.x=21.9*Math.sin(c*.16));for(let c of[-31,-21,-11,-1,8,19,29]){Pe(c,94,3),R(c,.22,94,5.8,.51,3.26,4813909,.24);for(let h=-2;h<=2;h++)R(c+h,.59,95,.77,.42,.85,h%2?16758723:q,.1)}for(let c of[-14,19])Wt(c,c<0?65:71,c<0?21:6.5,c<0?9:4.4);let o=22.5;l((c,h,u,...d)=>R(c,h,u+o,...d),(c,h,...u)=>Wt(c,h+o,...u),(c,h,u,d,...p)=>vn(c,h,u,d+o,...p),(c,h,u,d)=>s([c[0],c[1],c[2]+o],[h[0],h[1],h[2]+o],u,d),(c,h,u)=>wr(c,h,u+o),(c,h,u)=>Cr(c,h,u+o))}Sh(We);function Ns(){for(let n of Rr)window.positionRide?.(n)||Bn(n.node,n.x,n.y,n.z)}function Je(n){if(window.changeZone?.(n),n===12)return mn(0,-63.5,Math.max(76,zn*47),!document.body.classList.contains("mobileWorld"));if(n>=6)return mn(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return mn(-136,-3.8,Math.max(83,zn*33),!document.body.classList.contains("mobileWorld"));if(n===4)return mn(135,-30,68);mn(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function Of(){for(let n of Qn)n(window.parkTime?.()??Ai);for(let n of ln)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new L);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}Ns();var Mn=[],Ir=(n,t)=>n+","+t,Pr=new Map,$i=n=>n[Math.floor(Math.random()*n.length)],nn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=33?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<99&&Math.abs(n-13.5)<=1.5||t>=99&&Math.abs(n)<=33;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>Li(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,Qi(n)+7.5))||[...Eo,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||If.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};Mn.push(r),Pr.set(Ir(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};Mn.push(e),Pr.set(Ir(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};Mn.push(s),Pr.set(Ir(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};Mn.push(t),Pr.set(Ir(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};Mn.push(t),Pr.set(Ir(t.x,t.z),t)}for(let n of Mn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>Pr.get(Ir(n.x+t,n.z+e))).filter(Boolean);function Ix(n){return n.x===13.5&&n.z>=33&&n.z<105||n.z===126&&Math.abs(n.x)<34}function Th(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let u=Math.abs(h.x)>32,d=Math.abs(h.z)<=1.5,p=h.z>28&&(Math.abs(h.z-Li(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=Ix(h)||Math.abs(h.x+135.75)<1&&h.z>0||Math.abs(h.z-31.5)<=1.5||Math.abs(h.z+25.5)<=1.5||h.x<-145&&Math.abs(h.z-25.5)<=1.5||d||p||u&&Math.abs(Math.abs(h.x)-68)<2,v=i.get(c)+(m?1:u?1.7:1.24);d&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(v+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(v+=.41),h.station&&h!==t&&(v+=2),!(v>=(i.get(h)??1/0))&&(i.set(h,v),e.set(h,c),s.push({c:h,f:v+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var Px=Mh.map(([n,t,e])=>({title:n,cells:Mn.filter(i=>nn(i,{x:t,z:e})<6)})),ln=[];function vr(n,t,e,i,s,r=.65,a=0){let o=Mn.filter(c=>!c.station).sort((c,h)=>nn(c,{x:i,z:s})-nn(h,{x:i,z:s}))[0];if(!o||nn(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,ln.push(l)}for(let n of Df)vr(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])vr(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of bh){if(n==="sofa")for(let i of[-2,0,2])vr(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])vr(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;at(s,.36,e+1.55,.96,.7,.92,Is,.12),vr(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])at(n,.4,26.8,1,.8,.9,Is),vr(n,26.8,"sit",n,27,.57,Math.PI);for(let n of wo){let t=Mn.filter(i=>!i.station&&Fa(i.x)===Fa(n.x)).sort((i,s)=>nn(i,n)-nn(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};ln.push(e),t.station=e}Of();function Ah(n,t){n.seat=t,t.owner=n}function Ci(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function qa(n){n.manual&&!ze&&Ii(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?$i(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var Lx=()=>Ce.filter(n=>n.next||n.path.length).length;function Dx(n){if(Lx()>=7){n.wait=2+Math.random()*6;return}let t=ln.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=$i(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=$i([0,1,2,3,5,4,6]),a=s?$i(Mn.filter(o=>Bf(o,r))):i?i.gate:$i($i(Px).cells);if(a){if(n.path=Th(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&Ah(n,i),n.goal=a}}function go(n,t){let e=n.root.position,i=n.phase+Ai*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?uo:s.ride.g.parent).rotation.y);let u=n.body,d=s?.ride?1:Math.min(1,t*4),p=n.next?(u.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=ts(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new L(s.x,s.height,s.z),d),u.rotation.x+=((a?1.24*Math.cos(Ai*.54+n.i):o?-Math.PI/2:0)-u.rotation.x)*d,u.rotation.y+=Math.atan2(Math.sin(n.angle-u.rotation.y),Math.cos(n.angle-u.rotation.y))*d,u.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=u.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let v=0;v<2;v++){let g=v?1:-1;n.legs[v].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[v].rotation.x=a?i*2+v*Math.PI:c&&v?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[v].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&Bn(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function Ux(n,t){let e=n.root.position;if(ze===n){n.seat?.ride&&go(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new L(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),nn(e,n.cell)<.05&&(n.leaving=!1,Ci(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?qf(n):Dx(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=Th(n.cell,n.goal),n.path.length||(Ci(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=nn(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:qa(n)))}}go(n,t)}var ns=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),Ts=ln.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function Bf(n,t){return n.station||n.owner||Eo.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=Ts.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[Ts[n],Ts[t]]=[Ts[t],Ts[n]]}for(let[n,t]of ns.entries())zf(n,t);function zf(n,t){let e=Mn.filter(o=>Bf(o,[0,3,2,4,1,5,2,6][n%8])),i=$i(e);if(!i)return;for(let o=0;o<26;o++){let l=$i(e);if(Ce.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+Ts.length?Ts[n-8]:null;s&&(i=s.gate),mx(t.name||"",n);let r=Ce.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(Jt,"span","","activity"),s&&(Ah(r,s),qa(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,go(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(Jt,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>Bx(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var yn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ch=!0,uh=0;function ke(n){Mx(n),window.rideLens?.(n),window.animateZone?.(n),n&&Ao(n),Of();for(let t of Ce){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?go(t,n):n&&!t.play&&!t.parked&&Ux(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t);let{x:e,y:i,z:s}=t.root.position,[r,a]=Rs(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Bn(t.hit,e,i,s),Bn(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:2.58*t.body.scale.x+t.body.position.y),s))}ze?(Ki.visible=!0,Ki.position.copy(ze.root.position),Ki.position.y+=.12):Ki.visible=!1,Jt.route&&Jt.route(),Vf(),So.render(ee,Me),window.newYearFrame?.(n)}function kf(n){requestAnimationFrame(kf),!(!Ch||yn||document.hidden||n-uh<(window.frameMS||50))&&(ke(Math.min(.12,(n-uh)/1e3)),uh=n)}new IntersectionObserver(([n])=>Ch=n.isIntersecting).observe(Zt);So.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var Nx=new Ma(.63,18),Fx=new ri({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of Ce){let t=new Ae(Nx,Fx);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var Ki=new Ae(new ba(.89,1.19,36),new ri({color:16764967,side:Tn,depthTest:!1,transparent:!0,opacity:.95}));Ki.rotation.x=-Math.PI/2;Ki.renderOrder=100;ee.add(Ki);Jt.classList.add("labels");var Ba=0;function Vf(){if(!Jt.classList.contains("labels")||performance.now()-Ba<110)return;Ba=performance.now();let n=Jt.clientWidth,t=Jt.clientHeight,e=[],i=Ce.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),u=1/0;for(let d of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),v=Math.max(1,Math.min(t-l-1,a-l+d*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(v+l-a)*1.4;g>=u||(e.some(f=>m<f.r+1&&m+o>f.l-1&&v<f.b+1&&v+l>f.t-1)&&(g+=3e3),i.some(f=>f.x>m-n*.008&&f.x<m+o+n*.008&&f.y+n*.008>v&&f.y+n*.008<v+l)&&(g+=80),g<u&&(c=m,h=v,u=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}ke(0);requestAnimationFrame(kf);var Cn=Nt("stage"),ss=Nt("dept");if(!ns.some(n=>n.name))for(let n of["find","names","dept"])Nt(n).hidden=!0;var ge=0,Ne=-1,de=1,zn=2,li=null,As=!0,xo=0,fo=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n));function ti(n=!0){window.loadZones?.(ge,68/de);let t=68/de,e=t/zn;ge=fo(ge+86,256-t/2)-86,Ne=fo(Ne+28,60-e/2)-28,Object.assign(Me,{left:ge-t/2,right:ge+t/2,top:Ne+e/2,bottom:Ne-e/2}),Me.updateProjectionMatrix(),Ns(),Ba=-200,Jt.style.setProperty("--unit",Zt.clientWidth/t+"px"),Jt.classList.toggle("far",t>108);let i=Math.abs(ge)<39&&Ne<-49?12:ge<-170?Ne<-15?ge<-274?10:8:ge<-274?7:ge<-209?9:11:ge<-102&&Ne<-21?6:Ne<-19?ge>102?4:2:ge>102?3:ge<-102?5:Fa(ge);for(let s of document.querySelectorAll("[data-zone]"))s.setAttribute("aria-pressed",t<150&&+s.dataset.zone===i);n&&ke(0)}function cn(){window.unhookRide?.(),xo++,li=null}function mn(n,t,e,i=!1){cn();let s=xo,r=performance.now(),a=ge,o=Ne,l=de,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,zn*39)));function h(u){if(s!==xo)return;let d=Math.min(1,(u-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=yn?1:d*d*(3-2*d);ge=a+(n-a)*p,Ne=o+(t-o)*p,de=l+(c-l)*p,ti(),p<1&&requestAnimationFrame(h)}h(r)}function Hf(){cn(),ge=-86,Ne=-28,de=68/Math.max(512,120*zn),ti()}function os(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-Nt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((s,r)=>s+Cn.querySelector(r).offsetHeight,4),t=Zt.clientWidth,e=document.fullscreenElement||Cn.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;Zt.style.height=Math.max(170,e)+"px",e=Zt.clientHeight,zn=t/e;let i=Math.min(window.detailRatio||1.55,1900/t,1100/e);So.setSize(Math.round(t*i),Math.round(e*i),!1),Jt.style.width||(Jt.style.width=Jt.style.height="100%",de=Math.max(1,68/(35*zn))),ti()}new ResizeObserver(os).observe(Zt);new ResizeObserver(os).observe(Nt("arcade"));window.addEventListener("resize",os);os();function Ya(n,t=Zt.clientWidth/2,e=Zt.clientHeight/2){cn();let i=de;de=Math.min(5,Math.max(68/Math.max(512,120*zn),n));let s=68/i-68/de;ge+=s*(t/Zt.clientWidth-.5),Ne-=s*(e/Zt.clientHeight-.5)/zn,ti()}Zt.addEventListener("wheel",n=>{n.preventDefault();let t=Zt.getBoundingClientRect();Ya(de*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});Nt("fit").onclick=Hf;Nt("plus").onclick=()=>Ya(de*1.35);Nt("minus").onclick=()=>Ya(de/1.35);Nt("names").onclick=()=>Nt("names").setAttribute("aria-pressed",Jt.classList.toggle("labels"));Nt("names").addEventListener("click",()=>{Ba=-200;for(let n of Ce)n.tag.style.transform="";Vf()});function Gf(){Nt("pause").textContent=yn?"Play":"Pause"}Gf();Nt("pause").onclick=()=>{yn=!yn,Gf()};Nt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Cn.requestFullscreen?await Cn.requestFullscreen():(Cn.classList.toggle("expanded"),Nt("full").textContent=Cn.classList.contains("expanded")?"Exit":"Fullscreen"),os()};document.onfullscreenchange=()=>{os(),Nt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var Ti=new Map,Ri=!1;Zt.onpointerdown=n=>{if(n.target.closest("#findMeNow,#quitRide")){Ri=!1;return}Ri=Ti.size>0,Ri&&(pn=null),Ti.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};Zt.onpointermove=n=>{let t=Ti.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!Ri&&Math.hypot(e,i)<4)return;if(Ri=!0,pn&&Ti.size===1){cn();let r=Jt.getBoundingClientRect();Cs.hidden=!1,Cs.style.left=n.clientX-r.left+"px",Cs.style.top=n.clientY-r.top+"px",Cs.textContent=pn.name;return}let s=[...Ti.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=Zt.getBoundingClientRect();Ya(de*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else cn(),ge-=e*68/de/Zt.clientWidth,Ne+=i*68/de/Zt.clientWidth,ti();Ti.set(n.pointerId,n)};Zt.onpointerup=Zt.onpointercancel=n=>Ti.delete(n.pointerId);Zt.addEventListener("click",n=>{Ri&&n.detail&&n.stopPropagation()},!0);function Wf(n){let t=n.root.position;Yf(n),mn(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===Ee()&&(n.wave=performance.now()+3200)}function za(n){window.club.profile(n)}function Xf(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of Ce.filter(i=>i.name&&(!ss.value||i.profile.department===ss.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),Wf(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}ss.append(new Option("All departments",""));for(let n of hubData.departments)ss.append(new Option(n,n));ss.onchange=()=>ss.value?Xf():Hf();Nt("find").onclick=Xf;var Ps=Cn.querySelector(".caption span"),To="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",mh;function Ii(n){clearTimeout(mh),Ps.textContent=n,mh=setTimeout(()=>Ps.textContent=ze?ze.name+" \xB7 Select a destination":To,7500)}Ps.textContent=To;function qf(n){let t=n.manual,e=t.ride,i=ln.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:nn(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>nn(t,s)-nn(t,r));for(let s of[...i.map(r=>r.gate),...Mn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>nn(t,r)-nn(t,a)).slice(0,24)]){let r=yn?[s]:Th(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&Ii("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&Ii("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&Ah(n,s.station),n.path=r,n.goal=s,r.length||qa(n);return}}n.manual=null,n.wait=5,Ii("No clear route. Choose another spot.")}function Za(n,t){if(!n||n!==Ee())return;let e=Jt.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=Rs(0,0,0)[1],a=Rs(0,0,1)[1];if(t.dest){jn(),In("jump","",t.dest);return}let o={x:Me.left+i*(Me.right-Me.left),z:(s*100-r)/(a-r)};if(t.walk){yn&&Nt("pause").click(),jn(),In("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>Li(l)&&c<Qi(l)+6&&(n.manual.ride="boat");let h=ln.filter(m=>m.ride?.g).map(m=>{let[v,g]=Rs(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(v/100-i,(g/100-s)/zn)*68/de}}).sort((m,v)=>m.d-v.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(n.manual.ride=h.s.kind,n.manual.preferred=h.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=ln.filter(m=>m.kind==="boat").sort((m,v)=>Math.abs(m.x-l)-Math.abs(v.x-l))[0]);let u=n.manual.ride,d=n.manual.preferred;if(n.manual=null,jn(),u)return kn(u,d?ln.filter(m=>m.kind===u&&m.ride?.g).indexOf(d):void 0);cn();let p=n.pendingDrop={x:l,z:c};In("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function Ox(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&Ci(n),n===Ee()&&(ze=null,cn(),Lr=n,As&&(li=n)),yn&&(n.next&&(n.next.owner=null,n.next=null),Ci(n),n.action="idle",n.leaving=!1,qf(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),qa(n)),go(n,1),li&&Ao(1),ke(0)),Ps.textContent===To&&Ii(n.name+" \xB7 "+(e?Pi[e]:"Destination selected")+(yn?"":" \xB7 On the way")),ke(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(ze=null,Zt.classList.remove("choosing"),Ps.textContent=To)});var Cs=add(Jt,"span","","destination"),Sf=0,Da=null;function jn(){ze=null,Ki.visible=!1,Zt.classList.remove("choosing"),Ps.textContent=To,ke(0)}function Bx(n){if(dialog.open)return;if(n!==Ee()){jn(),za(n);return}let t=performance.now();if(Da===n&&t-Sf<570){Da=null,jn(),za(n);return}Da=n,Sf=t,Yf(n),window.focusPlayerGame?.(n)}function Yf(n){n===Ee()&&(cn(),clearTimeout(mh),ze=n,Zt.classList.add("choosing"),Ps.textContent=n.name+" \xB7 Select a destination or press Esc",ke(0))}Zt.addEventListener("pointerdown",n=>{pn=Ti.size===1?Ce.find(t=>t===Ee()&&(t.hit===n.target||t.tag===n.target)):null,Ti.size>1&&(Cs.hidden=!0)});Zt.addEventListener("pointerup",n=>{if(Cs.hidden=!0,pn&&Ri){if(Ff(n)){pn=null,kn("dino");return}let t=zx(n);if(t!=null){pn=null,kn("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(pn,e.dataset.play),pn=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(Pi).find(r=>i.textContent.startsWith(Pi[r]));s?Zf(pn,s):Za(pn,n)}pn=null});Zt.addEventListener("click",n=>{!n.target.closest("button")&&!Ri&&(Ff(n)?kn("dino"):d_(n))});Zt.addEventListener("pointercancel",()=>{pn=null,Cs.hidden=!0,Rh()});var gh=ln.filter(n=>n.kind==="boat"),_o=gh.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(Jt,"span","Board \u2193","boardHere");return e.hidden=!0,e});function Rh(){for(let n of _o)n.hidden=!0}function zx(n){let t=1/0,e;for(let i=0;i<_o.length;i++){let s=_o[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,Zt.clientWidth*3.8*de/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!pn||!Ri){Rh();return}for(let n=0;n<_o.length;n++){let t=gh[2*n],e=gh[2*n+1],i=_o[n];i.hidden=!1,Bn(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};Zt.addEventListener("pointermove",()=>window.drawLanding());Zt.addEventListener("pointerup",Rh);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>Je(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&jn()});Zt.addEventListener("dblclick",n=>{let t=Ce.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(jn(),za(t))});var Pi={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Zf(n,t){n===Ee()&&Ja(t)}function Ja(n){kn(n)}for(let n of Rr){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(Pi).find(i=>Pi[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(Jt,"button",Pi[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>Ja(t),t==="boat"&&(n.x=0,n.z=Li(0))}Ns();var Lr=null,ka=[["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Tokyo Tower",0,121.5],["Tokyo Bridge",13.5,45]];for(let[n,[t]]of ka.entries())Nt("go").add(new Option(t,n));Nt("go").onchange=n=>{if(!ka[+n.target.value])return;let[,t,e]=ka[+n.target.value];if(n.target.selectedIndex=0,ze=Ee(),!ze)return Ii("Use your personal link to move");typeof t=="string"?Zf(ze,t):Za(ze,{dest:{x:t,z:e}})};Nt("follow").onclick=n=>{As=!As,li=As?ze||Lr:null,n.target.textContent=As?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",As),li&&(xo++,Ao(1),ke(0))};function Ao(n){if(!li)return;let t=li.root.position,e=Math.min(1,n*6);ge+=(t.x-ge)*e,Ne+=(-.6*t.z+.8*t.y-Ne)*e,de+=(Math.max(de,1)-de)*e,ti(!1)}var _r=document.createElementNS("http://www.w3.org/2000/svg","svg");_r.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';Jt.append(_r);Jt.route=()=>{let n=Lr;if(_r.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=Rs(e.x,e.y||ts(e.x,e.z)+.1,e.z);return[i*Jt.clientWidth/100,s*Jt.clientHeight/100]});_r.firstChild.setAttribute("points",t.join(" ")),_r.lastChild.setAttribute("cx",t.at(-1)[0]),_r.lastChild.setAttribute("cy",t.at(-1)[1])};function kx(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,f,x,_,y,C,E,A=.03){return H(h,g,f,x,_,y,C,E,A)},v=function(g,f){let x=g.material.clone();return x.emissive.setHex(f),x.emissiveIntensity=.9,g.material=x,s.push(_=>x.emissiveIntensity=.8+.4*Math.cos(4*_)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let u=-.6-a,d=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,f=r===7?.24:.075;if(m(0,-.46,-.11,d,.26,.32,i,.09),m(0,u+(-.48-u)/2,-.17,g,-.48-u,.103,r===9?pt:tt),m(0,u+.03,-.17,g+.038,.06,.14,pt),m(0,u+f/2,.34,d+.032,f,.43,r===7?tt:i),m(0,u+f+.075,.32,d,.17,.44,i,.08),m(0,(u+f-.48)/2,.075,d,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)v(m(x*.12,u+.28,.41,.107,.129,.13,r===9?pt:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,f=u+g;if(m(0,u+g/2,.13,d,g,p,r===17?o[4]:r===18?q:tt,.05),m(0,f+(-.34-f)/2,.11,d,-.34-f,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?tt:pt)}if(r===14||r===13)for(let x=0;x<2;x++)v(m(0,f+x*.15,.13,d+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,f+.045+x*.053,.13,d+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,d,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,tt),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:tt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:tt),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,tt)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let _ of[-1,1])m(x*.18,u+.108,.12+_*.245,.13,.216,.216,pt,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:q);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Ce;var Ft=window.club;function Vx(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function Jf(n,t,e){if(Vx(n),n.getObjectByName("moonSkirt")){let d=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!d.includes(0)&&!d.includes(7),n.getObjectByName("moonSkirt").visible=!d.includes(1)&&!d.includes(7),n.getObjectByName("moonPony").visible=!d.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!d.includes(2);for(let v of["moonShaft","moonTrim"])m.getObjectByName(v).visible=!d.includes(2)&&!d.includes(1)&&!d.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=d=>{let p=At(d,0,0,0);return p.name="garment",p},s=i(n),r=(...d)=>H(s,...d),a=[],o=n.children.slice(0,4),l=d=>{for(let p of[-1,1]){let m=At(s,p*.32,1.1,-.39);for(let v=0;v<6;v++)H(m,p*(.27+v*.14),.04+v*.115,0,.2,1.14-v*.075,.14,v%2?d:16771766).rotation.z=-p*.48;a.push(v=>m.rotation.y=p*(.24+Math.sin(v*4)*.45))}};function c(d){r(0,2.16,0,1.13,.24,.93,d);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,d);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(d,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?pt:d)}function u(d){r(0,.69,-.53,1.2,1.5,.12,d).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,pt)}for(let d of Object.values(t)){if(!d)continue;let[p,m]=(d.base||d.id).slice(1).split("-").map(Number),v=parseInt(d.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,v);for(let f of[-1,1])H(i(o[f<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,v);if([0,1,4,7].includes(m)||p===7){for(let f of[-1,1])r(f*.12,1.08,.3,.13,.36,.05,m===1?tt:q).rotation.z=.47*f;r(0,.94,.345,.075,.33,.06,he),r(0,1.13,.36,.12,.11,.06,pt).rotation.z=.785;for(let f=0;f<3;f++)r(.12,.68+f*.11,.29,.043,.043,.04,pt)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,v),[3,9,10,11].includes(m)&&h(v,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,pt),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,q),m===6||m===8)for(let f=-2;f<=2;f++)r(.13*f,.9,.3,.064,.62,.05,q).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&u(m===7?he:v),m<2&&c(pt),[1,3,9,10].includes(m)&&h(v,.62),m===2&&(r(0,2.11,0,1.47,.23,1,tt),r(0,2.29,0,.84,.33,.72,tt),r(.19,1.58,.45,.28,.25,.1,tt)),m===3)for(let f=0;f<6;f++)r(0,2.14+.13*f,0,1.27-f*.2,.15,1.18-f*.19,v);if(m===4){r(0,2,0,1.15,.5,1.1,_n);for(let f=0;f<5;f++)r(0,.7+f*.32,-.49,.26,.32,.46,pt).rotation.x=.6;r(0,1.78,.55,1,.23,.33,_n)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,q),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:tt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(q),r(0,2.48,0,.86,.08,.65,pt)),m===9&&r(0,1.59,.47,1,.2,.1,pt),m===11){for(let f=0;f<6;f++)r(.026*f*f,2+f*.14,0,1-f*.15,.2,.85-f*.1,pt);r(0,.53,0,1,.84,.78,pt)}}}else if(p===2)kx(n,i,m,v,a);else if(p===1)if(p===1&&(m===4||m===6))h(v,m===4?.56:.29);else for(let f of[0,2]){let x=i(o[f]),_=p===1&&m>=3?.41:.337;p===1?(H(x,0,m===2?-.1:-.22,0,_,m===2?.29:.51,.41,v),m===5&&H(x,0,-.39,.03,.46,.19,.48,v),m===1&&H(x,0,-.25,.225,.26,.04,.02,q)):(H(x,0,-.49,.06,.36,.23,.51,v),H(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?q:tt),m===1&&H(x,0,-.65,-.1,.16,.21,.13,v),m===3&&H(x,0,-.31,0,.37,.46,.42,v),m>=2&&H(x,0,-.43,.23,.33,.085,.21,m===6?pt:q))}else if(p===3){for(let f of[-1,1])r(f*.23,1.58,.457,.49,.31,.1,v).rotation.z=f*(m%3)*.22,r(.18*f,1.58,.53,.135,.105,.04,tt),[1,2,6].includes(m)&&(r(f*.48,2.09,.1,.32,m===1?.32:.65,.25,v,.12).rotation.z=-f*.34),(m===6||m===0)&&(r(f*.56,1.74,.45,.2,.55,.1,pt).rotation.z=-f*.62);m===3&&r(0,1.96,0,1.17,.61,1,v),m===4&&r(.13,1.39,.47,.34,.22,.09,v)}else if(p===4||p===5){if(d.slot==="head"&&(m===6?c(pt):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,v),r(0,2.27,0,1,.38,.86,v),r(0,2.2,0,1.03,.11,.91,he))),d.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),d.slot==="ears")for(let f of[-1,1])r(f*.56,1.49,0,.18,p===5?.46:.18,.3,v);if(d.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,pt),d.slot==="hand"){let f=i(o[3]);if(H(f,.22,-.52,.25,.54,.57,.18,v),p===4&&m===5&&(H(f,.45,.18,0,.06,1.86,.06,jt),H(f,.45,1.2,0,1.79,.22,1.38,v)),p===5&&(H(f,.22,-.52,.355,.38,.34,.05,tt),m===0&&H(f,.22,-.79,.55,.8,.08,.61,v),m===3&&H(f,.22,-.52,.43,.28,.28,.2,Hx),m===4))for(let x of[-1,1])H(f,.22+x*.31,-.52,.34,.15,.42,.13,re)}d.slot==="back"&&(p===4?l(v):r(0,.87,-.47,.83,1,.5,v))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,v,.16),[0,1,2,6].includes(m))for(let f of[-1,1])r(f*.49,1.55,0,.24,m===2?1.44:.82,.73,v,.11);m===4&&r(0,1.26,.36,.66,.35,.24,v),m===5&&r(0,2.36,0,.22,.74,.9,v)}else if(p===8){if(m===0&&l(pt),m===1&&c(10939130),m===4&&u(he),m===2||m===5){let f=At(s,1,.48,0);for(let x=0;x<5;x++)H(f,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?pt:q,.11);H(f,0,.1,.21,.07,.07,.04,tt),a.push(x=>f.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&u(5787053);for(let f=0;f<9;f++){let x=r(0,0,0,.093,.1,.1,pt);a.push(_=>x.position.set(Math.sin(_+f)*.89,(_+f*.32)%2.7,.65*Math.cos(_+f)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,re),r(0,2.71,0,.27,.28,.26,pt),r(.81,1.6,0,.036,2.3,.036,q),r(.81,2.78,0,.62,.77,.6,he,.25)),a}var Hx=12240334,Mr=new $r({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function $f(){let n=new jr,t=new ro(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new so(16774115,12362390,2.15)),n}function jf(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return Jf(e,t,Ft.born(Ft.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=$f(),r=jf(t,e);s.add(r),r.rotation.y=-.43;let a=new Ji(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),Mr.setSize(i*2,i*2,!1),Mr.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(Mr.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let d=function(p){!a.isConnected||!dialog.open||(l.forEach((m,v)=>{let g=yn||Math.sin(p*46e-5+v*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=yn?0:.3+.31*Math.sin(p*.002+v)}),Mr.setSize(960,486,!1),Mr.render(s,c),a.getContext("2d").drawImage(Mr.domElement,0,0),!yn&&dialog.open&&setTimeout(()=>d(performance.now()),230))},s=$f(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new Ji(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:Kn,Birthday:10832744,Garden:_n}[e.theme]||he;H(s,0,-.18,0,24,.36,18,12817768),H(s,0,3,-3.6,22,7,.2,h),vn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){H(s,p,3.5,-2.9,.85,1.09,.85,re,.3);for(let m of[-1,1])H(s,p,3.5+m*.54,-2.9,.45,.16,.45,pt)}H(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){H(s,p,1,0,.89,.09,1.14,q,.04);for(let m=-1;m<=1;m++)H(s,p+m*.22,1.13,0,.2,.2,.57,[_n,re,pt,jt][(p+3)%4]),p<0&&H(s,p+m*.22,1.15,.3,.032,.04,.8,jt)}o.forEach((p,m)=>{let v=jf(p,Ft.wardrobe(Ft.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],f=m<3?-1.46:m===5?2:0;v.position.set(g,v.userData.lift,f),v.rotation.y=-g*.18,s.add(v),l.push(v),H(s,g,.3,f,.96,.6,.87,tt)});let u=add(r,"div","","names");for(let p of o)btn(u,p.name,()=>Ft.profile(p));d(0)}};window.greet=(n,t)=>{Wf(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};Nt("reset").onclick=()=>{jn(),Je(0)};window.dressTick=n=>{if(n.hero){let i=n.body.getObjectByName("moonPony");i&&(i.rotation.z=.014*Math.sin(Ai*3))}let t=n.action!=="idle"&&!!n.seat,e=t?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*e*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(e*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(t||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(i=>i(Ai)),n.envelope&&(n.envelope.hidden=n.hit.hidden,Bn(n.envelope,n.root.position.x+1.4,n.root.position.y+e*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===ze),Bn(n.bubble,n.root.position.x,n.root.position.y+e*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Ft.all("person").reverse()){let t=Ce.find(e=>Ft.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:ns.length,scale:1};ns.push(e),zf(ns.length-1,e),t=Ce.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.hit.setAttribute("aria-label",t.name),[...ss.options].some(e=>e.value===n.data.department)||ss.add(new Option(n.data.department,n.data.department))}for(let n of Ce){let t=Ft.uid(n),e=Ft.wardrobe(t),i=Ft.born(t),s=JSON.stringify([e,i]);Rf(n,Ft.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=Jf(n.body,e,i),n.lookKey=s),t===Ft.current()&&Ft.unread()?(n.envelope??=add(Jt,"button","","letter"),n.envelope.textContent="\u2709 "+Ft.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Ft.one("profile",t)?.status;r?(n.bubble??=add(Jt,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}ke(0)};window.updateCast();window.startClub();function Gx(n){let c=(f,x,_,y,C,E,A)=>H(n,f,x,_,y,C,E,A,0),h=(f,x,_,y,C,E=.022)=>c(f,E-.04,x,_,.08,y,C);function u(f,x,_=4,y=5603152){h(f+.38,x+.4,2.75,2.35,6849873,.076),c(f,_*.43,x,.52,_*.86,.56,jt),c(f,_*.77,x,2.85,1.75,2.65,y),c(f-.42,_*.77+1.19,x-.16,1.95,.85,1.86,y===3563083?5603152:9154130),c(f+.98,_*.77+.76,x+.55,1.2,.69,1.33,y)}function d(f,x,_,y=!1,C=12801097){c(f,.24,x,y?1.24:_,.42,y?_:1.24,12155220),c(f,.58,x,y?1.12:_-.15,.42,y?_-.15:1.12,3563083);for(let E=.5;E<_;E+=.85){let A=E-_/2;c(f+(y?0:A),.88+.12*Math.cos(E*5),x+(y?A:0),.52,.38,.5,Math.floor(E)%3?C:fe)}}function p(f,x){for(let _ of[-1,1])c(f+_*1.4,.38,x,.32,.72,1.36,tt);for(let _ of[-1,0,1])c(f,.81,x+_*.43,4.25,.18,.37,jt);c(f,1.29,x-.58,4.25,.75,.24,10051903)}function m(f,x,_=fe){c(f,1.67,x,.21,3.28,.21,tt),c(f,.27,x,.6,.52,.6,tt),c(f,3.28,x,.76,1.04,.76,_),c(f,3.91,x,1,.22,1,tt),c(f,4.14,x,.4,.26,.4,pt)}function v(f,x,_){c(f,1,x,6,2,3.45,_),c(f,2.04,x,6.42,.2,3.88,16769452);for(let y of[-1,1])c(f+y*2.67,3.1,x,.24,2.7,.25,jt);for(let y=-3;y<=3;y++)c(f+y*.94,4.69,x,.94,.26,4.43,y%2?_:q).rotation.x=.16,c(f+y*.94,4.06,x+2.12,.94,.59,.28,y%2?_:q),c(f+y*.65,2.37,x+.83,.42,.53,.43,[12801097,_n,fe][(y+3)%3]);for(let y of[-1,1])Cr(n,f+y*3.6,x+1)}function g(f,x,_){for(let y of[-1,1])c(f+y*_/2,3.25,x,.2,6.5,.2,jt);for(let y=0;y<_;y++){let C=6.52-1.53*Math.sin(Math.PI*y/_);c(f+y-_/2,C,x,1.1,.1,.1,tt).rotation.z=-.22*Math.cos(Math.PI*y/_),y%2&&c(f+y-_/2,C-.38,x,.48,.69,.48,[12801097,fe,q,2714224][(y>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let f=0;f<43;f++){let x=-340+f*3.92;u(x,-40+1.2*Math.sin(f*3.4),4.6+1.3*Math.sin(f),f%3?3563083:5603152),f%3!==1&&u(x+1.45,-35+.83*Math.cos(f),3.75,f%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let f=-338;f<-172;f+=12)m(f,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let f of[-202,-190,-177]){for(let x of[-14,9]){h(f,x,11.8,14,16769452,.048),h(f,x,11.22,13.42,x<0?14067582:14858630,.066),h(f,x+8,4,4.3,14925458,.075);for(let _ of[-1,1])d(f+4.17*_,x+7.53,2.9,!1,f===-190?15567513:12801097)}for(let x=0;x<6;x++)h(f-5+x*2,-2.55,1.88,3.8,15980716,.088);d(f,-22.3,10,!1,16033376)}for(let f of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){d(f,x-1,2.8,!0,16102565);continue}u(f,x,x===1?3.45:4.3,f<-190?3563083:5603152)}m(f,-4.7)}for(let f of[-202,-190,-177])p(f,-.36);for(let f of[-202,-177])v(f,-31,f===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let f=0;f<14;f++){let x=-272+f*4.65;u(x,-22+Math.sin(f*2),3.5+Math.sin(f),f%2?3563083:5603152),f%3===1&&u(x,-17,3.1)}for(let f of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)u(f,x,4+Math.sin(x),3563083);for(let f=0;f<7;f++)u(-264+f*3,7+1.3*Math.sin(f),3.2,5603152);for(let f of[-1,1]){let x=-242+f*28;v(x,14,f===1?2714224:12801097),d(x,18,9),m(x-f*4,18);for(let _=0;_<4;_++)c(-242+f*(5+_*3.85),2.5,9.35,.31,5,.31,jt);for(let _=0;_<14;_++)c(-242+f*(4.2+_),5.2,9.35,.99,.28,2.4,_%2?2714224:q).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[f,x]of[[-329,12],[-306,10],[-285,10]]){for(let _ of[-1,1]){let y=f+_*(x-1.15);for(let E of[-17,-11,-5,1])E===1||E===-11?d(y,E,3.5,!0,16028009):u(y,E,3.4+Math.sin(E),E<0?3563083:5603152);for(let E=0;E<3;E++)c(f+_*(4.9+E*1.35),.48,18,1.13,.38,2.32,E%2?q:2714224);let C=f+_*6.32;c(C,1.65,17,.14,3.1,.14,jt);for(let E=-2;E<=2;E++)c(C+E*.79,3.15-.16*Math.abs(E),17,.79,.34,3.14,E%2?q:f===-306?2714224:12801097);m(f+_*3.1,18.9)}for(let _=-8;_<=8;_++)c(f+_*.93,11.56,-16.4,.9,.47,.53,_%2?q:2714224),c(f+_*.93,.61,5,.8,.22,.35,q);for(let _=0;_<12;_++)h(f+(_%2?-1:1)*(3+_%5),7+_*.76,1.17,.13,11071471,.49);g(f,-22,18)}for(let f of[-339,-318,-295,-274,-227,-216,-196,-183])d(f,20.75,5),m(f,20.57);for(let f of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(f);c(f,.52,35,4.3,1.04,3,3754099);for(let _=-1;_<=1;_++)c(f+_*.99,1+x*.5,35,.74,x+.66*Math.cos(f+_),.74,_?7827900:7527133).rotation.z=-_*.26}for(let f of[-1,1])for(let x=f<0?3:0;x<7;x++){let _=-308+f*(26+2*Math.sin(x)),y=47+x*4;c(_,.48,y,2.35,.87,2.42,3622258),c(_,1.03,y,1.66,.25,1.72,x%2?8772318:12753919),c(_,1.71,y,1,1.3,1,5852815)}}var Fe={},Be=5369838,is=7819746,gn=14238835,fe=16763986,on=2236472,Rn=[gn,fe,Be,is,8439894,16744773],Wx=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of Wx)Fe[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var fh=new Map;function oi(n,t,e,i,s,r,a=1){let o=e+"-"+a;fh.has(o)||fh.set(o,new wi({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:Tn}));let l=new Ae(t,fh.get(o));return n.add(l),l.position.set(i,s,r),l}function Ls(n,t,e,i,s,r,a,o=24){return oi(n,new Ss(s,s,r,o),a,t,e,i)}function Ge(n,t,e,i,s,r,a=1){return oi(n,new eo(s,16,12),r,t,e,i,a)}function $n(n,t,e,i,s,r,a){return oi(n,new no(s,r,7,44),a,t,e,i)}function xh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new qe;a.setAttribute("position",new ce(r,3));let o=new _a(a,new Kr({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function Xx(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=At(ee,i,0,s),l=At(t,i,0,s),c=(...x)=>H(l,...x),h=(...x)=>Ls(l,...x),u=(...x)=>Ge(l,...x),d=(...x)=>$n(l,...x);function p(x){n.anim.push(x)}function m(x,_,y,C,E,A){return oi(o,new Un(C,E,A),9760511,x,_,y,.135)}function v(x,_,y,C){for(let E=-y;E<=y;E++)c(E*.85,x,_,.29,.29,.27,E%2?C:q)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,tt),c(0,.76,0,6,.08,26,he),c(0,4,-11,12,8,.6,on),vn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,pt),c(x*5,4,-10,1.2,8,.32,he);for(let y=-8;y<=10;y+=3)u(x*4.4,.92,y,.19,fe);let _=oi(o,new to(2.17,9,16),16769952,x*2,5,-2,.13);p(y=>{_.position.z=-7+14*(Et(y%8/3)-Et((y%8-5)/3)),_.rotation.z=x*.35+.24*Math.sin(y)}),c(x*4.4,8,-2,.75,.78,1,tt),c(x*4.4,7.6,-2,.68,.16,.85,fe)}c(0,8,-10,9,.18,.23,tt);for(let x of[-1,1]){let _=x*3.9;c(_,1.45,11,.88,1.45,.79,tt),c(_,2.54,11,1,1,.9,q),c(_,3,11,1.13,.42,1,tt),c(_,2.48,10.46,1,.67,.36,tt);let y=Ge(o,_,2.91,10.25,.45,16776429);p(C=>y.visible=n.running&&!an&&C%8>4&&C%8<4.18)}}else if(e==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,he),c(-1.24,1.57,x*3,.4,1.66,2.22,on);else if(e==="mystery")$x(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,he);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,pt);c(0,3.7,-1.7,5,6,1,pt),c(0,3.75,-1.2,4.36,5,.8,he),c(0,1.32,0,5,1,3.5,he);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,pt),u(x*2.35,2.88,1.63,.51,fe),c(x*4,4,-3,2,8,.4,he);for(let x=-2;x<=2;x++){let _=7+Math.abs(x%2)*.44;c(x,_,-1.72,.82,1,.5,fe).rotation.z=.78,u(x,_+.72,-1.72,.21,re)}oi(o,new to(3,10,12),fe,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,tt);for(let _=-7;_<=7;_++)for(let y=-2;y<=2;y++){let C=H(o,_*2,.49,y*2,1.92,.1,1.92,gn);p(E=>C.material=ai[Rn[(Math.floor(E*2)+_+10+y+n.theme*2)%6]]||C.material)}for(let _ of Rn)c(0,.16,0,.1,.1,.1,_);let x=At(o,0,6.4,-2);Ge(x,0,0,0,1.45,11586797);for(let _=0;_<48;_++){let y=_*Ze/12,C=Math.floor(_/12)*.58-.9;H(x,1.46*Math.cos(y)*Math.cos(C),1.45*Math.sin(C),1.46*Math.sin(y)*Math.cos(C),.39,.39,.39,Rn[_%6])}p(_=>x.rotation.y=_);for(let _ of[-1,1]){c(_*15,2,-4,2.2,4,2,tt);for(let y of[1.1,2.8])d(_*15,y,-2.98,.61,.14,q)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,gn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,fe);c(0,8,-3,11,.8,1,gn),v(8,3.52,5,pt),m(0,4,3.31,10,6,.1),n.hook=At(o,0,6.5,0),n.wire=H(o,0,7,0,.13,1,.13,q);for(let x of[-1,1])H(n.hook,x*.53,-.52,0,.19,1.27,.28,q).rotation.z=x*.55;c(4,.5,4,2.2,1,2,tt)}else if(e==="cake"){for(let x=0;x<3;x++){let _=5.66-x*1.62;h(0,1+x*1.63,0,_,1.87,16029596),h(0,1.89+x*1.63,0,_+.1,.34,q);for(let y=0;y<12;y++)u(_*.94*Math.cos(y*Ze/12),2.15+x*1.63,_*.94*Math.sin(y*Ze/12),.26,re)}n.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,Rn[x+2]),n.flames.push(Ge(o,x,6.98,0,.31,fe))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,on);for(let x=0;x<12;x++){let _=(x%4-1.5)*2.78,y=(Math.floor(x/4)-1)*3,C=H(o,_,.81,y,2.61,.86,2.79,q);n.keys.push(C);let E=vn(C,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");E.rotation.x=-1.57}}else if(e==="cannon"){for(let _ of[-1,1]){let y=h(-2,1.45,2+_*1.25,1.4,.4,pt);y.rotation.x=1.57}let x=h(-2,2.63,2,1.51,5,on);x.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,re).rotation.z=-.58;for(let _=0;_<3;_++)h(3,.23+_*.09,-2,2.5-_*.68,.14,_%2?q:re)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?re:Kn),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:on),d(0,1.64,0,5.22,.43,e==="sumo"?pt:Be).rotation.x=1.57,d(0,1.7,0,3.55,.08,q).rotation.x=1.57,e==="bounce")for(let x of[-1,1])h(x*4.8,1.63,-3,1.4,2.54,gn)}else e==="space"?(qx(n,o,l),o.scale.x=l.scale.x=1.48):Yx(n,o,l);let g=e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;Vt(n.title,i,g,.45,()=>kn(e));let f=Rr.at(-1).node;f.dataset.play=e,f.classList.add("playSign"),n.label=f}function qx(n,t,e){let i=H(t,0,-.28,0,69,.55,48,1052204);i.material=new Nn({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,Ge(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=$n(t,0,.25,0,25+o*.77,.12,o===0?Be:is);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=oi(t,new no(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;H(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,H(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,Be).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,u]of n.planets){let d=At(t,o,l,c);Ge(d,0,0,0,h,u);for(let p=0;p<3;p++)$n(d,0,0,0,h*(1.26+p*.11),.084,p===1?q:Be).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)Ge(d,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,q,.54);n.anim.push(p=>{d.position.y=l+.35*Math.sin(p*.53+o),d.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=At(t,-19,2.5,8),Ge(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=$n(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=xh(n.hole,260,[8,7,2],12503807,.12),a=xh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=At(t,-24+o*8,2,11*(o%2?1:-1)),c=(...u)=>H(l,...u);if(o===0&&(c(0,0,0,1.55,.16,1.5,tt),c(0,.8,-.67,1.52,1.57,.18,is),c(0,-.45,0,.2,1,.2,q),c(0,-1,0,1.58,.16,.35,q)),o===1&&(c(0,0,0,1.82,.12,1.32,q),c(0,.72,-.6,1.79,1.36,.13,on),c(0,.71,-.51,1.59,1.14,.04,Be)),o===2&&(Ls(l,0,0,0,.56,1.08,q),$n(l,.58,0,0,.37,.083,q),Ls(l,0,.55,0,.45,.04,jt)),o===3)for(let u=0;u<3;u++)c(u*.5,0,0,1,.05,1.48,q).rotation.z=u*.47;o===4&&(Ge(l,0,0,0,.98,q),c(0,0,.56,1.68,1.05,.88,on,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,gn),c(0,.42,0,2.26,.56,.62,gn)),o===6&&Ge(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(u=>{let{fly:d,until:p}=l.userData;if(d?.play?.id==="space"&&u<p&&n.running){let m=d.root.position;l.position.lerp(Xt((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=u;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(u*.63+o),l.rotation.set(.22*u,.42*Math.sin(u),u*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var Va=!1;function Dr(){if(Va)return;Va=!0;let n=At(ee,0,0,0);H(n,-256,-.7,26,172,1,104,1974848),H(n,-256,-.13,-12,172,.24,64,15325642),H(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)H(n,-340+t*4,.05,25,2,.04,.17,q);for(let t of[20,30])H(n,-256,.06,t,172,.12,.51,fe);Gx(n),H(n,-136,-.11,58,68,.29,34,5324871),H(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)H(n,t,.135,42,3.76,.05,.33,pt);for(let t of Object.values(Fe))Xx(t,n);Sh(n),Vt("ADVENTURE WORLD",-307,22,.4),Vt("COSMIC WORLD",-265,29,.4),Vt("Fashion Plaza \u2193",-158,28,.6,()=>Je(6)),Vt("Shopping \u2191",-164,38,.6,()=>Je(5)),Vt("Zero Gravity \u2193",-230,28,.6,()=>Je(8)),Vt("Adventure \u2191",-245,32,.6,()=>Je(7)),Ns()}var Kf=["racer","spiral","raft"];function Pa(n,t,e,i,s=1){return oi(n,new io(t,144,e,10,t.closed),i,0,0,0,s)}function Yx(n,t,e){let i=(...a)=>H(e,...a),s=(...a)=>Ls(e,...a),r=(a,o=!1)=>new cr(a.map(l=>Xt(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),Pa(e,n.track,.48,on),Pa(e,n.track,.26,re);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=Xt(-l.z,0,l.x).normalize();if($e(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,fe),a%4===0&&$e(e,o,Xt(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=$n(e,...o.clone().add(Xt(0,1.87,0)).toArray(),3.35,.28,a%2?gn:Be);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Ze/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,jt),Ge(e,l,3.7,c,1.44,a%2?_n:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,_n);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,on),i(a*17,4.44,18,2,.44,2,fe);i(0,.48,17,37,1,6,jt),vn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=At(t,0,0,0);H(l,0,.62,0,4,.65,3.21,o%2?gn:re,.22),H(l,0,1.19,-1.34,4,1.25,.39,on,.12);for(let c of[-1.85,1.85])H(l,c,1.18,0,.32,1.14,3.15,fe);return l.bar=H(l,0,2.4,1,3.74,.19,.2,tt),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])$n(e,0,.43,0,o,.14,o>13?is:Be).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Ze/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,on),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,Be)}n.ship=At(t,0,10,0),Ls(n.ship,0,0,0,16,.8,7896508,64),Ge(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])$n(n.ship,0,.6,0,o,.23,Be).rotation.x=1.57;for(let o=0;o<24;o++)Ge(n.ship,14*Math.cos(o*Ze/24),.6,14*Math.sin(o*Ze/24),.5,o%2?fe:is);for(let o=0;o<8;o++){let l=o*Ze/8,c=H(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,on);c.rotation.y=-l,H(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,Be).rotation.y=-l}n.ray=oi(t,new Ss(5,10,1,32),Be,0,5,0,.2);for(let o=0;o<3;o++)$n(e,-25,5,-6+o,5,.35,o%2?is:Be);xh(t,260,[46,19,36],Be,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,on);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,jt);for(let c=0;c<6;c++){let h=c*Ze/6;$e(e,Xt(l,6,16),Xt(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,_n)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=H(t,-8,3,4.6,1.95,.18,.16,q);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,u=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],d=r(u);Pa(o?t:e,d,o?1.95:a?1.43:3.3,o?Be:Rn[c],o?.26:1),Pa(e,d,.63,6016741);for(let p=0;p<9;p++){let m=Ge(t,0,0,0,.19,q);n.anim.push(v=>{m.position.copy(d.getPointAt((p/9+v*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return d}),n.float=$n(t,4,.75,15,a?1.3:3.36,.64,fe),n.float.rotation.x=1.57}}function Zx(n){let t=n.t;if(n.cars){let e=t<11?.24*Et((t-1)/10):.24+.76*Et((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=Xt(0,1,0),l=Xt().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=Xt(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new me().makeBasis(l,Xt().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(Et(t)-Et(t-33))})}if(n.ship){let e=Et((t-5)/3)-Et((t-12)/3),i=Et(t/4)-Et((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=Et((t-3)/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*Et((e-.86)/.14)}}function Jx(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,u=0,d=.25,p=0;if(n.cars){let m=n.cars[r>>1],v=Xt(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=Et(i)-Et(i-34);a=v.x,l=.99+(v.y-.99)*g,o=v.z+3*(1-g),p=1.42*g,d=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,v=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=v*Math.sin(m+i*.35*g)+n.ship.position.x,o=v*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),u=g*.45*Math.sin(i+m),h=i*g,d=g*1.91,!s.alien){s.alien=At(s.props,0,3.65,0);for(let f of[-1,1])H(s.alien,.34*f,.33,0,.1,.72,.1,_n),Ge(s.alien,.34*f,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",v=n.id==="raft",g=r*Ze/6,f=Et((i-3-(m?r*.12:v?0:r*.6))/6),x=n.paths[m?r:0].getPointAt(f),_=v?3.64:m?1.44:.72,y=Et((i-10.9)/1.9);a=x.x+(v?2.08*Math.cos(g):0),o=x.z+(v?2.08*Math.sin(g):0),l=x.y+_,!m&&!v&&(a+=(r-1.5)*2.4*(1-Et(f*6))),!m&&!v&&(a+=(r-1.5)*2.4*Et((f-.8)*5)),v&&f>.86&&(l-=2.5*Et((f-.86)/.14)),l=.55+(l-.55)*(1-y)*Et(s.transition/1.1+i),o-=y*25,y>.8&&(l+=_*Et((y-.8)*5)+10.95*Et((y-.8)*5)),p=1.3*(1-y),d=f>0&&f<1?2.4:.5,f===1&&!s.splashed&&(rs(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,u,d,p]}var _h=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function $x(n,t,e){H(e,0,.1,0,17,.28,15,on),H(e,0,2,0,15,3.6,9,gn),H(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])H(e,i*7.2,6,s,.5,11,.54,fe);oi(t,new Un(14,7,.12),Be,0,7,4,.1),vn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),H(e,5,1.8,4.5,3,2.3,.35,tt),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=Rn[i%6],o=At(t,s,4.25,r);n.boxes.push(o),i%2?Ge(o,0,0,0,.77,a):(H(o,0,0,0,1.44,1.24,1.4,a),H(o,0,0,0,.23,1.36,1.44,fe),H(o,0,.52,0,1.57,.28,1.56,q))}n.grip=At(t,0,9,0),Ls(n.grip,0,0,0,.6,.55,fe);for(let i of[-1,1])H(n.grip,i*.68,-.64,0,.22,1.46,.28,q).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=Ge(t,i,3.28,4.54,.18,Be);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function jx(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=Et((t-2.6)/1.5),a=Et((t-4.8)/1.1),o=Et(t/1.35)-Et((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*Et((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,rs(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==Ee())return;let e=Ft.uid(n),i=Ft.member()&&e===Ft.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+_h[t]:"Mystery Collection");let s=async r=>{if(i)try{await Ft.save("magic",{id:r})}catch(a){Ft.toast(a.message);return}else n.previewMagic=r;dialog.close(),ke(0)};for(let r of i?Ft.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])Ie(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+_h[r],()=>s(r)).className="chip";Ie(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),ke(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Ft.one("magic",Ft.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(Ai*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(Rn[n.oldMaterials.length%6]))});let e=n.charm=At(n.body,0,0,0),i=(...r)=>H(e,...r),s=(...r)=>Ge(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?_n:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,tt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,gn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,fe).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,Be))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?q:fe).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,fe);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,q);if(t===11&&(Ls(e,0,2.77,0,.77,.18,is),s(0,2.85,0,.39,Be)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Ze/14),2.64,.69*Math.cos(r*Ze/14),t===14?.28:.105,t===13?10984703:Rn[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?_n:gn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,tt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,fe)}if(t===17&&(i(.69,2.3,0,.035,3,.035,q),s(.69,3.85,0,.84,gn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?fe:is)};var xe=null,an=matchMedia("(prefers-reduced-motion: reduce)").matches,ji,br=!1,yo=innerWidth<750?"Medium":"High",ho=0,Ye=Nt("arcade"),yh=n=>Math.max(0,Math.min(1,n)),Et=n=>yh(n)**2*(3-2*yh(n)),vo=n=>n.x+n.w>Me.left&&n.x-n.w<Me.right&&-.6*(n.z+n.d)-1<Me.top&&-.6*(n.z-n.d)+8>Me.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&Dr()};function Ds(n=440,t=.12){if(!Ha||!br||!ji||document.hidden||!Ch)return;let e=ji.createOscillator(),i=ji.createGain(),s=ji.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*Ha,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(ji.destination),e.start(),e.stop(s+t)}function Qf(){br=!br,br?(ji??=new AudioContext,ji.resume(),Ds()):ji?.suspend()}function Ie(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function Kx(n){yo=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],os()}Nt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),r_(content);for(let n of["High","Medium","Low"])Ie(content,n,()=>{Kx(n),dialog.close()},"chip").className="chip";Ie(content,"Sound \xB7 "+(br?"On":"Off"),()=>{Qf(),dialog.close()}).className="chip",Ie(content,"Reduce motion \xB7 "+(an?"On":"Off"),()=>{an=!an,dialog.close()}).className="chip"};function Mo(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function Ih(n){if(!n.play)return;let t=n.play,e=Fe[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=Mn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Mo(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,ts(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,xn===e&&(xn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),xe===e&&ci()}function Qx(n,t,e=!1){Dr();let i=Fe[t];if(n.play?.id===t){i.selected=n,Er(t);return}if(!e){Ii("Wait for the next round or free a place");return}Ih(n),Ci(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Mo(n);let s=n.play={id:t,phase:"Entering",transition:0,props:At(n.root,0,0,0),from:n.root.position.clone(),velocity:new L,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=Ge(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,$n(s.props,0,.85,0,1.27,.19,i.players.length?re:on).rotation.x=1.57}if(t==="cannon"){s.chute=At(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;H(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,Rn[r+3]||re).rotation.z=-a}for(let r of[-1,1])$e(s.chute,Xt(r*2,.85,0),Xt(r*.48,-3,0),.057,q)}t==="fans"&&(s.heart=add(Jt,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(ze=null,Da=null,Zt.classList.remove("choosing"),cn(),Er(t,!vo(i)),i.running&&Co(i),Ds(530),Ii(n.name+" \xB7 "+i.title),ke(0))}window.joinPlay=(n,t)=>{n===Ee()&&kn(t)};function td(n,t){if(!(n>-102||!Va))return Object.values(Fe).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=td(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=Jt.getBoundingClientRect(),e=Me.left+(n.clientX-t.left)/t.width*(Me.right-Me.left),i=(-.8-Me.top+(n.clientY-t.top)/t.height*(Me.top-Me.bottom))/.6,s=td(e,i);s&&kn(s.id)};var t_=Nt("go").onchange;for(let n of Object.values(Fe))Nt("go").add(new Option(n.title,"play-"+n.id));Nt("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return t_(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,kn(t)};var e_=()=>Ce.filter(n=>Ft.born(Ft.uid(n))).map(n=>n.name).join(" & "),po=[];function rs(n,t,e,i,s,r){if(!an)for(let a=0;a<s/(yo==="High"?1:yo==="Medium"?2:4)&&po.length<90;a++){let o=H(n.root,t,e,i,.18,.27,.1,r??Rn[a%6],0);po.push({m:o,s:n,v:Xt(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function n_(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=Et((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(Et(t)-Et(t-1))+Et(t-1)-3.25*Et(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?rs(n,4,2,4,18):Ii("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(ho+=n,i_(n),!!Va){for(let t of Object.values(Fe)){if(!vo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;sd(t);for(let i of t.anim)i(t.players.length?t.t:an?0:ho);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=ai[q];if(t.flames&&(t.lastCheck==null||ho-t.lastCheck>10)&&(t.lastBirthday=e_(),t.lastCheck=ho,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&n_(t),xe===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&Ds([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),s_(t,e)}for(let t=po.length-1;t>=0;t--){let e=po[t];if((e.life-=n)<=0||!vo(e.s)){e.m.removeFromParent(),po.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=Fe[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let b=Et((e.transition+=t)*2.8);a.copy(e.from),a.z+=b*2,a.y+=Math.sin(b*Math.PI),e.size=1-b,b>=1&&Ih(n);return}if(e.heart&&!vo(i)&&(e.heart.hidden=!0),!vo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,u=0,d=0,p=0,m=0,v=0,g=0,f=0,x=.15,_=0,{sin:y,cos:C,abs:E,PI:A}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[u,d,p,m,v,g,x,f]=Jx(i,n,e.slot);break;case"mystery":u=(e.slot-2.5)*2.38,p=6.1,d=.22,x=i.running?1.1:.32;break;case"run":{let b=o-8*(i.running?e.order:s);if(d=.82,p=-7,u=c*3.12,p+=Math.floor(s/2)*3.2,b>=0&&b<8){let I=Et(b/.48)-Et((b-7.52)/.48);u=u*(1-I)+.24*y(b*5),p=p*(1-I)+I*(-7+14*(Et(b/3)-Et((b-5)/3)));let B=b>3&&b<5;v=A*2*Et((b-3)/1.6)+A*Et((b-4.7)/.45)-A*Et((b-7.5)/.5),g=B?.21*y(b*4):.09*y(b*6),f=B?.18:.57*y(b*9),x=B?1.28:.22,d+=.1*E(y(b*9))}let M=Et((o-(i.room?.count||h)*8)/1.3)-Et((o-(i.room?.count||h)*8-3)/1.4);u=u*1.28*(1-M)+(s%4-1.5)*2*M,p=p*1.18*(1-M)+(7-Math.floor(s/4)*3)*M,m=M*.6*y((o-h*8)*2),x+=M;break}case"fans":p=s*3-9,d=1.14,v=1.2,f=1.35,x=1.3,_=.42*y(8*l),e.heart.hidden=y(l*2)<.1,Bn(e.heart,i.x,5+y(l*2),i.z+p);break;case"king":d=1.8,f=1.32,p=.45,x=.6,_=.52*y(o*4);break;case"disco":u=(s%5-(Math.min(h,5)-1)/2)*5,d=.55+.52*E(y(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*y(l*4),v=e.mode===0?y(l*3):.35,x=1.7+y(l*3),f=.6*y(l*5),e.mode===1&&(u+=y(l*3)),e.mode===2&&(_=y(l*4));break;case"claw":u=s*2-3,d=1.4,n===i.holding&&(u=i.hook.position.x,d=i.hook.position.y-3,p=i.hook.position.z,g=.13*y(o*6));break;case"cake":{let b=(o*.48+s)%4,M=1-C(b*A/2);d=2+1.63*M+E(y(b*A))*.56,u=(4.8-M*1.63)*y(l),p=(4.8-M*1.63)*C(l),f=.3*y(o*6),x=1;break}case"keys":{let b=o*1.75+s*2,M=Math.floor(b)%12,I=b%1,B=i.keys[M],U=i.keys[(M+1)%12];u=B.position.x+(U.position.x-B.position.x)*Et(I),p=B.position.z+(U.position.z-B.position.z)*Et(I),d=1.04+2.24*y(I*A),I<.24&&(B.position.y=.62,B.material=ai[Rn[M%6]]||ai[gn],e.key!==M&&(xe===i&&i.running&&Ds(260*2**(M/12)),e.key=M)),x=1;break}case"cannon":{let b=yh((o-5*(i.running?e.order:s))/5);u=-2+5*Et(b),d=2.7+9*y(b*A)-2.2*b,p=2-4*b,g=b<.5?-2*A*Et(b*2):.12*y(o*5),e.chute.visible=b>.5&&b<.99,x=2.3,i.running&&b>0&&b<.58&&t&&rs(i,u,d,p,2,Rn[Math.floor(o*12)%6]),b===0&&s&&(u=-4+2*(s%4),p=5+Math.floor(s/4)*2,d=.3,x=.25),b===1&&(u=3-s*.94,p=-3,x=.2);break}case"bounce":{let b=i.running?l*.65%1:0,M=y(b*A);u=c*(2+2.8*(1-C(l*.65*A))/2),p=s>1?1.8:-2.6,d=1.72+(E(u)-2)*.46+6*M,m=A*2*Et((b-.17)/.64),x=2*M;break}case"sumo":{let b=o%3;u=c*(h===1?2:1.21+2*E(C(o*A/3))),d=1.72,v=-c*1.47,g=h<2?0:-c*1.39*(Et((b-1.5)*3)-Et((b-2.1)*2)),x=1.35,h>1&&b>1.46&&b<1.55&&i.running&&t&&rs(i,0,3,0,4,fe);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let b=l*.39+s*2.31;if(u=((s+3)%6-2.5)*7+3*y(b),p=((Math.floor(s/6)+2)%5-2)*5+2*C(b),d=5+2.6*y(b),g=.54*y(l)+l*.38,m=.33*C(l),x=1.24,v=.48*y(b),(e.mode===1||e.mode===2)&&(u=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,d=.45+(e.mode===1?5*E(y(l*.89)):0),f=.28*y(l*4)),e.mode===3&&(x=1.5+y(l*4),f=.8*C(l*4),g=l*1.64,m=.44*y(l*2)),e.mode===4&&i.running){let M=(o-(i.changed||0)+s)%7,I=18*(1-Et(M/4));u=-19+I*C(M*3),p=8+I*.35*y(M*3),d=3+I*.46*y(M*3)+I*.36,g=M*4,e.size=1-Et(M-3),M>4&&(e.size=Et(M-4),u=19-20*Et((M-4)/3),p=8,d=3+6*y((M-4)*A/3))}if(e.mode===5){let[M,I,B,U]=i.planets[s%3];u=M+(U+3)*C(l),p=B+(U+3)*y(l),d=I+1+2*y(l),g=l}if((e.mode===2||!i.running)&&(u=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,d=.6,g=m=v=0),u*=1.48,e.origin){let M=Et((o-i.changed)/1.1);u=u*M+(e.origin.x-i.x)*(1-M),d=d*M+e.origin.y*(1-M),p=p*M+(e.origin.z-i.z)*(1-M),M===1&&(e.origin=null)}if(i.running||(e.drift=null),!an&&i.running&&t){let M=Xt(u,d,p);e.drift??=M.clone();let I=Math.min(t,.05);e.velocity.addScaledVector(M.sub(e.drift),I*92).multiplyScalar(Math.exp(-14*I)),e.drift.addScaledVector(e.velocity,I),e.mode!==4?(u=e.drift.x,d=e.drift.y,p=e.drift.z):e.drift.set(u,d,p)}else e.drift&&!an&&e.mode!==4&&(u=e.drift.x,d=e.drift.y,p=e.drift.z);break}}let P=yn||an?1:Et((e.transition+=t)*2);e.phase=P<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+u,d,i.z+p),P<1&&(a.lerp(e.from,1-P),a.y+=y(A*P)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(an?0:m,v,an?0:g);for(let b=0;b<2;b++){let M=b?-1:1;n.legs[b].rotation.x=f*(i.id==="fans"||i.id==="king"||i.id==="mega"||Kf.includes(i.id)?-1:M),n.arms[b].rotation.x=-x+M*f*.36,n.arms[b].rotation.z=M*(.16+_)}};var co=[];function i_(n){if(n){for(let t=co.length-1;t>=0;t--){let e=co[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),co.splice(t,1))}if(!(an||yo==="Low"||co.length>45))for(let t of Ce){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&Fe.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?Rn[Math.floor(ho*7)%6]:e===9?fe:Be,a=H(ee,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,co.push(a)}}}}}var Ha=.65,xn=null;function Er(n,t=!1){Dr();let e=Fe[n];xe!==e&&(xn=null),xe=e,Ye.hidden=!1,e.running&&t?Co(e):t&&(document.body.classList.contains("mobileWorld")?mn(e.x,2-e.z*.6,23):Ph(e)),ci()}function Ph(n){mn(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,zn*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=Fe[n.play.id];t.selected=n,Er(t.id)}};window.changeZone=n=>{xn=null,xe=null,Ye.hidden=!0,n>=5&&n!==12&&Dr()};window.unhookRide=()=>xn=null;function Co(n){cn(),n.view==="Overview"?Ph(n):xn=n}window.rideLens=n=>{if(!xn?.selected?.play||!n)return;let t=xn.selected.root.position,e=an?1:1-Math.exp(-n*5);ge+=(t.x-ge)*e,Ne+=(-.6*t.z+.8*t.y+1-Ne)*e,de+=(68/Math.max(xn.view==="Rider View"?11:19,zn*(xn.view==="Rider View"?8:13))-de)*e,ti(!1)};function s_(n,t){let e=n.t;if(n.id==="mystery"&&jx(n),(n.ship||n.cars||n.paths)&&Zx(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],xe===n&&ci()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])rs(n,s*3,2,8,25,fe);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],xe===n&&ci())}xe===n&&n.running&&t<.4&&e>=.4&&Ds(330,.18),xe===n&&Kf.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&Ds(360+e*115)}}var ed=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),Ga=localStorage.getItem("odd.layout")||"Auto Detect";function r_(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=Ha*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>Ha=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])Ie(n,(e===Ga?"\u2713 ":"")+e,()=>{Ga=e,localStorage.setItem("odd.layout",e),dialog.close(),Lh()}).className="chip"}function Lh(){let n=Ga==="Mobile Mode"||Ga==="Auto Detect"&&ed.matches;document.body.classList.toggle("mobileWorld",n),n&&!xe&&(de=68/23),os()}function o_(n){let t=Ce.find(i=>Ft.uid(i)===Ft.current());if(!t)return Nt("mine").click();let e=t.root.position;cn(),Lr=t,mn(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(xo++,li=t,de=68/18,Ao(1),ke(0))}function a_(){openPanel(),add(content,"h2","Explore"),Ie(content,"Reset to Office",()=>{dialog.close(),Nt("reset").click(),Nt("office").scrollIntoView()}).className="chip";for(let n of Cn.querySelectorAll(".districts button"))Ie(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&Nt("office").scrollIntoView()}).className="chip";for(let[n,t,e]of ka.slice(-5))Ie(content,n,()=>{dialog.close();let i=Ee();i?Za(i,{dest:{x:t,z:e}}):mn(t,-e*.6,52)}).className="chip";Ie(content,"Shops",Uh).className="chip",add(content,"h3","Play together");for(let n of Object.keys(Pi))Ie(content,Pi[n],()=>{dialog.close(),Ja(n)}).className="chip";for(let n of Object.values(Fe))Ie(content,n.title,()=>{dialog.close(),Nt("office").scrollIntoView(),kn(n.id)}).className="chip"}var nd=add(Cn,"div","","worldDock"),Dh=add(Cn,"div","","worldQuick");Cn.prepend(Dh);for(let[n,t]of[["World",a_],["Profile",()=>Nt("mine").click()],["Backpack",()=>Ft.backpack()],["Chat",()=>Nt("mail").click()],["Feed",()=>Nt("feedBtn").click()]])Ie(nd,n,t);function l_(){cn(),jn(),de=68/23,ti()}for(let[n,t]of[["Reset",l_],["Shops",Uh],["Follow Me",()=>o_(!0)],["Find",()=>Nt("find").click()],["Options",()=>Nt("settings").click()]])Ie(Dh,n,t);ed.onchange=Lh;Lh();for(let n of[Ye,nd,Dh]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var Tr=Object.fromEntries(Object.entries(Pi).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:ln.filter(e=>e.kind===n&&e.ride?.g).length}])),Ar=()=>Ft.current(),Wa=n=>Ce.find(t=>Ft.uid(t)===n),Ee=()=>Ft.member()?Wa(Ar()):null,Xa=document.createElement("div");Xa.id="invites";Cn.before(Xa);var id=0,wf=-1,Ef,Tf="",Af=!1,Sr=()=>Date.now()+id;function sd(n){let t=n.room,e=n.running;n.running=!!t?.start&&Sr()>=t.start&&(!t.end||Sr()<t.end),n.t=n.running?(Sr()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=Wa(t.owner)),n.id==="cake"&&(n.blown=0,rs(n,0,6,0,40)),n.id==="fans"&&rs(n,0,4,1,21),xe===n&&!n.classic&&(n.saved=[ge,Ne,68/de],Co(n),Ds(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,xn===n&&(xn=null))}function c_(n){if(n.now<wf)return;wf=n.now,id=n.now-Date.now();let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of Ce){let s=Ft.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&Ih(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),Ci(i),i.sharedSeat=null,Mo(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?Cf(i,a):(a.from&&Cf(i,{ride:a.from}),Ox(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(Fe),...Object.values(Tr)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=Wa(o.uid);if(l)if(a.push(l),i.classic){let c=ln.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),Ci(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Mo(l)):c&&l.sharedSeat!==c&&(Ci(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(ze===l&&(ze=null,Zt.classList.remove("choosing")),Qx(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(Ee())?Ee():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),sd(i)}p_(),n.win&&Ef!==n.win.round&&(Ef=n.win.round,Af&&n.now-n.win.stamp<15e3&&Ft.sync().then(()=>{Ee()&&Ft.toast("Mystery Collection \xB7 "+_h[n.win.pick])})),Af=!0,Xa.replaceChildren();for(let i of n.invites){let s=add(Xa,"div",(Wa(i.from)?.name||"A colleague")+" invited you to join "+(Fe[i.game]||Tr[i.game]).title+"! ");Ie(s,"JOIN",async()=>{await In("accept",i.id)&&rd(i.game)}),Ie(s,"DECLINE",()=>In("decline",i.id))}let e=JSON.stringify([Ar(),n.rooms]);(e!==Tf||n.moves[Ar()]?.stamp===n.now)&&(Tf=e,ci(),ke(0))}function rd(n){Fe[n]?Er(n,!0):Ja(n)}async function In(n,t="",e={},i=""){let s=Ar();try{let r=await Ft.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==Ar()?void 0:(c_(r),n==="invite"&&Ft.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&jn(),["start","accept","join","play","move"].includes(n)&&yn&&Nt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?xe&&(Ye.dataset.connection="offline"):Ft.toast(r.message)}}window.pullWorld=n=>In(n&&Ft.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Ft.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function h_(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of Ce)if(i!==Ee()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=Ie(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),In("invite",n.id,{},Ft.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function ci(){let n=xe;if(!n||Ye.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===Ar()),i=!!e&&t.seats[0]===e,s=(o,l)=>Ie(Ye,o,l);function r(o,l,c,h){let u=add(Ye,"select");u.setAttribute("aria-label",o),l.forEach((d,p)=>u.add(new Option(d,p))),u.value=c,u.onchange=()=>h(+u.value)}Ye.replaceChildren(),n.status=add(Ye,"strong"),od(n);let a=Ee()?.liveRoom;if(!Ft.member())add(Ye,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>rd(a)):s("Play",()=>kn(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=fo((n.col||0)+l,2),n.row=fo((n.row||0)+c,1),n.hookX=fo((n.hookX||0)+l,4),ke(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>In("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(Ye,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>h_(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>In("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,ci(),ke(0)}),s("Alien "+(e.alien?"\u2713":""),()=>In("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>In("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=Ee(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,ke(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(Ee()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],Co(n)})}s(br?"Mute":"Sound",()=>{Qf(),ci()}),s("\xD7",()=>{xe=null,xn=null,Ye.hidden=!0})}function od(n){let t=n.room,e=Math.ceil((t?.start-Sr())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{xe&&od(xe);for(let n of Object.values(Tr))n.room?.start&&!n.running&&Sr()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>Sr()/1e3;function Uh(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>Ie(content,n,()=>Ft.storeView(t)).className="chip")}Nt("shops").onclick=Uh;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Cn.contains(dialog)&&document.body.append(dialog)});function u_(){let n=Ee();if(!n)return Nt("mine").click();cn(),Lr=n,li=n,As=!0;let t=n.root.position;ge=t.x,Ne=-.6*t.z+.8*t.y+1.35,de=68/(document.body.classList.contains("mobileWorld")?16:26),Nt("follow").textContent="Follow \u2713",Nt("follow").setAttribute("aria-pressed","true"),ti(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var f_=Ie(Zt,"Find me",u_);f_.id="findMeNow";var bo=Ie(Zt,"Leave \xB7 \u96E2\u958B",()=>{let n=Ee()?.liveRoom;n&&In("leave",n)});bo.id="quitRide";bo.hidden=!0;var gr,dh=!1;function d_(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if(gr&&t.t-gr.t<440&&Math.hypot(t.x-gr.x,t.y-gr.y)<19){gr=null;let e=Ee();e&&Za(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else gr=t}function p_(){let n=Ee()?.liveRoom;bo.hidden=!n,Ns(),n?xe&&xe.id!==n&&(Fe[n]?Er(n):(xe=Tr[n],Ye.hidden=!1,ci())):xe?.mine&&(xe.mine=!1,xe=null,Ye.hidden=!0,xn=null),n&&xe&&(xe.mine=!0)}async function kn(n,t){let e=Ee(),i=Fe[n]||Tr[n];if(!e)return Fe[n]?Er(n,!0):(xe=i,Ye.hidden=!1,ci()),Ft.toast("Open your personal link to play");if(!dh){dh=!0;try{if(jn(),cn(),Fe[n]&&Dr(),n==="tuk"&&t==null&&(t=ln.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-ge,s.z+Ne/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await In("play",n,{slot:t}))return;xe=i,i.mine=!0,Ye.hidden=!0,Ns(),i.classic?(li=e,de=68/(document.body.classList.contains("mobileWorld")?21:44),Ao(1),ti()):(Ph(i),i.running&&Co(i)),ke(0)}finally{dh=!1}}}var m_={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,Li(0)-2],tuk:[136,6]};function Cf(n,t){let e=Fe[t.ride],i=m_[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&Dr(),n.next&&(n.next.owner=null),Ci(n),n.cell.owner=null;let r=Mn.filter(o=>!o.owner&&!o.station).sort((o,l)=>nn(o,s)-nn(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Mo(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,ts(a.x,a.z),a.z),n===Ee()){if(cn(),ze=null,Lr=n,t.jump&&n.pendingDrop&&nn(n.pendingDrop,t)<.01){ke(0);return}ge=a.x,Ne=1.4-a.z*.6,de=68/(document.body.classList.contains("mobileWorld")?22:46),ti(!1),ke(0)}}var g_={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let s=n.strip=add(Jt,"div","","rideStrip");s.dataset.facility=t,s.append(n.node),n.startBtn=Ie(s,g_[t]||"Start Ride",()=>kn(t)),n.startBtn.className="rideStart",n.more=Ie(s,"\xB7\xB7\xB7",()=>{xe=Fe[t]||Tr[t],Ye.hidden=!Ye.hidden,ci()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=Ee()?.liveRoom===t;if(n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(bo,n.more),bo.hidden=!1)),Bn(e,n.x,n.y,n.z),i){let[s,r]=Rs(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+s+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+r+"%, 100% - 82px)"}return!0};Ns();{let c=function(h){if(!s||!r||o&&an)return;o=an,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let u=Math.min(76,r*.32,s*.125);for(let d=0;d<2;d++){let p=o?.68:a+(d?1.94:.38),m=Math.floor(p/3.1),v=p%3.1;if(v>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+d)),f=s*(d?1-g:g),x=r*(.39+.065*Math.cos(m*3+d)),_=l[(m*3+d)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,v<.42){let A=v/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(f,x+(1-A)*r*.54),i.lineTo(f,x+(1-A)*r*.54+12),i.stroke();continue}let y=(v-.42)/2.06,C=u*(1-(1-y)**3),E=yo==="Low"?18:32;for(let A=0;A<E;A++){let P=A*Math.PI*2/E+m*.56,b=A%2?1:.68,M=Math.cos(P)*b,I=Math.sin(P)*b,B=f+C*M,U=x+C*I+y*y*u*.62;i.globalAlpha=Math.min(1,(1-y)*1.65),i.strokeStyle=A%3?_:"#fff3bc",i.lineWidth=A%2?2.5:1.7,i.beginPath(),i.moveTo(B,U),i.lineTo(B-M*C*.22,U-I*C*.22-y*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(B-1,U-1,2.6,2.6),A%4===0&&y>.18&&(i.globalAlpha*=.6+.4*Math.sin(A+y*19),i.fillRect(B-4,U,9,1.5),i.fillRect(B,U-4,1.5,9))}i.globalAlpha=1}},n=add(Zt,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
