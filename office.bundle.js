(()=>{var Ff=0,Ah=1,Of=2;var Lu=1,Bf=2,hi=3,Fi=0,an=1,_n=2,Ui=0,qs=1,Ch=2,Rh=3,Ih=4,zf=5,ls=100,kf=101,Vf=102,Hf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,pl=204,ml=205,Zf=206,Jf=207,$f=208,Kf=209,jf=210,Qf=211,td=212,ed=213,nd=214,gl=0,xl=1,_l=2,$s=3,yl=4,vl=5,Ml=6,bl=7,Du=0,id=1,sd=2,Ni=0,rd=1,od=2,ad=3,ld=4,cd=5,hd=6,ud=7;var Uu=300,Ks=301,js=302,Sl=303,wl=304,ra=306,El=1e3,us=1001,Tl=1002,On=1003,fd=1004;var oo=1005;var jn=1006,Ua=1007;var fs=1008;var mi=1009,Nu=1010,Fu=1011,Pr=1012,Oc=1013,ds=1014,fi=1015,Hr=1016,Bc=1017,zc=1018,Qs=1020,Ou=35902,Bu=1021,zu=1022,Fn=1023,ku=1024,Vu=1025,Ys=1026,tr=1027,Hu=1028,kc=1029,Gu=1030,Vc=1031;var Hc=1033,Lo=33776,Do=33777,Uo=33778,No=33779,Al=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Ul=37808,Nl=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Vl=37815,Hl=37816,Gl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Fo=36492,Zl=36494,Jl=36495,Wu=36283,$l=36284,Kl=36285,jl=36286;var Oo=2300,Ql=2301,Na=2302,Ph=2400,Lh=2401,Dh=2402;var dd=3200,pd=3201;var Xu=0,md=1,Li="",tn="srgb",sr="srgb-linear",oa="linear",ue="srgb";var Ps=7680;var Uh=519,gd=512,xd=513,_d=514,qu=515,yd=516,vd=517,Md=518,bd=519,Nh=35044;var Fh="300 es",di=2e3,Bo=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,tc=180/Math.PI;function Gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function Sd(n,t){return(n%t+t)%t}function Oa(n,t,e){return(1-e)*n+e*t}function Mr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var At=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],S=s[4],y=s[7],I=s[2],T=s[5],A=s[8];return r[0]=a*x+o*_+l*I,r[3]=a*g+o*S+l*T,r[6]=a*p+o*y+l*A,r[1]=c*x+h*_+u*I,r[4]=c*g+h*S+u*T,r[7]=c*p+h*y+u*A,r[2]=d*x+f*_+m*I,r[5]=d*g+f*S+m*T,r[8]=d*p+f*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Ot;function Yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wd(){let n=zo("canvas");return n.style.display="block",n}var Oh={};function Tr(n){n in Oh||(Oh[n]=!0,console.warn(n))}function Ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Td(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ad(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?oa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bh=[.64,.33,.3,.6,.15,.06],zh=[.2126,.7152,.0722],kh=[.3127,.329],Vh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[sr]:{primaries:Bh,whitePoint:kh,transfer:oa,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:zh,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:Bh,whitePoint:kh,transfer:ue,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:zh,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var Ls,ec=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ls===void 0&&(Ls=zo("canvas")),Ls.width=t.width,Ls.height=t.height;let i=Ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(za(s[a].image)):r.push(za(s[a]))}else r=za(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rd=0,yn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=jn,a=fs,o=Fn,l=mi,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Gr(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case El:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case El:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Uu;yn.DEFAULT_ANISOTROPY=1;var Re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,I=(p+1)/2,T=(h+d)/4,A=(u+x)/4,L=(m+g)/4;return S>y&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=A/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=L/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=L/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends nc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vo=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,_=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let I=Math.sqrt(S),T=Math.atan2(I,p*_);g=Math.sin(g*T)/I,o=Math.sin(o*T)/I}let y=o*_;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new R,Gh=new Bi,ps=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),lo.subVectors(this.max,br),Ds.subVectors(t.a,br),Us.subVectors(t.b,br),Ns.subVectors(t.c,br),Ti.subVectors(Us,Ds),Ai.subVectors(Ns,Us),es.subVectors(Ds,Ns);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-es.z,es.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,es.z,0,-es.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-es.y,es.x,0];return!Va(e,Ds,Us,Ns,lo)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,Ds,Us,Ns,lo))?!1:(co.crossVectors(Ti,Ai),e=[co.x,co.y,co.z],Va(e,Ds,Us,Ns,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ri=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,ao=new ps,Ds=new R,Us=new R,Ns=new R,Ti=new R,Ai=new R,es=new R,br=new R,lo=new R,co=new R,ns=new R;function Va(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Id=new ps,Sr=new R,Ha=new R,er=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Id.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Ha)),this.expandByPoint(Sr.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new R,Ga=new R,ho=new R,Ci=new R,Wa=new R,uo=new R,Xa=new R,Ho=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ga.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Ga);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=Ci.dot(this.direction),l=-Ci.dot(ho),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ga).addScaledVector(ho,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Wa.subVectors(e,t),uo.subVectors(i,t),Xa.crossVectors(Wa,uo);let a=this.direction.dot(Xa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let l=o*this.direction.dot(uo.crossVectors(Ci,uo));if(l<0)return null;let c=o*this.direction.dot(Wa.cross(Ci));if(c<0||l+c>a)return null;let h=-o*Ci.dot(Xa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,i){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(i,mn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(i,mn)),Ri.normalize(),fo.crossVectors(mn,Ri),s[0]=Ri.x,s[4]=fo.x,s[8]=mn.x,s[1]=Ri.y,s[5]=fo.y,s[9]=mn.y,s[2]=Ri.z,s[6]=fo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],S=i[7],y=i[11],I=i[15],T=s[0],A=s[4],L=s[8],M=s[12],v=s[1],C=s[5],k=s[9],B=s[13],X=s[2],j=s[6],q=s[10],nt=s[14],W=s[3],lt=s[7],pt=s[11],Tt=s[15];return r[0]=a*T+o*v+l*X+c*W,r[4]=a*A+o*C+l*j+c*lt,r[8]=a*L+o*k+l*q+c*pt,r[12]=a*M+o*B+l*nt+c*Tt,r[1]=h*T+u*v+d*X+f*W,r[5]=h*A+u*C+d*j+f*lt,r[9]=h*L+u*k+d*q+f*pt,r[13]=h*M+u*B+d*nt+f*Tt,r[2]=m*T+x*v+g*X+p*W,r[6]=m*A+x*C+g*j+p*lt,r[10]=m*L+x*k+g*q+p*pt,r[14]=m*M+x*B+g*nt+p*Tt,r[3]=_*T+S*v+y*X+I*W,r[7]=_*A+S*C+y*j+I*lt,r[11]=_*L+S*k+y*q+I*pt,r[15]=_*M+S*B+y*nt+I*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,S=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,y=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,I=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,T=e*_+i*S+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*p-i*d*p)*A,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*p+i*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*A,t[4]=S*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=y*A,t[9]=(m*u*r-h*x*r-m*i*f+e*x*f+h*i*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=I*A,t[13]=(h*x*s-m*u*s+m*i*d-e*x*d-h*i*g+e*u*g)*A,t[14]=(m*o*s-a*x*s-m*i*l+e*x*l+a*i*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,_=l*c,S=l*h,y=l*u,I=i.x,T=i.y,A=i.z;return s[0]=(1-(x+p))*I,s[1]=(f+y)*I,s[2]=(m-S)*I,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+S)*A,s[9]=(g-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(o===di)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Bo)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,m,x;if(o===di)m=(a+r)*u,x=-2*u;else if(o===Bo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new R,Un=new pe,Pd=new R(0,0,0),Ld=new R(1,1,1),Ri=new R,fo=new R,mn=new R,Wh=new pe,Xh=new Bi,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,qh=new R,Os=new Bi,ai=new pe,po=new R,wr=new R,Ud=new R,Nd=new Bi,Yh=new R(1,0,0),Zh=new R(0,1,0),Jh=new R(0,0,1),$h={type:"added"},Fd={type:"removed"},Bs={type:"childadded",child:null},qa={type:"childremoved",child:null},Ke=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new Qn,i=new Bi,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ot}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(wr,po,this.up):ai.lookAt(po,wr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ai),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new R(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new R,li=new R,Ya=new R,ci=new R,zs=new R,ks=new R,Kh=new R,Za=new R,Ja=new R,$a=new R,Ka=new Re,ja=new Re,Qa=new Re,cs=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),li.subVectors(i,e),Ya.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(li),l=Nn.dot(Ya),c=li.dot(li),h=li.dot(Ya),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ka.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,i),Qa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(Qa,r.z),a}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),li.subVectors(t,e),Nn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Nn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,i),ks.subVectors(r,i),Za.subVectors(t,i);let l=zs.dot(Za),c=ks.dot(Za);if(l<=0&&c<=0)return e.copy(i);Ja.subVectors(t,s);let h=zs.dot(Ja),u=ks.dot(Ja);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(zs,a);$a.subVectors(t,r);let f=zs.dot($a),m=ks.dot($a);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ks,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Kh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Kh,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},mo={h:0,s:0,l:0};function tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Sd(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=tl(a,r,t+1/3),this.g=tl(a,r,t),this.b=tl(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ne.fromWorkingColorSpace(Je.copy(this),t),Math.round($e(Je.r*255,0,255))*65536+Math.round($e(Je.g*255,0,255))*256+Math.round($e(Je.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=tn){ne.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(mo);let i=Oa(Ii.h,mo.h,e),s=Oa(Ii.s,mo.s,e),r=Oa(Ii.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new qt;qt.NAMES=Zu;var Od=0,zi=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gr(),this.name="",this.blending=qs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new R,go=new At,ln=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nh,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nh&&(t.usage=this.usage),t}};var Wo=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bd=0,En=new pe,el=new Ke,Vs=new R,gn=new ps,Er=new ps,Ve=new R,He=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(gn.min,Er.min),gn.expandByPoint(Ve),Ve.addVectors(gn.max,Er.max),gn.expandByPoint(Ve)):(gn.expandByPoint(Er.min),gn.expandByPoint(Er.max))}gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),Ve.add(Vs)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new R,l[L]=new R;let c=new R,h=new R,u=new R,d=new At,f=new At,m=new At,x=new R,g=new R;function p(L,M,v){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[L].add(x),o[M].add(x),o[v].add(x),l[L].add(g),l[M].add(g),l[v].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,M=_.length;L<M;++L){let v=_[L],C=v.start,k=v.count;for(let B=C,X=C+k;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new R,y=new R,I=new R,T=new R;function A(L){I.fromBufferAttribute(s,L),T.copy(I);let M=o[L];S.copy(M),S.sub(I.multiplyScalar(I.dot(M))).normalize(),y.crossVectors(T,M);let C=y.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,C)}for(let L=0,M=_.length;L<M;++L){let v=_[L],C=v.start,k=v.count;for(let B=C,X=C+k;B<X;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ln(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new pe,is=new Ho,xo=new er,Qh=new R,_o=new R,yo=new R,vo=new R,nl=new R,Mo=new R,tu=new R,bo=new R,Le=class extends Ke{constructor(t=new He,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(nl.fromBufferAttribute(u,t),a?Mo.addScaledVector(nl,h):Mo.addScaledVector(nl.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(xo.containsPoint(is.origin)===!1&&(is.intersectSphere(xo,Qh)===null||is.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),is.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,I=S;y<I;y+=3){let T=o.getX(y),A=o.getX(y+1),L=o.getX(y+2);s=So(this,p,t,i,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=So(this,a,t,i,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,I=S;y<I;y+=3){let T=y,A=y+1,L=y+2;s=So(this,p,t,i,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,S=g+1,y=g+2;s=So(this,a,t,i,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zd(n,t,e,i,s,r,a,o){let l;if(t.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function So(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,_o),n.getVertexPosition(l,yo),n.getVertexPosition(c,vo);let h=zd(n,t,e,i,_o,yo,vo,tu);if(h){let u=new R;cs.getBarycoord(tu,_o,yo,vo,u),s&&(h.uv=cs.getInterpolatedAttribute(s,o,l,c,u,new At)),r&&(h.uv1=cs.getInterpolatedAttribute(r,o,l,c,u,new At)),a&&(h.normal=cs.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};cs.getNormal(_o,yo,vo,d.normal),h.face=d,h.barycoord=u}return h}var Tn=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(x,g,p,_,S,y,I,T,A,L,M){let v=y/A,C=I/L,k=y/2,B=I/2,X=T/2,j=A+1,q=L+1,nt=0,W=0,lt=new R;for(let pt=0;pt<q;pt++){let Tt=pt*C-B;for(let Ht=0;Ht<j;Ht++){let de=Ht*v-k;lt[x]=de*_,lt[g]=Tt*S,lt[p]=X,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[p]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ht/A),u.push(1-pt/L),nt+=1}}for(let pt=0;pt<L;pt++)for(let Tt=0;Tt<A;Tt++){let Ht=d+Tt+j*pt,de=d+Tt+j*(pt+1),Z=d+(Tt+1)+j*(pt+1),it=d+(Tt+1)+j*pt;l.push(Ht,de,it),l.push(de,Z,it),W+=6}o.addGroup(f,W,M),f+=W,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let s in i)t[s]=i[s]}return t}function kd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Vd={clone:nr,merge:Qe},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new R,eu=new At,nu=new At,xn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Gs=1,sc=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new xn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new xn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new xn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new xn(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new xn(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Yo=class extends yn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rc=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ui});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=jn),new sc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},il=new R,Wd=new R,Xd=new Ot,ui=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=il.subVectors(i,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(il),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xd.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new er,wo=new R,Lr=class{constructor(t=new ui,e=new ui,i=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,g-f,y-p).normalize(),i[1].setComponents(l+r,d+c,g+f,y+p).normalize(),i[2].setComponents(l+a,d+h,g+m,y+_).normalize(),i[3].setComponents(l-a,d-h,g-m,y-_).normalize(),i[4].setComponents(l-o,d-u,g-x,y-S).normalize(),e===di)i[5].setComponents(l+o,d+u,g+x,y+S).normalize();else if(e===Bo)i[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $u(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qd(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ms=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-a;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let S=_+c*p,y=_+c*(p+1),I=_+1+c*(p+1),T=_+1+c*p;f.push(S,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,y0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,M0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:$d,alphatest_fragment:Kd,alphatest_pars_fragment:jd,aomap_fragment:Qd,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:fp,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:bp,colorspace_fragment:Sp,colorspace_pars_fragment:wp,envmap_fragment:Ep,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:zp,envmap_vertex:Rp,fog_vertex:Ip,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:jp,map_fragment:Qp,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:lm,morphtarget_vertex:cm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:fm,normal_pars_vertex:dm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:ym,opaque_fragment:vm,packing:Mm,premultiplied_alpha_fragment:bm,project_vertex:Sm,dithering_fragment:wm,dithering_pars_fragment:Em,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Rm,shadowmap_vertex:Im,shadowmask_pars_fragment:Pm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Um,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:zm,transmission_fragment:km,transmission_pars_fragment:Vm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:$m,cube_frag:Km,depth_vert:jm,depth_frag:Qm,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:f0,meshnormal_frag:d0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:y0,points_vert:v0,points_frag:M0,shadow_vert:b0,shadow_frag:S0,sprite_vert:w0,sprite_frag:E0},st={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Kn={basic:{uniforms:Qe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Qe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new qt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Qe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Qe([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Qe([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new qt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Qe([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Qe([st.points,st.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Qe([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Qe([st.common,st.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Qe([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Qe([st.sprite,st.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Qe([st.common,st.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Qe([st.lights,st.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Kn.physical={uniforms:Qe([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Eo={r:0,b:0,g:0},rs=new Qn,T0=new pe;function A0(n,t,e,i,s,r,a){let o=new qt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function x(_){let S=!1,y=m(_);y===null?p(o,l):y&&y.isColor&&(p(y,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,S){let y=m(S);y&&(y.isCubeTexture||y.mapping===ra)?(h===void 0&&(h=new Le(new Tn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:nr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(S.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(rs)),h.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Le(new ms(2,2),new An({name:"BackgroundMaterial",uniforms:nr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,S){_.getRGB(Eo,Ju(n)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g}}function C0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,C,k,B,X){let j=!1,q=u(B,k,C);r!==q&&(r=q,c(r.object)),j=f(v,B,k,X),j&&m(v,B,k,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(v,C,k,B),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,C,k){let B=k.wireframe===!0,X=i[v.id];X===void 0&&(X={},i[v.id]=X);let j=X[C.id];j===void 0&&(j={},X[C.id]=j);let q=j[B];return q===void 0&&(q=d(l()),j[B]=q),q}function d(v){let C=[],k=[],B=[];for(let X=0;X<e;X++)C[X]=0,k[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,C,k,B){let X=r.attributes,j=C.attributes,q=0,nt=k.getAttributes();for(let W in nt)if(nt[W].location>=0){let pt=X[W],Tt=j[W];if(Tt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Tt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Tt=v.instanceColor)),pt===void 0||pt.attribute!==Tt||Tt&&pt.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function m(v,C,k,B){let X={},j=C.attributes,q=0,nt=k.getAttributes();for(let W in nt)if(nt[W].location>=0){let pt=j[W];pt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));let Tt={};Tt.attribute=pt,pt&&pt.data&&(Tt.data=pt.data),X[W]=Tt,q++}r.attributes=X,r.attributesNum=q,r.index=B}function x(){let v=r.newAttributes;for(let C=0,k=v.length;C<k;C++)v[C]=0}function g(v){p(v,0)}function p(v,C){let k=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),X[v]!==C&&(n.vertexAttribDivisor(v,C),X[v]=C)}function _(){let v=r.newAttributes,C=r.enabledAttributes;for(let k=0,B=C.length;k<B;k++)C[k]!==v[k]&&(n.disableVertexAttribArray(k),C[k]=0)}function S(v,C,k,B,X,j,q){q===!0?n.vertexAttribIPointer(v,C,k,X,j):n.vertexAttribPointer(v,C,k,B,X,j)}function y(v,C,k,B){x();let X=B.attributes,j=k.getAttributes(),q=C.defaultAttributeValues;for(let nt in j){let W=j[nt];if(W.location>=0){let lt=X[nt];if(lt===void 0&&(nt==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),nt==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let pt=lt.normalized,Tt=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;let de=Ht.buffer,Z=Ht.type,it=Ht.bytesPerElement,bt=Z===n.INT||Z===n.UNSIGNED_INT||lt.gpuType===Oc;if(lt.isInterleavedBufferAttribute){let ct=lt.data,Pt=ct.stride,Ut=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let Gt=0;Gt<W.locationSize;Gt++)p(W.location+Gt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)g(W.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Gt=0;Gt<W.locationSize;Gt++)S(W.location+Gt,Tt/W.locationSize,Z,pt,Pt*it,(Ut+Tt/W.locationSize*Gt)*it,bt)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,lt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ct=0;ct<W.locationSize;ct++)S(W.location+ct,Tt/W.locationSize,Z,pt,Tt*it,Tt/W.locationSize*ct*it,bt)}}else if(q!==void 0){let pt=q[nt];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(W.location,pt);break;case 3:n.vertexAttrib3fv(W.location,pt);break;case 4:n.vertexAttrib4fv(W.location,pt);break;default:n.vertexAttrib1fv(W.location,pt)}}}}_()}function I(){L();for(let v in i){let C=i[v];for(let k in C){let B=C[k];for(let X in B)h(B[X].object),delete B[X];delete C[k]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let C=i[v.id];for(let k in C){let B=C[k];for(let X in B)h(B[X].object),delete B[X];delete C[k]}delete i[v.id]}function A(v){for(let C in i){let k=i[C];if(k[v.id]===void 0)continue;let B=k[v.id];for(let X in B)h(B[X].object),delete B[X];delete k[v.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function R0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function I0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let L=A===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==mi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function P0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ui,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,S,f);for(let I=0;I!==S;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function L0(n){let t=new WeakMap;function e(a,o){return o===Sl?a.mapping=Ks:o===wl&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sl||o===wl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ki=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xs=4,iu=[.125,.215,.35,.446,.526,.582],hs=20,sl=new ki,su=new qt,rl=null,ol=0,al=0,ll=!1,as=(1+Math.sqrt(5))/2,Ws=1/as,ru=[new R(-as,Ws,0),new R(as,Ws,0),new R(-Ws,0,as),new R(Ws,0,as),new R(0,as,-Ws),new R(0,as,Ws),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rl,ol,al),this._renderer.xr.enabled=ll,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Hr,format:Fn,colorSpace:sr,depthBuffer:!1},s=ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=U0(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,sl)}_sceneToCubeUV(t,e,i,s){let o=new xn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(su),h.toneMapping=Ni,h.autoClear=!1;let f=new xi({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new Le(new Tn,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(su),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let S=this._cubeSize;To(s,_*S,p>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ks||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;To(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ru[(s-r-1)%ru.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Le(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let p=[],_=0;for(let A=0;A<hs;++A){let L=A/x,M=Math.exp(-L*L/2);p.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-i;let y=this._sizeLods[s],I=3*y*(s>S-Xs?s-S+Xs:0),T=4*(this._cubeSize-y);To(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(u,sl)}};function D0(n){let t=[],e=[],i=[],s=n,r=n-Xs+1+iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Xs?l=iu[a-n+Xs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),S=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,L=T>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];_.set(M,x*m*T),S.set(d,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let I=new He;I.setAttribute("position",new ln(_,x)),I.setAttribute("uv",new ln(S,g)),I.setAttribute("faceIndex",new ln(y,p)),t.push(I),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ou(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function U0(n,t,e){let i=new Float32Array(hs),s=new R(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function au(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function lu(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function N0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sl||l===wl,h=l===Ks||l===js;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Zo(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Zo(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function F0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function O0(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let S=0,y=_.length;S<y;S+=3){let I=_[S+0],T=_[S+1],A=_[S+2];d.push(I,T,T,A,A,I)}}else if(m!==void 0){let _=m.array;x=m.version;for(let S=0,y=_.length/3-1;S<y;S+=3){let I=S+0,T=S+1,A=S+2;d.push(I,T,T,A,A,I)}}else return;let g=new(Yu(d)?Xo:Wo)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function B0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function k0(n,t,e){let i=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*u),A=new Vo(T,y,I,u);A.type=fi,A.needsUpdate=!0;let L=S*4;for(let v=0;v<u;v++){let C=g[v],k=p[v],B=_[v],X=y*I*4*v;for(let j=0;j<C.count;j++){let q=j*L;f===!0&&(s.fromBufferAttribute(C,j),T[X+q+0]=s.x,T[X+q+1]=s.y,T[X+q+2]=s.z,T[X+q+3]=0),m===!0&&(s.fromBufferAttribute(k,j),T[X+q+4]=s.x,T[X+q+5]=s.y,T[X+q+6]=s.z,T[X+q+7]=0),x===!0&&(s.fromBufferAttribute(B,j),T[X+q+8]=s.x,T[X+q+9]=s.y,T[X+q+10]=s.z,T[X+q+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new At(y,I)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Jo=class extends yn{constructor(t,e,i,s,r,a,o,l,c,h=Ys){if(h!==Ys&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ys&&(i=ds),i===void 0&&h===tr&&(i=Qs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ku=new yn,cu=new Jo(1,1),ju=new Vo,Qu=new ic,tf=new Yo,hu=[],uu=[],fu=new Float32Array(16),du=new Float32Array(9),pu=new Float32Array(4);function rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function aa(n,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;pu.set(i),n.uniformMatrix2fv(this.addr,!1,pu),Oe(e,i)}}function Y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;du.set(i),n.uniformMatrix3fv(this.addr,!1,du),Oe(e,i)}}function Z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;fu.set(i),n.uniformMatrix4fv(this.addr,!1,fu),Oe(e,i)}}function J0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function Q0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cu.compareFunction=qu,r=cu):r=Ku,e.setTexture2D(t||r,s)}function sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qu,s)}function rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tf,s)}function og(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ju,s)}function ag(n){switch(n){case 5126:return H0;case 35664:return G0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function lg(n,t){n.uniform1fv(this.addr,t)}function cg(n,t){let e=rr(t,this.size,2);n.uniform2fv(this.addr,e)}function hg(n,t){let e=rr(t,this.size,3);n.uniform3fv(this.addr,e)}function ug(n,t){let e=rr(t,this.size,4);n.uniform4fv(this.addr,e)}function fg(n,t){let e=rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dg(n,t){let e=rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pg(n,t){let e=rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mg(n,t){n.uniform1iv(this.addr,t)}function gg(n,t){n.uniform2iv(this.addr,t)}function xg(n,t){n.uniform3iv(this.addr,t)}function _g(n,t){n.uniform4iv(this.addr,t)}function yg(n,t){n.uniform1uiv(this.addr,t)}function vg(n,t){n.uniform2uiv(this.addr,t)}function Mg(n,t){n.uniform3uiv(this.addr,t)}function bg(n,t){n.uniform4uiv(this.addr,t)}function Sg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ku,r[a])}function wg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qu,r[a])}function Eg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tf,r[a])}function Tg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ju,r[a])}function Ag(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return vg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}var oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},cl=/(\w+)(\])?(\[|\.)?/g;function mu(n,t){n.seq.push(t),n.map[t.id]=t}function Cg(n,t,e){let i=n.name,s=i.length;for(cl.lastIndex=0;;){let r=cl.exec(i),a=cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mu(e,c===void 0?new oc(o,n,t):new ac(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new lc(o),mu(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Cg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Rg=37297,Ig=0;function Pg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xu=new Ot;function Lg(n){ne._getMatrix(xu,ne.workingColorSpace,n);let t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _u(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pg(n.getShaderSource(t),a)}else return s}function Dg(n,t){let e=Lg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ug(n,t){let e;switch(t){case rd:e="Linear";break;case od:e="Reinhard";break;case ad:e="Cineon";break;case ld:e="ACESFilmic";break;case hd:e="AgX";break;case ud:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new R;function Ng(){ne.getLuminanceCoefficients(Ao);let n=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Og(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ar(n){return n!==""}function yu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(n){return n.replace(zg,Vg)}var kg=new Map;function Vg(n,t){let e=zt[t];if(e===void 0){let i=kg.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cc(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(Hg,Gg)}function Gg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Wg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Xg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case js:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function Yg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),c=Xg(e),h=qg(e),u=Yg(e),d=Zg(e),f=Fg(e),m=Og(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(g=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?zt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=cc(a),a=yu(a,e),a=vu(a,e),o=cc(o),o=yu(o,e),o=vu(o,e),a=Mu(a),o=Mu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+g+a,y=_+p+o,I=gu(s,s.VERTEX_SHADER,S),T=gu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(T).trim(),j=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,T);else{let nt=_u(s,I,"vertex"),W=_u(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+nt+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||X==="")&&(q=!1);q&&(C.diagnostics={runnable:j,programLog:k,vertexShader:{log:B,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(I),s.deleteShader(T),L=new Js(s,x),M=Bg(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Rg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var $g=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uc(t),e.set(t,i)),i}},uc=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Kg(n,t,e,i,s,r,a){let o=new Go,l=new hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,v,C,k,B){let X=k.fog,j=B.geometry,q=M.isMeshStandardMaterial?k.environment:null,nt=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),W=nt&&nt.mapping===ra?nt.image.height:null,lt=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=pt!==void 0?pt.length:0,Ht=0;j.morphAttributes.position!==void 0&&(Ht=1),j.morphAttributes.normal!==void 0&&(Ht=2),j.morphAttributes.color!==void 0&&(Ht=3);let de,Z,it,bt;if(lt){let he=Kn[lt];de=he.vertexShader,Z=he.fragmentShader}else de=M.vertexShader,Z=M.fragmentShader,l.update(M),it=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);let ct=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),Ut=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,Ae=!!M.map,te=!!M.matcap,Pe=!!nt,N=!!M.aoMap,Sn=!!M.lightMap,Zt=!!M.bumpMap,Jt=!!M.normalMap,Rt=!!M.displacementMap,xe=!!M.emissiveMap,Ct=!!M.metalnessMap,E=!!M.roughnessMap,b=M.anisotropy>0,O=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,St=M.transmission>0,ht=b&&!!M.anisotropyMap,mt=O&&!!M.clearcoatMap,ee=O&&!!M.clearcoatNormalMap,tt=O&&!!M.clearcoatRoughnessMap,gt=Q&&!!M.iridescenceMap,It=Q&&!!M.iridescenceThicknessMap,Lt=Y&&!!M.sheenColorMap,xt=Y&&!!M.sheenRoughnessMap,$t=!!M.specularMap,Bt=!!M.specularColorMap,me=!!M.specularIntensityMap,P=St&&!!M.transmissionMap,ot=St&&!!M.thicknessMap,G=!!M.gradientMap,$=!!M.alphaMap,dt=M.alphaTest>0,ut=!!M.alphaHash,Nt=!!M.extensions,Ce=Ni;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ce=n.toneMapping);let Ye={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:de,fragmentShader:Z,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&B.instanceColor!==null,instancingMorph:Ut&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:sr,alphaToCoverage:!!M.alphaToCoverage,map:Ae,matcap:te,envMap:Pe,envMapMode:Pe&&nt.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Sn,bumpMap:Zt,normalMap:Jt,displacementMap:d&&Rt,emissiveMap:xe,normalMapObjectSpace:Jt&&M.normalMapType===md,normalMapTangentSpace:Jt&&M.normalMapType===Xu,metalnessMap:Ct,roughnessMap:E,anisotropy:b,anisotropyMap:ht,clearcoat:O,clearcoatMap:mt,clearcoatNormalMap:ee,clearcoatRoughnessMap:tt,dispersion:J,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:Y,sheenColorMap:Lt,sheenRoughnessMap:xt,specularMap:$t,specularColorMap:Bt,specularIntensityMap:me,transmission:St,transmissionMap:P,thicknessMap:ot,gradientMap:G,opaque:M.transparent===!1&&M.blending===qs&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:dt,alphaHash:ut,combine:M.combine,mapUv:Ae&&x(M.map.channel),aoMapUv:N&&x(M.aoMap.channel),lightMapUv:Sn&&x(M.lightMap.channel),bumpMapUv:Zt&&x(M.bumpMap.channel),normalMapUv:Jt&&x(M.normalMap.channel),displacementMapUv:Rt&&x(M.displacementMap.channel),emissiveMapUv:xe&&x(M.emissiveMap.channel),metalnessMapUv:Ct&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:ht&&x(M.anisotropyMap.channel),clearcoatMapUv:mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(M.sheenRoughnessMap.channel),specularMapUv:$t&&x(M.specularMap.channel),specularColorMapUv:Bt&&x(M.specularColorMap.channel),specularIntensityMapUv:me&&x(M.specularIntensityMap.channel),transmissionMapUv:P&&x(M.transmissionMap.channel),thicknessMapUv:ot&&x(M.thicknessMap.channel),alphaMapUv:$&&x(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Jt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Ae||$),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ae&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(v,M),S(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let v=m[M.type],C;if(v){let k=Kn[v];C=Vd.clone(k.uniforms)}else C=M.uniforms;return C}function I(M,v){let C;for(let k=0,B=h.length;k<B;k++){let X=h[k];if(X.cacheKey===v){C=X,++C.usedTimes;break}}return C===void 0&&(C=new Jg(n,v,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function jg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Su(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Qg),i.length>1&&i.sort(d||Su),s.length>1&&s.sort(d||Su)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function t1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wu,n.set(i,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function e1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new qt};break;case"SpotLight":e={position:new R,direction:new R,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function n1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var i1=0;function s1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function r1(n){let t=new e1,e=n1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,r=new pe,a=new pe;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,S=0,y=0,I=0,T=0,A=0;c.sort(s1);for(let M=0,v=c.length;M<v;M++){let C=c[M],k=C.color,B=C.intensity,X=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],B);A++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let nt=C.shadow,W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=q,f++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(k).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[x]=q;let nt=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,nt.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=nt.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=j,y++}x++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(k).multiplyScalar(B),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=q,g++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let nt=C.shadow,W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=C.shadow.matrix,S++}i.point[m]=q,m++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(B),q.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==I||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=I,L.numLightProbes=A,i.version=i1++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let S=c[p];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Eu(n){let t=new r1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function o1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Eu(n),t.set(s,[o])):r>=a.length?(o=new Eu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var fc=class extends zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function c1(n,t,e){let i=new Lr,s=new At,r=new At,a=new Re,o=new fc({depthPacking:pd}),l=new dc,c={},h=e.maxTextureSize,u={[Fi]:an,[an]:Fi,[_n]:_n},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:a1,fragmentShader:l1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let p=this.type;this.render=function(T,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ui),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=p!==hi&&this.type===hi,X=p===hi&&this.type!==hi;for(let j=0,q=T.length;j<q;j++){let nt=T[j],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let lt=W.getFrameExtents();if(s.multiply(lt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||B===!0||X===!0){let Tt=this.type!==hi?{minFilter:On,magFilter:On}:{};W.map!==null&&W.map.dispose(),W.map=new gi(s.x,s.y,Tt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let pt=W.getViewportCount();for(let Tt=0;Tt<pt;Tt++){let Ht=W.getViewport(Tt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),k.viewport(a),W.updateMatrices(nt,Tt),i=W.getFrustum(),y(A,L,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&_(W,L),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,v,C)};function _(T,A){let L=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,L,f,x,null)}function S(T,A,L,M){let v=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=L.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=v.uuid,B=A.uuid,X=c[k];X===void 0&&(X={},c[k]=X);let j=X[B];j===void 0&&(j=v.clone(),X[B]=j,A.addEventListener("dispose",I)),v=j}if(v.visible=A.visible,v.wireframe=A.wireframe,M===hi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=n.properties.get(v);k.light=L}return v}function y(T,A,L,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===hi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let B=t.update(T),X=T.material;if(Array.isArray(X)){let j=B.groups;for(let q=0,nt=j.length;q<nt;q++){let W=j[q],lt=X[W.materialIndex];if(lt&&lt.visible){let pt=S(T,lt,M,v);T.onBeforeShadow(n,T,A,L,B,pt,W),n.renderBufferDirect(L,null,B,pt,T,W),T.onAfterShadow(n,T,A,L,B,pt,W)}}}else if(X.visible){let j=S(T,X,M,v);T.onBeforeShadow(n,T,A,L,B,j,null),n.renderBufferDirect(L,null,B,j,T,null),T.onAfterShadow(n,T,A,L,B,j,null)}}let k=T.children;for(let B=0,X=k.length;B<X;B++)y(k[B],A,L,M,v)}function I(T){T.target.removeEventListener("dispose",I);for(let L in c){let M=c[L],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var h1={[gl]:xl,[_l]:Ml,[yl]:bl,[$s]:vl,[xl]:gl,[Ml]:_l,[bl]:yl,[vl]:$s};function u1(n,t){function e(){let P=!1,ot=new Re,G=null,$=new Re(0,0,0,0);return{setMask:function(dt){G!==dt&&!P&&(n.colorMask(dt,dt,dt,dt),G=dt)},setLocked:function(dt){P=dt},setClear:function(dt,ut,Nt,Ce,Ye){Ye===!0&&(dt*=Ce,ut*=Ce,Nt*=Ce),ot.set(dt,ut,Nt,Ce),$.equals(ot)===!1&&(n.clearColor(dt,ut,Nt,Ce),$.copy(ot))},reset:function(){P=!1,G=null,$.set(-1,0,0,0)}}}function i(){let P=!1,ot=!1,G=null,$=null,dt=null;return{setReversed:function(ut){if(ot!==ut){let Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=dt;dt=null,this.setClear(Ce)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?ct(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(ut){G!==ut&&!P&&(n.depthMask(ut),G=ut)},setFunc:function(ut){if(ot&&(ut=h1[ut]),$!==ut){switch(ut){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=ut}},setLocked:function(ut){P=ut},setClear:function(ut){dt!==ut&&(ot&&(ut=1-ut),n.clearDepth(ut),dt=ut)},reset:function(){P=!1,G=null,$=null,dt=null,ot=!1}}}function s(){let P=!1,ot=null,G=null,$=null,dt=null,ut=null,Nt=null,Ce=null,Ye=null;return{setTest:function(he){P||(he?ct(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(he){ot!==he&&!P&&(n.stencilMask(he),ot=he)},setFunc:function(he,Pn,ii){(G!==he||$!==Pn||dt!==ii)&&(n.stencilFunc(he,Pn,ii),G=he,$=Pn,dt=ii)},setOp:function(he,Pn,ii){(ut!==he||Nt!==Pn||Ce!==ii)&&(n.stencilOp(he,Pn,ii),ut=he,Nt=Pn,Ce=ii)},setLocked:function(he){P=he},setClear:function(he){Ye!==he&&(n.clearStencil(he),Ye=he)},reset:function(){P=!1,ot=null,G=null,$=null,dt=null,ut=null,Nt=null,Ce=null,Ye=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,S=null,y=null,I=null,T=null,A=new qt(0,0,0),L=0,M=!1,v=null,C=null,k=null,B=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=nt>=2);let lt=null,pt={},Tt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),de=new Re().fromArray(Tt),Z=new Re().fromArray(Ht);function it(P,ot,G,$){let dt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(P,ut),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<G;Nt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ot+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ut}let bt={};bt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc($s),Zt(!1),Jt(Ah),ct(n.CULL_FACE),N(Ui);function ct(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Pt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ut(P,ot){return u[P]!==ot?(n.bindFramebuffer(P,ot),u[P]=ot,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Gt(P,ot){let G=f,$=!1;if(P){G=d.get(ot),G===void 0&&(G=[],d.set(ot,G));let dt=P.textures;if(G.length!==dt.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Nt=dt.length;ut<Nt;ut++)G[ut]=n.COLOR_ATTACHMENT0+ut;G.length=dt.length,$=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,$=!0);$&&n.drawBuffers(G)}function Ae(P){return m!==P?(n.useProgram(P),m=P,!0):!1}let te={[ls]:n.FUNC_ADD,[kf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};te[Hf]=n.MIN,te[Gf]=n.MAX;let Pe={[Wf]:n.ZERO,[Xf]:n.ONE,[qf]:n.SRC_COLOR,[pl]:n.SRC_ALPHA,[jf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[Zf]:n.DST_ALPHA,[Yf]:n.ONE_MINUS_SRC_COLOR,[ml]:n.ONE_MINUS_SRC_ALPHA,[Kf]:n.ONE_MINUS_DST_COLOR,[Jf]:n.ONE_MINUS_DST_ALPHA,[Qf]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[ed]:n.CONSTANT_ALPHA,[nd]:n.ONE_MINUS_CONSTANT_ALPHA};function N(P,ot,G,$,dt,ut,Nt,Ce,Ye,he){if(P===Ui){x===!0&&(Pt(n.BLEND),x=!1);return}if(x===!1&&(ct(n.BLEND),x=!0),P!==zf){if(P!==g||he!==M){if((p!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,y=ls),he)switch(P){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ch:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ch:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}_=null,S=null,I=null,T=null,A.set(0,0,0),L=0,g=P,M=he}return}dt=dt||ot,ut=ut||G,Nt=Nt||$,(ot!==p||dt!==y)&&(n.blendEquationSeparate(te[ot],te[dt]),p=ot,y=dt),(G!==_||$!==S||ut!==I||Nt!==T)&&(n.blendFuncSeparate(Pe[G],Pe[$],Pe[ut],Pe[Nt]),_=G,S=$,I=ut,T=Nt),(Ce.equals(A)===!1||Ye!==L)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Ye),A.copy(Ce),L=Ye),g=P,M=!1}function Sn(P,ot){P.side===_n?Pt(n.CULL_FACE):ct(n.CULL_FACE);let G=P.side===an;ot&&(G=!G),Zt(G),P.blending===qs&&P.transparent===!1?N(Ui):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let $=P.stencilWrite;o.setTest($),$&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(P){v!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),v=P)}function Jt(P){P!==Ff?(ct(n.CULL_FACE),P!==C&&(P===Ah?n.cullFace(n.BACK):P===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),C=P}function Rt(P){P!==k&&(q&&n.lineWidth(P),k=P)}function xe(P,ot,G){P?(ct(n.POLYGON_OFFSET_FILL),(B!==ot||X!==G)&&(n.polygonOffset(ot,G),B=ot,X=G)):Pt(n.POLYGON_OFFSET_FILL)}function Ct(P){P?ct(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function E(P){P===void 0&&(P=n.TEXTURE0+j-1),lt!==P&&(n.activeTexture(P),lt=P)}function b(P,ot,G){G===void 0&&(lt===null?G=n.TEXTURE0+j-1:G=lt);let $=pt[G];$===void 0&&($={type:void 0,texture:void 0},pt[G]=$),($.type!==P||$.texture!==ot)&&(lt!==G&&(n.activeTexture(G),lt=G),n.bindTexture(P,ot||bt[P]),$.type=P,$.texture=ot)}function O(){let P=pt[lt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(P){de.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),de.copy(P))}function xt(P){Z.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Z.copy(P))}function $t(P,ot){let G=c.get(ot);G===void 0&&(G=new WeakMap,c.set(ot,G));let $=G.get(P);$===void 0&&($=n.getUniformBlockIndex(ot,P.name),G.set(P,$))}function Bt(P,ot){let $=c.get(ot).get(P);l.get(ot)!==$&&(n.uniformBlockBinding(ot,$,P.__bindingPointIndex),l.set(ot,$))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,pt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,S=null,y=null,I=null,T=null,A=new qt(0,0,0),L=0,M=!1,v=null,C=null,k=null,B=null,X=null,de.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Pt,bindFramebuffer:Ut,drawBuffers:Gt,useProgram:Ae,setBlending:N,setMaterial:Sn,setFlipSided:Zt,setCullFace:Jt,setLineWidth:Rt,setPolygonOffset:xe,setScissorTest:Ct,activeTexture:E,bindTexture:b,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:gt,texImage3D:It,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:ee,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Lt,viewport:xt,reset:me}}function Tu(n,t,e,i){let s=f1(i);switch(e){case Bu:return n*t;case ku:return n*t;case Vu:return n*t*2;case Hu:return n*t/s.components*s.byteLength;case kc:return n*t/s.components*s.byteLength;case Gu:return n*t*2/s.components*s.byteLength;case Vc:return n*t*2/s.components*s.byteLength;case zu:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case Hc:return n*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(n,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(n,8)*Math.max(t,8)/2;case Pl:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wu:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f1(n){switch(n){case mi:case Nu:return{byteLength:1,components:1};case Pr:case Fu:case Hr:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case ds:case Oc:case fi:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function d1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return f?new OffscreenCanvas(E,b):zo("canvas")}function x(E,b,O){let J=1,Q=Ct(E);if((Q.width>O||Q.height>O)&&(J=O/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(J*Q.width),St=Math.floor(J*Q.height);u===void 0&&(u=m(Y,St));let ht=b?m(Y,St):u;return ht.width=Y,ht.height=St,ht.getContext("2d").drawImage(E,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+St+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,b,O,J,Q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=b;if(b===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),b===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){let St=Q?oa:ne.getTransfer(J);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=St===ue?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(E,b){let O;return E?b===null||b===ds||b===Qs?O=n.DEPTH24_STENCIL8:b===fi?O=n.DEPTH32F_STENCIL8:b===Pr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ds||b===Qs?O=n.DEPTH_COMPONENT24:b===fi?O=n.DEPTH_COMPONENT32F:b===Pr&&(O=n.DEPTH_COMPONENT16),O}function I(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==On&&E.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&h.delete(b)}function A(E){let b=E.target;b.removeEventListener("dispose",A),v(b)}function L(E){let b=i.get(E);if(b.__webglInit===void 0)return;let O=E.source,J=d.get(O);if(J){let Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(E),Object.keys(J).length===0&&d.delete(O)}i.remove(E)}function M(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let O=E.source,J=d.get(O);delete J[b.__cacheKey],a.memory.textures--}function v(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=E.textures;for(let J=0,Q=O.length;J<Q;J++){let Y=i.get(O[J]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[J])}i.remove(E)}let C=0;function k(){C=0}function B(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function X(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function j(E,b){let O=i.get(E);if(E.isVideoTexture&&Rt(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,E,b);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function q(E,b){let O=i.get(E);if(E.version>0&&O.__version!==E.version){Z(O,E,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function nt(E,b){let O=i.get(E);if(E.version>0&&O.__version!==E.version){Z(O,E,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function W(E,b){let O=i.get(E);if(E.version>0&&O.__version!==E.version){it(O,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let lt={[El]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},pt={[On]:n.NEAREST,[fd]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Ua]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},Tt={[gd]:n.NEVER,[bd]:n.ALWAYS,[xd]:n.LESS,[qu]:n.LEQUAL,[_d]:n.EQUAL,[Md]:n.GEQUAL,[yd]:n.GREATER,[vd]:n.NOTEQUAL};function Ht(E,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===jn||b.magFilter===Ua||b.magFilter===oo||b.magFilter===fs||b.minFilter===jn||b.minFilter===Ua||b.minFilter===oo||b.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,lt[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,lt[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,lt[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,pt[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==oo&&b.minFilter!==fs||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(E,b){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let J=b.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Y=X(b);if(Y!==E.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;let St=Q[E.__cacheKey];St!==void 0&&(Q[E.__cacheKey].usedTimes--,St.usedTimes===0&&M(b)),E.__cacheKey=Y,E.__webglTexture=Q[Y].texture}return O}function Z(E,b,O){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let Q=de(E,b),Y=b.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+O);let St=i.get(Y);if(Y.version!==St.__version||Q===!0){e.activeTexture(n.TEXTURE0+O);let ht=ne.getPrimaries(ne.workingColorSpace),mt=b.colorSpace===Li?null:ne.getPrimaries(b.colorSpace),ee=b.colorSpace===Li||ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let tt=x(b.image,!1,s.maxTextureSize);tt=xe(b,tt);let gt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),Lt=S(b.internalFormat,gt,It,b.colorSpace,b.isVideoTexture);Ht(J,b);let xt,$t=b.mipmaps,Bt=b.isVideoTexture!==!0,me=St.__version===void 0||Q===!0,P=Y.dataReady,ot=I(b,tt);if(b.isDepthTexture)Lt=y(b.format===tr,b.type),me&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Lt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,tt.width,tt.height,0,gt,It,null));else if(b.isDataTexture)if($t.length>0){Bt&&me&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,$t[0].width,$t[0].height);for(let G=0,$=$t.length;G<$;G++)xt=$t[G],Bt?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,xt.width,xt.height,gt,It,xt.data):e.texImage2D(n.TEXTURE_2D,G,Lt,xt.width,xt.height,0,gt,It,xt.data);b.generateMipmaps=!1}else Bt?(me&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,tt.width,tt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt.width,tt.height,gt,It,tt.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,tt.width,tt.height,0,gt,It,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Lt,$t[0].width,$t[0].height,tt.depth);for(let G=0,$=$t.length;G<$;G++)if(xt=$t[G],b.format!==Fn)if(gt!==null)if(Bt){if(P)if(b.layerUpdates.size>0){let dt=Tu(xt.width,xt.height,b.format,b.type);for(let ut of b.layerUpdates){let Nt=xt.data.subarray(ut*dt/xt.data.BYTES_PER_ELEMENT,(ut+1)*dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,ut,xt.width,xt.height,1,gt,Nt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,xt.width,xt.height,tt.depth,gt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Lt,xt.width,xt.height,tt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,xt.width,xt.height,tt.depth,gt,It,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,Lt,xt.width,xt.height,tt.depth,0,gt,It,xt.data)}else{Bt&&me&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,$t[0].width,$t[0].height);for(let G=0,$=$t.length;G<$;G++)xt=$t[G],b.format!==Fn?gt!==null?Bt?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,G,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,xt.width,xt.height,gt,It,xt.data):e.texImage2D(n.TEXTURE_2D,G,Lt,xt.width,xt.height,0,gt,It,xt.data)}else if(b.isDataArrayTexture)if(Bt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Lt,tt.width,tt.height,tt.depth),P)if(b.layerUpdates.size>0){let G=Tu(tt.width,tt.height,b.format,b.type);for(let $ of b.layerUpdates){let dt=tt.data.subarray($*G/tt.data.BYTES_PER_ELEMENT,($+1)*G/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,gt,It,dt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,gt,It,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,tt.width,tt.height,tt.depth,0,gt,It,tt.data);else if(b.isData3DTexture)Bt?(me&&e.texStorage3D(n.TEXTURE_3D,ot,Lt,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,gt,It,tt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,tt.width,tt.height,tt.depth,0,gt,It,tt.data);else if(b.isFramebufferTexture){if(me)if(Bt)e.texStorage2D(n.TEXTURE_2D,ot,Lt,tt.width,tt.height);else{let G=tt.width,$=tt.height;for(let dt=0;dt<ot;dt++)e.texImage2D(n.TEXTURE_2D,dt,Lt,G,$,0,gt,It,null),G>>=1,$>>=1}}else if($t.length>0){if(Bt&&me){let G=Ct($t[0]);e.texStorage2D(n.TEXTURE_2D,ot,Lt,G.width,G.height)}for(let G=0,$=$t.length;G<$;G++)xt=$t[G],Bt?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,gt,It,xt):e.texImage2D(n.TEXTURE_2D,G,Lt,gt,It,xt);b.generateMipmaps=!1}else if(Bt){if(me){let G=Ct(tt);e.texStorage2D(n.TEXTURE_2D,ot,Lt,G.width,G.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,It,tt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,gt,It,tt);g(b)&&p(J),St.__version=Y.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function it(E,b,O){if(b.image.length!==6)return;let J=de(E,b),Q=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let Y=i.get(Q);if(Q.version!==Y.__version||J===!0){e.activeTexture(n.TEXTURE0+O);let St=ne.getPrimaries(ne.workingColorSpace),ht=b.colorSpace===Li?null:ne.getPrimaries(b.colorSpace),mt=b.colorSpace===Li||St===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let ee=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let $=0;$<6;$++)!ee&&!tt?gt[$]=x(b.image[$],!0,s.maxCubemapSize):gt[$]=tt?b.image[$].image:b.image[$],gt[$]=xe(b,gt[$]);let It=gt[0],Lt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),$t=S(b.internalFormat,Lt,xt,b.colorSpace),Bt=b.isVideoTexture!==!0,me=Y.__version===void 0||J===!0,P=Q.dataReady,ot=I(b,It);Ht(n.TEXTURE_CUBE_MAP,b);let G;if(ee){Bt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,$t,It.width,It.height);for(let $=0;$<6;$++){G=gt[$].mipmaps;for(let dt=0;dt<G.length;dt++){let ut=G[dt];b.format!==Fn?Lt!==null?Bt?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,$t,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ut.width,ut.height,Lt,xt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,$t,ut.width,ut.height,0,Lt,xt,ut.data)}}}else{if(G=b.mipmaps,Bt&&me){G.length>0&&ot++;let $=Ct(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,$t,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Bt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,gt[$].width,gt[$].height,Lt,xt,gt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$t,gt[$].width,gt[$].height,0,Lt,xt,gt[$].data);for(let dt=0;dt<G.length;dt++){let Nt=G[dt].image[$].image;Bt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Nt.width,Nt.height,Lt,xt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,$t,Nt.width,Nt.height,0,Lt,xt,Nt.data)}}else{Bt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Lt,xt,gt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$t,Lt,xt,gt[$]);for(let dt=0;dt<G.length;dt++){let ut=G[dt];Bt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Lt,xt,ut.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,$t,Lt,xt,ut.image[$])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function bt(E,b,O,J,Q,Y){let St=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),mt=S(O.internalFormat,St,ht,O.colorSpace),ee=i.get(b),tt=i.get(O);if(tt.__renderTarget=b,!ee.__hasExternalTextures){let gt=Math.max(1,b.width>>Y),It=Math.max(1,b.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,mt,gt,It,b.depth,0,St,ht,null):e.texImage2D(Q,Y,mt,gt,It,0,St,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,tt.__webglTexture,0,Zt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,tt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(E,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=y(b.stencilBuffer,Q),St=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Zt(b);Jt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Y,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,E)}else{let J=b.textures;for(let Q=0;Q<J.length;Q++){let Y=J[Q],St=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),mt=S(Y.internalFormat,St,ht,Y.colorSpace),ee=Zt(b);O&&Jt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,mt,b.width,b.height):Jt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);let Q=J.__webglTexture,Y=Zt(b);if(b.depthTexture.format===Ys)Jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===tr)Jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(E){let b=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,E)}else if(O){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),ct(b.__webglDepthbuffer[J],E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ct(b.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(E,b,O){let J=i.get(E);b!==void 0&&bt(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ut(E)}function Ae(E){let b=E.texture,O=i.get(E),J=i.get(b);E.addEventListener("dispose",A);let Q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let mt=0;mt<b.mipmaps.length;mt++)O.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else O.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ht]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(St)for(let ht=0,mt=Q.length;ht<mt;ht++){let ee=i.get(Q[ht]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Jt(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let mt=Q[ht];O.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);let ee=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),gt=S(mt.internalFormat,ee,tt,mt.colorSpace,E.isXRRenderTarget===!0),It=Zt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,gt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)bt(O.__webglFramebuffer[ht][mt],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else bt(O.__webglFramebuffer[ht],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,mt=Q.length;ht<mt;ht++){let ee=Q[ht],tt=i.get(ee);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture),Ht(n.TEXTURE_2D,ee),bt(O.__webglFramebuffer,E,ee,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),g(ee)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Ht(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)bt(O.__webglFramebuffer[mt],E,b,n.COLOR_ATTACHMENT0,ht,mt);else bt(O.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,ht,0);g(b)&&p(ht),e.unbindTexture()}E.depthBuffer&&Ut(E)}function te(E){let b=E.textures;for(let O=0,J=b.length;O<J;O++){let Q=b[O];if(g(Q)){let Y=_(E),St=i.get(Q).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}let Pe=[],N=[];function Sn(E){if(E.samples>0){if(Jt(E)===!1){let b=E.textures,O=E.width,J=E.height,Q=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(E),ht=b.length>1;if(ht)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let ee=i.get(b[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,O,J,0,0,O,J,Q,n.NEAREST),l===!0&&(Pe.length=0,N.length=0,Pe.push(n.COLOR_ATTACHMENT0+mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Pe.push(Y),N.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let ee=i.get(b[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Zt(E){return Math.min(s.maxSamples,E.samples)}function Jt(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function xe(E,b){let O=E.colorSpace,J=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==sr&&O!==Li&&(ne.getTransfer(O)===ue?(J!==Fn||Q!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Ct(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=W,this.rebindTextures=Gt,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Jt}function p1(n,t){function e(i,s=Li){let r,a=ne.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.BYTE;if(i===Fu)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===zu)return n.RGB;if(i===Fn)return n.RGBA;if(i===ku)return n.LUMINANCE;if(i===Vu)return n.LUMINANCE_ALPHA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===Hu)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===No)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Zl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wu||i===$l||i===Kl||i===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var pc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Di=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},m1={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:g1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new mc,g=e.getContextAttributes(),p=null,_=null,S=[],y=[],I=new At,T=null,A=new xn;A.viewport=new Re;let L=new xn;L.viewport=new Re;let M=[A,L],v=new pc,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=S[Z];return it===void 0&&(it=new Cr,S[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=S[Z];return it===void 0&&(it=new Cr,S[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=S[Z];return it===void 0&&(it=new Cr,S[Z]=it),it.getHandSpace()};function B(Z){let it=y.indexOf(Z.inputSource);if(it===-1)return;let bt=S[it];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){let it=y[Z];it!==null&&(y[Z]=null,S[Z].disconnect(it))}C=null,k=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gi(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,bt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?tr:Ys,bt=g.stencil?Qs:ds);let Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new gi(d.textureWidth,d.textureHeight,{format:Fn,type:mi,depthTexture:new Jo(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(Z){for(let it=0;it<Z.removed.length;it++){let bt=Z.removed[it],ct=y.indexOf(bt);ct>=0&&(y[ct]=null,S[ct].disconnect(bt))}for(let it=0;it<Z.added.length;it++){let bt=Z.added[it],ct=y.indexOf(bt);if(ct===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=y.length){y.push(bt),ct=Ut;break}else if(y[Ut]===null){y[Ut]=bt,ct=Ut;break}if(ct===-1)break}let Pt=S[ct];Pt&&Pt.connect(bt)}}let q=new R,nt=new R;function W(Z,it,bt){q.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(bt.matrixWorld);let ct=q.distanceTo(nt),Pt=it.projectionMatrix.elements,Ut=bt.projectionMatrix.elements,Gt=Pt[14]/(Pt[10]-1),Ae=Pt[14]/(Pt[10]+1),te=(Pt[9]+1)/Pt[5],Pe=(Pt[9]-1)/Pt[5],N=(Pt[8]-1)/Pt[0],Sn=(Ut[8]+1)/Ut[0],Zt=Gt*N,Jt=Gt*Sn,Rt=ct/(-N+Sn),xe=Rt*-N;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(xe),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ct=Gt+Rt,E=Ae+Rt,b=Zt-xe,O=Jt+(ct-xe),J=te*Ae/E*Ct,Q=Pe*Ae/E*Ct;Z.projectionMatrix.makePerspective(b,O,J,Q,Ct,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,bt=Z.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),v.near=L.near=A.near=it,v.far=L.far=A.far=bt,(C!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,k=v.far),A.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,v.layers.mask=A.layers.mask|L.layers.mask;let ct=Z.parent,Pt=v.cameras;lt(v,ct);for(let Ut=0;Ut<Pt.length;Ut++)lt(Pt[Ut],ct);Pt.length===2?W(v,A,L):v.projectionMatrix.copy(A.projectionMatrix),pt(Z,v,ct)};function pt(Z,it,bt){bt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Tt=null;function Ht(Z,it){if(h=it.getViewerPose(c||a),m=it,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ct=!1;bt.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Ut=0;Ut<bt.length;Ut++){let Gt=bt[Ut],Ae=null;if(f!==null)Ae=f.getViewport(Gt);else{let Pe=u.getViewSubImage(d,Gt);Ae=Pe.viewport,Ut===0&&(t.setRenderTargetTextures(_,Pe.colorTexture,d.ignoreDepthValues?void 0:Pe.depthStencilTexture),t.setRenderTarget(_))}let te=M[Ut];te===void 0&&(te=new xn,te.layers.enable(Ut),te.viewport=new Re,M[Ut]=te),te.matrix.fromArray(Gt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Gt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ut===0&&(v.matrix.copy(te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(te)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Ut=u.getDepthInformation(bt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let bt=0;bt<S.length;bt++){let ct=y[bt],Pt=S[bt];ct!==null&&Pt!==void 0&&Pt.update(ct,it,c||a)}Tt&&Tt(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let de=new $u;de.setAnimationLoop(Ht),this.setAnimationLoop=function(Z){Tt=Z},this.dispose=function(){}}},os=new Qn,_1=new pe;function y1(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ju(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(os)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let y=S.program;i.uniformBlockBinding(_,y)}function c(_,S){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let I=S.program;i.updateUBOMapping(_,I);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let S=u();_.__bindingPointIndex=S;let y=n.createBuffer(),I=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let S=s[_.id],y=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,A=y.length;T<A;T++){let L=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=L.length;M<v;M++){let C=L[M];if(f(C,T,M,I)===!0){let k=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],X=0;for(let j=0;j<B.length;j++){let q=B[j],nt=x(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,k+X,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,X),X+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,S,y,I){let T=_.value,A=S+"_"+y;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let L=I[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(_){let S=_.uniforms,y=0,I=16;for(let A=0,L=S.length;A<L;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,C=M.length;v<C;v++){let k=M[v],B=Array.isArray(k.value)?k.value:[k.value];for(let X=0,j=B.length;X<j;X++){let q=B[X],nt=x(q),W=y%I,lt=W%nt.boundary,pt=W+lt;y+=lt,pt!==0&&I-pt<nt.storage&&(y+=I-pt),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=nt.storage}}}let T=y%I;return T>0&&(y+=I-T),_.__size=y,_.__cache={},this}function x(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function g(_){let S=_.target;S.removeEventListener("dispose",g);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dr=class{constructor(t={}){let{canvas:e=wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Ni,this.toneMappingExposure=1;let y=this,I=!1,T=0,A=0,L=null,M=-1,v=null,C=new Re,k=new Re,B=null,X=new qt(0),j=0,q=e.width,nt=e.height,W=1,lt=null,pt=null,Tt=new Re(0,0,q,nt),Ht=new Re(0,0,q,nt),de=!1,Z=new Lr,it=!1,bt=!1,ct=new pe,Pt=new pe,Ut=new R,Gt=new Re,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Pe(){return L===null?W:1}let N=i;function Sn(w,D){return e.getContext(w,D)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){let D="webgl2";if(N=Sn(D,w),N===null)throw Sn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,Jt,Rt,xe,Ct,E,b,O,J,Q,Y,St,ht,mt,ee,tt,gt,It,Lt,xt,$t,Bt,me,P;function ot(){Zt=new F0(N),Zt.init(),Bt=new p1(N,Zt),Jt=new I0(N,Zt,t,Bt),Rt=new u1(N,Zt),Jt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),xe=new z0(N),Ct=new jg,E=new d1(N,Zt,Rt,Ct,Jt,Bt,xe),b=new L0(y),O=new N0(y),J=new qd(N),me=new C0(N,J),Q=new O0(N,J,xe,me),Y=new V0(N,Q,J,xe),Lt=new k0(N,Jt,E),tt=new P0(Ct),St=new Kg(y,b,O,Zt,Jt,me,tt),ht=new y1(y,Ct),mt=new t1,ee=new o1(Zt),It=new A0(y,b,O,Rt,Y,f,l),gt=new c1(y,Y,Jt),P=new v1(N,xe,Jt,Rt),xt=new R0(N,Zt,xe),$t=new B0(N,Zt,xe),xe.programs=St.programs,y.capabilities=Jt,y.extensions=Zt,y.properties=Ct,y.renderLists=mt,y.shadowMap=gt,y.state=Rt,y.info=xe}ot();let G=new gc(y,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,D,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=D,e.width=Math.floor(w*W),e.height=Math.floor(D*W),z===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(q*W,nt*W).floor()},this.setDrawingBufferSize=function(w,D,z){q=w,nt=D,W=z,e.width=Math.floor(w*z),e.height=Math.floor(D*z),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,D,z,V){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,D,z,V),Rt.viewport(C.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,D,z,V){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,D,z,V),Rt.scissor(k.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){Rt.setScissorTest(de=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(w=!0,D=!0,z=!0){let V=0;if(w){let U=!1;if(L!==null){let et=L.texture.format;U=et===Hc||et===Vc||et===kc}if(U){let et=L.texture.type,ft=et===mi||et===ds||et===Pr||et===Qs||et===Bc||et===zc,yt=It.getClearColor(),vt=It.getClearAlpha(),Dt=yt.r,Ft=yt.g,Mt=yt.b;ft?(m[0]=Dt,m[1]=Ft,m[2]=Mt,m[3]=vt,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Dt,x[1]=Ft,x[2]=Mt,x[3]=vt,N.clearBufferiv(N.COLOR,0,x))}else V|=N.COLOR_BUFFER_BIT}D&&(V|=N.DEPTH_BUFFER_BIT),z&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),ee.dispose(),Ct.dispose(),b.dispose(),O.dispose(),Y.dispose(),me.dispose(),P.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",yh),G.removeEventListener("sessionend",vh),ts.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=xe.autoReset,D=gt.enabled,z=gt.autoUpdate,V=gt.needsUpdate,U=gt.type;ot(),xe.autoReset=w,gt.enabled=D,gt.autoUpdate=z,gt.needsUpdate=V,gt.type=U}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let D=w.target;D.removeEventListener("dispose",Nt),Ce(D)}function Ce(w){Ye(w),Ct.remove(w)}function Ye(w){let D=Ct.get(w).programs;D!==void 0&&(D.forEach(function(z){St.releaseProgram(z)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,z,V,U,et){D===null&&(D=Ae);let ft=U.isMesh&&U.matrixWorld.determinant()<0,yt=Df(w,D,z,V,U);Rt.setMaterial(V,ft);let vt=z.index,Dt=1;if(V.wireframe===!0){if(vt=Q.getWireframeAttribute(z),vt===void 0)return;Dt=2}let Ft=z.drawRange,Mt=z.attributes.position,se=Ft.start*Dt,ge=(Ft.start+Ft.count)*Dt;et!==null&&(se=Math.max(se,et.start*Dt),ge=Math.min(ge,(et.start+et.count)*Dt)),vt!==null?(se=Math.max(se,0),ge=Math.min(ge,vt.count)):Mt!=null&&(se=Math.max(se,0),ge=Math.min(ge,Mt.count));let _e=ge-se;if(_e<0||_e===1/0)return;me.setup(U,V,yt,z,vt);let rn,ae=xt;if(vt!==null&&(rn=J.get(vt),ae=$t,ae.setIndex(rn)),U.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*Pe()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(U.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*Pe()),U.isLineSegments?ae.setMode(N.LINES):U.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else U.isPoints?ae.setMode(N.POINTS):U.isSprite&&ae.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,si=U._multiDrawCounts,le=U._multiDrawCount,Ln=vt?J.get(vt).bytesPerElement:1,Is=Ct.get(V).currentProgram.getUniforms();for(let pn=0;pn<le;pn++)Is.setValue(N,"_gl_DrawID",pn),ae.render(wt[pn]/Ln,si[pn])}else if(U.isInstancedMesh)ae.renderInstances(se,_e,U.count);else if(z.isInstancedBufferGeometry){let wt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,si=Math.min(z.instanceCount,wt);ae.renderInstances(se,_e,si)}else ae.render(se,_e)};function he(w,D,z){w.transparent===!0&&w.side===_n&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,ro(w,D,z),w.side=Fi,w.needsUpdate=!0,ro(w,D,z),w.side=_n):ro(w,D,z)}this.compile=function(w,D,z=null){z===null&&(z=w),p=ee.get(z),p.init(D),S.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==z&&w.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let yt=et[ft];he(yt,z,U),V.add(yt)}else he(et,z,U),V.add(et)}),S.pop(),p=null,V},this.compileAsync=function(w,D,z=null){let V=this.compile(w,D,z);return new Promise(U=>{function et(){if(V.forEach(function(ft){Ct.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){U(w);return}setTimeout(et,10)}Zt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Pn=null;function ii(w){Pn&&Pn(w)}function yh(){ts.stop()}function vh(){ts.start()}let ts=new $u;ts.setAnimationLoop(ii),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(w){Pn=w,G.setAnimationLoop(w),w===null?ts.stop():ts.start()},G.addEventListener("sessionstart",yh),G.addEventListener("sessionend",vh),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,D,L),p=ee.get(w,S.length),p.init(D),S.push(p),Pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Z.setFromProjectionMatrix(Pt),bt=this.localClippingEnabled,it=tt.init(this.clippingPlanes,bt),g=mt.get(w,_.length),g.init(),_.push(g),G.enabled===!0&&G.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&Da(et,D,-1/0,y.sortObjects)}Da(w,D,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(lt,pt),te=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,te&&It.addToRenderList(g,w),this.info.render.frame++,it===!0&&tt.beginShadows();let z=p.state.shadowsArray;gt.render(z,w,D),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,U=g.transmissive;if(p.setupLights(),D.isArrayCamera){let et=D.cameras;if(U.length>0)for(let ft=0,yt=et.length;ft<yt;ft++){let vt=et[ft];bh(V,U,w,vt)}te&&It.render(w);for(let ft=0,yt=et.length;ft<yt;ft++){let vt=et[ft];Mh(g,w,vt,vt.viewport)}}else U.length>0&&bh(V,U,w,D),te&&It.render(w),Mh(g,w,D);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,D),me.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],it===!0&&tt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Da(w,D,z,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pt);let ft=Y.update(w),yt=w.material;yt.visible&&g.push(w,ft,yt,z,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ft=Y.update(w),yt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Gt.copy(ft.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Pt)),Array.isArray(yt)){let vt=ft.groups;for(let Dt=0,Ft=vt.length;Dt<Ft;Dt++){let Mt=vt[Dt],se=yt[Mt.materialIndex];se&&se.visible&&g.push(w,ft,se,z,Gt.z,Mt)}}else yt.visible&&g.push(w,ft,yt,z,Gt.z,null)}}let et=w.children;for(let ft=0,yt=et.length;ft<yt;ft++)Da(et[ft],D,z,V)}function Mh(w,D,z,V){let U=w.opaque,et=w.transmissive,ft=w.transparent;p.setupLightsView(z),it===!0&&tt.setGlobalState(y.clippingPlanes,z),V&&Rt.viewport(C.copy(V)),U.length>0&&so(U,D,z),et.length>0&&so(et,D,z),ft.length>0&&so(ft,D,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function bh(w,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new gi(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Hr:mi,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let et=p.state.transmissionRenderTarget[V.id],ft=V.viewport||C;et.setSize(ft.z,ft.w);let yt=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),te&&It.render(z);let vt=y.toneMapping;y.toneMapping=Ni;let Dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),it===!0&&tt.setGlobalState(y.clippingPlanes,V),so(w,z,V),E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Mt=0,se=D.length;Mt<se;Mt++){let ge=D[Mt],_e=ge.object,rn=ge.geometry,ae=ge.material,wt=ge.group;if(ae.side===_n&&_e.layers.test(V.layers)){let si=ae.side;ae.side=an,ae.needsUpdate=!0,Sh(_e,z,V,rn,ae,wt),ae.side=si,ae.needsUpdate=!0,Ft=!0}}Ft===!0&&(E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et))}y.setRenderTarget(yt),y.setClearColor(X,j),Dt!==void 0&&(V.viewport=Dt),y.toneMapping=vt}function so(w,D,z){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,et=w.length;U<et;U++){let ft=w[U],yt=ft.object,vt=ft.geometry,Dt=V===null?ft.material:V,Ft=ft.group;yt.layers.test(z.layers)&&Sh(yt,D,z,vt,Dt,Ft)}}function Sh(w,D,z,V,U,et){w.onBeforeRender(y,D,z,V,U,et),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,D,z,V,w,et),U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=an,U.needsUpdate=!0,y.renderBufferDirect(z,D,V,U,w,et),U.side=Fi,U.needsUpdate=!0,y.renderBufferDirect(z,D,V,U,w,et),U.side=_n):y.renderBufferDirect(z,D,V,U,w,et),w.onAfterRender(y,D,z,V,U,et)}function ro(w,D,z){D.isScene!==!0&&(D=Ae);let V=Ct.get(w),U=p.state.lights,et=p.state.shadowsArray,ft=U.state.version,yt=St.getParameters(w,U.state,et,D,z),vt=St.getProgramCacheKey(yt),Dt=V.programs;V.environment=w.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(w.isMeshStandardMaterial?O:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",Nt),Dt=new Map,V.programs=Dt);let Ft=Dt.get(vt);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===ft)return Eh(w,yt),Ft}else yt.uniforms=St.getUniforms(w),w.onBeforeCompile(yt,y),Ft=St.acquireProgram(yt,vt),Dt.set(vt,Ft),V.uniforms=yt.uniforms;let Mt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=tt.uniform),Eh(w,yt),V.needsLights=Nf(w),V.lightsStateVersion=ft,V.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function wh(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Js.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Eh(w,D){let z=Ct.get(w);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function Df(w,D,z,V,U){D.isScene!==!0&&(D=Ae),E.resetTextureUnits();let et=D.fog,ft=V.isMeshStandardMaterial?D.environment:null,yt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:sr,vt=(V.isMeshStandardMaterial?O:b).get(V.envMap||ft),Dt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!z.morphAttributes.position,se=!!z.morphAttributes.normal,ge=!!z.morphAttributes.color,_e=Ni;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=y.toneMapping);let rn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=rn!==void 0?rn.length:0,wt=Ct.get(V),si=p.state.lights;if(it===!0&&(bt===!0||w!==v)){let wn=w===v&&V.id===M;tt.setState(V,w,wn)}let le=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==si.state.version||wt.outputColorSpace!==yt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==vt||V.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Dt||wt.vertexTangents!==Ft||wt.morphTargets!==Mt||wt.morphNormals!==se||wt.morphColors!==ge||wt.toneMapping!==_e||wt.morphTargetsCount!==ae)&&(le=!0):(le=!0,wt.__version=V.version);let Ln=wt.currentProgram;le===!0&&(Ln=ro(V,D,U));let Is=!1,pn=!1,yr=!1,ye=Ln.getUniforms(),$n=wt.uniforms;if(Rt.useProgram(Ln.program)&&(Is=!0,pn=!0,yr=!0),V.id!==M&&(M=V.id,pn=!0),Is||v!==w){Rt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Td(ct),Ad(ct),ye.setValue(N,"projectionMatrix",ct)):ye.setValue(N,"projectionMatrix",w.projectionMatrix),ye.setValue(N,"viewMatrix",w.matrixWorldInverse);let wi=ye.map.cameraPosition;wi!==void 0&&wi.setValue(N,Ut.setFromMatrixPosition(w.matrixWorld)),Jt.logarithmicDepthBuffer&&ye.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,pn=!0,yr=!0)}if(U.isSkinnedMesh){ye.setOptional(N,U,"bindMatrix"),ye.setOptional(N,U,"bindMatrixInverse");let wn=U.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),ye.setValue(N,"boneTexture",wn.boneTexture,E))}U.isBatchedMesh&&(ye.setOptional(N,U,"batchingTexture"),ye.setValue(N,"batchingTexture",U._matricesTexture,E),ye.setOptional(N,U,"batchingIdTexture"),ye.setValue(N,"batchingIdTexture",U._indirectTexture,E),ye.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ye.setValue(N,"batchingColorTexture",U._colorsTexture,E));let vr=z.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&Lt.update(U,z,Ln),(pn||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,ye.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($n.envMap.value=vt,$n.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&($n.envMapIntensity.value=D.environmentIntensity),pn&&(ye.setValue(N,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Uf($n,yr),et&&V.fog===!0&&ht.refreshFogUniforms($n,et),ht.refreshMaterialUniforms($n,V,W,nt,p.state.transmissionRenderTarget[w.id]),Js.upload(N,wh(wt),$n,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Js.upload(N,wh(wt),$n,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(N,"center",U.center),ye.setValue(N,"modelViewMatrix",U.modelViewMatrix),ye.setValue(N,"normalMatrix",U.normalMatrix),ye.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let wn=V.uniformsGroups;for(let wi=0,Ei=wn.length;wi<Ei;wi++){let Th=wn[wi];P.update(Th,Ln),P.bind(Th,Ln)}}return Ln}function Uf(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Nf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,D,z){Ct.get(w.texture).__webglTexture=D,Ct.get(w.depthTexture).__webglTexture=z;let V=Ct.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let z=Ct.get(w);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,z=0){L=w,T=D,A=z;let V=!0,U=null,et=!1,ft=!1;if(w){let vt=Ct.get(w);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(vt.__hasExternalTextures)E.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(vt.__boundDepthTexture!==Mt){if(Mt!==null&&Ct.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Ft=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?U=Ft[D][z]:U=Ft[D],et=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?U=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?U=Ft[z]:U=Ft,C.copy(w.viewport),k.copy(w.scissor),B=w.scissorTest}else C.copy(Tt).multiplyScalar(W).floor(),k.copy(Ht).multiplyScalar(W).floor(),B=de;if(Rt.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&Rt.drawBuffers(w,U),Rt.viewport(C),Rt.scissor(k),Rt.setScissorTest(B),et){let vt=Ct.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,z)}else if(ft){let vt=Ct.get(w.texture),Dt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,z||0,Dt)}M=-1},this.readRenderTargetPixels=function(w,D,z,V,U,et,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){Rt.bindFramebuffer(N.FRAMEBUFFER,yt);try{let vt=w.texture,Dt=vt.format,Ft=vt.type;if(!Jt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&z>=0&&z<=w.height-U&&N.readPixels(D,z,V,U,Bt.convert(Dt),Bt.convert(Ft),et)}finally{let vt=L!==null?Ct.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,D,z,V,U,et,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){let vt=w.texture,Dt=vt.format,Ft=vt.type;if(!Jt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-V&&z>=0&&z<=w.height-U){Rt.bindFramebuffer(N.FRAMEBUFFER,yt);let Mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),N.readPixels(D,z,V,U,Bt.convert(Dt),Bt.convert(Ft),0);let se=L!==null?Ct.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,se);let ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ed(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(Mt),N.deleteSync(ge),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,z=0){w.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-z),U=Math.floor(w.image.width*V),et=Math.floor(w.image.height*V),ft=D!==null?D.x:0,yt=D!==null?D.y:0;E.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,ft,yt,U,et),Rt.unbindTexture()},this.copyTextureToTexture=function(w,D,z=null,V=null,U=0){w.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],D=arguments[2],U=arguments[3]||0,z=null);let et,ft,yt,vt,Dt,Ft,Mt,se,ge,_e=w.isCompressedTexture?w.mipmaps[U]:w.image;z!==null?(et=z.max.x-z.min.x,ft=z.max.y-z.min.y,yt=z.isBox3?z.max.z-z.min.z:1,vt=z.min.x,Dt=z.min.y,Ft=z.isBox3?z.min.z:0):(et=_e.width,ft=_e.height,yt=_e.depth||1,vt=0,Dt=0,Ft=0),V!==null?(Mt=V.x,se=V.y,ge=V.z):(Mt=0,se=0,ge=0);let rn=Bt.convert(D.format),ae=Bt.convert(D.type),wt;D.isData3DTexture?(E.setTexture3D(D,0),wt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),wt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let si=N.getParameter(N.UNPACK_ROW_LENGTH),le=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ln=N.getParameter(N.UNPACK_SKIP_PIXELS),Is=N.getParameter(N.UNPACK_SKIP_ROWS),pn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_e.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ft);let yr=w.isDataArrayTexture||w.isData3DTexture,ye=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let $n=Ct.get(w),vr=Ct.get(D),wn=Ct.get($n.__renderTarget),wi=Ct.get(vr.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,wn.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<yt;Ei++)yr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,U,Ft+Ei),w.isDepthTexture?(ye&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,U,ge+Ei),N.blitFramebuffer(vt,Dt,et,ft,Mt,se,et,ft,N.DEPTH_BUFFER_BIT,N.NEAREST)):ye?N.copyTexSubImage3D(wt,U,Mt,se,ge+Ei,vt,Dt,et,ft):N.copyTexSubImage2D(wt,U,Mt,se,ge+Ei,vt,Dt,et,ft);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ye?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(wt,U,Mt,se,ge,et,ft,yt,rn,ae,_e.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,U,Mt,se,ge,et,ft,yt,rn,_e.data):N.texSubImage3D(wt,U,Mt,se,ge,et,ft,yt,rn,ae,_e):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Mt,se,et,ft,rn,ae,_e.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Mt,se,_e.width,_e.height,rn,_e.data):N.texSubImage2D(N.TEXTURE_2D,U,Mt,se,et,ft,rn,ae,_e);N.pixelStorei(N.UNPACK_ROW_LENGTH,si),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ln),N.pixelStorei(N.UNPACK_SKIP_ROWS,Is),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pn),U===0&&D.generateMipmaps&&N.generateMipmap(wt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,z=null,V=null,U=0){return w.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,w=arguments[2],D=arguments[3],U=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,z,V,U)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Rt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Ur=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Nr=class extends zi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Au=new pe,xc=new Ho,Co=new er,Ro=new R,$o=class extends Ke{constructor(t=new He,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Au.copy(s).invert(),xc.copy(t.ray).applyMatrix4(Au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Ro.fromBufferAttribute(u,g),Cu(Ro,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Ro.fromBufferAttribute(u,m),Cu(Ro,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cu(n,t,e,i,s,r,a){let o=xc.distanceSqToPoint(n);if(o<e){let l=new R;xc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new At:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new R,s=[],r=[],a=[],o=new R,l=new pe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ko=class extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_c=class extends Ko{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Io=new R,hl=new Wc,ul=new Wc,fl=new Wc,Or=class extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Io.subVectors(s[0],s[1]).add(s[0]),c=Io);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Io),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),hl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),ul.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ul.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(hl.calc(l),ul.calc(l),fl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function M1(n,t){let e=1-n;return e*e*t}function b1(n,t){return 2*(1-n)*n*t}function S1(n,t){return n*n*t}function Rr(n,t,e,i){return M1(n,t)+b1(n,e)+S1(n,i)}function w1(n,t){let e=1-n;return e*e*e*t}function E1(n,t){let e=1-n;return 3*e*e*n*t}function T1(n,t){return 3*(1-n)*n*n*t}function A1(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return w1(n,t)+E1(n,e)+T1(n,i)+A1(n,s)}var yc=class extends Bn{constructor(t=new At,e=new At,i=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Bn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends Bn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends Bn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends Bn{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Bn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y),Rr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ru(o,l.x,c.x,h.x,u.x),Ru(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},C1=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Or,CubicBezierCurve:yc,CubicBezierCurve3:vc,EllipseCurve:Ko,LineCurve:Mc,LineCurve3:bc,QuadraticBezierCurve:Sc,QuadraticBezierCurve3:jo,SplineCurve:wc});var Qo=class n extends He{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new R,h=new At;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gs=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function _(){let y=new R,I=new R,T=0,A=(e-t)/i;for(let L=0;L<=r;L++){let M=[],v=L/r,C=v*(e-t)+t;for(let k=0;k<=s;k++){let B=k/s,X=B*l+o,j=Math.sin(X),q=Math.cos(X);I.x=C*j,I.y=-v*i+g,I.z=C*q,u.push(I.x,I.y,I.z),y.set(j,A,q).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-v),M.push(m++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let v=x[M][L],C=x[M+1][L],k=x[M+1][L+1],B=x[M][L+1];(t>0||M!==0)&&(h.push(v,C,B),T+=3),(e>0||M!==r-1)&&(h.push(C,k,B),T+=3)}c.addGroup(p,T,0),p+=T}function S(y){let I=m,T=new At,A=new R,L=0,M=y===!0?t:e,v=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let C=m;for(let k=0;k<=s;k++){let X=k/s*l+o,j=Math.cos(X),q=Math.sin(X);A.x=M*q,A.y=g*v,A.z=M*j,u.push(A.x,A.y,A.z),d.push(0,v,0),T.x=j*.5+.5,T.y=q*.5*v+.5,f.push(T.x,T.y),m++}for(let k=0;k<s;k++){let B=I+k,X=C+k;y===!0?h.push(X,X+1,B):h.push(X+1,X,B),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class n extends gs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ta=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new R,m=new At;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,S=_,y=_+i+1,I=_+i+2,T=_+1;o.push(S,y,T),o.push(y,I,T)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ea=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],S=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+y,1-S),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let S=h[p][_+1],y=h[p][_],I=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(S,y,T),(p!==i-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class n extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;a.push(x,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var na=class n extends He{constructor(t=new jo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new At,h=new R,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),_(),p()}function g(S){h=t.getPointAt(S/e,h);let y=a.normals[S],I=a.binormals[S];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,L=Math.sin(A),M=-Math.cos(A);l.x=M*y.x+L*I.x,l.y=M*y.y+L*I.y,l.z=M*y.z+L*I.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let I=(s+1)*(S-1)+(y-1),T=(s+1)*S+(y-1),A=(s+1)*S+y,L=(s+1)*(S-1)+y;m.push(I,T,L),m.push(T,A,L)}}function _(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new C1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xs=class extends zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Po(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function R1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends ir{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-i;break;case Dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*i-e;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+_*a[c+I]+S*a[l+I]+y*a[u+I];return r}},Tc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ac=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&R1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ql;var _s=class extends zn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Oo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends zn{};Cc.prototype.ValueTypeName="color";var Rc=class extends zn{};Rc.prototype.ValueTypeName="number";var Ic=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends zn{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends zn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Oo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends zn{};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},I1=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:I1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},kr=class extends sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dl=new pe,Iu=new R,Pu=new R,Uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nc=class extends Uc{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xc="\\[\\]\\.:\\/",P1=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",L1="[^"+Xc.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",qc),U1=/(WCOD+)?/.source.replace("WCOD",L1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),O1=new RegExp("^"+D1+U1+N1+F1+"$"),B1=["material","materials","bones","map"],Fc=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P1,"")}static parseTrackName(t){let e=O1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Fc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wr=new R;function Cn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Wr.copy(t),Wr[i]=0,Wr.normalize();let c=.5*a/(a+o),h=1-Wr.angleTo(n)/l;return Math.sign(Wr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var la=class extends Tn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new R,l=new R,c=new R(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new R,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Cn(m,l,"z","y",r,i),d[p+1]=1-Cn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[p+0]=1-Cn(m,l,"z","y",r,i),d[p+1]=1-Cn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[p+0]=1-Cn(m,l,"x","z",r,t),d[p+1]=Cn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[p+0]=1-Cn(m,l,"x","z",r,t),d[p+1]=1-Cn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[p+0]=1-Cn(m,l,"x","y",r,t),d[p+1]=1-Cn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[p+0]=Cn(m,l,"x","y",r,t),d[p+1]=1-Cn(m,l,"y","x",r,e);break}}};function nf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ef(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=ef(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ef(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ln(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var kt=n=>document.getElementById(n),Qt=kt("world"),re=kt("view"),oe=new Ur,Ee=new ki(-18.7,18.7,12.1,-12.1,.1,130),Qr=new Dr({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Qr.setPixelRatio(1);Qt.prepend(Qr.domElement);Ee.position.set(4,23,65);Ee.lookAt(0,9.8,0);oe.add(new kr(16774884,11904409,2.1));var fa=new Vr(16773079,2.05);fa.position.set(-12,24,14);oe.add(fa);var ws={},k1={},rt=3155509,Te=12880476,K=16773074,Wn=2647639;function Vt(n,t,e,i){let s=new Di;return n.add(s),s.position.set(t,e,i),s}function H(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=k1[c]??=l?new la(s,r,a,1,l):new Tn(s,r,a),u=ws[o]??=new xs({color:o,roughness:.58}),d=new Le(h,u);return n.add(d),d.position.set(t,e,i),d}function Sa(n,t,e){H(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)H(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Me=[],V1=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],H1=[3744546,2104868,8275244,5518379];function G1(n,t){let e=qi[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=Vt(oe,r,a,1.48),l=Vt(o,0,0,0),c=qi[t].look??t,h=e?6496412:V1[c%7],u=16775149,d=e?4661333:H1[c%4],f=qi[Me.length],m=[],x=[];for(let _ of[-1,1]){let S=Vt(l,_*.17,.6,0);m.push(S),H(S,0,-.23,0,.3,.48,.36,e?14101828:3360605),H(S,0,-.49,.04,.32,.2,.46,e?14101828:rt);let y=Vt(l,_*.41,1.12,0);x.push(y),H(y,0,-.18,0,.22,.46,.32,h,.09),H(y,0,-.46,.04,.23,.24,.27,u,.1)}if(H(l,0,.88,0,.69,.68,.46,h,.1),H(l,0,1.04,.245,.15,.18,.05,e?16766036:K),H(l,0,1.57,0,.91,.78,.77,u,.18),H(l,0,1.93,-.03,1,.35,.87,d,.16),!e&&(f?(f.hair?f.hair!=="short":f.gender==="F")&&Me.length%2===0:c%4===2)&&H(l,0,2.18,-.14,.45,.39,.45,d,.18),!e&&(f?(f.hair?f.hair!=="short":f.gender==="F")&&Me.length%2===1:c%4===3))for(let _ of[-1,1])H(l,_*.43,1.53,0,.2,.84,.66,d,.1);H(l,-.27,1.81,.34,.44,.2,.18,d,.09).rotation.z=.24,((f?f.hair?f.hair!=="short":f.gender==="F":c%3===1)||e)&&H(l,0,1.51,-.33,1,.88,.32,d,.15);for(let _ of[-1,1])H(l,_*.18,1.57,.393,.074,.104,.04,rt,.03),!e&&c%5===1&&H(l,_*.18,1.58,.413,.25,.026,.035,rt),e&&(H(l,_*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=_*.34);H(l,0,1.4,.39,.15,.038,.03,rt),e&&(H(l,0,.61,0,.9,.23,.65,7808153),H(l,.5,1.93,-.23,.35,.7,.36,d),H(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785);let g=document.createElement("button");g.className=f.manager?"tag manager":"tag",g.title=n,g.textContent=n,Qt.append(g);let p={root:o,body:l,legs:m,arms:x,tag:g,name:n,x:r,y:a,i:t,hero:e};Me.push(p),g.onclick=()=>uh(p)}var nh=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],ih=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],at=(...n)=>H(oe,...n),of=[],Es=7830629,fe=8465213;Ee.position.set(0,49,64);Ee.lookAt(0,1,0);Object.assign(Ee,{left:-34,right:34,top:16,bottom:-18});Ee.updateProjectionMatrix();Ee.updateMatrixWorld();function Ss(n,t,e){let i=new R(n,t,e).project(Ee);return[(i.x+1)*50,(1-i.y)*50]}function ei(n,t,e,i){let[s,r]=Ss(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function Wt(n,t,e,i){of.push([n,t,e/2,i/2])}at(0,-.5,4,68,1,56,Te);for(let n=0;n<48;n++)at(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var da=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),ua=da>=19||da<6;at(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){at(n,2.45,-21.65,4.8,4.3,.15,ua?3422538:da>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;at(n+t*.67,.35+e/2,-21.52,.62,e,.1,ua?1646647:8625052),ua&&at(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}at(n,2.4,-21.3,.09,4.35,.12,K)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])at(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){Wt(n,t,e,i),at(n,.4,t,e,.8,i,8675661),at(n,.85,t,e+.15,.12,i+.15,K);for(let s=-4;s<=4;s+=2)at(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,Es,.19)}for(let[n,t,e]of ih){if(n==="plant"){Sa(oe,t,e),Wt(t,e,1.6,1);continue}if(n==="sofa"){Wt(t,e,7,1.5),at(t,.45,e,7,.85,1.5,Es,.18),at(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])at(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(Wt(t,e,i,r),at(t,s/2,e,i-.4,s,r-.4,9856843),at(t,s,e,i,.19,r,n==="game"?4354916:K,.1),n==="bar"){at(t,.6,e+1.04,i-.6,.78,.09,fe);for(let a of[-2.5,2.5])at(t+a,1.6,e,.85,1,.7,rt)}if(n==="desk")for(let a of[-1,1])at(t+a,1.6,e-.3,1.1,.83,.15,rt),at(t+a,1.6,e-.2,.94,.66,.05,7377561),at(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&at(t,1.36,e,.08,.5,r,K),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])at(t+a,.44,e+o*1.9,1,.85,1,Es,.13),Wt(t+a,e+o*1.9,1,1)}for(let[n,t,e]of nh){let i=add(Qt,"span",n,"zone");ei(i,t,.15,e+2.2)}for(let[n,t,e]of ih){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])at(t+i,1.36,e+.42,.33,.36,.33,i===0?fe:14996933,.08);for(let i of[-2.5,2.5])at(t+i,1.78,e+.38,.65,.1,.08,13545340),at(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;at(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])at(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])at(t+i,1.15,e,.49,.54,1.42,5594951,.13),at(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?fe:K,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])at(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?fe:K,.04);at(t+.87,1.29,e-.41,.21,.21,.21,K,.1)}}for(let n of[-27,-11,8,27])at(n,3.22,-21,.13,2.9,.13,rt),at(n,1.88,-21,.98,.58,.98,12422231,.14),at(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])at(n,.072,t,2.65,.01,1.15,14010285,0);function sh(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new Le(nf(i),s)),i.forEach(r=>r.dispose())})}sh(oe);function W1(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new Fr(n);r.colorSpace=tn;let a=new Le(new ms(68,56),new xs({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,oe.add(a)}W1();function Jr(n,t,e,i,s,r,a,o){let l=new Le(new Tn(i,s,r),new xi({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),oe.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;Jr(n,2,t,.11,2.52,e,13035496,.32),at(n,3.24,t,.13,.13,e,rt);for(let i of[-.5,0,.5])at(n,2,t+e*i,.12,2.52,.1,rt)}for(let n of[18,23,28])at(n,1.9,-8,.11,2.25,.12,rt);at(23,3,-8,10,.12,.1,rt);Jr(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){at(n,.61,t,1.25,1.2,1.25,9132352,.23),Wt(n,t,1.45,1.45);for(let e=-3;e<=3;e++)at(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){at(n,1.45,-20,5.7,2.9,.7,5780774),Wt(n,-20,5.7,.7);for(let t=0;t<3;t++){at(n,t*.87+.24,-19.55,5.7,.13,.68,Te);for(let e=0;e<16;e++)e%6!==0&&at(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[K,fe,Es,9661772][(e+t)%4])}}for(let n of[8,14])at(n,.52,5,1.8,.96,1.7,fe,.19),at(n,1,4.38,1.8,1.45,.46,fe,.19),Wt(n,5,1.8,1.8);at(0,1.35,14,7.7,2.65,.4,6702385);Wt(0,14,7.7,.4);for(let n=-18;n<=18;n++)at(n*.2,1.35,14.23,.11,2.64,.09,9857868);at(0,.69,17,8.2,1.3,2.42,14997695,.11);var X1=add(Qt,"span","ODD.","mark");ei(X1,0,1.9,14.4);for(let n of[-1,1])at(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)at(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);at(-23,1.35,11,1.16,.66,.81,13533501,.24);at(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])at(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),at(-22.38+n*.14,1.54,11.31,.12,.03,.02,rt);var q1=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},af=[];for(let n=-27.5;n<30;n+=5){let t=Jr(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new pe().makeShear(0,0,0,0,.29,0)),af.push(t);for(let e of[-2,0,2])Jr(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new pe().makeShear(0,0,0,0,.29,0))}function lf(){let n=q1(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;fa.color.set([16770238,16774367,16759425,16762249,12176127][t]),fa.intensity=[1.87,1.95,2.1,1.33,1.03][t],ws[ua?3422538:da>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),af.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}lf();setInterval(lf,6e4);var ar=Vt(oe,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;H(ar,t,0,0,4.55,1,.4,K,.12),H(ar,t,-.28,.22,4.48,.14,.06,fe);for(let e=-2;e<=2;e++)H(ar,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var Wi=0,Y1=Array.from({length:4},()=>Jr(-23,2,-18,.14,.18,.14,16777215,.55));function Z1(n){Wi+=n,ar.position.x=-39+Wi%42*3.8,ar.visible=ar.position.x<35,Y1.forEach((t,e)=>{let i=(Wi*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var cf=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));at(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of cf)at(n,.48,t,3.4,.8,5,7820096,.16),at(n,.98,t,3.28,.43,4.9,16642520,.18),at(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),at(n,1.27,t-1.5,2.55,.32,1.05,K,.15),at(n,1.24,t+.8,3.42,.25,3,6522493,.12),at(n,1.39,t+1.8,3.43,.09,.25,K),Wt(n,t,3.4,5);at(19,.05,24.5,19,.07,8.4,fe);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)at(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){at(n,1.29,22,1.7,2.48,1.2,rt,.14),Wt(n,22,1.7,1.2);for(let t of[.78,1.85])at(n,t,22.63,1,.9,.14,12953461,.4),at(n,t,22.73,.56,.54,.13,rt,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])Sa(oe,n,t),Wt(n,t,1.6,1.5);for(let n of[-5,5])at(n,.56,25,7,1.08,1.85,Te),at(n,1.14,25,7.2,.16,2,K),Wt(n,25,7.2,2);var hf=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of hf)ei(add(Qt,"span",n,"zone"),t,.15,28.2);nh.push(...hf);var Kt=null,kn=null,pa=n=>Math.round(n/68),fn=Vt(oe,0,0,0),F=(...n)=>H(fn,...n),_t=14918461,ie=12142661,Yn=3573386,rh=9940601,J1=5023929,to=[...Qt.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),mr=[],bi=[],Xe=Math.PI*2;function jt(n,t,e,i=.3,s){let r=add(Qt,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),to.push({node:r,x:t,z:e,y:i,zone:pa(t)})}function je(n,t,e,i,s){let r=e.clone().sub(t);H(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new R(0,1,0),r.normalize())}function ke(n,t,e=3){F(n,e*.45,t,.57,e,.57,8409142),F(n,e,t,2.55,2.2,2.48,5339221,.4),F(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),Wt(n,t,1.8,1.8)}function $1(n,t,e,i){F(n,.075,t,e+.8,.18,i+.8,K),F(n,.18,t,e,.13,i,J1),Wt(n,t,e,i)}function gr(n,t,e,i,s=.55){mr.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;F(t,-.5,3,68,1,56,n<0?11452039:rh),F(t,.03,0,68,.09,5.4,15521453),F(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)F(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])ke(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])ke(t-n*29,e);for(let e of[-24,-10,10,24])F(t+e,1.6,-2.8,.16,3.2,.16,rt),F(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),F(t+e,3.86,-2.8,.89,.17,.89,rt)}jt("\u2190 Fun Park",-30,1,4.8,()=>hn(-1));jt("Zoo \u2192",30,1,4.8,()=>hn(1));jt("Office \u2192",-38,1,4.8,()=>hn(0));jt("\u2190 Office",38,1,4.8,()=>hn(0));var Xt=(...n)=>new R(...n),_i=Vt(oe,-84,12,-5);for(let n of[-1,1])je(fn,Xt(-84+n*6,0,-7),Xt(-84,12,-6),.56,Yn),je(_i,Xt(0,0,-.6),Xt(n*5,-9,-.6),.24,_t),H(_i,n*5.85,-8.85,0,2.4,1.67,2.8,fe).rotation.z=n*.56,H(_i,n*6.7,-7.25,0,.18,2.2,.19,Te),H(_i,n*6.7+.67,-6.5,0,1.38,.83,.11,ie);H(_i,0,-9.64,0,11,1.42,3,8864563);H(_i,0,-9.24,1.51,11,.22,.12,_t);for(let n=-2;n<=2;n++)H(_i,n*2,-9.77,1.55,.64,.64,.12,rt,.22),gr("ship",Vt(_i,n*2,-8.91,.7),-84+n*2,1.5,.1);bi.push(n=>_i.rotation.z=.89*Math.sin(n*.89));Wt(-84,-6,23,7);jt("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])ke(n,-17,2.2);var ma=n=>Xt(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=ma(n*Xe/100),e=ma((n+1)*Xe/100);je(fn,t,e,.45,ie),n%5===0&&(je(fn,Xt(t.x,0,t.z),t,.32,Yn),Wt(t.x,t.z,.65,.65))}Wt(-52,-8,22,11);F(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=Vt(oe,0,0,0);H(t,0,.65,0,1.82,.96,1.88,n%2?_t:ie),H(t,0,1.12,-.63,1.82,.67,.34,K),bi.push(e=>{let i=1.6+e*.48-n*.265,s=ma(i);t.position.copy(s),t.lookAt(ma(i+.03))}),(n%2===0||n===3)&&gr("coaster",t,-51+n*2,1.5,1.27)}jt("Roller coaster",-51,2);for(let n of[-58,-52,-46])ke(n,-9,2),ke(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){F(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)F(t+e+i,.97,-21,.42,.42,.45,[K,ie,_t][(n+i+3)%3])}}F(-83,.01,16,23,.16,19,14267273);$1(-83,16,18,13);for(let n of[-88,-83,-78])F(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=Vt(oe,0,0,0);for(let e of[-1,1])H(t,e*.91,0,0,.53,.05,.12,13102830);bi.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),gr("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])F(n,1.62,25,.19,3.2,.19,K),F(n,3.19,25,4,.45,3.6,ie),F(n,3.56,25,2.6,.37,2.2,K),F(n,3.9,25,1.35,.34,1.2,ie),F(n+2,.36,25,1.7,.45,3.6,K),F(n+2,.9,23.61,1.7,.32,1.75,Yn).rotation.x=.74,F(n+2,.63,25.5,1.55,.12,2.3,Yn),Wt(n+1,25,3,3);jt("Swimming Pool",-84,23);F(-53,.17,15,20,.34,14,7572625);Wt(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])F(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?ie:K);for(let n=0;n<5;n++){let t=Vt(oe,0,0,0),e=[ie,Yn,_t,fe,Wn][n];H(t,0,.24,0,3.48,.53,2.64,rt,.24),H(t,0,.66,0,3.12,.69,2.38,e,.28),H(t,0,1,-.8,1.73,.87,.38,K),H(t,0,1.16,.75,1,.18,.39,rt),bi.push(i=>{let s=i*.48+n*Xe/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),gr("cars",t,-60+n*3,6,1)}jt("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])ke(n,24);for(let n of[46,56,68,78,90]){ke(n,-19,3.4),ke(n+1.5,-16,2.4);for(let t of[-3,6]){F(n,.71,t,5,1.2,1.14,9526072),F(n,1.45,t-.61,5,.92,.25,8474935),Wt(n,t,5,1.2);for(let e of[-1.4,1.4])mr.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){Wt(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);F(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])F(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])ke(n+r*e*.42,t-4,3),Sa(fn,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;F(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),F(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])ke(n,t,2.35);for(let n=0;n<9;n++)F(84,.28,13+n,3,.32,.94,Te);for(let n of[82.5,85.5])F(n,1,17,.16,.15,9,K);function oh(n,t,e,i){Wt(n,t,5,3),F(n,.62,t,5,1.25,2.8,Te);for(let s of[-2,2])F(n+s,2,t,.18,3,.18,K);for(let s=-3;s<=3;s++)F(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:K).rotation.x=.18;for(let s=-2;s<=2;s++)F(n+s*.66,1.6,t,.52,.69,.48,s%2?_t:K);jt(e,n,t+1.6)}oh(54,14,"Pet caf\xE9",Yn);oh(-65,25,"Popcorn",ie);oh(-42,20,"Gelato",Yn);F(-51,.32,-.7,10,.62,1.65,Te);for(let n of[-1,1])F(-92+n*.74,.68,10,.11,1.3,.14,K);for(let n=0;n<16;n++)F(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function In(n,t,e,i,s){let r=Vt(oe,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let u=(..._)=>H(r,..._),d=[],f=e==="zebra",m=e==="rabbit";if(f)for(let _=-2;_<=2;_++)for(let S of[-1,1])u(_*.54,h,S*.78,.2,1.5,.06,rt).rotation.z=_*.1;u(0,h,0,2.9,1.62,1.54,i,.22);for(let _ of[-1,1])for(let S of[-1,1]){let y=Vt(r,_*.97,h,S*.48);d.push([y,_*S]),H(y,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let x=a?h+4:h+1;if(a){u(1.04,h+2,0,.91,4,.93,i);for(let _=0;_<5;_++)u(1.04,h+.75*_,.48,.48,.39,.07,9520423);for(let _ of[-1,0,1])u(_*.78,h,.8,.52,.68,.08,9851682)}u(1.32,x,0,1.73,1.54,1.68,i,.16),u(2.1,x-.32,.14,.8,.68,1.19,c?i:K);for(let _ of[-1,1])u(1.69,x+.16,_*.851,.21,.24,.07,rt),u(1.02,x+(m?1.4:o?.99:l?.06:c?0:.89),_*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&u(1.4,x+1,_*.4,.16,.65,.17,8799526);let g;c?g=u(2.4,x-1.12,0,.49,2.33,.65,i,.14):u(2.54,x-.18,0,.16,.23,.34,rt);let p=u(-1.69,h+.45,0,.32,1.72,.33,i);p.rotation.z=.65,bi.push(_=>{let S=_*.21+n,y=Math.cos(S),I=Math.abs(y);if(r.position.x=n+Math.sin(S)*1.68,r.position.z=t+.7*Math.cos(S),r.position.y=.18+I*Math.abs(Math.sin(_*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(S),1.68*y),l){let T=_*.027,A=Math.cos(T);r.position.set(96*Math.sin(T),.14,1.07*Math.sin(6*T)),r.position.y=Ta(r.position.x,r.position.z)+.06,r.rotation.y=A>0?0:Math.PI,I=Math.abs(A)}p.rotation.x=.62*Math.sin(_*3+n),g&&(g.rotation.z=.22*Math.sin(_*1.7));for(let[T,A]of d)T.rotation.z=A*I*.29*Math.sin(_*3+n)})}In(49,-10,"giraffe",14984774,.65);In(55,-10,"giraffe",16039012,.48);In(76,-11,"elephant",8885395,.74);In(82,-9,"zebra",K,.57);In(0,0,"dog",12287046,.155);In(55,19,"cat",15575632,.15);In(59,17,"rabbit",K,.108);for(let n=0;n<7;n++){let t=Vt(oe,0,.18,0),e=n<3,i=e?15044227:K,s=e?1.4:.41;if(H(t,0,s*.46,0,.78,.4,.47,i),H(t,.28,s*.71,0,.14,s*.6,.16,i),H(t,.29,s,0,.34,.31,.34,i),H(t,.54,s,0,.25,.12,.21,e?rt:_t),e)for(let r of[-1,1])H(t,r*.14,.29,0,.05,.58,.05,ie);bi.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}In(57,-13,"zebra",K,.41);In(78,-8,"elephant",10398381,.39);In(51,20,"rabbit",13152412,.14);In(58,20,"cat",6840664,.16);In(51,-8,"giraffe",16039522,.36);jt("Giraffes",52,-5);jt("Savanna",78,-5);jt("Flamingo pond",84,23);function K1(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function Xi(n){return 45+K1(n)}function Si(n){return Xi(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=Xi(t);F(t,.095,e,.51,.16,12.5,4751237),F(t,.187,e-.45,.52,.025,8.5,4224638),F(t,.21,e-6.34,.52,.44,.46,12424808),F(t,.095,e-7.65,.52,.17,2.28,14928545),F(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])F(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;F(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Wt(n,Si(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=Si(n);F(n,.18,(t+29)/2,2.4,.12,t-29,14599067),F(n,.37,t+1,4.3,.49,3.36,Te);for(let e of[-1.75,1.75])F(n+e,.93,t+2.35,.33,1.47,.33,rt),F(n+e,1.69,t+2.35,.38,.19,.38,K)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=Si(n)-.48;F(n,1.55,t,.16,3,.16,rt),F(n,3.07,t,.64,.79,.64,16766871,.16),F(n,3.53,t,.9,.19,.9,rt),Wt(n,t,.2,.2)}for(let n=0;n<5;n++){let t=Vt(oe,0,0,0);H(t,0,.51,0,7.4,.72,1.92,9519404),H(t,0,.9,0,7.55,.14,1.97,_t);for(let e of[-1,1])H(t,e*4,.89,0,1.44,.45,1.6,Te).rotation.z=.41*e,H(t,e*2.4,1.84,-.66,.12,2,.12,K);H(t,0,2.99,-.68,5.75,.2,1.45,n?ie:Yn);for(let e of[-1,1])H(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;bi.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=Xi(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((Xi(s+.1)-Xi(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])gr("boat",Vt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,Si([-76,-34,0,73,116][n])-1.7,.21)}jt("Chao Phraya",0,39);jt("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",11,46,.6);function j1(n,t,e){let i=e?19:19.35;if(F(n,.56,t,6.5,1.12,4.4,14010805),Wt(n,t,6.5,4.4),e){F(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,u=(o-3.5)*.56,d=c?1.64:2.18,f=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=F(n+u*Math.cos(h)+d*Math.sin(h),r,t+d*Math.cos(h)-u*Math.sin(h),.548,.65,.38,f,0);m.rotation.y=h,c&&s%2===0&&F(m.position.x,r-.29,m.position.z,.69,.08,.68,K,0)}}F(n,18.68,t,4.52,.46,4.49,13226956),F(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}j1(19,71,!0);jt("King Power Mahanakhon",19,74,1.5);F(0,-.6,51,204,1.18,48,9611126);F(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&ke(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&ke(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;F(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)F(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)F(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),F(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,K);jt("ICONSIAM",-14,71);for(let n of[-35,-33]){je(fn,Xt(n,.2,34),Xt(n,.2,56),.75,Te),je(fn,Xt(n,0,54),Xt(-34,15,54),.47,K);for(let t=0;t<8;t++)je(fn,Xt(-34,15-t*.5,54),Xt(n,.55,35+2*t),.092,_t)}jt("Rama VIII Bridge",-34,56);function Jc(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=F(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,F(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])F(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}F(n,i+1.25*e,t,.21*e,3*e,.21*e,_t)}F(0,.28,68,22,.66,9,K);Jc(0,67,1.12);for(let n of[-1,1])Jc(n*5.7,68,.6),Jc(n*9,68,.38);jt("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);F(136,-.55,25,68,1.1,100,11241584);F(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)F(136,.085,n,3.8,.05,.52,K);for(let n=103;n<170;n+=2){for(let t of[-1,1])F(n,.11,t*3.84,2,.21,.35,n%4===1?ie:K),F(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&F(n,.07,0,2,.04,.12,16761684)}function wa(n,t,e){F(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])F(n,t+i*.5,e,.43,.13,.4,_t);F(n,t-.76,e,.11,.45,.11,_t)}function bn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),u=c.width,d=c.height;h.fillStyle=o,h.fillRect(0,0,u,d),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,u-12,d-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((x,g)=>{h.font="bold "+Math.min(d/a.length*.77,u*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(x,u/2,d*(g+.54)/a.length,u*.92)});let f=new Fr(c);f.colorSpace=tn;let m=new Le(new ms(s,r),new xi({map:f,side:_n}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var Q1=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of Q1.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];F(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),Wt(a,-16,9,10);for(let u=6.4;u<o-.6;u+=3.25){for(let d of[-2.7,0,2.7])if(F(a+d,u,-12.91,2.18,2.4,.22,4470838),F(a+d,u,-12.75,1.9,2,.1,n+d>3?16763508:4677736),F(a+d,u,-12.61,.11,2.2,.15,K),d&&n%2===0)for(let f of[-1,1])F(a+d+f*.95,u,-12.57,.43,2.22,.22,l);F(a,u-1.19,-12.48,9,.22,1.5,K);for(let d=-4;d<=4;d++)F(a+d,u-.7,-11.8,.08,.96,.1,rt);F(a,u-.24,-11.8,8.6,.09,.1,rt)}F(a,o,-17,9.05,.38,8.6,K);for(let u of[-3,-1,1,3]){F(a+u,2,-12.85,1.91,3.9,.43,u===1?rt:16757585),F(a+u,3.76,-11.4,2.04,.25,2.7,u===1||u===-3?l:K).rotation.x=.26;for(let d=0;d<3;d++)F(a+u,.65+d*.62,-12.52,1.89,.12,.3,Te)}for(let u of[-4,4])F(a+u,2,-10.32,.36,4,.41,K);bn(oe,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;F(c,h,-10.56,1.65,6,.42,l),bn(oe,c,h,-9.26,1.7,6,[...i],s,r);for(let u of[-3,3])wa(a+u,3,-9.7)}for(let n of[106,125,147,167])if(F(n,3.4,-6,.23,6.8,.25,rt),F(n,6.75,-5,.22,.17,2.3,rt),F(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>Xt(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);je(fn,i(e/8),i((e+1)/8),.055,rt)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;Wt(t,e,3.8,1.6),F(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])F(t+i*1.37,.42,e+.73,.83,.83,.24,rt,.32),F(t+i*1.37,.42,e+.88,.46,.46,.08,K,.17),F(t+i*1.74,2,e,.09,2.8,.09,rt);F(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),F(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)F(t+i*.61,1.61,e,.53,.36,.74,K,.12),F(t+i*.61,1.84,e,.42,.18,.5,i%2?_t:ie,.08);bn(oe,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){F(n,1,t,3,.25,2,12698555),F(n,.5,t,.22,1,.22,rt);for(let e of[-1,1])F(n+e*2,.44,t,.88,.84,.85,12922920),F(n+e*.7,1.23,t,.65,.24,.62,K,.1);Wt(n,t,4.8,2)}for(let n of[108,122,150,164]){ke(n,21,3),ke(n,8,2);for(let t of[-1,1])F(n+t*3.4,2,14,.25,4,.25,Te);for(let t=-3;t<=3;t++)F(n+t,4,14,1,.4,4,t%2?K:ie);F(n,.7,15,7,1.4,2,Te),Wt(n,14,7,4);for(let t=-3;t<=3;t++)F(n+t*.8,1.64,15,.67,.56,.71,[ie,_t,rh][t+3>>1]||K,.2)}for(let n of[129,143])F(n,4,18,.94,8,1,ie),F(n,.6,18,1.8,1.2,1.8,K),Wt(n,18,1.5,1.5);for(let n=0;n<3;n++){F(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),F(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,_t);for(let t of[-1,1])F(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}bn(oe,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)je(fn,Xt(n,5.7+Math.cos(n*.21),24),Xt(n+4,5.7+Math.cos((n+4)*.21),24),.065,rt);for(let n=108;n<=164;n+=4)wa(n,5+Math.cos(n*.21),24);var ca=14477284,tx=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,u,d){let f=new Le(new gs(h,h,u,16),ws[d]??=new xs({color:d}));return f.rotation.x=Math.PI/2,f.position.set(o,l,c),t.add(f),f},t=Vt(oe,0,0,0),e=Vt(t,0,0,0),i=[tx,1472088,12398904][n],s=(...o)=>H(t,...o),r=(o,l,c=.09,h=ca)=>je(t,Xt(...o),Xt(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,ca),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,ca),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[ie,K,_t][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,rt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,_t);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,rt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,ca);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;H(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,_t)}for(let o=0;o<3;o++)H(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[ie,K,_t][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),bn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),bi.push(o=>{let l=o*.105+n*Xe/3;e.scale.z=Zn.some(c=>c.ride?.g?.parent===t&&c.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65,t.position.set(136+26*Math.sin(l),.09,1.86*Math.cos(l)),t.rotation.y=Math.atan2(1.86*Math.sin(l),26*Math.cos(l))}),gr("tuk",Vt(t,-1.48,1.59,.42),115+n*20,5,.04)}jt("Tuk-tuk",136,4);var Ea=[-34,34,102],ga=(n,t)=>Math.max(0,1-(n/t)**2);function Ta(n,t){if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*ga(t-45,12);for(let e of[-102,...Ea])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7))return .17+.97*ga(n-e,5.5);return .09}function xa(n,t,e,i,s){let r=(o,l,c)=>e?Xt(n+c,l,t+o):Xt(n+o,l,t+c),a=o=>e?.14+1.95*ga(o,i):.17+.97*ga(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);F(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let u of[.18,1])je(fn,r(o,a(o)+u,h),r(o+.5,a(o+.5)+u,h),u===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(F(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),F(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,_t))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);F(c.x,c.y+1.1,c.z,.28,2.3,.28,s),F(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),F(c.x,c.y+2.83,c.z,.81,.16,.81,s),F(c.x,c.y+3,c.z,.24,.21,.24,_t)}}for(let n of Ea){F(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])F(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);F(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(F(i,.205,e,.74,.045,.63,7574618,.17),F(i,.29,e,.32,.13,.32,t%8?K:16755637,.06))}xa(n,0,!1,5.5,n===102?fe:n>0?2712146:8930865),xa(n,31.5,!1,5.5,7491898)}xa(135,45,!0,12,10628134);F(136,.013,31.5,67,.065,5,15451793);F(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)F(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){Wt(n,e,5.5,3),F(n,.72,e,5.4,1.44,2.6,Te);for(let i of[-1,1])F(n+i*2.42,2,e,.18,4,.18,rt);for(let i=-3;i<=3;i++){F(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:K).rotation.x=.17,F(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:K);for(let s of[-1,1])F(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,K][(n+i+s)%4],.14)}wa(n-2,2.52,e+1.45),e===60&&bn(oe,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){ke(n+4,72,2.5),ke(n+3,55,2.4),F(n,1,68,4,.22,2,K),F(n,.52,68,.3,1,.3,rt),Wt(n,68,4,2);for(let t of[-1,1])F(n+t*1.1,.43,69.6,1,.8,1,ie),mr.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>Xt(i,5.8+Math.cos(i*.31),66);je(fn,e(t),e(t+5),.063,rt),wa(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=Xi(t)+Math.sin(n*2.7)*3.6;F(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)F(t+.29*Math.cos(i*Xe/5),.41,e+.28*Math.sin(i*Xe/5),.34,.26,.32,n%2?15762294:15974228,.1);F(t,.67,e,.15,.38,.15,16773289),F(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;F(e,.7,35,4,.48,1.3,Te),F(e,1.26,34.46,4,.84,.17,9195831),Wt(e,35,4,1.4)}for(let n of[127,143]){ke(n,70,3);for(let t=0;t<5;t++)Sa(fn,n+1.2*t-2.4,72)}bn(oe,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])F(135+n*4.5,2.4,62,.19,4.8,.19,ie);jt("Night Market \u2193",135,27,.45,()=>hn(4));jt("\u2191 Chinatown",135,53,.5,()=>hn(3));F(-136,-.52,25,68,1,100,13284249);F(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15,i=t?-13:17,s=[fe,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;Wt(e,i,r,8),F(e,a/2,i,r,a,8,s);for(let o of[-1,1])F(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),F(e+o*r*.31,.53,i+4.5,r*.29,.73,1,K),F(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:_t),F(e+o*r*.31,2.93,i+4.57,.87,.91,.72,K,.2),F(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,_t);F(e,2,i+4.1,2.35,4,.28,rt),F(e,2,i+4.3,.12,4,.1,_t);for(let o=-4;o<=4;o++)F(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:K).rotation.x=.2;F(e,a,i,r+.38,.29,8.35,n===8?_t:K);for(let o=-3;o<=3;o++)F(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)F(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,Es,.14);F(e+o*1.36,2.17,i+4.33,.15,4.34,.15,K)}if(n===8)for(let o=-2;o<=2;o++)F(e+o*.85,a+.84,i,1,.66,1,_t).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=bn(oe,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}jt(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),to.at(-1).node.classList.add("boutique")}for(let n of[-165,-148,-132,-116])ke(n,6),F(n,.54,9,5,.95,1.19,Te),Wt(n,9,5,1.2),mr.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)F(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;F(-102,.04,2,5,.13,49,4685699);xa(-102,0,!1,5.5,fe);jt("Shopping \u2190",-98,0,4,()=>hn(5));jt("Fun Park \u2192",-106,0,4,()=>hn(-1));F(-136,.02,45,68,.08,30,rh);for(let n=-165;n<-106;n+=6)ke(n,34,3);Wt(-136,39,20,1);F(-136,2.8,39,20,5.6,1,Te);F(-136,2.9,39.6,19,5,.3,K);for(let n=-6;n<=6;n++)F(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[fe,_t,Yn][(n+6)%3]).rotation.z=Math.sin(n)*.23;jt("Appreciation Wall",-136,40,5.3,()=>window.club.wall());jt("Wall \u2193",-136,26,.3,()=>Gn(-136,-23,58));jt("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());sh(fn);function Aa(){for(let n of to)ei(n.node,n.x,n.y,n.z)}function hn(n){if(window.changeZone?.(n),n>=6)return Gn(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return Gn(-136,-1,68);if(n===4)return Gn(135,-30,68);Gn(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function uf(){for(let n of bi)n(Wi);for(let n of Zn)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new R);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}}Aa();var Jn=[],ah=(n,t)=>n+","+t,lh=new Map,Vi=n=>n[Math.floor(Math.random()*n.length)],We=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-18;t<=72;t+=1.5){if(n<-101&&(t>42||Math.abs(n+102)<3.5&&Math.abs(t)>1.5))continue;let e=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>Si(n)-1&&!e&&!(n>=106&&t>=Math.max(55.5,Xi(n)+7.5))||Ea.some(s=>Math.abs(n-s)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5||of.some(([s,r,a,o])=>Math.abs(n-s)<a+.87&&Math.abs(t-r)<o+.87))continue;let i={x:n,z:t};Jn.push(i),lh.set(ah(n,t),i)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){let e={x:n,z:t};Jn.push(e),lh.set(ah(n,t),e)}for(let n of Jn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>lh.get(ah(n.x+t,n.z+e))).filter(Boolean);function ch(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let u=Math.abs(h.x)>32,d=Math.abs(h.z)<=1.5,f=h.z>28&&(Math.abs(h.z-Si(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=d||f||u&&Math.abs(Math.abs(h.x)-68)<2,x=i.get(c)+(m?1:u?1.7:1.24);d&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(x+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(x+=.41),h.station&&h!==t&&(x+=2),!(x>=(i.get(h)??1/0))&&(i.set(h,x),e.set(h,c),s.push({c:h,f:x+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var ex=nh.map(([n,t,e])=>({title:n,cells:Jn.filter(i=>We(i,{x:t,z:e})<6)})),Zn=[];function lr(n,t,e,i,s,r=.65,a=0){let o=Jn.filter(c=>!c.station).sort((c,h)=>We(c,{x:i,z:s})-We(h,{x:i,z:s}))[0];if(!o||We(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,Zn.push(l)}for(let n of cf)lr(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])lr(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of ih){if(n==="sofa")for(let i of[-2,0,2])lr(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])lr(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;at(s,.36,e+1.55,.96,.7,.92,Es,.12),lr(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])at(n,.4,26.8,1,.8,.9,Es),lr(n,26.8,"sit",n,27,.57,Math.PI);for(let n of mr){let t=Jn.filter(i=>!i.station&&pa(i.x)===pa(n.x)).sort((i,s)=>We(i,n)-We(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};Zn.push(e),t.station=e}uf();function Ca(n,t){n.seat=t,t.owner=n}function Zi(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function Ra(n){n.manual&&!Kt&&Xn(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?Vi(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var nx=()=>Me.filter(n=>n.next||n.path.length).length;function ix(n){if(nx()>=7){n.wait=2+Math.random()*6;return}let t=Zn.filter(o=>!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=Vi(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=Vi([0,1,2,3,5,4,6]),a=s?Vi(Jn.filter(o=>ff(o,r))):i?i.gate:Vi(Vi(ex).cells);if(a){if(n.path=ch(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&Ca(n,i),n.goal=a}}function Ts(n,t){let e=n.root.position,i=n.phase+Wi*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride,u=n.body,d=s?.ride?1:Math.min(1,t*4),f=n.next?(u.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=Ta(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new R(s.x,s.height,s.z),d),u.rotation.x+=((a?1.24*Math.cos(Wi*.54+n.i):o?-Math.PI/2:0)-u.rotation.x)*d,u.rotation.y+=Math.atan2(Math.sin(n.angle-u.rotation.y),Math.cos(n.angle-u.rotation.y))*d,u.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=u.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(f)*.12;for(let x=0;x<2;x++){let g=x?1:-1;n.legs[x].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:f*g,n.arms[x].rotation.x=a?i*2+x*Math.PI:c&&x?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-f*g,n.arms[x].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&ei(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function sx(n,t){let e=n.root.position;if(Kt===n){n.seat?.ride&&Ts(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new R(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),We(e,n.cell)<.05&&(n.leaving=!1,Zi(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?yf(n):ix(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=ch(n.cell,n.goal),n.path.length||(Zi(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=We(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:Ra(n)))}}Ts(n,t)}var qi=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),vs=Zn.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:Zn.findLast(e=>e.kind===n.kind)!==n:n.kind==="sit"?t%3===0:t%2===0);function ff(n,t){return n.station||n.owner||Ea.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=vs.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[vs[n],vs[t]]=[vs[t],vs[n]]}for(let[n,t]of qi.entries())df(n,t);function df(n,t){let e=Jn.filter(o=>ff(o,[0,3,2,4,1,5,2,6][n%8])),i=Vi(e);if(!i)return;for(let o=0;o<26;o++){let l=Vi(e);if(Me.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+vs.length?vs[n-8]:null;s&&(i=s.gate),G1(t.name||"",n);let r=Me.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(Qt,"span","","activity"),s&&(Ca(r,s),Ra(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,Ts(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(Qt,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>ax(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var dn=matchMedia("(prefers-reduced-motion: reduce)").matches,hh=!0,Yc=0;function Ie(n){Z1(n),window.rideLens?.(n),window.animateZone?.(n),n&&no(n),uf();for(let t of Me){n&&!t.play&&sx(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t);let{x:e,y:i,z:s}=t.root.position,[r,a]=Ss(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(ei(t.hit,e,i,s),ei(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:2.58*t.body.scale.x+t.body.position.y),s))}Kt?(Gi.visible=!0,Gi.position.copy(Kt.root.position),Gi.position.y+=.12):Gi.visible=!1,Qt.route&&Qt.route(),mf(),Qr.render(oe,Ee)}function pf(n){requestAnimationFrame(pf),!(!hh||dn||document.hidden||n-Yc<(window.frameMS||50))&&(Ie(Math.min(.12,(n-Yc)/1e3)),Yc=n)}new IntersectionObserver(([n])=>hh=n.isIntersecting).observe(re);Qr.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var rx=new Qo(.63,18),ox=new xi({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of Me){let t=new Le(rx,ox);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var Gi=new Le(new ta(.89,1.19,36),new xi({color:16764967,side:_n,depthTest:!1,transparent:!0,opacity:.95}));Gi.rotation.x=-Math.PI/2;Gi.renderOrder=100;oe.add(Gi);Qt.classList.add("labels");var _a=0;function mf(){if(!Qt.classList.contains("labels")||performance.now()-_a<110)return;_a=performance.now();let n=Qt.clientWidth,t=Qt.clientHeight,e=[],i=Me.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),u=1/0;for(let d of[0,-1,1,-2,2,-3,3,-4,4])for(let f of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+f*o)),x=Math.max(1,Math.min(t-l-1,a-l+d*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(x+l-a)*1.4;g>=u||(e.some(p=>m<p.r+1&&m+o>p.l-1&&x<p.b+1&&x+l>p.t-1)&&(g+=3e3),i.some(p=>p.x>m-n*.008&&p.x<m+o+n*.008&&p.y+n*.008>x&&p.y+n*.008<x+l)&&(g+=80),g<u&&(c=m,h=x,u=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}Ie(0);requestAnimationFrame(pf);var Hn=kt("stage"),Ji=kt("dept");if(!qi.some(n=>n.name))for(let n of["find","names","dept"])kt(n).hidden=!0;var we=0,qe=-1,be=1,ni=2,vi=null,Ms=!0,$r=0,Yr=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n));function ji(n=!0){window.loadZones?.(we,68/be);let t=68/be,e=t/ni;we=Yr(we+86,256-t/2)-86,qe=Yr(qe+10,42-e/2)-10,Object.assign(Ee,{left:we-t/2,right:we+t/2,top:qe+e/2,bottom:qe-e/2}),Ee.updateProjectionMatrix(),Aa(),_a=-200,Qt.style.setProperty("--unit",re.clientWidth/t+"px"),Qt.classList.toggle("far",t>108);let i=we<-170?qe<-15?we<-274?10:8:we<-274?7:we<-209?9:11:we<-102&&qe<-21?6:qe<-19?we>102?4:2:we>102?3:we<-102?5:pa(we);for(let s of document.querySelectorAll("[data-zone]"))s.setAttribute("aria-pressed",t<150&&+s.dataset.zone===i);n&&Ie(0)}function Rn(){window.unhookRide?.(),$r++,vi=null}function Gn(n,t,e,i=!1){Rn();let s=$r,r=performance.now(),a=we,o=qe,l=be,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,ni*39)));function h(u){if(s!==$r)return;let d=Math.min(1,(u-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),f=dn?1:d*d*(3-2*d);we=a+(n-a)*f,qe=o+(t-o)*f,be=l+(c-l)*f,ji(),f<1&&requestAnimationFrame(h)}h(r)}function gf(){Rn(),we=-86,qe=-10,be=68/Math.max(512,80*ni),ji()}function Qi(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-kt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((s,r)=>s+Hn.querySelector(r).offsetHeight,4),t=re.clientWidth,e=document.fullscreenElement||Hn.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;re.style.height=Math.max(170,e)+"px",e=re.clientHeight,ni=t/e;let i=Math.min(window.detailRatio||1.55,1900/t,1100/e);Qr.setSize(Math.round(t*i),Math.round(e*i),!1),Qt.style.width||(Qt.style.width=Qt.style.height="100%",be=Math.max(1,68/(35*ni))),ji()}new ResizeObserver(Qi).observe(re);new ResizeObserver(Qi).observe(kt("arcade"));window.addEventListener("resize",Qi);Qi();function Ia(n,t=re.clientWidth/2,e=re.clientHeight/2){Rn();let i=be;be=Math.min(5,Math.max(68/Math.max(512,80*ni),n));let s=68/i-68/be;we+=s*(t/re.clientWidth-.5),qe-=s*(e/re.clientHeight-.5)/ni,ji()}re.addEventListener("wheel",n=>{n.preventDefault();let t=re.getBoundingClientRect();Ia(be*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});kt("fit").onclick=gf;kt("plus").onclick=()=>Ia(be*1.35);kt("minus").onclick=()=>Ia(be/1.35);kt("names").onclick=()=>kt("names").setAttribute("aria-pressed",Qt.classList.toggle("labels"));kt("names").addEventListener("click",()=>{_a=-200;for(let n of Me)n.tag.style.transform="";mf()});function xf(){kt("pause").textContent=dn?"Play":"Pause"}xf();kt("pause").onclick=()=>{dn=!dn,xf()};kt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Hn.requestFullscreen?await Hn.requestFullscreen():(Hn.classList.toggle("expanded"),kt("full").textContent=Hn.classList.contains("expanded")?"Exit":"Fullscreen"),Qi()};document.onfullscreenchange=()=>{Qi(),kt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var yi=new Map,As=!1;re.onpointerdown=n=>{As=yi.size>0,As&&(kn=null),yi.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};re.onpointermove=n=>{let t=yi.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!As&&Math.hypot(e,i)<4)return;if(As=!0,kn&&yi.size===1){Rn();let r=Qt.getBoundingClientRect();bs.hidden=!1,bs.style.left=n.clientX-r.left+"px",bs.style.top=n.clientY-r.top+"px",bs.textContent=kn.name;return}let s=[...yi.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=re.getBoundingClientRect();Ia(be*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else Rn(),we-=e*68/be/re.clientWidth,qe+=i*68/be/re.clientWidth,ji();yi.set(n.pointerId,n)};re.onpointerup=re.onpointercancel=n=>yi.delete(n.pointerId);re.addEventListener("click",n=>{As&&n.detail&&n.stopPropagation()},!0);function _f(n){let t=n.root.position;dh(n),Gn(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n.wave=performance.now()+3200}function uh(n){window.club.profile(n)}function fh(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of Me.filter(i=>i.name&&(!Ji.value||i.profile.department===Ji.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),_f(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}Ji.append(new Option("All departments",""));for(let n of hubData.departments)Ji.append(new Option(n,n));Ji.onchange=()=>Ji.value?fh():gf();kt("find").onclick=fh;var $i=Hn.querySelector(".caption span"),fr="Select a person \u2192 Go to\u2026 or tap the map \xB7 Double-tap for profile",$c;function Xn(n){clearTimeout($c),$i.textContent=n,$c=setTimeout(()=>$i.textContent=Kt?Kt.name+" \xB7 Select a destination":fr,7500)}$i.textContent=fr;function yf(n){let t=n.manual,e=t.ride,i=Zn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?We(t,s)<6||We(t,s.gate)<3:We(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>We(t,s)-We(t,r));for(let s of[...i.map(r=>r.gate),...Jn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>We(t,r)-We(t,a)).slice(0,24)]){let r=dn?[s]:ch(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&Xn("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&Xn("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&Ca(n,s.station),n.path=r,n.goal=s,r.length||Ra(n);return}}n.manual=null,n.wait=5,Xn("No clear route. Choose another spot.")}function vf(n,t){window.releasePlay?.(n);let e=t.ride,i=Zn.filter(o=>o.kind===e&&o.ride?.g&&(!o.owner||o.owner===n||!o.owner.boarded&&!o.owner.manual&&o.owner.action===e)&&(!o.gate.owner||o.gate.owner===n||o.gate.owner===o.owner)),s=o=>(o===t.preferred?-1e3:0)+(o.owner&&o.owner!==n?250:0)+We(t,o),r=i.sort((o,l)=>s(o)-s(l))[0];if(n.manual=null,!r){dh(n),Xn("All seats busy \xB7 Try again shortly");return}let a=r.owner;n.next&&(n.next.owner=null,n.next=null),n.cell.owner=null,Zi(n),a&&a!==n&&(Zi(a),a.cell=Jn.filter(o=>!o.owner&&!o.station).sort((o,l)=>We(o,r.gate)-We(l,r.gate))[0]||n.cell,a.cell.owner=a,a.wait=8,a.action="idle",a.leaving=!1,a.path=[],a.goal=null,a.root.position.set(a.cell.x,.09,a.cell.z),Ts(a,1)),n.path=[],n.goal=null,n.leaving=!1,n.cell=r.gate,n.cell.owner=n,Ca(n,r),n.action=e,n.boarded=!0,n.wait=300,n.angle=0,Ts(n,1),Kt=cr=null,re.classList.remove("choosing"),Rn(),eo=n,Ms&&(vi=n,no(1)),Xn(n.name+(e==="pool"?" \xB7 Swimming \xB7 ":" \xB7 On board \xB7 ")+qn[e]),Ie(0)}function dr(n,t){let e=Qt.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=Ss(0,0,0)[1],a=Ss(0,0,1)[1];n.hit.blur(),$i.textContent=fr,n.manual=t.dest||{x:Ee.left+i*(Ee.right-Ee.left),z:(s*100-r)/(a-r)};let{x:o,z:l}=n.manual;if(!t.ride&&window.dropPlay?.(n,o,l,t)){n.manual=null;return}window.releasePlay?.(n),o>-100&&o<-39&&l<28&&(o<-69&&l<5?n.manual.ride="ship":o>-65&&l<4?n.manual.ride="coaster":o<-71&&l>7?n.manual.ride="pool":o>-65&&l>5&&(n.manual.ride="cars")),o>107&&Math.abs(l)<3&&(n.manual.ride="tuk"),Math.abs(o-135)>3&&l>Si(o)&&l<Xi(o)+6&&(n.manual.ride="boat");let c=Zn.filter(u=>u.ride?.g).map(u=>{let[d,f]=Ss(u.x,u.height+.6,u.z);return{s:u,d:Math.hypot(d/100-i,(f/100-s)/ni)*68/be}}).sort((u,d)=>u.d-d.d)[0];if(c&&c.d<(c.s.kind==="boat"?3.5:2.2)&&(n.manual.ride=c.s.kind,n.manual.preferred=c.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride){vf(n,n.manual);return}let h=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&Zi(n),Rn(),eo=n,Ms&&(vi=n),Kt=null,cr=null,re.classList.remove("choosing"),dn&&(n.next&&(n.next.owner=null,n.next=null),Zi(n),n.action="idle",n.leaving=!1,yf(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),Ra(n)),Ts(n,1),vi&&no(1),Ie(0)),$i.textContent===fr&&Xn(n.name+" \xB7 "+(h?qn[h]:"Destination selected")+(dn?"":" \xB7 On the way")),Ie(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(Kt=null,re.classList.remove("choosing"),$i.textContent=fr)});var bs=add(Qt,"span","","destination"),sf=0,cr=null;function xr(){Kt=null,Gi.visible=!1,re.classList.remove("choosing"),$i.textContent=fr,Ie(0)}function ax(n){if(dialog.open)return;if(n.play&&Kt&&Kt!==n){window.joinPlay(Kt,n.play.id);return}if(Kt&&Kt!==n&&n.seat?.ride?.g&&n.action===n.seat.kind){vf(Kt,{ride:n.action,preferred:n.seat,x:n.seat.x,z:n.seat.z});return}let t=performance.now();if(cr===n&&t-sf<570){cr=null,xr(),uh(n);return}cr=n,sf=t,dh(n),window.focusPlayerGame?.(n)}function dh(n){Rn(),clearTimeout($c),Kt=n,re.classList.add("choosing"),$i.textContent=n.name+" \xB7 Select a destination or press Esc",Ie(0)}re.addEventListener("pointerdown",n=>{kn=yi.size===1?Me.find(t=>t.hit===n.target||t.tag===n.target):null,yi.size>1&&(bs.hidden=!0)});re.addEventListener("pointerup",n=>{if(bs.hidden=!0,kn&&As){let t=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(t){window.joinPlay(kn,t.dataset.play),kn=null;return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),i=e&&Object.keys(qn).find(s=>e.textContent.startsWith(qn[s]));i?Kr(kn,i):dr(kn,n)}kn=null});re.addEventListener("click",n=>{!n.target.closest("button")&&!As&&(Kt?dr(Kt,n):window.inspectPlay?.(n))});re.addEventListener("pointercancel",()=>{kn=null,bs.hidden=!0});document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>hn(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&xr()});re.addEventListener("dblclick",n=>{let t=Me.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(xr(),uh(t))});var qn={tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Kr(n,t){let e=t==="boat"?{x:0,z:Si(0)}:mr.find(a=>a.kind===t);if(!e)return;let i=Qt.getBoundingClientRect(),[s,r]=Ss(e.x,0,e.z);dr(n,{clientX:i.left+i.width*s/100,clientY:i.top+i.height*r/100,ride:t})}function ph(n){if(Kt){Kr(Kt,n),_h(n);return}let t=Zn.filter(i=>i.kind===n&&i.ride?.g),e=t.filter(i=>i.owner?.boarded).map(i=>i.owner);La({id:n,title:qn[n],cap:t.length,players:e},!0)}for(let n of to){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(qn).find(i=>qn[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(Qt,"button",qn[t]+" \u2197","gate ride"),e.remove(),n.node.onclick=()=>ph(t),t==="boat"&&(n.x=0,n.z=Si(0))}Aa();var eo=null,Mf=[["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24]];for(let[n,[t]]of Mf.entries())kt("go").add(new Option(t,n));kt("go").onchange=n=>{let[,t,e]=Mf[+n.target.value];if(n.target.selectedIndex=0,!Kt){fh(),content.querySelector("h2").textContent="Who should go?",kt("results").addEventListener("click",i=>{i.target.closest("button")&&Kt&&(typeof t=="string"?Kr(Kt,t):dr(Kt,{dest:{x:t,z:e}}))});return}typeof t=="string"?Kr(Kt,t):dr(Kt,{dest:{x:t,z:e}})};kt("follow").onclick=n=>{Ms=!Ms,vi=Ms?Kt||eo:null,n.target.textContent=Ms?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",Ms),vi&&($r++,no(1),Ie(0))};function no(n){if(!vi)return;let t=vi.root.position,e=Math.min(1,n*6);we+=(t.x-we)*e,qe+=(-.6*t.z+.8*t.y-qe)*e,be+=(Math.max(be,1)-be)*e,ji(!1)}var or=document.createElementNS("http://www.w3.org/2000/svg","svg");or.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';Qt.append(or);Qt.route=()=>{let n=eo;if(or.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=Ss(e.x,e.y||Ta(e.x,e.z)+.1,e.z);return[i*Qt.clientWidth/100,s*Qt.clientHeight/100]});or.firstChild.setAttribute("points",t.join(" ")),or.lastChild.setAttribute("cx",t.at(-1)[0]),or.lastChild.setAttribute("cy",t.at(-1)[1])};function lx(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,p,_,S,y,I,T,A=.03){return H(h,g,p,_,S,y,I,T,A)},x=function(g,p){let _=g.material.clone();return _.emissive.setHex(p),_.emissiveIntensity=.9,g.material=_,s.push(S=>_.emissiveIntensity=.8+.4*Math.cos(4*S)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let u=-.6-a,d=r===8?.382:r===11?.5:r===15?.53:.44,f=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,p=r===7?.24:.075;if(m(0,-.46,-.11,d,.26,.32,i,.09),m(0,u+(-.48-u)/2,-.17,g,-.48-u,.103,r===9?_t:rt),m(0,u+.03,-.17,g+.038,.06,.14,_t),m(0,u+p/2,.34,d+.032,p,.43,r===7?rt:i),m(0,u+p+.075,.32,d,.17,.44,i,.08),m(0,(u+p-.48)/2,.075,d,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let _=-1;_<=1;_++)x(m(_*.12,u+.28,.41,.107,.129,.13,r===9?_t:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,p=u+g;if(m(0,u+g/2,.13,d,g,f,r===17?o[4]:r===18?K:rt,.05),m(0,p+(-.34-p)/2,.11,d,-.34-p,f-.03,i,.09),[11,12,14,19].includes(r)){let _=r===12?.94:r===19?.43:.71;m(0,-.46+_/2,0,.382,_,.446,i),m(0,-.46+_,0,.402,.1,.48,r===12?rt:_t)}if(r===14||r===13)for(let _=0;_<2;_++)x(m(0,p+_*.15,.13,d+.024,.055,f+.02,_?16730621:4653055),_?16720623:64255);if(r===17)for(let _=0;_<6;_++)m(0,p+.045+_*.053,.13,d+.02,.055,f+.02,o[_]);if(r===15||r===16||r>20){m(0,-.32,.405,d,.355,.39,i,.13);for(let _ of[-1,1])m(.103*_,-.31,.607,.065,.086,.05,rt),r!==15&&m(_*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:rt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:rt),r===22)for(let _=-1;_<=1;_++)m(.12*_,-.134,.39,.045,.042,.19,rt)}if(r===18)for(let _=0;_<5;_++)m(Math.sin(_*2)*.148,-.39,.11+_*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(_=>_.position.y+=.14);for(let _ of[-1,1])for(let S of[-1,1])m(_*.18,u+.108,.12+S*.245,.13,.216,.216,_t,.06)}if([13,19,20].includes(r))for(let _=0;_<3;_++)m(0,-.332,.035+_*.096,.29,.035,.032,r===20?11503702:K);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Me;var Yt=window.club;function cx(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!0;let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function bf(n,t,e){cx(n);let i=d=>{let f=Vt(d,0,0,0);return f.name="garment",f},s=i(n),r=(...d)=>H(s,...d),a=[],o=n.children.slice(0,4),l=d=>{for(let f of[-1,1]){let m=Vt(s,f*.32,1.1,-.39);for(let x=0;x<6;x++)H(m,f*(.27+x*.14),.04+x*.115,0,.2,1.14-x*.075,.14,x%2?d:16771766).rotation.z=-f*.48;a.push(x=>m.rotation.y=f*(.24+Math.sin(x*4)*.45))}};function c(d){r(0,2.16,0,1.13,.24,.93,d);for(let f=-2;f<=2;f++)r(f*.22,2.34,.38,.14,f%2?.25:.46,.13,d);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(d,f){for(let m=0;m<4;m++)r(0,.68-f*m/4,0,.82+m*.12,f/4+.04,.64+.09*m,m===3?_t:d)}function u(d){r(0,.69,-.53,1.2,1.5,.12,d).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,_t)}for(let d of Object.values(t)){if(!d)continue;let[f,m]=(d.base||d.id).slice(1).split("-").map(Number),x=parseInt(d.color.slice(1),16),g=2367530;if(f===0||f===7){r(0,.91,0,.75,.7,.53,x);for(let p of[-1,1])H(i(o[p<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,x);if([0,1,4,7].includes(m)||f===7){for(let p of[-1,1])r(p*.12,1.08,.3,.13,.36,.05,m===1?rt:K).rotation.z=.47*p;r(0,.94,.345,.075,.33,.06,fe),r(0,1.13,.36,.12,.11,.06,_t).rotation.z=.785;for(let p=0;p<3;p++)r(.12,.68+p*.11,.29,.043,.043,.04,_t)}if(f===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,x),[3,9,10,11].includes(m)&&h(x,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,_t),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,K),m===6||m===8)for(let p=-2;p<=2;p++)r(.13*p,.9,.3,.064,.62,.05,K).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&u(m===7?fe:x),m<2&&c(_t),[1,3,9,10].includes(m)&&h(x,.62),m===2&&(r(0,2.11,0,1.47,.23,1,rt),r(0,2.29,0,.84,.33,.72,rt),r(.19,1.58,.45,.28,.25,.1,rt)),m===3)for(let p=0;p<6;p++)r(0,2.14+.13*p,0,1.27-p*.2,.15,1.18-p*.19,x);if(m===4){r(0,2,0,1.15,.5,1.1,Wn);for(let p=0;p<5;p++)r(0,.7+p*.32,-.49,.26,.32,.46,_t).rotation.x=.6;r(0,1.78,.55,1,.23,.33,Wn)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,K),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:rt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(K),r(0,2.48,0,.86,.08,.65,_t)),m===9&&r(0,1.59,.47,1,.2,.1,_t),m===11){for(let p=0;p<6;p++)r(.026*p*p,2+p*.14,0,1-p*.15,.2,.85-p*.1,_t);r(0,.53,0,1,.84,.78,_t)}}}else if(f===2)lx(n,i,m,x,a);else if(f===1)if(f===1&&(m===4||m===6))h(x,m===4?.56:.29);else for(let p of[0,2]){let _=i(o[p]),S=f===1&&m>=3?.41:.337;f===1?(H(_,0,m===2?-.1:-.22,0,S,m===2?.29:.51,.41,x),m===5&&H(_,0,-.39,.03,.46,.19,.48,x),m===1&&H(_,0,-.25,.225,.26,.04,.02,K)):(H(_,0,-.49,.06,.36,.23,.51,x),H(_,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?K:rt),m===1&&H(_,0,-.65,-.1,.16,.21,.13,x),m===3&&H(_,0,-.31,0,.37,.46,.42,x),m>=2&&H(_,0,-.43,.23,.33,.085,.21,m===6?_t:K))}else if(f===3){for(let p of[-1,1])r(p*.23,1.58,.457,.49,.31,.1,x).rotation.z=p*(m%3)*.22,r(.18*p,1.58,.53,.135,.105,.04,rt),[1,2,6].includes(m)&&(r(p*.48,2.09,.1,.32,m===1?.32:.65,.25,x,.12).rotation.z=-p*.34),(m===6||m===0)&&(r(p*.56,1.74,.45,.2,.55,.1,_t).rotation.z=-p*.62);m===3&&r(0,1.96,0,1.17,.61,1,x),m===4&&r(.13,1.39,.47,.34,.22,.09,x)}else if(f===4||f===5){if(d.slot==="head"&&(m===6?c(_t):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,x),r(0,2.27,0,1,.38,.86,x),r(0,2.2,0,1.03,.11,.91,fe))),d.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),d.slot==="ears")for(let p of[-1,1])r(p*.56,1.49,0,.18,f===5?.46:.18,.3,x);if(d.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,_t),d.slot==="hand"){let p=i(o[3]);if(H(p,.22,-.52,.25,.54,.57,.18,x),f===4&&m===5&&(H(p,.45,.18,0,.06,1.86,.06,Te),H(p,.45,1.2,0,1.79,.22,1.38,x)),f===5&&(H(p,.22,-.52,.355,.38,.34,.05,rt),m===0&&H(p,.22,-.79,.55,.8,.08,.61,x),m===3&&H(p,.22,-.52,.43,.28,.28,.2,hx),m===4))for(let _ of[-1,1])H(p,.22+_*.31,-.52,.34,.15,.42,.13,ie)}d.slot==="back"&&(f===4?l(x):r(0,.87,-.47,.83,1,.5,x))}else if(f===6){if(r(0,1.99,0,1.07,.46,.93,x,.16),[0,1,2,6].includes(m))for(let p of[-1,1])r(p*.49,1.55,0,.24,m===2?1.44:.82,.73,x,.11);m===4&&r(0,1.26,.36,.66,.35,.24,x),m===5&&r(0,2.36,0,.22,.74,.9,x)}else if(f===8){if(m===0&&l(_t),m===1&&c(10939130),m===4&&u(fe),m===2||m===5){let p=Vt(s,1,.48,0);for(let _=0;_<5;_++)H(p,_*.18,.12*Math.sin(_),0,.32,.36,.4,m===2?_t:K,.11);H(p,0,.1,.21,.07,.07,.04,rt),a.push(_=>p.position.y=.52+.17*Math.sin(_*3))}if(m===3||m===6){m===6&&u(5787053);for(let p=0;p<9;p++){let _=r(0,0,0,.093,.1,.1,_t);a.push(S=>_.position.set(Math.sin(S+p)*.89,(S+p*.32)%2.7,.65*Math.cos(S+p)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,ie),r(0,2.71,0,.27,.28,.26,_t),r(.81,1.6,0,.036,2.3,.036,K),r(.81,2.78,0,.62,.77,.6,fe,.25)),a}var hx=12240334,hr=new Dr({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Sf(){let n=new Ur,t=new Vr(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new kr(16774115,12362390,2.15)),n}function wf(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return bf(e,t,Yt.born(Yt.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=Sf(),r=wf(t,e);s.add(r),r.rotation.y=-.43;let a=new ki(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),hr.setSize(i*2,i*2,!1),hr.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(hr.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let d=function(f){!a.isConnected||!dialog.open||(l.forEach((m,x)=>{let g=dn||Math.sin(f*46e-5+x*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=dn?0:.3+.31*Math.sin(f*.002+x)}),hr.setSize(960,486,!1),hr.render(s,c),a.getContext("2d").drawImage(hr.domElement,0,0),!dn&&dialog.open&&setTimeout(()=>d(performance.now()),230))},s=Sf(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new ki(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:Yn,Birthday:10832744,Garden:Wn}[e.theme]||fe;H(s,0,-.18,0,24,.36,18,12817768),H(s,0,3,-3.6,22,7,.2,h),bn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let f of[-6,-4,4,6]){H(s,f,3.5,-2.9,.85,1.09,.85,ie,.3);for(let m of[-1,1])H(s,f,3.5+m*.54,-2.9,.45,.16,.45,_t)}H(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let f=-3;f<=3;f++){H(s,f,1,0,.89,.09,1.14,K,.04);for(let m=-1;m<=1;m++)H(s,f+m*.22,1.13,0,.2,.2,.57,[Wn,ie,_t,Te][(f+3)%4]),f<0&&H(s,f+m*.22,1.15,.3,.032,.04,.8,Te)}o.forEach((f,m)=>{let x=wf(f,Yt.wardrobe(Yt.uid(f))),g=[-2,0,2,-4.25,4.25,0][m],p=m<3?-1.46:m===5?2:0;x.position.set(g,x.userData.lift,p),x.rotation.y=-g*.18,s.add(x),l.push(x),H(s,g,.3,p,.96,.6,.87,rt)});let u=add(r,"div","","names");for(let f of o)btn(u,f.name,()=>Yt.profile(f));d(0)}};window.greet=(n,t)=>{_f(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};kt("reset").onclick=()=>{xr(),hn(0)};window.dressTick=n=>{let t=n.action!=="idle"&&!!n.seat,e=t?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*e*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(e*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(t||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(i=>i(Wi)),n.envelope&&(n.envelope.hidden=n.hit.hidden,ei(n.envelope,n.root.position.x+1.4,n.root.position.y+e*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===Kt),ei(n.bubble,n.root.position.x,n.root.position.y+e*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Yt.all("person").reverse()){let t=Me.find(e=>Yt.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:qi.length,scale:1};qi.push(e),df(qi.length-1,e),t=Me.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.hit.setAttribute("aria-label",t.name),[...Ji.options].some(e=>e.value===n.data.department)||Ji.add(new Option(n.data.department,n.data.department))}for(let n of Me){let t=Yt.uid(n),e=Yt.wardrobe(t),i=Yt.born(t),s=JSON.stringify([e,i]);n.lookKey!==s&&(n.fx=bf(n.body,e,i),n.lookKey=s),t===Yt.current()&&Yt.unread()?(n.envelope??=add(Qt,"button","","letter"),n.envelope.textContent="\u2709 "+Yt.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Yt.one("profile",t)?.status;r?(n.bubble??=add(Qt,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}Ie(0)};window.updateCast();window.startClub();var sn={},Ue=5369838,Yi=7819746,un=14238835,ve=16763986,en=2236472,Mn=[un,ve,Ue,Yi,8439894,16744773],ux=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of ux)sn[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Zc=new Map;function ti(n,t,e,i,s,r,a=1){let o=e+"-"+a;Zc.has(o)||Zc.set(o,new xs({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:_n}));let l=new Le(t,Zc.get(o));return n.add(l),l.position.set(i,s,r),l}function Cs(n,t,e,i,s,r,a,o=24){return ti(n,new gs(s,s,r,o),a,t,e,i)}function Be(n,t,e,i,s,r,a=1){return ti(n,new ea(s,16,12),r,t,e,i,a)}function Vn(n,t,e,i,s,r,a){return ti(n,new zr(s,r,7,44),a,t,e,i)}function Kc(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new He;a.setAttribute("position",new ce(r,3));let o=new $o(a,new Nr({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function fx(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=Vt(oe,i,0,s),l=Vt(t,i,0,s),c=(..._)=>H(l,..._),h=(..._)=>Cs(l,..._),u=(..._)=>Be(l,..._),d=(..._)=>Vn(l,..._);function f(_){n.anim.push(_)}function m(_,S,y,I,T,A){return ti(o,new Tn(I,T,A),9760511,_,S,y,.135)}function x(_,S,y,I){for(let T=-y;T<=y;T++)c(T*.85,_,S,.29,.29,.27,T%2?I:K)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,rt),c(0,.76,0,6,.08,26,fe),c(0,4,-11,12,8,.6,en),bn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let _ of[-1,1]){c(_*3,.81,0,.13,.07,26,_t),c(_*5,4,-10,1.2,8,.32,fe);for(let y=-8;y<=10;y+=3)u(_*4.4,.92,y,.19,ve);let S=ti(o,new Br(2.17,9,16),16769952,_*2,5,-2,.13);f(y=>{S.position.z=-7+14*(Et(y%8/3)-Et((y%8-5)/3)),S.rotation.z=_*.35+.24*Math.sin(y)}),c(_*4.4,8,-2,.75,.78,1,rt),c(_*4.4,7.6,-2,.68,.16,.85,ve)}c(0,8,-10,9,.18,.23,rt);for(let _ of[-1,1]){let S=_*3.9;c(S,1.45,11,.88,1.45,.79,rt),c(S,2.54,11,1,1,.9,K),c(S,3,11,1.13,.42,1,rt),c(S,2.48,10.46,1,.67,.36,rt);let y=Be(o,S,2.91,10.25,.45,16776429);f(I=>y.visible=n.running&&!cn&&I%8>4&&I%8<4.18)}}else if(e==="fans")for(let _=-3;_<=3;_++)c(0,.58,_*3,2.8,1.1,2.2,fe),c(-1.24,1.57,_*3,.4,1.66,2.22,en);else if(e==="mystery")xx(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,fe);for(let _=0;_<3;_++)c(0,.3+_*.31,0,9-_*1.2,.32,7-_,_t);c(0,3.7,-1.7,5,6,1,_t),c(0,3.75,-1.2,4.36,5,.8,fe),c(0,1.32,0,5,1,3.5,fe);for(let _ of[-1,1])c(_*2.35,1.87,0,.74,1.77,4,_t),u(_*2.35,2.88,1.63,.51,ve),c(_*4,4,-3,2,8,.4,fe);for(let _=-2;_<=2;_++){let S=7+Math.abs(_%2)*.44;c(_,S,-1.72,.82,1,.5,ve).rotation.z=.78,u(_,S+.72,-1.72,.21,ie)}ti(o,new Br(3,10,12),ve,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,rt);for(let S=-7;S<=7;S++)for(let y=-2;y<=2;y++){let I=H(o,S*2,.49,y*2,1.92,.1,1.92,un);f(T=>I.material=ws[Mn[(Math.floor(T*2)+S+10+y+n.theme*2)%6]]||I.material)}for(let S of Mn)c(0,.16,0,.1,.1,.1,S);let _=Vt(o,0,6.4,-2);Be(_,0,0,0,1.45,11586797);for(let S=0;S<48;S++){let y=S*Xe/12,I=Math.floor(S/12)*.58-.9;H(_,1.46*Math.cos(y)*Math.cos(I),1.45*Math.sin(I),1.46*Math.sin(y)*Math.cos(I),.39,.39,.39,Mn[S%6])}f(S=>_.rotation.y=S);for(let S of[-1,1]){c(S*15,2,-4,2.2,4,2,rt);for(let y of[1.1,2.8])d(S*15,y,-2.98,.61,.14,K)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,un),c(0,4,-3.46,10,7,.3,4861281);for(let _ of[-1,1])c(_*5,4,0,.38,7.4,7,ve);c(0,8,-3,11,.8,1,un),x(8,3.52,5,_t),m(0,4,3.31,10,6,.1),n.hook=Vt(o,0,6.5,0),n.wire=H(o,0,7,0,.13,1,.13,K);for(let _ of[-1,1])H(n.hook,_*.53,-.52,0,.19,1.27,.28,K).rotation.z=_*.55;c(4,.5,4,2.2,1,2,rt)}else if(e==="cake"){for(let _=0;_<3;_++){let S=5.66-_*1.62;h(0,1+_*1.63,0,S,1.87,16029596),h(0,1.89+_*1.63,0,S+.1,.34,K);for(let y=0;y<12;y++)u(S*.94*Math.cos(y*Xe/12),2.15+_*1.63,S*.94*Math.sin(y*Xe/12),.26,ie)}n.flames=[];for(let _=-1;_<=1;_++)c(_,6,0,.34,1.56,.34,Mn[_+2]),n.flames.push(Be(o,_,6.98,0,.31,ve))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,en);for(let _=0;_<12;_++){let S=(_%4-1.5)*2.78,y=(Math.floor(_/4)-1)*3,I=H(o,S,.81,y,2.61,.86,2.79,K);n.keys.push(I);let T=bn(I,0,.46,0,1.27,1.2,["QWERASDFZXCV"[_]],"#fff0cf","#31284a");T.rotation.x=-1.57}}else if(e==="cannon"){for(let S of[-1,1]){let y=h(-2,1.45,2+S*1.25,1.4,.4,_t);y.rotation.x=1.57}let _=h(-2,2.63,2,1.51,5,en);_.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,ie).rotation.z=-.58;for(let S=0;S<3;S++)h(3,.23+S*.09,-2,2.5-S*.68,.14,S%2?K:ie)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?ie:Yn),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:en),d(0,1.64,0,5.22,.43,e==="sumo"?_t:Ue).rotation.x=1.57,d(0,1.7,0,3.55,.08,K).rotation.x=1.57,e==="bounce")for(let _ of[-1,1])h(_*4.8,1.63,-3,1.4,2.54,un)}else e==="space"?(dx(n,o,l),o.scale.x=l.scale.x=1.48):px(n,o,l);let g=e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;jt(n.title,i,g,.45,()=>Kt?_r(Kt,e):Mi(e));let p=to.at(-1).node;p.dataset.play=e,p.classList.add("playSign"),n.label=p}function dx(n,t,e){let i=H(t,0,-.28,0,69,.55,48,1052204);i.material=new An({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,Be(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=Vn(t,0,.25,0,25+o*.77,.12,o===0?Ue:Yi);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=ti(t,new zr(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;H(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,H(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,Ue).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,u]of n.planets){let d=Vt(t,o,l,c);Be(d,0,0,0,h,u);for(let f=0;f<3;f++)Vn(d,0,0,0,h*(1.26+f*.11),.084,f===1?K:Ue).rotation.set(1.22,.32,.17);for(let f=0;f<10;f++)Be(d,Math.cos(f*2.4)*h*.91,Math.sin(f*1.3)*h*.65,.51*h,.12+f%3*.1,K,.54);n.anim.push(f=>{d.position.y=l+.35*Math.sin(f*.53+o),d.rotation.z=.25*Math.sin(f*.3+o)})}n.hole=Vt(t,-19,2.5,8),Be(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=Vn(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=Kc(n.hole,260,[8,7,2],12503807,.12),a=Kc(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=Vt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...u)=>H(l,...u);if(o===0&&(c(0,0,0,1.55,.16,1.5,rt),c(0,.8,-.67,1.52,1.57,.18,Yi),c(0,-.45,0,.2,1,.2,K),c(0,-1,0,1.58,.16,.35,K)),o===1&&(c(0,0,0,1.82,.12,1.32,K),c(0,.72,-.6,1.79,1.36,.13,en),c(0,.71,-.51,1.59,1.14,.04,Ue)),o===2&&(Cs(l,0,0,0,.56,1.08,K),Vn(l,.58,0,0,.37,.083,K),Cs(l,0,.55,0,.45,.04,Te)),o===3)for(let u=0;u<3;u++)c(u*.5,0,0,1,.05,1.48,K).rotation.z=u*.47;o===4&&(Be(l,0,0,0,.98,K),c(0,0,.56,1.68,1.05,.88,en,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,un),c(0,.42,0,2.26,.56,.62,un)),o===6&&Be(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(u=>{let{fly:d,until:f}=l.userData;if(d?.play?.id==="space"&&u<f&&n.running){let m=d.root.position;l.position.lerp(Xt((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=u;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(u*.63+o),l.rotation.set(.22*u,.42*Math.sin(u),u*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var ya=!1;function Pa(){if(ya)return;ya=!0;let n=Vt(oe,0,0,0);H(n,-256,-.7,26,172,1,104,1974848),H(n,-256,-.13,-12,172,.24,64,15325642),H(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)H(n,-340+t*4,.05,25,2,.04,.17,K);for(let t of[20,30])H(n,-256,.06,t,172,.12,.51,ve);for(let t of[-209,-195,-183,-171])H(n,t,.01,-3,.3,.1,45,13744286);for(let t of[-201,-188,-177])H(n,t,.02,-2,10,.11,.34,13744286);H(n,-136,-.11,58,68,.29,34,5324871),H(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)H(n,t,.135,42,3.76,.05,.33,_t);for(let t of Object.values(sn))fx(t,n);sh(n),jt("ADVENTURE WORLD",-307,22,.4),jt("COSMIC WORLD",-265,29,.4),jt("Fashion Plaza \u2193",-158,28,.6,()=>hn(6)),jt("Shopping \u2191",-164,38,.6,()=>hn(5)),jt("Zero Gravity \u2193",-230,28,.6,()=>hn(8)),jt("Adventure \u2191",-245,32,.6,()=>hn(7)),Aa()}var jc=["racer","spiral","raft"];function ha(n,t,e,i,s=1){return ti(n,new na(t,144,e,10,t.closed),i,0,0,0,s)}function px(n,t,e){let i=(...a)=>H(e,...a),s=(...a)=>Cs(e,...a),r=(a,o=!1)=>new Or(a.map(l=>Xt(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),ha(e,n.track,.48,en),ha(e,n.track,.26,ie);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=Xt(-l.z,0,l.x).normalize();if(je(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,ve),a%4===0&&je(e,o,Xt(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=Vn(e,...o.clone().add(Xt(0,1.87,0)).toArray(),3.35,.28,a%2?un:Ue);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Xe/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,Te),Be(e,l,3.7,c,1.44,a%2?Wn:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,Wn);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,en),i(a*17,4.44,18,2,.44,2,ve);i(0,.48,17,37,1,6,Te),bn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=Vt(t,0,0,0);H(l,0,.62,0,4,.65,3.21,o%2?un:ie,.22),H(l,0,1.19,-1.34,4,1.25,.39,en,.12);for(let c of[-1.85,1.85])H(l,c,1.18,0,.32,1.14,3.15,ve);return l.bar=H(l,0,2.4,1,3.74,.19,.2,rt),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])Vn(e,0,.43,0,o,.14,o>13?Yi:Ue).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Xe/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,en),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,Ue)}n.ship=Vt(t,0,10,0),Cs(n.ship,0,0,0,16,.8,7896508,64),Be(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])Vn(n.ship,0,.6,0,o,.23,Ue).rotation.x=1.57;for(let o=0;o<24;o++)Be(n.ship,14*Math.cos(o*Xe/24),.6,14*Math.sin(o*Xe/24),.5,o%2?ve:Yi);for(let o=0;o<8;o++){let l=o*Xe/8,c=H(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,en);c.rotation.y=-l,H(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,Ue).rotation.y=-l}n.ray=ti(t,new gs(5,10,1,32),Ue,0,5,0,.2);for(let o=0;o<3;o++)Vn(e,-25,5,-6+o,5,.35,o%2?Yi:Ue);Kc(t,260,[46,19,36],Ue,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,en);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,Te);for(let c=0;c<6;c++){let h=c*Xe/6;je(e,Xt(l,6,16),Xt(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,Wn)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=H(t,-8,3,4.6,1.95,.18,.16,K);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,u=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(f,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],d=r(u);ha(o?t:e,d,o?1.95:a?1.43:3.3,o?Ue:Mn[c],o?.26:1),ha(e,d,.63,6016741);for(let f=0;f<9;f++){let m=Be(t,0,0,0,.19,K);n.anim.push(x=>{m.position.copy(d.getPointAt((f/9+x*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return d}),n.float=Vn(t,4,.75,15,a?1.3:3.36,.64,ve),n.float.rotation.x=1.57}}function mx(n){let t=n.t;if(n.cars){let e=t<11?.24*Et((t-1)/10):.24+.76*Et((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=Xt(0,1,0),l=Xt().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=Xt(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new pe().makeBasis(l,Xt().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(Et(t)-Et(t-33))})}if(n.ship){let e=Et((t-5)/3)-Et((t-12)/3),i=Et(t/4)-Et((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=Et((t-3)/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*Et((e-.86)/.14)}}function gx(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,u=0,d=.25,f=0;if(n.cars){let m=n.cars[r>>1],x=Xt(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=Et(i)-Et(i-34);a=x.x,l=.99+(x.y-.99)*g,o=x.z+3*(1-g),f=1.42*g,d=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,x=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=x*Math.sin(m+i*.35*g)+n.ship.position.x,o=x*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),u=g*.45*Math.sin(i+m),h=i*g,d=g*1.91,!s.alien){s.alien=Vt(s.props,0,3.65,0);for(let p of[-1,1])H(s.alien,.34*p,.33,0,.1,.72,.1,Wn),Be(s.alien,.34*p,.75,0,.22,9633584)}s.alien.visible=!!n.alien}else{let m=n.id==="racer",x=n.id==="raft",g=r*Xe/6,p=Et((i-3-(m?r*.12:x?0:r*.6))/6),_=n.paths[m?r:0].getPointAt(p),S=x?3.64:m?1.44:.72,y=Et((i-10.9)/1.9);a=_.x+(x?2.08*Math.cos(g):0),o=_.z+(x?2.08*Math.sin(g):0),l=_.y+S,!m&&!x&&(a+=(r-1.5)*2.4*(1-Et(p*6))),!m&&!x&&(a+=(r-1.5)*2.4*Et((p-.8)*5)),x&&p>.86&&(l-=2.5*Et((p-.86)/.14)),l=.55+(l-.55)*(1-y)*Et(s.transition/1.1+i),o-=y*25,y>.8&&(l+=S*Et((y-.8)*5)+10.95*Et((y-.8)*5)),f=1.3*(1-y),d=p>0&&p<1?2.4:.5,p===1&&!s.splashed&&(Ki(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,u,d,f]}var Qc=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function xx(n,t,e){H(e,0,.1,0,17,.28,15,en),H(e,0,2,0,15,3.6,9,un),H(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])H(e,i*7.2,6,s,.5,11,.54,ve);ti(t,new Tn(14,7,.12),Ue,0,7,4,.1),bn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),H(e,5,1.8,4.5,3,2.3,.35,rt),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=Mn[i%6],o=Vt(t,s,4.25,r);n.boxes.push(o),i%2?Be(o,0,0,0,.77,a):(H(o,0,0,0,1.44,1.24,1.4,a),H(o,0,0,0,.23,1.36,1.44,ve),H(o,0,.52,0,1.57,.28,1.56,K))}n.grip=Vt(t,0,9,0),Cs(n.grip,0,0,0,.6,.55,ve);for(let i of[-1,1])H(n.grip,i*.68,-.64,0,.22,1.46,.28,K).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=Be(t,i,3.28,4.54,.18,Ue);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function _x(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=Et((t-2.6)/1.5),a=Et((t-4.8)/1.1),o=Et(t/1.35)-Et((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*Et((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,Ki(n,5,2,5,44),yx(l)}}async function yx(n){let t=Yt.member()&&Yt.uid(n)===Yt.current();try{let e=t?(await Yt.save("draw",{})).pick:Math.floor(Math.random()*19);t||(n.demoPrizes??=new Set).add(e),Yt.toast(n.name+" \xB7 "+Qc[e]+(t?" \xB7 Saved":" \xB7 Temporary")),ze===sn.mystery&&!dialog.open&&window.mysteryShelf(n,e)}catch(e){Yt.toast(e.message)}}window.mysteryShelf=(n,t)=>{let e=Yt.uid(n),i=Yt.member()&&e===Yt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+Qc[t]:"Mystery Collection");let s=async r=>{if(i)try{await Yt.save("magic",{id:r})}catch(a){Yt.toast(a.message);return}else n.previewMagic=r;dialog.close(),Ie(0)};for(let r of i?Yt.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])Ne(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+Qc[r],()=>s(r)).className="chip";Ne(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),Ie(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Yt.one("magic",Yt.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(Wi*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(Mn[n.oldMaterials.length%6]))});let e=n.charm=Vt(n.body,0,0,0),i=(...r)=>H(e,...r),s=(...r)=>Be(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?Wn:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,rt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,un));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,ve).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,Ue))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?K:ve).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,ve);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,K);if(t===11&&(Cs(e,0,2.77,0,.77,.18,Yi),s(0,2.85,0,.39,Ue)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Xe/14),2.64,.69*Math.cos(r*Xe/14),t===14?.28:.105,t===13?10984703:Mn[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?Wn:un);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,rt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,ve)}if(t===17&&(i(.69,2.3,0,.035,3,.035,K),s(.69,3.85,0,.84,un)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?ve:Yi)};var ze=null,cn=matchMedia("(prefers-reduced-motion: reduce)").matches,Hi,ur=!1,va=innerWidth<750?"Medium":"High",qr=0,Ge=kt("arcade"),th=n=>Math.max(0,Math.min(1,n)),Et=n=>th(n)**2*(3-2*th(n)),pr=n=>n.x+n.w>Ee.left&&n.x-n.w<Ee.right&&-.6*(n.z+n.d)-1<Ee.top&&-.6*(n.z-n.d)+8>Ee.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&Pa()};function Rs(n=440,t=.12){if(!Ma||!ur||!Hi||document.hidden||!hh)return;let e=Hi.createOscillator(),i=Hi.createGain(),s=Hi.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*Ma,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(Hi.destination),e.start(),e.stop(s+t)}function Ef(){ur=!ur,ur?(Hi??=new AudioContext,Hi.resume(),Rs()):Hi?.suspend()}function Ne(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function vx(n){va=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],Qi()}kt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),Ax(content);for(let n of["High","Medium","Low"])Ne(content,n,()=>{vx(n),dialog.close()},"chip").className="chip";Ne(content,"Sound \xB7 "+(ur?"On":"Off"),()=>{Ef(),dialog.close()}).className="chip",Ne(content,"Reduce motion \xB7 "+(cn?"On":"Off"),()=>{cn=!cn,dialog.close()}).className="chip"};function Tf(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function io(n){if(!n.play)return;let t=n.play,e=sn[t.id];if(t.id==="run"&&e.players.indexOf(n)<Math.floor(e.t/8)&&(e.t=Math.max(0,e.t-8)),e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=Jn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Tf(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,Ta(n.cell.x,n.cell.z),n.cell.z),e.players.length||(nn===e&&e.saved&&Gn(...e.saved,!0),e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,nn===e&&(nn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),ze===e&&vn()}window.releasePlay=io;function Af(n){n?.play&&(n.play.from=n.root.position.clone(),n.play.phase="Exiting",n.play.transition=0,(dn||cn||!pr(sn[n.play.id]))&&io(n))}function _r(n,t,e=!1){Pa();let i=sn[t];if(n.play?.id===t){i.selected=n,Mi(t);return}if(i.players.length>=i.cap||mh(i)){Xn("Wait for the next round or free a place");return}io(n),Zi(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Tf(n);let s=n.play={id:t,phase:"Entering",transition:0,props:Vt(n.root,0,0,0),from:n.root.position.clone(),velocity:new R,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=Be(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,Vn(s.props,0,.85,0,1.27,.19,i.players.length?ie:en).rotation.x=1.57}if(t==="cannon"){s.chute=Vt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;H(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,Mn[r+3]||ie).rotation.z=-a}for(let r of[-1,1])je(s.chute,Xt(r*2,.85,0),Xt(r*.48,-3,0),.057,K)}t==="fans"&&(s.heart=add(Qt,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(Kt=null,cr=null,re.classList.remove("choosing"),Rn(),Mi(t,!pr(i)),i.running&&jr(i),Rs(530),Xn(n.name+" \xB7 "+i.title),Ie(0))}window.joinPlay=_r;function Cf(n,t){if(!(n>-102||!ya))return Object.values(sn).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=Cf(t,e);return s?(_r(n,s.id),!0):!1};window.inspectPlay=n=>{let t=Qt.getBoundingClientRect(),e=Ee.left+(n.clientX-t.left)/t.width*(Ee.right-Ee.left),i=(-.8-Ee.top+(n.clientY-t.top)/t.height*(Ee.top-Ee.bottom))/.6,s=Cf(e,i);if(s)Mi(s.id);else if(document.body.classList.contains("mobileWorld")){let r=Me.find(a=>Yt.uid(a)===Yt.current());r&&dr(r,n)}};var Mx=kt("go").onchange;for(let n of Object.values(sn))kt("go").add(new Option(n.title,"play-"+n.id));kt("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return Mx(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,Kt?_r(Kt,t):Mi(t,!0)};var bx=()=>Me.filter(n=>Yt.born(Yt.uid(n))).map(n=>n.name).join(" & "),Zr=[];function Ki(n,t,e,i,s,r){if(!cn)for(let a=0;a<s/(va==="High"?1:va==="Medium"?2:4)&&Zr.length<90;a++){let o=H(n.root,t,e,i,.18,.27,.1,r??Mn[a%6],0);Zr.push({m:o,s:n,v:Xt(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function Sx(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=Et((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(Et(t)-Et(t-1))+Et(t-1)-3.25*Et(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?(Ki(n,4,2,4,18),Af(a)):Xn("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(qr+=n,wx(n),!!ya){for(let t of Object.values(sn)){if(!pr(t)&&!t.running)continue;let e=t.t;t.running&&(t.t+=n);for(let i of t.anim)i(t.players.length?t.t:cn?0:qr);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=ws[K];if(t.flames&&(t.lastCheck==null||qr-t.lastCheck>10)&&(t.lastBirthday=bx(),t.lastCheck=qr,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&Sx(t),ze===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&Rs([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),Tx(t,e)}for(let t=Zr.length-1;t>=0;t--){let e=Zr[t];if((e.life-=n)<=0||!pr(e.s)){e.m.removeFromParent(),Zr.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=sn[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let M=Et((e.transition+=t)*2.8);a.copy(e.from),a.z+=M*2,a.y+=Math.sin(M*Math.PI),e.size=1-M,M>=1&&io(n);return}if(e.heart&&!pr(i)&&(e.heart.hidden=!0),!pr(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,u=0,d=0,f=0,m=0,x=0,g=0,p=0,_=.15,S=0,{sin:y,cos:I,abs:T,PI:A}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[u,d,f,m,x,g,_,p]=gx(i,n,e.slot);break;case"mystery":u=(e.slot-2.5)*2.38,f=6.1,d=.22,_=i.running?1.1:.32;break;case"run":{let M=o-8*s;if(d=.82,f=-7,u=c*3.12,f+=Math.floor(s/2)*3.2,M>=0&&M<8){let C=Et(M/.48)-Et((M-7.52)/.48);u=u*(1-C)+.24*y(M*5),f=f*(1-C)+C*(-7+14*(Et(M/3)-Et((M-5)/3)));let k=M>3&&M<5;x=A*2*Et((M-3)/1.6)+A*Et((M-4.7)/.45)-A*Et((M-7.5)/.5),g=k?.21*y(M*4):.09*y(M*6),p=k?.18:.57*y(M*9),_=k?1.28:.22,d+=.1*T(y(M*9))}let v=Et((o-h*8)/1.3)-Et((o-h*8-3)/1.4);u=u*1.28*(1-v)+(s%4-1.5)*2*v,f=f*1.18*(1-v)+(7-Math.floor(s/4)*3)*v,m=v*.6*y((o-h*8)*2),_+=v;break}case"fans":f=s*3-9,d=1.14,x=1.2,p=1.35,_=1.3,S=.42*y(8*l),e.heart.hidden=y(l*2)<.1,ei(e.heart,i.x,5+y(l*2),i.z+f);break;case"king":d=1.8,p=1.32,f=.45,_=.6,S=.52*y(o*4);break;case"disco":u=(s%5-(Math.min(h,5)-1)/2)*5,d=.55+.52*T(y(l*4)),f=Math.floor(s/5)*3.6-3.6,g=.27*y(l*4),x=i.mode===0?y(l*3):.35,_=1.7+y(l*3),p=.6*y(l*5),i.mode===1&&(u+=y(l*3)),i.mode===2&&(S=y(l*4));break;case"claw":u=s*2-3,d=1.4,n===i.holding&&(u=i.hook.position.x,d=i.hook.position.y-3,f=i.hook.position.z,g=.13*y(o*6));break;case"cake":{let M=(o*.48+s)%4,v=1-I(M*A/2);d=2+1.63*v+T(y(M*A))*.56,u=(4.8-v*1.63)*y(l),f=(4.8-v*1.63)*I(l),p=.3*y(o*6),_=1;break}case"keys":{let M=o*1.75+s*2,v=Math.floor(M)%12,C=M%1,k=i.keys[v],B=i.keys[(v+1)%12];u=k.position.x+(B.position.x-k.position.x)*Et(C),f=k.position.z+(B.position.z-k.position.z)*Et(C),d=1.04+2.24*y(C*A),C<.24&&(k.position.y=.62,k.material=ws[Mn[v%6]]||ws[un],e.key!==v&&(ze===i&&i.running&&Rs(260*2**(v/12)),e.key=v)),_=1;break}case"cannon":{let M=th((o-5*s)/5);u=-2+5*Et(M),d=2.7+9*y(M*A)-2.2*M,f=2-4*M,g=M<.5?-2*A*Et(M*2):.12*y(o*5),e.chute.visible=M>.5&&M<.99,_=2.3,i.running&&M>0&&M<.58&&t&&Ki(i,u,d,f,2,Mn[Math.floor(o*12)%6]),M===0&&s&&(u=-4+2*(s%4),f=5+Math.floor(s/4)*2,d=.3,_=.25),M===1&&(u=3-s*.94,f=-3,_=.2);break}case"bounce":{let M=i.running?l*.65%1:0,v=y(M*A);u=c*(2+2.8*(1-I(l*.65*A))/2),f=s>1?1.8:-2.6,d=1.72+(T(u)-2)*.46+6*v,m=A*2*Et((M-.17)/.64),_=2*v;break}case"sumo":{let M=o%3;u=c*(h===1?2:1.21+2*T(I(o*A/3))),d=1.72,x=-c*1.47,g=h<2?0:-c*1.39*(Et((M-1.5)*3)-Et((M-2.1)*2)),_=1.35,h>1&&M>1.46&&M<1.55&&i.running&&t&&Ki(i,0,3,0,4,ve);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let M=l*.39+s*2.31;if(u=((s+3)%6-2.5)*7+3*y(M),f=((Math.floor(s/6)+2)%5-2)*5+2*I(M),d=5+2.6*y(M),g=.54*y(l)+l*.38,m=.33*I(l),_=1.24,x=.48*y(M),(i.mode===1||i.mode===2)&&(u=(s%6-(Math.min(h,6)-1)/2)*4,f=Math.floor(s/6)*5-10,g=m=0,d=.45+(i.mode===1?5*T(y(l*.89)):0),p=.28*y(l*4)),i.mode===3&&(_=1.5+y(l*4),p=.8*I(l*4),g=l*1.64,m=.44*y(l*2)),i.mode===4&&i.running){let v=(o-(i.changed||0)+s)%7,C=18*(1-Et(v/4));u=-19+C*I(v*3),f=8+C*.35*y(v*3),d=3+C*.46*y(v*3)+C*.36,g=v*4,e.size=1-Et(v-3),v>4&&(e.size=Et(v-4),u=19-20*Et((v-4)/3),f=8,d=3+6*y((v-4)*A/3))}if(i.mode===5){let[v,C,k,B]=i.planets[s%3];u=v+(B+3)*I(l),f=k+(B+3)*y(l),d=C+1+2*y(l),g=l}if((i.mode===2||!i.running)&&(u=(s%6-(Math.min(h,6)-1)/2)*4.2,f=Math.floor(s/6)*4-2,d=.6,g=m=x=0),u*=1.48,e.origin){let v=Et((o-i.changed)/1.1);u=u*v+(e.origin.x-i.x)*(1-v),d=d*v+e.origin.y*(1-v),f=f*v+(e.origin.z-i.z)*(1-v),v===1&&(e.origin=null)}if(i.running||(e.drift=null),!cn&&i.running&&t){let v=Xt(u,d,f);e.drift??=v.clone();let C=Math.min(t,.05);e.velocity.addScaledVector(v.sub(e.drift),C*92).multiplyScalar(Math.exp(-14*C)),e.drift.addScaledVector(e.velocity,C),i.mode!==4?(u=e.drift.x,d=e.drift.y,f=e.drift.z):e.drift.set(u,d,f)}else e.drift&&!cn&&i.mode!==4&&(u=e.drift.x,d=e.drift.y,f=e.drift.z);break}}let L=dn||cn?1:Et((e.transition+=t)*2);e.phase=L<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+u,d,i.z+f),L<1&&(a.lerp(e.from,1-L),a.y+=y(A*L)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(cn?0:m,x,cn?0:g);for(let M=0;M<2;M++){let v=M?-1:1;n.legs[M].rotation.x=p*(i.id==="fans"||i.id==="king"||i.id==="mega"||jc.includes(i.id)?-1:v),n.arms[M].rotation.x=-_+v*p*.36,n.arms[M].rotation.z=v*(.16+S)}};var Xr=[];function wx(n){if(n){for(let t=Xr.length-1;t>=0;t--){let e=Xr[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),Xr.splice(t,1))}if(!(cn||va==="Low"||Xr.length>45))for(let t of Me){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&sn.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?Mn[Math.floor(qr*7)%6]:e===9?ve:Ue,a=H(oe,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,Xr.push(a)}}}}}var Ex={run:"LET\u2019S WALK!",fans:"CHEER!",disco:"DANCE!",king:"WAVE!",mystery:"GRAB!",claw:"GRAB!",keys:"PLAY!",cake:"CELEBRATE!",sumo:"BATTLE!",bounce:"JUMP!",space:"GRAVITY OFF!",mega:"ALL ABOARD!",ufo:"ABDUCT!",cannon:"FIRE!",racer:"LET\u2019S SLIDE!",spiral:"LET\u2019S SLIDE!",raft:"LET\u2019S SLIDE!"},Ma=.65,nn=null,mh=n=>n.running&&["mega","ufo","racer","raft","spiral"].includes(n.id);function La(n,t=!1){if(mh(n))return Xn("Boarding opens after this ride");openPanel(),add(content,"small",n.title),add(content,"h2","Choose your group");let e=n.cap-n.players.length,i=new Set,s=add(content,"input");s.placeholder="Search by name";let r=()=>Me.filter(h=>(t?!n.players.includes(h):h.play?.id!==n.id)&&h.name.toLowerCase().includes(s.value.toLowerCase()));for(let[h,u]of[["Select all",!1],["Random",!0],["Clear",null]])Ne(content,h,()=>{i.clear();let d=r();if(u&&d.sort(()=>Math.random()-.5),u!==null)for(let f of d.slice(0,e))i.add(f);c()}).className="chip";let a=Ne(content,"",()=>{if(dialog.close(),t){for(let h of i)Kr(h,n.id);_h(n.id);return}xr();for(let h of i)_r(h,n.id,!0);Mi(n.id,!0),Ie(0)});a.className="primary";let o=add(content,"div");o.id="results";function l(){a.disabled=!i.size,a.textContent="Join \xB7 "+i.size+" / "+e+" available";for(let h of o.children)h.disabled=i.size>=e&&h.getAttribute("aria-pressed")!=="true"}function c(){o.replaceChildren();for(let h of r()){let u=Ne(o,h.name,()=>{i.has(h)?i.delete(h):i.size<e&&i.add(h),u.setAttribute("aria-pressed",i.has(h)),l()});u.setAttribute("aria-pressed",i.has(h))}l()}s.oninput=c,c()}function Mi(n,t=!1){Pa();let e=sn[n];ze!==e&&(nn=null),ze=e,Ge.hidden=!1,e.running&&t?jr(e):t&&(document.body.classList.contains("mobileWorld")?Gn(e.x,2-e.z*.6,23):Rf(e)),vn(),e.players.length||La(e)}function Rf(n){Gn(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,ni*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=sn[n.play.id];t.selected=n,Mi(t.id)}};window.changeZone=n=>{nn=null,ze=null,Ge.hidden=!0,n>=5&&Pa()};window.unhookRide=()=>nn=null;function jr(n){Rn(),n.view==="Overview"?Rf(n):nn=n}window.rideLens=n=>{if(!nn?.selected?.play||!n)return;let t=nn.selected.root.position,e=cn?1:1-Math.exp(-n*5);we+=(t.x-we)*e,qe+=(-.6*t.z+.8*t.y+1-qe)*e,be+=(68/Math.max(nn.view==="Rider View"?11:19,ni*(nn.view==="Rider View"?8:13))-be)*e,ji(!1)};function eh(n){if(!n.players.length)return La(n);if(!n.running){dn&&kt("pause").click(),n.saved=[we,qe,68/be],n.t=0,n.running=!0,n.changed=0,n.blown=void 0;for(let t of n.players)t.play.splashed=!1,t.play.drift=null,t.play.origin=null;if(n.id==="claw"&&(n.grabTime=0,n.hookStart=n.hookX||0,n.holding=null),n.id==="mystery"&&(n.winner=n.selected),n.id==="cake"&&(n.blown=0,Ki(n,0,6,0,40)),n.id==="fans"&&Ki(n,0,4,1,21),n.id==="space"){n.mode=0;for(let t of n.players)t.play.origin=t.root.position.clone()}["run","cannon"].includes(n.id)&&(n.selected=n.players[0]),n.id==="claw"&&!n.hookX&&(n.hookX=n.players.indexOf(n.selected)*2-3),n.id==="claw"&&(n.hookStart=n.hookX),n.id==="mega"&&n.players.forEach((t,e)=>t.play.slot=(e+(n.seat||0))%16),jr(n),Rs(550),vn()}}function If(n){let t=n.id==="ufo"&&n.destination;if(n.running=!1,n.t=0,n.grabTime=null,n.holding=null,n.id==="space"&&(n.mode=2),(nn===n||ze===n&&n.view==="Overview")&&(nn=null,n.saved&&Gn(...n.saved,!0)),t){n.destination=!1;let e=sn.space;for(let i of[...n.players])e.players.length<e.cap&&_r(i,"space",!0);ze===n&&e.players.length&&(Mi("space",!0),e.running||eh(e))}ze===n&&vn()}function Tx(n,t){let e=n.t;if(n.id==="mystery"&&_x(n),(n.ship||n.cars||n.paths)&&mx(n),!n.running)return;if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],ze===n&&vn()),n.id==="run"){let s=Math.floor(e/8);if(s<n.players.length&&e%8>=3&&t%8<3)for(let r of[-1,1])Ki(n,r*3,2,8,25,ve);s<n.players.length&&Math.floor(t/8)!==s&&(n.selected=n.players[s],ze===n&&vn())}ze===n&&n.running&&t<.4&&e>=.4&&Rs(330,.18),ze===n&&jc.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&Rs(360+e*115);let i={run:n.players.length*8+4.5,cannon:n.players.length*5+1,mystery:6.1,claw:4.6,ufo:19.2,mega:35,space:1/0,disco:30,racer:13,raft:13,spiral:13}[n.id]||10;ze===n&&n.main&&Math.floor(t)!==Math.floor(e)&&(n.main.textContent=jc.includes(n.id)&&e<3?String(3-Math.floor(e)):n.id==="space"?"LAND":"Playing \xB7 "+Math.ceil(i-e)+"s"),e>=i&&If(n)}function vn(){let n=ze;if(!n)return;Ge.replaceChildren(),add(Ge,"strong",n.title+" \xB7 "+n.players.length+"/"+n.cap);let t=(s,r)=>Ne(Ge,s,r);function e(s,r,a,o){let l=add(Ge,"select");return l.setAttribute("aria-label",s),r.forEach((c,h)=>l.add(new Option(c,h))),l.value=a,l.onchange=()=>o(+l.value),l}n.players.length&&(n.players.includes(n.selected)||(n.selected=n.players[0]),e("Participant",n.players.map(s=>s.name),n.players.indexOf(n.selected),s=>{n.selected=n.players[s],jr(n),vn()})),n.players.length<n.cap&&!mh(n)&&t("+ Players",()=>La(n)),n.main=t(n.running?n.id==="space"?"LAND":"Playing\u2026":Ex[n.id],()=>n.running?If(n):eh(n)),n.main.disabled=n.running&&n.id!=="space",n.main.className="startPlay";let i=["Follow","Overview","Rider View"];if(e("Camera",i,Math.max(0,i.indexOf(n.view)),s=>{n.view=i[s],jr(n)}),n.id==="run"&&!n.running&&n.players.length>1&&t("Move first",()=>{n.players.splice(n.players.indexOf(n.selected),1),n.players.unshift(n.selected),vn()}),n.id==="mega"&&!n.running&&e("Seat",["Front","Middle","Rear"],[0,6,14].indexOf(n.seat||0),s=>n.seat=[0,6,14][s]),(n.id==="space"||n.id==="disco")&&e("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],n.mode,s=>{!n.running&&n.players.length&&eh(n),n.mode=s,n.changed=n.t;for(let r of n.players)r.play.origin=r.root.position.clone();vn()}),n.id==="ufo"&&(t(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,vn(),Ie(0)}),t("Alien "+(n.alien?"\u2713":""),()=>{n.alien=!n.alien,vn(),Ie(0)}),t(n.destination?"Return to ground":"To Zero Gravity",()=>{n.destination=!n.destination,vn()})),n.id==="space"&&t("Catch a prop",()=>{if(n.selected&&n.props){let s=n.props[n.selected.play.slot%n.props.length];s.userData.fly=n.selected,s.userData.until=n.t+3}}),n.id==="disco"&&t("Lights",()=>{n.theme=(n.theme+1)%3,Ie(0)}),n.id==="mystery"&&n.selected&&t("Collection",()=>window.mysteryShelf(n.selected)),["claw","mystery"].includes(n.id)&&!n.running)for(let[s,r,a]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])a&&n.id==="claw"||t(s,()=>{n.col=Yr((n.col||0)+r,2),n.row=Yr((n.row||0)+a,1),n.hookX=Yr((n.hookX||0)+r,4),Ie(0)});n.players.length&&(t("Exit",()=>{Af(n.selected),Ie(0)}),t("Exit all",()=>{for(let s of[...n.players])io(s);nn=null,Ie(0)})),t(ur?"Mute":"Sound",()=>{Ef(),vn()}),t("\xD7",()=>{ze=null,nn=null,Ge.hidden=!0})}var Pf=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),ba=localStorage.getItem("odd.layout")||"Auto Detect";function Ax(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=Ma*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>Ma=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])Ne(n,(e===ba?"\u2713 ":"")+e,()=>{ba=e,localStorage.setItem("odd.layout",e),dialog.close(),gh()}).className="chip"}function gh(){let n=ba==="Mobile Mode"||ba==="Auto Detect"&&Pf.matches;document.body.classList.toggle("mobileWorld",n),n&&!ze&&(be=68/23),Qi()}function rf(n){let t=Me.find(i=>Yt.uid(i)===Yt.current());if(!t)return kt("mine").click();let e=t.root.position;Rn(),eo=t,Gn(e.x,-.6*e.z+.8*e.y+1.4,18),n&&($r++,vi=t,be=68/18,no(1),Ie(0))}function Cx(){openPanel(),add(content,"h2","Explore"),Ne(content,"Reset to Office",()=>{dialog.close(),kt("reset").click(),kt("office").scrollIntoView()}).className="chip";for(let n of Hn.querySelectorAll(".districts button"))Ne(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&kt("office").scrollIntoView()}).className="chip";add(content,"h3","Play together");for(let n of Object.keys(qn))Ne(content,qn[n],()=>{dialog.close(),ph(n)}).className="chip";for(let n of Object.values(sn))Ne(content,n.title,()=>{dialog.close(),kt("office").scrollIntoView(),Mi(n.id,!0)}).className="chip"}var Lf=add(Hn,"div","","worldDock"),xh=add(Hn,"div","","worldQuick");Hn.prepend(xh);for(let[n,t]of[["World",Cx],["Profile",()=>kt("mine").click()],["Backpack",()=>Yt.backpack()],["Chat",()=>kt("mail").click()],["Feed",()=>kt("feedBtn").click()]])Ne(Lf,n,t);function Rx(){Rn(),xr(),be=68/23,ji()}for(let[n,t]of[["Reset",Rx],["Find Myself",()=>rf(!1)],["Follow Me",()=>rf(!0)],["Find",()=>kt("find").click()],["Options",()=>kt("settings").click()]])Ne(xh,n,t);Pf.onchange=gh;gh();for(let n of[Ge,Lf,xh]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}function _h(n){ze=null,Ge.hidden=!1,Ge.replaceChildren();let t=Me.filter(s=>s.boarded&&s.action===n);add(Ge,"strong",qn[n]);let e=add(Ge,"select");e.setAttribute("aria-label","Participant");for(let s of t)e.add(new Option(s.name,s.i));Ne(Ge,"+ Players",()=>ph(n));function i(s){Zi(s),s.action="idle",s.leaving=!1,s.wait=18,s.root.position.set(s.cell.x,.12,s.cell.z),Ts(s,1),Ie(0)}t.length&&(Ne(Ge,"Exit",()=>{i(Me[+e.value]),_h(n)}),Ne(Ge,"Exit all",()=>{t.forEach(i),Ge.hidden=!0})),Ne(Ge,"\xD7",()=>Ge.hidden=!0)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
